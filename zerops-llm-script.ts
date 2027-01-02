import * as crypto from 'node:crypto'
import * as fs from 'node:fs'
import * as path from 'node:path'
import * as globModule from 'glob'
// Shared MDX -> markdown converters (also used by the per-page markdown-source
// plugin). Single source of truth so the LLM bundle and the per-page .md route
// produce consistent output.
import * as C from './apps/docs/src/plugins/markdown-source/converters'
import * as MarkdownSource from './apps/docs/src/plugins/markdown-source/index'
import sidebars from './apps/docs/sidebars.js'

const frontmatterRegex = /^\n*---(\n.+)*?\n---\n/
const frontmatterBlockRegex = /^\s*---\n([\s\S]*?)\n---\n/

const contentDir = path.resolve('apps/docs/content')
const dataJsonPath = path.resolve('apps/docs/static/data.json')

// Lazy data.json loader for UnorderedCodeList resolution.
let dataJsonCache: Record<string, unknown> | null = null
function getDataJson(): Record<string, unknown> {
  if (dataJsonCache) return dataJsonCache
  try {
    dataJsonCache = JSON.parse(fs.readFileSync(dataJsonPath, 'utf-8'))
  } catch {
    dataJsonCache = {}
  }
  return dataJsonCache ?? {}
}

const sliceExt = (file: string) => {
  return file.split('.').slice(0, -1).join('.')
}

