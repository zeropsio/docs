const fs = require('fs-extra');
const path = require('path');
const C = require('./converters');

/**
 * Docusaurus plugin to copy raw markdown files to build output
 * This allows users to view markdown source by appending .md to URLs
 * Now handles imported MDX files by inlining their content
 */

// Load data.json for variable substitution
let dataJson = null;
function getDataJson(siteDir) {
    if (!dataJson) {
        try {
            const dataPath = path.join(siteDir, 'static', 'data.json');
            dataJson = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
        } catch (error) {
            console.warn('[markdown-source-plugin] Could not load data.json:', error.message);
            dataJson = {};
        }
    }
    return dataJson;
}

// Extract title and description from frontmatter
function extractFrontmatter(content) {
    const frontmatterMatch = content.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);

    if (!frontmatterMatch) {
        return { title: null, description: null, content };
    }

    const frontmatter = frontmatterMatch[1];
    const titleMatch = frontmatter.match(/^title:\s*(.+)$/m);
    const descMatch = frontmatter.match(/^description:\s*(.+)$/m);

    const stripQuotes = (s) => s.trim().replace(/^['"]([\s\S]*)['"]$/, '$1');
    const title = titleMatch ? stripQuotes(titleMatch[1]) : null;
    const description = descMatch ? stripQuotes(descMatch[1]) : null;

    // Remove frontmatter from content
    const contentWithoutFrontmatter = content.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '');

    return { title, description, content: contentWithoutFrontmatter };
}

// Substitute variables in content
function substituteVariables(content, siteDir) {
    const data = getDataJson(siteDir);

    // Replace {data.path.to.value} with actual values
    content = content.replace(/\{data\.([^}]+)\}/g, (match, path) => {
        try {
            // Split path and traverse the data object
            const keys = path.split('.');
            let value = data;

            for (const key of keys) {
                if (value && typeof value === 'object' && key in value) {
                    value = value[key];
                } else {
                    // Path not found, return original expression
                    return match;
                }
            }

            // Handle different value types
            if (Array.isArray(value)) {
                // For arrays, join with commas
                return value.join(', ');
            } else if (typeof value === 'object') {
                // For objects, try to convert to a readable string
                return JSON.stringify(value);
            } else {
                // For primitives, convert to string
                return String(value);
            }
        } catch (error) {
            console.warn(`[markdown-source-plugin] Error resolving variable: ${path}`, error.message);
            return match; // Keep original if resolution fails
        }
    });

    return content;
}


// Convert details/summary components to readable markdown format
function convertDetailsToMarkdown(content) {
    const detailsPattern = /<details>\s*<summary>(<strong>)?([^<]+)(<\/strong>)?<\/summary>([\s\S]*?)<\/details>/g;

    return content.replace(detailsPattern, (fullMatch, strongOpen, summaryText, strongClose, detailsContent) => {
        // Clean up the details content
        const cleanContent = detailsContent
            .split('\n')
            .map(line => line.trim())
            .filter(line => line.length > 0)
            .join('\n')
            .trim();

        return `### ${summaryText.trim()}\n\n${cleanContent}`;
    });
}

// Convert FAQ components to readable markdown format
function convertFAQToMarkdown(content) {
    // Convert FAQItem components
    content = content.replace(
        /<FAQItem\s+question="([^"]+)"\s*>([\s\S]*?)<\/FAQItem>/g,
        (match, question, answer) => {
            const cleanAnswer = answer.trim();
            return `**Question: ${question}**\n\n${cleanAnswer}\n`;
        }
    );

    // Remove FAQ wrapper tags but keep content
    content = content.replace(/<FAQ>([\s\S]*?)<\/FAQ>/g, (match, content) => {
        return content;
    });

    return content;
}

