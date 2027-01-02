/* eslint-disable @typescript-eslint/no-var-requires */
import "dotenv/config"
import path from "path"
import { fileURLToPath } from "url"
import { themes as prismThemes } from "prism-react-renderer"
const reverseSidebar = require("./src/utils/reverse-sidebar")
const excludeSidebarResults = require("./src/utils/exclude-sidebar-results")

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const gtagTrackingId = process.env.GTAG_TRACKING_ID

/** @type {import('@medusajs/docs').MedusaDocusaurusConfig} */
const config = {
  title: "Zerops",
  tagline: "Explore and learn how to use Zerops",
  url: process.env.URL || "http://localhost:3000",
  baseUrl: "/",
  trailingSlash: false,
  onBrokenLinks: "warn",
  onBrokenAnchors: "warn",
  onBrokenMarkdownLinks: "warn",
  favicon: "favicon.ico",
  organizationName: "zerops",
  projectName: "zerops/docs",
  headTags: [
    {
      tagName: "link",
      attributes: {
        rel: "preload",
        href: "/fonts/JetBrainsMono-Regular.woff2",
        as: "font",
        type: "font/woff2",
        crossorigin: "anonymous",
      },
    },
    // Agent/LLM discovery. There is no formal <link> relation for llms.txt --
    // the convention is the well-known /llms.txt path -- but advertising it in
    // <head> costs nothing and is picked up by some crawlers and dev tools.
    // Per-page markdown alternates are emitted by src/theme/DocItem/Layout.
    {
      tagName: "link",
      attributes: {
        rel: "alternate",
        type: "text/plain",
        href: "https://docs.zerops.io/llms.txt",
        title: "llms.txt",
      },
    },
    {
      tagName: "link",
      attributes: {
        rel: "alternate",
        type: "text/plain",
        href: "https://docs.zerops.io/llms-full.txt",
        title: "llms-full.txt",
      },
    },
    // Stage builds use the same zerops.yml setup as production, so data-domains limits tracking to the production hostname.
    {
      tagName: "script",
      attributes: {
        defer: "defer",
        src: "https://analytics.zerops.io/script.js",
        "data-website-id": "d5f29f14-0465-4c94-8d4d-773d457d1104",
        "data-domains": "docs.zerops.io",
      },
    },
  ],
  plugins: [
    './src/plugins/markdown-source',
    async function tailwindPlugin() {
      return {
        name: "docusaurus-tailwindcss",
        configurePostCss(postcssOptions) {
          // Appends TailwindCSS and AutoPrefixer.
          postcssOptions.plugins.push(require("tailwindcss"))
          postcssOptions.plugins.push(require("autoprefixer"))
          return postcssOptions
        },
      }
    },
    function webpackPlugin() {
      return {
        name: "custom-webpack-plugin",
        configureWebpack() {
          return {
            resolve: {
              alias: {
                "@docusaurus/theme-mermaid/client": path.resolve(
                  __dirname,
                  "src/mermaid/client.js"
                ),
              },
            },
            devServer: {
              client: {
                overlay: {
                  runtimeErrors: (error) => {
                    if (
                      error.message ===
                      "ResizeObserver loop completed with undelivered notifications."
                    ) {
                      return false
                    }
                    return true
                  },
                },
              },
            },
          }
        },
      }
    },
  ],
  themes: ["@docusaurus/theme-mermaid"],
  markdown: {
    mermaid: true,
  },
  themeConfig: {
    mermaid: {
      theme: {
        light: "base",
        dark: "base",
      },
      options: {},
    },
    image: "img/docs-meta.jpg",
    colorMode: {
      defaultMode: "light",
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },
    prism: {
      defaultLanguage: "ts",
      additionalLanguages: [
          "bash",          // For CLI commands
          "json",          // Already included
          "php",           // For PHP & Apache/nginx
          "yaml",          // For config files
          "sql",           // For PostgreSQL/MariaDB
          "nginx",         // For nginx configs
          "go",            // For Go code
          "java",          // For Java code
          "python",        // For Python code
          "rust",          // For Rust code
          "typescript",    // For Node.js/Deno
          "javascript",    // For Node.js/Bun
          "csharp",        // For .NET
          "elixir",        // For Elixir
          "ruby",          // Common in web development
          "toml",          // Common for Rust configs
          "properties",    // For various config files
          "groovy",        // For Java-related builds
          "hcl",           // For infrastructure configs
          "diff",          // For showing changes
          "scss",          // For static sites
          "css",           // For static sites
          "http",          // For API examples
      ],
      plugins: ["line-numbers", "show-language"],
      theme: {
        ...prismThemes.vsDark,
        plain: {
          ...prismThemes.vsDark.plain,
          backgroundColor: "#111827",
        },
      },
    },
    // The contents of a page go down to its settings (h4)
    tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 4 },
    navbar: {
      hideOnScroll: false,
      logo: {
        alt: "Zerops",
        src: "img/logo-icon.png",
        srcDark: "img/logo-icon-dark.png",
        width: 30,
        height: 26,
      },
      items: [
        { type: "custom-productTab", product: "mate", label: "Mate", to: "/mate/overview", position: "left" },
        { type: "custom-productTab", product: "cloud", label: "Cloud", to: "/cloud/overview", position: "left" },
        { type: "custom-productTab", product: "box", label: "Box", to: "/zbox/overview", position: "left" },
        { type: "custom-productTab", product: "blocks", label: "Building blocks", to: "/features/infrastructure", position: "left" },
        {
          type: "search",
          position: "right",
        },
      ],
    },
    footer: {
      copyright: `© ${new Date().getFullYear()} Zerops s.r.o.`,
    },
    socialLinks: [
      {
        type: "model",
        href: "https://docs.zerops.io/llms.txt",
      },
      {
        type: "discord",
        href: "https://discord.gg/zeropsio",
      },
      {
        type: "twitter",
        href: "https://twitter.com/zeropsio",
      },
      {
        type: "linkedin",
        href: "https://www.linkedin.com/company/zeropsio",
      },
      {
        type: "github",
        href: "https://github.com/zeropsio",
      },
    ],
    reportCodeLinkPrefix:
      "https://github.com/zeropsio/docs/issues/new?assignees=&labels=type%3A+docs&template=docs.yml&title=",
    footerFeedback: {
      event: "survey",
    },
    docs: {
      sidebar: {
        hideable: true,
      },
    },
    cloudinaryConfig: {
      cloudName: process.env.CLOUDINARY_CLOUD_NAME || "",
      flags: ["fl_lossy", "f_auto"],
      resize: {
        action: "pad",
        aspectRatio: "16:9",
      },
      roundCorners: 16,
    },
  },
  presets: [
    [
      "@docusaurus/preset-classic",
      {
        docs: {
          sidebarPath: require.resolve("./sidebars.js"),
          editUrl: "https://github.com/zeropsio/docs/tree/main/apps/docs",
          path: "content",
          routeBasePath: "/",
          remarkPlugins: [
            [require("@docusaurus/remark-plugin-npm2yarn"), { sync: true }],
          ],
          rehypePlugins: [
            require('./src/plugins/rehype-wrap-tables'),
            require('./src/plugins/rehype-link-rows'),
            require('./src/plugins/rehype-step-heads'),
            [require('./src/plugins/rehype-tie-sentences'), { within: ['z-home__work'] }],
          ],
          showLastUpdateTime: false,
          showLastUpdateAuthor: false,
          // breadcrumbs: false,
          async sidebarItemsGenerator({
            defaultSidebarItemsGenerator,
            ...args
          }) {
            const sidebarItems = await defaultSidebarItemsGenerator(args)
            return reverseSidebar(
              excludeSidebarResults(sidebarItems, args.item),
              args.item
            )
          },
        },
        blog: {
          showLastUpdateTime: false,
          showLastUpdateAuthor: false,
        },
        theme: {
          customCss: [
            require.resolve("./src/css/custom.css"),
            require.resolve("./src/css/zerops.css"),
            require.resolve("./src/css/menu.css"),
            require.resolve("./src/css/look.css"),
          ],
        },
        ...(gtagTrackingId
          ? {
              gtag: {
                trackingID: gtagTrackingId,
              },
            }
          : {}),
        sitemap: {
          filename: "sitemap-docs.xml",
        },
      },
    ],
  ],
  customFields: {
    meilisearchHost:
      process.env.MEILISEARCH_HOST || "https://docs-search.zerops.io",
    // The public key, for search only. Every visitor's browser gets it.
    meilisearchApiKey:
      process.env.MEILISEARCH_API_KEY ||
      "bfbc1c6fd31c47d525ce15f40af701d22b16a679baa99810c1a67a1f1d784731",
    meilisearchIndexUid: process.env.MEILISEARCH_INDEX_UID || "docs",
  },
}

module.exports = config