// What the front matter of a page says under `key`, without the quotes around it.
function frontmatterValue(content: string, key: string): string {
  const frontmatter = content.match(frontmatterBlockRegex)?.[1] ?? ''
  const value = frontmatter.match(new RegExp(`^${key}:[ \\t]*(.+)$`, 'm'))?.[1].trim() ?? ''
  const quoted = value.match(/^(['"])([\s\S]*)\1$/)
  if (!quoted) return value
  return quoted[1] === "'" ? quoted[2].replace(/''/g, "'") : quoted[2].replace(/\\"/g, '"')
}

function cleanMarkdownContent(content: string, file: string): string {
  // 1. Strip frontmatter
  let cleaned = content.replace(frontmatterRegex, '')

  // 1b. Inline imported MDX components and render the Var components, as the per-page .md route does.
  const siteDir = path.resolve('apps/docs')
  cleaned = MarkdownSource.resolveImports(cleaned, file, contentDir, siteDir)
  // Code samples stand aside until the text is done. Lists that the page keeps in code become lists of links.
  const code = C.codeKeeper()
  cleaned = code.keep(cleaned)
  cleaned = C.convertExportedListsToMarkdown(cleaned)
  cleaned = C.convertResourceTableToMarkdown(cleaned)
  cleaned = C.resolveVarComponents(cleaned, {
    data: getDataJson(),
    getData: getDataJson,
    siteDir,
    fileDir: path.dirname(path.resolve(contentDir, file)),
  })
  cleaned = code.keep(cleaned)
  // A table written as HTML becomes a Markdown table, as on the per-page .md route: its line breaks first, so the
  // lines of a cell stay apart, and before the lists and the data are resolved, which its cells resolve themselves.
  cleaned = cleaned.replace(/<br\s*\/?>/g, '\n')
  cleaned = MarkdownSource.convertHtmlTablesToMarkdown(cleaned, siteDir)
  cleaned = C.convertUnorderedListToMarkdown(cleaned, getDataJson, siteDir)
  cleaned = C.convertUnorderedCodeListStandalone(cleaned, getDataJson, siteDir)
  cleaned = MarkdownSource.substituteVariables(cleaned, siteDir)

  // 2. Drop JSX comments, normalize <br>, drop import lines, drop images.
  cleaned = cleaned.replace(/\{\/\*[\s\S]*?\*\/\}/g, '')
  // A line break inside a row of a Markdown table is the cell's own: names on one line there mean one version
  cleaned = cleaned.replace(/^(?!\|).*$/gm, (line) => line.replace(/<br\s*\/?>/g, '\n'))
  cleaned = cleaned.replace(/^import\s+.*?from\s+['"].*?['"];?\s*$/gm, '')
  cleaned = cleaned.replace(/<Image\s+[^>]*\/?>/g, '')
  cleaned = cleaned.replace(/<img\s+[^>]*\/?>/g, '')
  cleaned = cleaned.replace(/!\[[^\]]*\]\([^)]+\)/g, '')
  cleaned = cleaned.replace(/<figure[^>]*>([\s\S]*?)<\/figure>/g, '')
  cleaned = cleaned.replace(/<Head>[\s\S]*?<\/Head>/g, '')

  // 3. Convert HTML <a> tags to markdown links (mirrors the plugin's step 12).
  cleaned = cleaned.replace(
    /<a\s+[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/g,
    (_m, href, text) => {
      const inner = String(text)
        .replace(/<code>(.*?)<\/code>/g, '`$1`')
        .replace(/<strong>(.*?)<\/strong>/g, '**$1**')
        .replace(/<em>(.*?)<\/em>/g, '*$1*')
        .replace(/<b>(.*?)<\/b>/g, '**$1**')
        .replace(/<[^>]+>/g, '')
        .trim()
      return `[${inner}](${href})`
    }
  )

  // 4. Shared converter chain (same module the per-page .md route uses).
  cleaned = C.convertFAQToMarkdown(cleaned)
  cleaned = C.convertTabsToMarkdown(cleaned)
  cleaned = C.convertNoteToMarkdown(cleaned)
  cleaned = C.convertAsciiGraphToMarkdown(cleaned)
  cleaned = C.convertDiagramToMarkdown(cleaned)
  cleaned = C.convertWhereToMarkdown(cleaned)
  cleaned = C.convertLayoutToMarkdown(cleaned)
  cleaned = C.convertDocCardListToMarkdown(cleaned)
  cleaned = C.convertCustomCardToMarkdown(cleaned)
  cleaned = C.convertDropdownToMarkdown(cleaned)
  cleaned = C.convertSectionLandscapeToMarkdown(cleaned)
  cleaned = C.convertExpandableTableToMarkdown(cleaned)
  cleaned = C.convertUnorderedCodeListStandalone(cleaned, getDataJson, null)
  cleaned = C.convertCodingAgentsTopologyToMarkdown(cleaned)
  cleaned = C.convertIntroAgentVisualToMarkdown(cleaned)
  cleaned = C.convertDeployButtonToMarkdown(cleaned)
  cleaned = C.convertVideoToMarkdown(cleaned)
  cleaned = C.convertBadgeToMarkdown(cleaned)
  cleaned = C.convertButtonToMarkdown(cleaned)
  cleaned = C.convertLinkToMarkdown(cleaned)
  cleaned = C.dropSilentComponents(cleaned)
  cleaned = C.convertDetailsToMarkdown(cleaned)

  // 5. Final catch-all: strip any remaining unknown uppercase JSX components
  // while preserving markdown tables (the LLM corpus reads tables as data).
  const sections = cleaned.split(/(\|.*\|\n\|.*\|\n(?:\|.*\|\n)*)/)
  let processed = ''
  for (const section of sections) {
    if (!section) continue
    if (section.trim().startsWith('|')) {
      processed += section
    } else {
      processed += section.replace(
        /<[A-Z][a-zA-Z]*[\s\S]*?(?:\/>|<\/[A-Z][a-zA-Z]*>)/g,
        ''
      )
    }
  }

  // 6. Collapse trailing whitespace + consecutive blank lines.
  const lines = processed.split('\n').map((line) => line.replace(/[ \t]+$/g, ''))
  const out: string[] = []
  let lastEmpty = false
  for (const line of lines) {
    const trimmed = line.trim()
    if (trimmed === '' && lastEmpty) continue
    out.push(line)
    lastEmpty = trimmed === ''
  }

  return code.restore(out.join('\n'))
}

function hasFrontmatterFlag(content: string, flag: string): boolean {
  const frontmatter = content.match(frontmatterBlockRegex)?.[1] ?? ''
  const flagRegex = new RegExp(`^${flag}:\\s*true\\s*$`, 'm')
  return flagRegex.test(frontmatter)
}

// A page's address, as Docusaurus builds it: its front matter `slug:` where it has one,
// its folder where the file is the folder's index (index, README, or named like the folder),
// else its file path.
function pageAddress(file: string): string {
  const fileContent = fs.readFileSync(path.resolve(contentDir, file), 'utf-8')
  const frontmatter = fileContent.match(frontmatterBlockRegex)?.[1] ?? ''
  const slug = frontmatter.match(/^slug:\s*['"]?([^'"\n]+?)['"]?\s*$/m)?.[1]
  if (slug) return slug.replace(/^\/+/, '').replace(/\/+$/, '')
  const parts = sliceExt(file).split('/')
  const name = parts[parts.length - 1]
  const isFolderIndex =
    parts.length > 1 && (/^(index|readme)$/i.test(name) || name === parts[parts.length - 2])
  return (isFolderIndex ? parts.slice(0, -1) : parts).join('/')
}

function shouldIncludeInLLMDocs(file: string): boolean {
  const fileContent = fs.readFileSync(path.resolve(contentDir, file), 'utf-8')
  return (
    !hasFrontmatterFlag(fileContent, 'draft') &&
    !hasFrontmatterFlag(fileContent, 'unlisted')
  )
}

// The pages of llms-full.txt and llms-small.txt: all but the home page, which only leads to the others and whose
// address is empty. ZCP reads llms-full.txt and refuses it if a page has no address. It also quotes pages by their
// address, their headings and their first paragraph, mostly those under agents/.
function pagesInOneFile(files: string[]): string[] {
  return files.filter((file) => pageAddress(file) !== '')
}

async function generateContent(
  files: string[],
  contentDir: string
): Promise<string> {
  let content = ''
  
  for (let i = 0; i < files.length; i++) {
    const file = files[i]
    console.log(`> Writing '${file}' `)
    const fileContent = fs.readFileSync(
      path.resolve(contentDir, file),
      'utf-8'
    )
    
    const cleanedContent = cleanMarkdownContent(fileContent, file)
    const title = frontmatterValue(fileContent, 'title')
    
    if (i === 0) {
      content += '-'.repeat(40) + '\n\n'
    }
    
    content += `# ${title}\n\nSource: https://docs.zerops.io/${pageAddress(file)}.md\n\n${cleanedContent}\n\n`
    content += '-'.repeat(40) + '\n\n'
  }
  
  return content
}

// llms-small.txt leaves these out: the reference pages, the company, prices and help.
const notInSmall = [
  'references/',
  'zcp/reference/',
  'zbox/api.',
  'zbox/cli.',
  'zbox/pricing.',
  'billing/',
  'company/',
  'help/',
]

// What a reader short of room can skip, under the heading that llms.txt reserves for it.
const optional = ['company/', 'help/contacts.']

type SidebarItem = {
  type: string
  id?: string
  value?: string
  link?: { type: string; id?: string }
  items?: SidebarItem[]
}

// The pages of a menu, in its order. A link to a page of another menu is not a page of this one.
function pagesOfMenu(items: SidebarItem[]): string[] {
  return items.flatMap((item) => [
    ...(item.type === 'doc' && item.id ? [`${item.id}.mdx`] : []),
    ...(item.link?.type === 'doc' && item.link.id ? [`${item.link.id}.mdx`] : []),
    ...pagesOfMenu(item.items ?? []),
  ])
}

// llms.txt: every page once, in the sections and the order of the menus, with its title and its description.
function listOfPages(files: string[]): string {
  const left = new Set(files)
  const sections: { title: string; files: string[] }[] = []
  const add = (title: string, pages: string[]) => {
    const own = pages.filter((file) => !optional.some((start) => file.startsWith(start)) && left.delete(file))
    if (own.length) sections.push({ title, files: own })
  }

  add('Zerops Mate', pagesOfMenu(sidebars.mate))
  add('Zerops Cloud', pagesOfMenu(sidebars.cloud))
  add('Zerops Box', pagesOfMenu(sidebars.zbox))
  // The headings of the Building blocks menu stand between its pages
  let heading = ''
  let pages: string[] = []
  for (const item of sidebars.homepage as SidebarItem[]) {
    if (item.type !== 'html') {
      pages.push(...pagesOfMenu([item]))
      continue
    }
    add(`Building blocks: ${heading}`, pages)
    heading = item.value ?? ''
    pages = []
  }
  add(`Building blocks: ${heading}`, pages)
  // A page that no menu lists, such as the home page
  const other = files.filter((file) => left.has(file) && !optional.some((start) => file.startsWith(start)))
  add('Other pages', other)
  const last = files.filter((file) => left.has(file))

  const line = (file: string) => {
    const content = fs.readFileSync(path.resolve(contentDir, file), 'utf-8')
    const description = frontmatterValue(content, 'description')
    return `- [${frontmatterValue(content, 'title')}](https://docs.zerops.io/${pageAddress(file)}.md)${description ? `: ${description}` : ''}`
  }

  return [
    '# Zerops',
    '',
    '> Zerops is a set of computing primitives, packaged into three products: Cloud, Mate and Box. All three run on the same infrastructure, so you can start with one and use another later.',
    '',
    'Every page below is also reachable in its rendered form by dropping the `.md`',
    'suffix, and any docs.zerops.io URL can be turned into clean markdown by adding it.',
    '',
    '## Docs in one file',
    '',
    `- [Full Docs](https://docs.zerops.io/llms-full.txt): The complete documentation as a single file (${pagesInOneFile(files).length} pages, no images).`,
    '- [Core Docs](https://docs.zerops.io/llms-small.txt): The same without the reference pages, such as the API, CLI, import YAML and networking, and without the company, billing and help pages.',
    '',
    ...sections.flatMap((section) => [`## ${section.title}`, '', ...section.files.map(line), '']),
    '## Optional',
    '',
    ...last.map(line),
    '',
  ].join('\n')
}

async function generateLLMDocs() {
  const publicDir = path.resolve('apps/docs/static')
  
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true })
  }
  
  const outputListFile = path.resolve(publicDir, 'llms.txt')

  const files = globModule
    .sync('**/*.mdx', { cwd: contentDir })
    .filter(shouldIncludeInLLMDocs)
    .sort()

  fs.writeFileSync(outputListFile, listOfPages(files), 'utf-8')
  console.log(`< Output '${outputListFile}' `)

  const outputFullFile = path.resolve(publicDir, 'llms-full.txt')
  const fullContent = await generateContent(
    pagesInOneFile(files),
    contentDir
  )

  fs.writeFileSync(outputFullFile, fullContent, 'utf-8')
  console.log(`< Output '${outputFullFile}' `)

  // Lets a client check whether its copy of llms-full.txt is current without downloading it.
  const fullHash = crypto.createHash('sha256').update(fullContent, 'utf-8').digest('hex')
  fs.writeFileSync(`${outputFullFile}.sha256`, `${fullHash}  llms-full.txt\n`, 'utf-8')

  const outputTinyFile = path.resolve(publicDir, 'llms-small.txt')

  const tinyFiles = pagesInOneFile(files).filter((file) => !notInSmall.some((start) => file.startsWith(start)))

  const tinyContent = await generateContent(
    tinyFiles,
    contentDir
  )

  fs.writeFileSync(outputTinyFile, tinyContent, 'utf-8')
  console.log(`< Output '${outputTinyFile}' `)
}

generateLLMDocs().catch(console.error)