// Convert HTML tables to markdown tables, flattening rowspan/colspan
function convertHtmlTablesToMarkdown(content, siteDir) {
    return content.replace(/<table[\s\S]*?<\/table>/g, (tableHtml) => {
        // Resolve UnorderedCodeList components to comma-separated values
        tableHtml = tableHtml.replace(
            /<UnorderedCodeList\s+data=\{([^}]+)\}\s*\/>/g,
            (match, dataPath) => {
                try {
                    const data = getDataJson(siteDir);
                    const keys = dataPath.trim().replace(/^data\./, '').split('.');
                    let val = data;
                    for (const key of keys) {
                        if (val && typeof val === 'object' && key in val) val = val[key];
                        else return match;
                    }
                    if (!Array.isArray(val)) return String(val);
                    // Names on one line mean the same version: each line of the list stays a line of the cell
                    return val
                        .map((item) => (Array.isArray(item) ? item : [item]).map((name) => `\`${name}\``).join(', '))
                        .join('<br>');
                } catch (e) { return match; }
            }
        );

        // Separate thead and tbody
        const theadMatch = tableHtml.match(/<thead[^>]*>([\s\S]*?)<\/thead>/);
        const tbodyMatch = tableHtml.match(/<tbody[^>]*>([\s\S]*?)<\/tbody>/);
        const theadHtml = theadMatch ? theadMatch[1] : '';
        const tbodyHtml = tbodyMatch ? tbodyMatch[1] : (theadMatch ? '' : tableHtml);

        function extractRowHtmls(html) {
            const rows = [];
            const rowPattern = /<tr[^>]*>([\s\S]*?)<\/tr>/g;
            let m;
            while ((m = rowPattern.exec(html)) !== null) rows.push(m[1]);
            return rows;
        }

        function cleanCellContent(raw) {
            const marked = raw
                .replace(/<strong>([\s\S]*?)<\/strong>/g, '**$1**')
                .replace(/<b>([\s\S]*?)<\/b>/g, '**$1**')
                .replace(/<em>([\s\S]*?)<\/em>/g, '*$1*')
                .replace(/<i>([\s\S]*?)<\/i>/g, '*$1*')
                .replace(/<code>([\s\S]*?)<\/code>/g, '`$1`')
                // A link keeps its address
                .replace(/<a\s+[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/g, '[$2]($1)')
                .replace(/&nbsp;/g, ' ');
            // Tags go, but what stands in code stays as written (`<CET>` is a value, not a tag), and so does the
            // line break a list in a cell needs. A bar would end the cell: it is escaped.
            return marked
                .split(/(`[^`]*`)/)
                .map((part, at) => (at % 2 ? part : part.replace(/<(?!br>)[^>]+>/g, '')))
                .join('')
                .replace(/\|/g, '\\|')
                .replace(/\s+/g, ' ')
                .trim();
        }

        // Build a 2D grid, expanding rowspan/colspan by repeating cell content
        function buildGrid(rowHtmls, startRow, grid) {
            for (let ri = 0; ri < rowHtmls.length; ri++) {
                const absRi = startRow + ri;
                if (!grid[absRi]) grid[absRi] = [];

                let colIndex = 0;
                const cellPattern = /<t[dh]([^>]*)>([\s\S]*?)<\/t[dh]>/g;
                let cellMatch;

                while ((cellMatch = cellPattern.exec(rowHtmls[ri])) !== null) {
                    while (grid[absRi][colIndex] !== undefined) colIndex++;

                    const attrs = cellMatch[1];
                    // As HTML writes them (rowspan="2") and as a page written in MDX does (rowSpan={2})
                    const rowspan = parseInt((attrs.match(/rowspan=["{]?(\d+)/i) || [, 1])[1]);
                    const colspan = parseInt((attrs.match(/colspan=["{]?(\d+)/i) || [, 1])[1]);
                    const text = cleanCellContent(cellMatch[2]);

                    for (let r = 0; r < rowspan; r++) {
                        const targetRi = absRi + r;
                        if (!grid[targetRi]) grid[targetRi] = [];
                        for (let c = 0; c < colspan; c++) {
                            grid[targetRi][colIndex + c] = text;
                        }
                    }

                    colIndex += colspan;
                }
            }
        }

        const headerRows = extractRowHtmls(theadHtml);
        const bodyRows = extractRowHtmls(tbodyHtml);
        const grid = [];
        buildGrid(headerRows, 0, grid);
        buildGrid(bodyRows, headerRows.length, grid);

        if (grid.length === 0) return tableHtml;

        const colCount = Math.max(...grid.map(row => row.length));

        function rowToMd(gridRow) {
            const cells = Array.from({ length: colCount }, (_, i) =>
                gridRow[i] !== undefined ? gridRow[i] : ''
            );
            return '| ' + cells.join(' | ') + ' |';
        }

        // Several header rows become one. A column under a head that spans several keeps that head in front of its
        // own ("Versions: Build"), or two columns named alike could not be told apart.
        let result = '';
        if (headerRows.length > 0) {
            const mergedHeader = Array.from({ length: colCount }, (_, i) => {
                const heads = [];
                for (let ri = 0; ri < headerRows.length; ri++) {
                    const val = grid[ri][i];
                    if (val !== undefined && val !== '' && heads[heads.length - 1] !== val) heads.push(val);
                }
                return heads.join(': ');
            });
            result += '| ' + mergedHeader.join(' | ') + ' |\n';
            result += '| ' + Array(colCount).fill('---').join(' | ') + ' |\n';
        }
        for (let ri = headerRows.length; ri < grid.length; ri++) {
            result += rowToMd(grid[ri]) + '\n';
        }

        return result;
    });
}

// Preserve markdown tables while processing other content
function preserveTablesWhileProcessing(content, processingFn) {
    // Split content by tables
    const tablePattern = /(\|.*\|\n\|.*\|\n(?:\|.*\|\n)*)/g;
    const sections = content.split(tablePattern);

    let result = '';

    for (let i = 0; i < sections.length; i++) {
        const section = sections[i];
        if (!section) continue;

        // If section starts with |, it's a table - preserve it
        if (section.trim().startsWith('|')) {
            result += section;
        } else {
            // Process non-table content
            result += processingFn(section);
        }
    }

    return result;
}

// Resolve and inline imported MDX files
function resolveImports(content, currentFilePath, docsDir, siteDir, processedFiles = new Set()) {
    // Prevent circular imports
    const normalizedPath = path.normalize(currentFilePath);
    if (processedFiles.has(normalizedPath)) {
        console.warn(`[markdown-source-plugin] Circular import detected: ${currentFilePath}`);
        return content;
    }
    processedFiles.add(normalizedPath);

    // Match import statements for MDX files
    // Matches: import Something from './path/to/file.mdx'
    // Matches: import Something from '@site/path/to/file.mdx'
    // Matches: import Something from 'src/components/content/file.mdx'
    const importPattern = /^import\s+(?:\{[^}]+\}|\w+)\s+from\s+['"]([^'"]+\.mdx?)['"];?\s*$/gm;

    let match;
    const imports = [];

    while ((match = importPattern.exec(content)) !== null) {
        imports.push({
            fullMatch: match[0],
            importPath: match[1],
            index: match.index
        });
    }

    // Process imports in reverse order to maintain correct indices
    imports.reverse();

    for (const { fullMatch, importPath } of imports) {
        try {
            // Resolve the import path
            let resolvedPath;

            if (importPath.startsWith('@site/')) {
                // Handle @site alias
                resolvedPath = path.join(siteDir, importPath.replace('@site/', ''));
            } else if (importPath.startsWith('./') || importPath.startsWith('../')) {
                // Handle relative imports
                const currentDir = path.dirname(path.join(docsDir, currentFilePath));
                resolvedPath = path.resolve(currentDir, importPath);
            } else if (importPath.startsWith('src/components/content/')) {
                // Handle src/components/content/ imports (content templates)
                resolvedPath = path.join(siteDir, importPath);
                console.log(`[markdown-source-plugin] Resolving content template: ${importPath} -> ${resolvedPath}`);
            } else if (importPath.includes('/components/content/')) {
                // Handle variations like @/components/content/ or ~/components/content/
                const contentPath = importPath.substring(importPath.indexOf('components/content/'));
                resolvedPath = path.join(siteDir, 'src', contentPath);
                console.log(`[markdown-source-plugin] Resolving content template: ${importPath} -> ${resolvedPath}`);
            } else {
                // Skip non-local imports (probably npm packages or other non-content imports)
                console.log(`[markdown-source-plugin] Skipping non-local import: ${importPath}`);
                continue;
            }

            // Check if file exists
            if (!fs.existsSync(resolvedPath)) {
                console.warn(`[markdown-source-plugin] Import not found: ${resolvedPath}`);
                continue;
            }

            // Read the imported file
            const importedContent = fs.readFileSync(resolvedPath, 'utf8');

            // Remove frontmatter from imported content
            const { content: contentWithoutFrontmatter } = extractFrontmatter(importedContent);

            // Recursively resolve imports in the imported file
            const relativeImportPath = path.relative(docsDir, resolvedPath);
            const processedImportContent = resolveImports(
                contentWithoutFrontmatter,
                relativeImportPath,
                docsDir,
                siteDir,
                new Set(processedFiles)
            );

            // A default import goes where the page renders it, and an import that the page never renders adds nothing.
            const name = (fullMatch.match(/^import\s+(\w+)\s+from/) || [])[1];
            const usage = name ? new RegExp(`<${name}\\s*/>`, 'g') : null;
            if (usage && usage.test(content)) {
                content = content.replace(fullMatch, '').replace(usage, () => `\n${processedImportContent}\n`);
            } else if (usage) {
                content = content.replace(fullMatch, '');
            } else {
                content = content.replace(fullMatch, `\n${processedImportContent}\n`);
            }

            console.log(`  ✓ Inlined import: ${importPath} into ${currentFilePath}`);
        } catch (error) {
            console.error(`[markdown-source-plugin] Error processing import ${importPath}:`, error.message);
        }
    }

    return content;
}

// Clean markdown content for raw display - remove MDX/Docusaurus-specific syntax
function cleanMarkdownForDisplay(content, filepath, siteDir, docsDir) {
    // Get the directory path for this file (relative to docs root)
    const fileDir = filepath.replace(/[^/]*$/, '');

    // 1. Extract frontmatter and get title/description
    const { title, description, content: contentWithoutFrontmatter } = extractFrontmatter(content);
    content = contentWithoutFrontmatter;

    // 2. Resolve and inline imported MDX files FIRST (before removing imports)
    content = resolveImports(content, filepath, docsDir, siteDir);

    // 2b. Code samples stand aside until the text is done. Lists that the page keeps in code become lists of links.
    const code = C.codeKeeper();
    content = code.keep(content);
    content = C.convertExportedListsToMarkdown(content);
    content = C.convertResourceTableToMarkdown(content);

    // 3. Remove JSX-style comments
    content = content.replace(/\{\/\*[\s\S]*?\*\/\}/g, '');

    // 4. Remove <br/> tags (replace with newlines)
    content = content.replace(/<br\s*\/?>/g, '\n');

    // 4b. Render the Var components. This needs the import lines and the unsubstituted {data.x} attributes.
    content = C.resolveVarComponents(content, {
        data: getDataJson(siteDir),
        getData: getDataJson,
        siteDir,
        fileDir: path.join(docsDir, fileDir),
    });
    content = code.keep(content);

    // 5. Remove remaining import statements (after inlining MDX imports)
    content = content.replace(/^import\s+.*?from\s+['"].*?['"];?\s*$/gm, '');

    // 5b. Convert HTML tables to markdown tables (must run before substituteVariables
    // expands {data.x} JSX attributes, which would break UnorderedCodeList matching)
    content = convertHtmlTablesToMarkdown(content, siteDir);

    // Lists outside tables read {data.x}, so they convert before the data substitution rewrites their attribute.
    content = C.convertUnorderedListToMarkdown(content, getDataJson, siteDir);
    content = C.convertUnorderedCodeListStandalone(content, getDataJson, siteDir);

    // 6. Substitute variables like {data.something}
    content = substituteVariables(content, siteDir);

    // 7. Remove all images (HTML and markdown) - sources won't resolve in raw markdown
    content = content.replace(/<Image\s+[^>]*\/?>/g, '');
    content = content.replace(/<img\s+[^>]*\/?>/g, '');
    content = content.replace(/<p align="center">\s*\n?\s*<img[^>]*\/>\s*\n?\s*<\/p>/g, '');
    content = content.replace(/!\[[^\]]*\]\([^)]+\)/g, '');

    // 8. Remove figure tags
    content = content.replace(/<figure[^>]*>([\s\S]*?)<\/figure>/g, '');

    // 9. Convert YouTube iframes to text links
    content = content.replace(
        /<iframe[^>]*src="https:\/\/www\.youtube\.com\/embed\/([a-zA-Z0-9_-]+)[^"]*"[^>]*title="([^"]*)"[^>]*>[\s\S]*?<\/iframe>/g,
        'Watch the video: [$2](https://www.youtube.com/watch?v=$1)'
    );

    // 10. Clean HTML5 video tags - keep HTML but add fallback text
    content = content.replace(
        /<video[^>]*>\s*<source src=["']([^"']+)["'][^>]*>\s*<\/video>/g,
        '<video controls>\n  <source src="$1" type="video/mp4" />\n  <p>Video demonstration: $1</p>\n</video>'
    );

    // 11. Remove <Head> components
    content = content.replace(/<Head>[\s\S]*?<\/Head>/g, '');

    // 12. Convert HTML <a> tags to markdown links
    content = content.replace(
        /<a\s+[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/g,
        (match, href, text) => {
            // Clean inner HTML tags (like <code>, <strong>) to plain text
            const cleanText = text
                .replace(/<code>(.*?)<\/code>/g, '`$1`')
                .replace(/<strong>(.*?)<\/strong>/g, '**$1**')
                .replace(/<em>(.*?)<\/em>/g, '*$1*')
                .replace(/<b>(.*?)<\/b>/g, '**$1**')
                .replace(/<[^>]+>/g, '')
                .trim();
            return `[${cleanText}](${href})`;
        }
    );

    // 13. Convert FAQ components to readable markdown (preserve content)
    content = convertFAQToMarkdown(content);

    // 14. Convert Tabs/TabItem components to readable markdown (preserve content)
    content = C.convertTabsToMarkdown(content);

    // --- Custom-component converters (order matters) -----------------------
    // 14a. Note callouts -> Docusaurus admonitions (with title preserved)
    content = C.convertNoteToMarkdown(content);

    // 14b. ASCII diagram blocks -> fenced code blocks, JSX template literals
    // and inline <span> highlights unwrapped to plain text.
    content = C.convertAsciiGraphToMarkdown(content);
    content = C.convertDiagramToMarkdown(content);
    content = C.convertWhereToMarkdown(content);
    content = C.convertLayoutToMarkdown(content);

    // 14c. DocCardList items array -> markdown bullet list of links
    content = C.convertDocCardListToMarkdown(content);

    // 14d. CustomCard -> ### heading + body
    content = C.convertCustomCardToMarkdown(content);

    // 14e. Dropdown / DropdownItem -> #### per item
    content = C.convertDropdownToMarkdown(content);

    // 14f. Landscape section (coding-agents.mdx) -> heading + examples + body
    content = C.convertSectionLandscapeToMarkdown(content);

    // 14g. ExpandableTable -> unwrap to inner table (will be picked up by
    // convertHtmlTablesToMarkdown next build, but at this point tables have
    // already been converted; this is mostly a safety net).
    content = C.convertExpandableTableToMarkdown(content);

    // 14h. Standalone UnorderedCodeList (not inside a table) -> bullet list
    content = C.convertUnorderedCodeListStandalone(content, getDataJson, siteDir);

    // 14i. CodingAgentsTopology / IntroAgentVisual -> placeholders pointing at the live page
    content = C.convertCodingAgentsTopologyToMarkdown(content);
    content = C.convertIntroAgentVisualToMarkdown(content);
    content = C.convertMateKitToMarkdown(content);

    // 14j. DeployButton -> markdown link to recipe deploy URL
    content = C.convertDeployButtonToMarkdown(content);

    // 14k. Video -> text link to video src
    content = C.convertVideoToMarkdown(content);

    // 14l. Badge -> *[Optional]* / *[Required]* inline label
    content = C.convertBadgeToMarkdown(content);

    // 14m. Button -> unwrap (leaves children, typically a <Link>)
    content = C.convertButtonToMarkdown(content);

    // 14n. Link -> [text](href). Run AFTER Button so unwrapped children render.
    content = C.convertLinkToMarkdown(content);

    // 14o. Drop components with no useful markdown representation
    content = C.dropSilentComponents(content);
    // -------------------------------------------------------------------

    // 15. Convert details/summary components to readable markdown (preserve content)
    content = convertDetailsToMarkdown(content);

    // 16. Remove custom React/MDX components while preserving tables
    content = preserveTablesWhileProcessing(content, (section) => {
        return section.replace(/<[A-Z][a-zA-Z]*[\s\S]*?(?:\/>|<\/[A-Z][a-zA-Z]*>)/g, '');
    });

    // 17. Remove consecutive blank lines (keep max 2 newlines = 1 blank line)
    const lines = content.split('\n');
    const processedLines = [];
    let lastLineWasEmpty = false;

    for (const line of lines) {
        const trimmedLine = line.trim();

        if (trimmedLine === '' && lastLineWasEmpty) {
            continue; // Skip consecutive empty lines
        }

        processedLines.push(line);
        lastLineWasEmpty = trimmedLine === '';
    }

    content = code.restore(processedLines.join('\n'));

    // 18. Add title as H1 at the beginning if it exists
    if (title) {
        content = `# ${title}\n\n${content}`;
    }

    // 19. Remove any leading blank lines
    content = content.replace(/^\s*\n/, '');

    return content;
}

/** @site/content/foo/bar.mdx → foo/bar.mdx */
function sourceToRelativePath(source) {
    return source.replace(/^@site\/content\//, '');
}

/** Normalize a URL path or permalink to a lookup key (e.g. /.md → /). */
function normalizePermalinkKey(urlPath) {
    let p = urlPath.split('?')[0].split('#')[0].replace(/\.md$/, '');
    if (!p.startsWith('/')) {
        p = `/${p}`;
    }
    if (p.length > 1 && p.endsWith('/')) {
        p = p.slice(0, -1);
    }
    return p || '/';
}

/** Map permalink key to a relative path inside the build output. */
function permalinkToDestRelative(permalink) {
    if (permalink === '/') {
        return '.md';
    }
    return `${permalink.slice(1)}.md`;
}

/** Build permalink → content-relative-path from the docs plugin. */
function buildPermalinkToSourceMap(allContent, baseUrl) {
    const map = {};
    const docsInstances = allContent['docusaurus-plugin-content-docs'] ?? {};

    for (const instanceContent of Object.values(docsInstances)) {
        const loadedVersions = instanceContent?.loadedVersions ?? [];
        for (const version of loadedVersions) {
            for (const doc of version.docs) {
                let permalink = doc.permalink;
                if (baseUrl !== '/' && permalink.startsWith(baseUrl)) {
                    permalink = permalink.slice(baseUrl.length - 1) || '/';
                }
                const key = normalizePermalinkKey(permalink);
                map[key] = sourceToRelativePath(doc.source);
            }
        }
    }

    return map;
}

async function writeCleanedMarkdownFile({
    sourcePath,
    relPath,
    destPath,
    siteDir,
    docsDir,
}) {
    await fs.ensureDir(path.dirname(destPath));
    const content = await fs.readFile(sourcePath, 'utf8');
    const cleanedContent = cleanMarkdownForDisplay(
        content,
        relPath,
        siteDir,
        docsDir,
    );
    await fs.writeFile(destPath, cleanedContent, 'utf8');
}

// Recursively find all markdown files in a directory
function findMarkdownFiles(dir, fileList = [], baseDir = dir) {
    const files = fs.readdirSync(dir);

    files.forEach((file) => {
        const filePath = path.join(dir, file);
        const stat = fs.statSync(filePath);

        if (stat.isDirectory()) {
            findMarkdownFiles(filePath, fileList, baseDir);
        } else if (file.endsWith('.mdx') || file.endsWith('.md')) {
            // Store relative path from base directory
            const relativePath = path.relative(baseDir, filePath);
            fileList.push(relativePath);
        }
    });

    return fileList;
}

// Copy image directories from docs to build
async function copyImageDirectories(docsDir, buildDir) {
    const imageDirs = [];

    // Recursively find all 'img' directories in docs
    function findImgDirs(dir, baseDir = dir) {
        const files = fs.readdirSync(dir);

        files.forEach((file) => {
            const filePath = path.join(dir, file);
            const stat = fs.statSync(filePath);

            if (stat.isDirectory()) {
                if (file === 'img') {
                    // Found an img directory, store its relative path
                    const relativePath = path.relative(baseDir, dir);
                    imageDirs.push({ source: filePath, relativePath });
                } else {
                    // Continue searching in subdirectories
                    findImgDirs(filePath, baseDir);
                }
            }
        });
    }

    // Find all img directories
    findImgDirs(docsDir);

    // Copy each img directory to build
    let copiedCount = 0;
    for (const { source, relativePath } of imageDirs) {
        const destination = path.join(buildDir, relativePath, 'img');

        try {
            await fs.copy(source, destination);
            const imageCount = fs.readdirSync(source).length;
            console.log(`  ✓ Copied: ${relativePath}/img/ (${imageCount} images)`);
            copiedCount++;
        } catch (error) {
            console.error(`  ✗ Failed to copy ${relativePath}/img/:`, error.message);
        }
    }

    return copiedCount;
}

module.exports = function markdownSourcePlugin(context, options) {
    const docsDir = path.join(context.siteDir, 'content');
    const { baseUrl } = context;
    /** @type {Record<string, string>} */
    const permalinkToSource = {};

    // Resolve a `.md` URL path back to a source file under content/.
    // Returns the absolute path or null when no source exists.
    function resolveSourcePath(urlPath) {
        const permalink = normalizePermalinkKey(urlPath);
        const mapped = permalinkToSource[permalink];
        if (mapped) {
            const mappedPath = path.join(docsDir, mapped);
            if (fs.existsSync(mappedPath)) {
                return mappedPath;
            }
        }

        const stripped = urlPath.replace(/^\//, '').replace(/\.md$/, '');
        const mdxCandidate = path.join(docsDir, `${stripped}.mdx`);
        if (fs.existsSync(mdxCandidate)) return mdxCandidate;
        const mdCandidate = path.join(docsDir, `${stripped}.md`);
        if (fs.existsSync(mdCandidate)) return mdCandidate;
        return null;
    }

    return {
        name: 'markdown-source-plugin',

        async allContentLoaded({ allContent }) {
            Object.assign(
                permalinkToSource,
                buildPermalinkToSourceMap(allContent, baseUrl),
            );
        },

        // Provide theme components from the plugin (eliminates need for manual copying)
        getThemePath() {
            return path.resolve(__dirname, './theme');
        },

        // Dev-mode middleware: postBuild doesn't run during `docusaurus start`,
        // so without this the Copy/View as Markdown buttons hit the SPA fallback
        // (HTML shell + 404). Intercept `.md` requests and produce the same
        // cleaned output the production build would.
        configureWebpack(_config, isServer) {
            if (isServer) return {};
            return {
                devServer: {
                    setupMiddlewares: (middlewares, devServer) => {
                        devServer.app.get(/\.md$/, (req, res, next) => {
                            try {
                                const sourcePath = resolveSourcePath(req.path);
                                if (!sourcePath) return next();
                                const content = fs.readFileSync(sourcePath, 'utf8');
                                const relPath = path.relative(docsDir, sourcePath);
                                const cleaned = cleanMarkdownForDisplay(
                                    content,
                                    relPath,
                                    context.siteDir,
                                    docsDir
                                );
                                res.setHeader(
                                    'Content-Type',
                                    'text/markdown; charset=utf-8'
                                );
                                res.send(cleaned);
                            } catch (err) {
                                next(err);
                            }
                        });
                        return middlewares;
                    },
                },
            };
        },

        async postBuild({ outDir }) {
            const buildDir = outDir;

            console.log('[markdown-source-plugin] Copying markdown source files...');

            let copiedCount = 0;
            const writtenSources = new Set();

            for (const [permalink, relFile] of Object.entries(permalinkToSource)) {
                const sourcePath = path.join(docsDir, relFile);
                const destPath = path.join(
                    buildDir,
                    permalinkToDestRelative(permalink),
                );

                try {
                    if (!fs.existsSync(sourcePath)) {
                        console.warn(
                            `[markdown-source-plugin] Source not found for ${permalink}: ${relFile}`,
                        );
                        continue;
                    }

                    await writeCleanedMarkdownFile({
                        sourcePath,
                        relPath: relFile,
                        destPath,
                        siteDir: context.siteDir,
                        docsDir,
                    });
                    writtenSources.add(relFile);
                    copiedCount++;
                    console.log(
                        `  ✓ Processed: ${relFile} -> ${permalinkToDestRelative(permalink)}`,
                    );
                } catch (error) {
                    console.error(`  ✗ Failed to process ${relFile}:`, error.message);
                }
            }

            const mdFiles = findMarkdownFiles(docsDir);
            for (const mdFile of mdFiles) {
                if (writtenSources.has(mdFile)) {
                    continue;
                }

                const sourcePath = path.join(docsDir, mdFile);
                const destFile = mdFile.replace(/\.mdx$/, '.md');
                const destPath = path.join(buildDir, destFile);

                try {
                    await writeCleanedMarkdownFile({
                        sourcePath,
                        relPath: mdFile,
                        destPath,
                        siteDir: context.siteDir,
                        docsDir,
                    });
                    copiedCount++;
                    console.log(`  ✓ Processed: ${mdFile} -> ${destFile}`);
                } catch (error) {
                    console.error(`  ✗ Failed to process ${mdFile}:`, error.message);
                }
            }

            console.log(`[markdown-source-plugin] Successfully copied ${copiedCount} markdown files`);

            // Copy image directories
            console.log('[markdown-source-plugin] Copying image directories...');
            const imgDirCount = await copyImageDirectories(docsDir, buildDir);
            console.log(`[markdown-source-plugin] Successfully copied ${imgDirCount} image directories`);
        },
    };
};

module.exports.resolveImports = resolveImports;
module.exports.substituteVariables = substituteVariables;
module.exports.convertHtmlTablesToMarkdown = convertHtmlTablesToMarkdown;
module.exports.cleanMarkdownForDisplay = cleanMarkdownForDisplay;
module.exports.sourceToRelativePath = sourceToRelativePath;
module.exports.normalizePermalinkKey = normalizePermalinkKey;
module.exports.permalinkToDestRelative = permalinkToDestRelative;
module.exports.buildPermalinkToSourceMap = buildPermalinkToSourceMap;