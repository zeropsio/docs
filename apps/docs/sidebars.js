/**
 * Custom sidebar definitions:
 * - To declare a sidebar element as part of the homepage sidebar, add className: 'homepage-sidebar-item'
 * - To add an icon:
 *   - add the icon in www/docs/src/theme/Icon/<IconName>/index.ts as a React SVG element if it doesn't exist, where `<IconName>` is the camel case name of the icon
 *   - add the mapping to the icon in www/docs/src/theme/Icon/index.js
 *   - add in customProps sidebar_icon: 'icon-name'
 * - To add a group divider add in customProps sidebar_is_group_divider: true and set the label/value to the title that should appear in the divider.
 * - To add a back item, add in customProps:
 *   - sidebar_is_back_link: true
 *   - sidebar_icon: `back-arrow`
 * - To add a sidebar title, add in customProps sidebar_is_title: true
 * - To add a group headline, add in customProps sidebar_is_group_headline: true
 * - To add a coming soon link (with a badge), add in customProps sidebar_is_soon: true
 */

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
module.exports = {
  homepage: [
    {
      type: 'doc',
      id: 'homepage',
      label: 'Introduction',
      customProps: {
        sidebar_icon: 'book-open',
      },
      className: 'homepage-sidebar-item',
    },
    {
      type: 'category',
      label: 'Quickstart',
      link: {
        type: 'doc',
        id: 'quickstart/quickstart',
      },
      customProps: {
        sidebar_icon: 'rocket-launch',
      },
      className: 'homepage-sidebar-item',
      items: [
        {
          type: 'doc',
          id: 'quickstart/quickstart-going-further',
          label: 'Deploy Your First App',
        },
      ],
    },
    {
      type: 'ref',
      id: 'mate/overview',
      label: 'Zerops Mate',
      customProps: {
        sidebar_icon: 'chat-bubble-left-right',
      },
      className: 'homepage-sidebar-item',
    },
    {
      type: 'html',
      value: 'Features',
      customProps: {
        sidebar_is_group_divider: true,
      },
      className: 'homepage-sidebar-item',
    },
    {
      type: 'category',
      link: {
        type: 'doc',
        id: 'features/infrastructure',
      },
      label: 'Projects, Services & Containers',
      customProps: {
        sidebar_icon: 'server-stack',
      },
      className: 'homepage-sidebar-item',
      items: [
        {
          type: 'doc',
          id: 'features/container-vs-vm',
          label: 'Containers vs VMs',
          customProps: {
            exclude_from_doc_list: false,
          },
        },
      ],
    },
    {
      type: 'category',
      link: {
        type: 'doc',
        id: 'features/coding-agents',
      },
      label: 'Infrastructure for Coding Agents',
      customProps: {
        sidebar_icon: 'sparkles',
      },
      className: 'homepage-sidebar-item',
      items: [
        {
          type: 'doc',
          id: 'agents/overview',
          label: 'Working with Zerops as an AI Agent',
          customProps: {
            exclude_from_doc_list: false,
          },
        },
        {
          type: 'doc',
          id: 'agents/configuration',
          label: 'Configuration Reference',
          customProps: {
            exclude_from_doc_list: false,
          },
        },
        {
          type: 'doc',
          id: 'agents/managed-services',
          label: 'Managed Services Reference',
          customProps: {
            exclude_from_doc_list: false,
          },
        },
        {
          type: 'doc',
          id: 'agents/choose-database',
          label: 'Choose a Database',
          customProps: {
            exclude_from_doc_list: false,
          },
        },
        {
          type: 'doc',
          id: 'agents/choose-cache',
          label: 'Choose a Cache',
          customProps: {
            exclude_from_doc_list: false,
          },
        },
        {
          type: 'doc',
          id: 'agents/choose-queue',
          label: 'Choose a Message Queue',
          customProps: {
            exclude_from_doc_list: false,
          },
        },
        {
          type: 'doc',
          id: 'agents/choose-search',
          label: 'Choose a Search Engine',
          customProps: {
            exclude_from_doc_list: false,
          },
        },
        {
          type: 'doc',
          id: 'agents/choose-runtime-base',
          label: 'Choose a Runtime Base',
          customProps: {
            exclude_from_doc_list: false,
          },
        },
        {
          type: 'doc',
          id: 'agents/production-checklist',
          label: 'Production Checklist',
          customProps: {
            exclude_from_doc_list: false,
          },
        },
      ],
    },
    {
      type: 'category',
      link: {
        type: 'doc',
        id: 'features/pipeline',
      },
      label: 'Prepare, Build, Deploy Pipeline',
      customProps: {
        sidebar_icon: 'circle-stack',
      },
      className: 'homepage-sidebar-item',
      items: [
        {
          type: 'doc',
          id: 'features/build-cache',
          label: 'Build Cache',
          customProps: {
            exclude_from_doc_list: false,
          },
        },
        {
          type: 'doc',
          id: 'features/debug-mode',
          label: 'Debug Mode',
          customProps: {
            exclude_from_doc_list: false,
          },
        },
      ],
    },
    {
      type: 'doc',
      id: 'features/scaling',
      label: 'Automatic Scaling & High Availability',
      customProps: {
        sidebar_icon: 'adjustments',
      },
      className: 'homepage-sidebar-item',
    },
    {
      type: 'doc',
      id: 'features/access',
      label: 'Access & Networking',
      customProps: {
        sidebar_icon: 'globe-europe',
      },
      className: 'homepage-sidebar-item',
    },
    {
      type: 'doc',
      id: 'features/local-remote-development',
      label: 'Local & Remote Development',
      customProps: {
        sidebar_icon: 'computer-desktop',
      },
      className: 'homepage-sidebar-item',
    },
    {
      type: 'doc',
      id: 'features/rbac',
      label: 'Roles & Permissions',
      customProps: {
        sidebar_icon: 'users',
      },
      className: 'homepage-sidebar-item',
    },
    {
      type: 'doc',
      id: 'features/account-security',
      label: 'Account & Security',
      customProps: {
        sidebar_icon: 'key',
      },
      className: 'homepage-sidebar-item',
    },
    {
      type: 'doc',
      id: 'features/env-variables',
      label: 'Environment Variables',
      customProps: {
        sidebar_icon: 'tools',
      },
      className: 'homepage-sidebar-item',
    },
    {
      type: 'doc',
      id: 'features/backup',
      label: 'Backup',
      customProps: {
        sidebar_icon: 'archive-box',
      },
      className: 'homepage-sidebar-item',
    },
    {
      type: 'doc',
      id: 'features/cdn',
      label: 'CDN',
      customProps: {
        sidebar_icon: 'cdn',
      },
      className: 'homepage-sidebar-item',
    },
    //    {
    //      type: 'html',
    //      value: 'Perfectly suited for',
    //      customProps: {
    //        sidebar_is_group_divider: true,
    //      },
    //      className: 'homepage-sidebar-item',
    //    },
    //    {
    //      type: 'ref',
    //      id: 'frameworks/laravel',
    //      label: 'Laravel',
    //      customProps: {
    //        sidebar_icon: 'laravel',
    //      },
    //      className: 'homepage-sidebar-item  service-sidebar-item',
    //    },
    {
      type: 'html',
      value: 'All Supported Services',
      customProps: {
        sidebar_is_group_divider: true,
      },
      className: 'homepage-sidebar-item',
    },
    {
      type: 'category',
      label: 'Runtimes & Web Servers',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'ref',
          id: 'nodejs/overview',
          label: 'Node.js',
          customProps: {
            sidebar_icon: 'nodejs',
          },
          className: 'homepage-sidebar-item  service-sidebar-item',
        },
        {
          type: 'ref',
          id: 'php/overview',
          label: 'PHP',
          customProps: {
            sidebar_icon: 'php',
          },
          className: 'homepage-sidebar-item  service-sidebar-item',
        },
        {
          type: 'ref',
          id: 'python/overview',
          label: 'Python',
          customProps: {
            sidebar_icon: 'python',
          },
          className: 'homepage-sidebar-item  service-sidebar-item',
        },
        {
          type: 'ref',
          id: 'go/overview',
          label: 'Go',
          customProps: {
            sidebar_icon: 'go',
          },
          className: 'homepage-sidebar-item  service-sidebar-item',
        },
        {
          type: 'ref',
          id: 'dotnet/overview',
          label: '.NET',
          customProps: {
            sidebar_icon: 'dotnet',
          },
          className: 'homepage-sidebar-item  service-sidebar-item',
        },
        {
          type: 'ref',
          id: 'rust/overview',
          label: 'Rust',
          customProps: {
            sidebar_icon: 'rust',
          },
          className: 'homepage-sidebar-item  service-sidebar-item',
        },
        {
          type: 'ref',
          id: 'java/overview',
          label: 'Java',
          customProps: {
            sidebar_icon: 'java',
          },
          className: 'homepage-sidebar-item  service-sidebar-item',
        },
        {
          type: 'ref',
          id: 'deno/overview',
          label: 'Deno',
          customProps: {
            sidebar_icon: 'deno',
          },
          className: 'homepage-sidebar-item  service-sidebar-item',
        },
        {
          type: 'ref',
          id: 'bun/overview',
          label: 'Bun',
          customProps: {
            sidebar_icon: 'bun',
          },
          className: 'homepage-sidebar-item  service-sidebar-item',
        },
        {
          type: 'ref',
          id: 'elixir/overview',
          label: 'Elixir',
          customProps: {
            sidebar_icon: 'elixir',
          },
          className: 'homepage-sidebar-item  service-sidebar-item',
        },
        {
          type: 'ref',
          id: 'gleam/overview',
          label: 'Gleam',
          customProps: {
            sidebar_icon: 'gleam',
          },
          className: 'homepage-sidebar-item  service-sidebar-item',
        },
        {
          type: 'ref',
          id: 'ruby/overview',
          label: 'Ruby',
          customProps: {
            sidebar_icon: 'ruby',
          },
          className: 'homepage-sidebar-item  service-sidebar-item',
        },
        {
          type: 'ref',
          id: 'nginx/overview',
          label: 'Nginx static',
          customProps: {
            sidebar_icon: 'nginx',
          },
          className: 'homepage-sidebar-item  service-sidebar-item',
        },
        {
          type: 'ref',
          id: 'static/overview',
          label: 'Static',
          customProps: {
            sidebar_icon: 'computer-desktop',
          },
          className: 'homepage-sidebar-item  service-sidebar-item',
        },
      ],
    },
    {
      type: 'category',
      label: 'Linux Containers & VMs',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'ref',
          id: 'ubuntu/overview',
          label: 'Ubuntu',
          customProps: {
            sidebar_icon: 'ubuntu',
          },
          className: 'homepage-sidebar-item  service-sidebar-item',
        },
        {
          type: 'ref',
          id: 'alpine/overview',
          label: 'Alpine',
          customProps: {
            sidebar_icon: 'alpine',
          },
          className: 'homepage-sidebar-item  service-sidebar-item',
        },
        {
          type: 'ref',
          id: 'docker/overview',
          label: 'Docker',
          customProps: {
            sidebar_icon: 'docker',
          },
          className: 'homepage-sidebar-item  service-sidebar-item',
        },
        {
          type: 'ref',
          id: 'swarm/overview',
          label: 'Swarm',
          customProps: {
            sidebar_icon: 'servers-connected',
          },
          className: 'homepage-sidebar-item  service-sidebar-item',
        },
        {
          type: 'ref',
          id: 'zbox/overview',
          label: 'Box Workspace',
          customProps: {
            sidebar_icon: 'zerops-box',
          },
          className: 'homepage-sidebar-item  service-sidebar-item',
        },
      ],
    },
    {
      type: 'category',
      label: 'Databases, Search Engines & Message Brokers',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'ref',
          id: 'postgresql/overview',
          label: 'PostgreSQL',
          customProps: {
            sidebar_icon: 'postgresql',
          },
          className: 'homepage-sidebar-item  service-sidebar-item',
        },
        {
          type: 'ref',
          id: 'mariadb/overview',
          label: 'MariaDB (MySQL)',
          customProps: {
            sidebar_icon: 'mariadb',
          },
          className: 'homepage-sidebar-item  service-sidebar-item',
        },
        {
          type: 'ref',
          id: 'valkey/overview',
          label: 'Valkey (Redis)',
          customProps: {
            sidebar_icon: 'valkey',
          },
          className: 'homepage-sidebar-item  service-sidebar-item',
        },
        {
          type: 'ref',
          id: 'elasticsearch/overview',
          label: 'Elasticsearch',
          customProps: {
            sidebar_icon: 'elasticsearch',
          },
          className: 'homepage-sidebar-item  service-sidebar-item',
        },
        {
          type: 'ref',
          id: 'typesense/overview',
          label: 'Typesense',
          customProps: {
            sidebar_icon: 'typesense',
          },
          className: 'homepage-sidebar-item  service-sidebar-item',
        },
        {
          type: 'ref',
          id: 'meilisearch/overview',
          label: 'Meilisearch',
          customProps: {
            sidebar_icon: 'meilisearch',
          },
          className: 'homepage-sidebar-item  service-sidebar-item',
        },
        {
          type: 'ref',
          id: 'qdrant/overview',
          label: 'Qdrant',
          customProps: {
            sidebar_icon: 'qdrant',
          },
          className: 'homepage-sidebar-item  service-sidebar-item',
        },
        {
          type: 'ref',
          id: 'nats/overview',
          label: 'NATS',
          customProps: {
            sidebar_icon: 'nats',
          },
          className: 'homepage-sidebar-item  service-sidebar-item',
        },
        {
          type: 'ref',
          id: 'kafka/overview',
          label: 'Kafka',
          customProps: {
            sidebar_icon: 'kafka',
          },
          className: 'homepage-sidebar-item  service-sidebar-item',
        },
        {
          type: 'ref',
          id: 'clickhouse/overview',
          label: 'Clickhouse',
          customProps: {
            sidebar_icon: 'clickhouse',
          },
          className: 'homepage-sidebar-item  service-sidebar-item',
        },
      ],
    },
    {
      type: 'category',
      label: 'Storages',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'ref',
          id: 'storage/overview',
          label: 'Storage overview',
          customProps: {
            sidebar_icon: 'archive-box',
          },
          className: 'homepage-sidebar-item  service-sidebar-item',
        },
        {
          type: 'ref',
          id: 'object-storage/overview',
          label: 'Object Storage',
          customProps: {
            sidebar_icon: 'cube-solid',
          },
          className: 'homepage-sidebar-item  service-sidebar-item',
        },
        {
          type: 'ref',
          id: 'local-storage/overview',
          label: 'Local Storage',
          customProps: {
            sidebar_icon: 'circle-stack',
          },
          className: 'homepage-sidebar-item  service-sidebar-item',
        },
        {
          type: 'ref',
          id: 'seaweedfs/overview',
          label: 'SeaweedFS',
          customProps: {
            sidebar_icon: 'seaweedfs',
          },
          className: 'homepage-sidebar-item  service-sidebar-item',
        },
      ],
    },
    {
      type: 'html',
      value: 'Zerops.yaml',
      customProps: {
        sidebar_is_group_divider: true,
      },
      className: 'homepage-sidebar-item',
    },
    {
      type: 'doc',
      id: 'zerops-yaml/specification',
      label: 'Specification',
      customProps: {
        sidebar_icon: 'document-text',
      },
      className: 'homepage-sidebar-item',
    },
    {
      type: 'doc',
      id: 'zerops-yaml/base-list',
      label: 'Base List',
      customProps: {
        sidebar_icon: 'swatch',
      },
      className: 'homepage-sidebar-item',
    },
    {
      type: 'doc',
      id: 'zerops-yaml/cron',
      label: 'Cron',
      customProps: {
        sidebar_icon: 'arrow-path',
      },
      className: 'homepage-sidebar-item',
    },
    {
      type: 'html',
      value: 'References',
      customProps: {
        sidebar_is_group_divider: true,
      },
      className: 'homepage-sidebar-item',
    },
    {
      type: 'category',
      label: 'Command Line Tools',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'category',
          label: 'zCLI',
          link: {
            type: 'doc',
            id: 'references/cli',
          },
          customProps: {
            sidebar_icon: 'window',
          },
          className: 'homepage-sidebar-item',
          items: [
            {
              type: 'doc',
              id: 'references/zcli/configuration',
              label: 'Configuration',
              customProps: {
                exclude_from_doc_list: false,
              },
            },
            {
              type: 'doc',
              id: 'references/zcli/commands',
              label: 'Commands',
              customProps: {
                exclude_from_doc_list: false,
              },
            },
          ],
        },
        {
          type: 'doc',
          label: 'zsc',
          id: 'references/zsc',
          customProps: {
            sidebar_icon: 'command-line',
          },
          className: 'homepage-sidebar-item',
        },
      ],
    },
    {
      type: 'category',
      label: 'Zerops Control Plane MCP',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'zcp/overview',
          label: 'Overview',
          customProps: {
            sidebar_icon: 'sparkles',
          },
          className: 'homepage-sidebar-item',
        },
        {
          type: 'doc',
          id: 'zcp/quickstart',
          label: 'Quickstart',
          customProps: {
            sidebar_icon: 'rocket-launch',
          },
          className: 'homepage-sidebar-item',
        },
        {
          type: 'doc',
          id: 'zcp/concept/how-it-works',
          label: 'How it works',
          customProps: {
            sidebar_icon: 'cog-six-tooth',
          },
          className: 'homepage-sidebar-item',
        },
        {
          type: 'category',
          label: 'Remote or local setup',
          collapsed: true,
          link: {
            type: 'doc',
            id: 'zcp/setup/choose-workspace',
          },
          customProps: {
            sidebar_icon: 'computer-desktop',
          },
          className: 'homepage-sidebar-item',
          items: [
            {
              type: 'doc',
              id: 'zcp/setup/hosted-workspace',
              label: 'What remote workspace gives you',
            },
            {
              type: 'doc',
              id: 'zcp/setup/local-agent-bridge',
              label: 'Run locally',
            },
          ],
        },
        {
          type: 'category',
          label: 'Build and ship',
          collapsed: true,
          link: {
            type: 'doc',
            id: 'zcp/workflows/build-with-zcp',
          },
          customProps: {
            sidebar_icon: 'circle-stack',
          },
          className: 'homepage-sidebar-item',
          items: [
            {
              type: 'doc',
              id: 'zcp/workflows/package-running-service',
              label: 'Package a running service',
            },
            {
              type: 'doc',
              id: 'zcp/workflows/promote-to-production',
              label: 'Promote to production',
            },
          ],
        },
        {
          type: 'category',
          label: 'Security',
          collapsed: true,
          link: {
            type: 'doc',
            id: 'zcp/security/trust-model',
          },
          customProps: {
            sidebar_icon: 'users',
          },
          className: 'homepage-sidebar-item',
          items: [
            {
              type: 'doc',
              id: 'zcp/security/tokens-and-project-access',
              label: 'Tokens and credentials',
            },
            {
              type: 'doc',
              id: 'zcp/security/production-policy',
              label: 'Production boundary',
            },
          ],
        },
        {
          type: 'category',
          label: 'Reference',
          collapsed: true,
          link: {
            type: 'doc',
            id: 'zcp/reference/index',
          },
          customProps: {
            sidebar_icon: 'command-line',
          },
          className: 'homepage-sidebar-item',
          items: [
            {
              type: 'doc',
              id: 'zcp/reference/agent-workflow',
              label: 'Workflows in depth',
            },
            {
              type: 'doc',
              id: 'zcp/reference/mcp-operations',
              label: 'MCP tools',
            },
            {
              type: 'doc',
              id: 'zcp/reference/troubleshooting',
              label: 'Troubleshooting',
            },
            {
              type: 'doc',
              id: 'zcp/glossary',
              label: 'Glossary',
            },
          ],
        },
      ],
    },
    {
      type: 'category',
      label: 'Networking',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'references/networking/public-access',
          label: 'Public Access',
          customProps: {
            sidebar_icon: 'globe-europe',
          },
          className: 'homepage-sidebar-item',
        },
        {
          type: 'doc',
          id: 'references/networking/internal-access',
          label: 'Internal Access',
          customProps: {
            sidebar_icon: 'internal-access',
          },
          className: 'homepage-sidebar-item',
        },
        {
          type: 'doc',
          id: 'references/networking/dns',
          label: 'DNS and Proxy',
          customProps: {
            sidebar_icon: 'dns',
          },
          className: 'homepage-sidebar-item',
        },
        {
          type: 'doc',
          id: 'references/networking/cloudflare',
          label: 'Cloudflare',
          customProps: {
            sidebar_icon: 'cloudflare',
          },
          className: 'homepage-sidebar-item',
        },
        {
          type: 'doc',
          id: 'references/networking/vpn',
          label: 'VPN',
          customProps: {
            sidebar_icon: 'vpn',
          },
          className: 'homepage-sidebar-item',
        },
        {
          type: 'doc',
          id: 'references/networking/ssh',
          label: 'SSH',
          customProps: {
            sidebar_icon: 'command-line-solid',
          },
          className: 'homepage-sidebar-item',
        },
        {
          type: 'doc',
          id: 'references/networking/l7-balancer-config',
          label: 'L7 Balancer',
          customProps: {
            sidebar_icon: 'balancer',
          },
          className: 'homepage-sidebar-item',
        },
        {
          type: 'doc',
          id: 'references/networking/firewall',
          label: 'Firewall',
          customProps: {
            sidebar_icon: 'firewall',
          },
          className: 'homepage-sidebar-item',
        },
        {
          type: 'doc',
          id: 'references/networking/zerops-ca',
          label: 'Zerops CA',
          customProps: {
            sidebar_icon: 'key',
          },
          className: 'homepage-sidebar-item',
        },
      ],
    },
    {
      type: 'category',
      label: 'Deployment & Integration',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'category',
          label: 'Import & Export File',
          link: {
            type: 'doc',
            id: 'references/import',
          },
          customProps: {
            sidebar_icon: 'cloud-arrow-up',
          },
          className: 'homepage-sidebar-item',
          items: [
            {
              type: 'doc',
              id: 'references/import-yaml/pre-processor',
              label: 'Yaml Preprocessing',
              customProps: {
                exclude_from_doc_list: false,
              },
            },
            {
              type: 'doc',
              id: 'references/import-yaml/type-list',
              label: 'Service Types',
              customProps: {
                exclude_from_doc_list: false,
              },
            },
          ],
        },
        {
          type: 'doc',
          id: 'references/github-integration',
          label: 'Github Integration',
          customProps: {
            sidebar_icon: 'github',
          },
          className: 'homepage-sidebar-item',
        },
        {
          type: 'doc',
          id: 'references/gitlab-integration',
          label: 'Gitlab Integration',
          customProps: {
            sidebar_icon: 'gitlab',
          },
          className: 'homepage-sidebar-item',
        },
        {
          type: 'doc',
          id: 'references/terraform',
          label: 'Terraform / OpenTofu',
          customProps: {
            sidebar_icon: 'terraform',
          },
          className: 'homepage-sidebar-item',
        },
        {
          type: 'doc',
          id: 'references/alchemy',
          label: 'Alchemy',
          customProps: {
            sidebar_icon: 'alchemy',
          },
          className: 'homepage-sidebar-item',
        },
        {
          type: 'doc',
          id: 'references/pulumi',
          label: 'Pulumi',
          customProps: {
            sidebar_icon: 'pulumi',
          },
          className: 'homepage-sidebar-item',
        },
        {
          type: 'doc',
          id: 'references/api',
          label: 'API',
          customProps: {
            sidebar_icon: 'curly-braces',
          },
          className: 'homepage-sidebar-item',
        },
        {
          type: 'doc',
          id: 'references/smtp',
          label: 'SMTP',
          customProps: {
            sidebar_icon: 'envelope',
          },
          className: 'homepage-sidebar-item',
        },
      ],
    },
    {
      type: 'category',
      label: 'Observability',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'references/logging',
          label: 'Logs',
          customProps: {
            sidebar_icon: 'list-bullet',
          },
          className: 'homepage-sidebar-item',
        },
        {
          type: 'doc',
          id: 'references/log-forwarding',
          label: 'Log Forwarding',
          customProps: {
            sidebar_icon: 'arrow-right-on-rectangle',
          },
          className: 'homepage-sidebar-item',
        },
        {
          type: 'doc',
          id: 'references/metrics',
          label: 'Metrics & Tracing',
          customProps: {
            sidebar_icon: 'chart-bar',
          },
          className: 'homepage-sidebar-item',
        },
      ],
    },
    {
      type: 'html',
      value: 'Pricing & Billing',
      customProps: {
        sidebar_is_group_divider: true,
      },
      className: 'homepage-sidebar-item',
    },
    {
      type: 'doc',
      id: 'billing/pricing',
      label: 'Pricing',
      customProps: {
        sidebar_icon: 'currency-dollar',
      },
      className: 'homepage-sidebar-item',
    },
    {
      type: 'doc',
      id: 'billing/overview',
      label: 'Billing',
      customProps: {
        sidebar_icon: 'receipt-percent',
      },
      className: 'homepage-sidebar-item',
    },
    {
      type: 'html',
      value: 'Help',
      customProps: {
        sidebar_is_group_divider: true,
      },
      className: 'homepage-sidebar-item',
    },
    {
      type: 'doc',
      id: 'help/faq',
      label: 'FAQ',
      customProps: {
        sidebar_icon: 'question-mark',
      },
      className: 'homepage-sidebar-item',
    },
    {
      type: 'doc',
      id: 'help/troubleshooting',
      label: 'Troubleshooting',
      customProps: {
        sidebar_icon: 'tools',
      },
      className: 'homepage-sidebar-item',
    },
    {
      type: 'doc',
      id: 'help/maintenance',
      label: 'Maintenance & Availability',
      customProps: {
        sidebar_icon: 'cloudok',
      },
      className: 'homepage-sidebar-item',
    },
    {
      type: 'doc',
      id: 'help/contacts',
      label: 'Contacts',
      customProps: {
        sidebar_icon: 'chat-bubble-left-right',
      },
      className: 'homepage-sidebar-item',
    },
    {
      type: 'html',
      value: 'Company',
      customProps: {
        sidebar_is_group_divider: true,
      },
      className: 'homepage-sidebar-item',
    },
    {
      type: 'doc',
      id: 'company/about',
      label: 'About',
      customProps: {
        sidebar_icon: 'information-circle',
      },
      className: 'homepage-sidebar-item',
    },
    {
      type: 'doc',
      id: 'company/branding',
      label: 'Branding',
      customProps: {
        sidebar_icon: 'tag',
      },
      className: 'homepage-sidebar-item',
    },
  ],
  nodejs: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'nodejs/overview',
      label: 'Node.js',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'nodejs',
      },
    },
    {
      type: 'category',
      label: 'Management',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'nodejs/how-to/create',
          label: 'Create Node.js service',
        },
        {
          type: 'doc',
          id: 'nodejs/how-to/upgrade',
          label: 'Upgrade Node.js service',
        },
        {
          type: 'doc',
          id: 'nodejs/how-to/controls',
          label: 'Stop, start & delete Node.js runtime service',
        },
      ],
    },
    {
      type: 'category',
      label: 'Configuration & Environment',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'nodejs/how-to/env-variables',
          label: 'Manage environment variables',
        },
        {
          type: 'doc',
          id: 'nodejs/how-to/customize-runtime',
          label: 'Customize Node.js runtime',
        },
        {
          type: 'doc',
          id: 'nodejs/how-to/scaling',
          label: 'Scale Node.js runtime service',
        },
      ],
    },
    {
      type: 'category',
      label: 'Build & Deployment',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'nodejs/how-to/build-pipeline',
          label: 'Configure build & deploy pipeline',
        },
        {
          type: 'doc',
          id: 'nodejs/how-to/trigger-pipeline',
          label: 'Trigger build pipeline',
        },
        {
          type: 'doc',
          id: 'nodejs/how-to/build-process',
          label: 'Build process',
        },
        {
          type: 'doc',
          id: 'nodejs/how-to/deploy-process',
          label: 'Deploy process',
        },
      ],
    },
    {
      type: 'category',
      label: 'Maintenance & Monitoring',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'nodejs/how-to/logs',
          label: 'Setup & access logs',
        },
        {
          type: 'doc',
          id: 'nodejs/how-to/filebrowser',
          label: 'Browse container files',
        },
      ],
    },
    {
      type: 'doc',
      id: 'nodejs/faq',
      label: 'FAQ',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'chat-bubble-left-right',
      },
    },
  ],
  php: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'php/overview',
      label: 'PHP',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'php',
      },
    },
    {
      type: 'category',
      label: 'Management',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'php/how-to/create',
          label: 'Create PHP service',
        },
        {
          type: 'doc',
          id: 'php/how-to/upgrade',
          label: 'Upgrade PHP service',
        },
        {
          type: 'doc',
          id: 'php/how-to/controls',
          label: 'Stop, start & delete PHP runtime service',
        },
      ],
    },
    {
      type: 'category',
      label: 'Configuration & Environment',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'php/how-to/env-variables',
          label: 'Manage environment variables',
        },
        {
          type: 'doc',
          id: 'php/how-to/customize-runtime',
          label: 'Customize PHP runtime',
        },
        {
          type: 'doc',
          id: 'php/how-to/customize-web-server',
          label: 'Customize web server',
        },
        {
          type: 'doc',
          id: 'php/how-to/scaling',
          label: 'Scale PHP runtime service',
        },
      ],
    },
    {
      type: 'category',
      label: 'Build & Deployment',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'php/how-to/build-pipeline',
          label: 'Configure build & deploy pipeline',
        },
        {
          type: 'doc',
          id: 'php/how-to/trigger-pipeline',
          label: 'Trigger build pipeline',
        },
        {
          type: 'doc',
          id: 'php/how-to/build-process',
          label: 'Build process',
        },
        {
          type: 'doc',
          id: 'php/how-to/deploy-process',
          label: 'Deploy process',
        },
      ],
    },
    {
      type: 'category',
      label: 'Maintenance & Monitoring',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'php/how-to/logs',
          label: 'Setup & access logs',
        },
        {
          type: 'doc',
          id: 'php/how-to/filebrowser',
          label: 'Browse container files',
        },
      ],
    },
  ],
  python: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'python/overview',
      label: 'Python',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'python',
      },
    },
    {
      type: 'category',
      label: 'Management',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'python/how-to/create',
          label: 'Create Python service',
        },
        {
          type: 'doc',
          id: 'python/how-to/upgrade',
          label: 'Upgrade Python service',
        },
        {
          type: 'doc',
          id: 'python/how-to/controls',
          label: 'Stop, start & delete Python runtime service',
        },
      ],
    },
    {
      type: 'category',
      label: 'Configuration & Environment',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'python/how-to/env-variables',
          label: 'Manage environment variables',
        },
        {
          type: 'doc',
          id: 'python/how-to/customize-runtime',
          label: 'Customize Python runtime',
        },
        {
          type: 'doc',
          id: 'python/how-to/scaling',
          label: 'Scale Python runtime service',
        },
      ],
    },
    {
      type: 'category',
      label: 'Build & Deployment',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'python/how-to/build-pipeline',
          label: 'Configure build & deploy pipeline',
        },
        {
          type: 'doc',
          id: 'python/how-to/trigger-pipeline',
          label: 'Trigger build pipeline',
        },
        {
          type: 'doc',
          id: 'python/how-to/build-process',
          label: 'Build process',
        },
        {
          type: 'doc',
          id: 'python/how-to/deploy-process',
          label: 'Deploy process',
        },
      ],
    },
    {
      type: 'category',
      label: 'Maintenance & Monitoring',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'python/how-to/logs',
          label: 'Setup & access logs',
        },
        {
          type: 'doc',
          id: 'python/how-to/filebrowser',
          label: 'Browse container files',
        },
      ],
    },
  ],
  go: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'go/overview',
      label: 'Go',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'go',
      },
    },
    {
      type: 'category',
      label: 'Management',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'go/how-to/create',
          label: 'Create Go service',
        },
        {
          type: 'doc',
          id: 'go/how-to/upgrade',
          label: 'Upgrade Go service',
        },
        {
          type: 'doc',
          id: 'go/how-to/controls',
          label: 'Stop, start & delete Go runtime service',
        },
      ],
    },
    {
      type: 'category',
      label: 'Configuration & Environment',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'go/how-to/env-variables',
          label: 'Manage environment variables',
        },
        {
          type: 'doc',
          id: 'go/how-to/customize-runtime',
          label: 'Customize Go runtime',
        },
        {
          type: 'doc',
          id: 'go/how-to/scaling',
          label: 'Scale Go runtime service',
        },
      ],
    },
    {
      type: 'category',
      label: 'Build & Deployment',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'go/how-to/build-pipeline',
          label: 'Configure build & deploy pipeline',
        },
        {
          type: 'doc',
          id: 'go/how-to/trigger-pipeline',
          label: 'Trigger build pipeline',
        },
        {
          type: 'doc',
          id: 'go/how-to/build-process',
          label: 'Build process',
        },
        {
          type: 'doc',
          id: 'go/how-to/deploy-process',
          label: 'Deploy process',
        },
      ],
    },
    {
      type: 'category',
      label: 'Maintenance & Monitoring',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'go/how-to/logs',
          label: 'Setup & access logs',
        },
        {
          type: 'doc',
          id: 'go/how-to/filebrowser',
          label: 'Browse container files',
        },
      ],
    },
  ],
  rust: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'rust/overview',
      label: 'Rust',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'rust',
      },
    },
    {
      type: 'category',
      label: 'Management',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'rust/how-to/create',
          label: 'Create Rust service',
        },
        {
          type: 'doc',
          id: 'rust/how-to/upgrade',
          label: 'Upgrade Rust service',
        },
        {
          type: 'doc',
          id: 'rust/how-to/controls',
          label: 'Stop, start & delete Rust runtime service',
        },
      ],
    },
    {
      type: 'category',
      label: 'Configuration & Environment',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'rust/how-to/env-variables',
          label: 'Manage environment variables',
        },
        {
          type: 'doc',
          id: 'rust/how-to/customize-runtime',
          label: 'Customize Rust runtime',
        },
        {
          type: 'doc',
          id: 'rust/how-to/scaling',
          label: 'Scale Rust runtime service',
        },
      ],
    },
    {
      type: 'category',
      label: 'Build & Deployment',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'rust/how-to/build-pipeline',
          label: 'Configure build & deploy pipeline',
        },
        {
          type: 'doc',
          id: 'rust/how-to/trigger-pipeline',
          label: 'Trigger build pipeline',
        },
        {
          type: 'doc',
          id: 'rust/how-to/build-process',
          label: 'Build process',
        },
        {
          type: 'doc',
          id: 'rust/how-to/deploy-process',
          label: 'Deploy process',
        },
      ],
    },
    {
      type: 'category',
      label: 'Maintenance & Monitoring',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'rust/how-to/logs',
          label: 'Setup & access logs',
        },
        {
          type: 'doc',
          id: 'rust/how-to/filebrowser',
          label: 'Browse container files',
        },
      ],
    },
  ],
  dotnet: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'dotnet/overview',
      label: '.NET',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'dotnet',
      },
    },
    {
      type: 'category',
      label: 'Management',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'dotnet/how-to/create',
          label: 'Create .NET service',
        },
        {
          type: 'doc',
          id: 'dotnet/how-to/upgrade',
          label: 'Upgrade .NET service',
        },
        {
          type: 'doc',
          id: 'dotnet/how-to/controls',
          label: 'Stop, start & delete .NET runtime service',
        },
      ],
    },
    {
      type: 'category',
      label: 'Configuration & Environment',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'dotnet/how-to/env-variables',
          label: 'Manage environment variables',
        },
        {
          type: 'doc',
          id: 'dotnet/how-to/customize-runtime',
          label: 'Customize .NET runtime',
        },
        {
          type: 'doc',
          id: 'dotnet/how-to/scaling',
          label: 'Scale .NET runtime service',
        },
      ],
    },
    {
      type: 'category',
      label: 'Build & Deployment',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'dotnet/how-to/build-pipeline',
          label: 'Configure build & deploy pipeline',
        },
        {
          type: 'doc',
          id: 'dotnet/how-to/trigger-pipeline',
          label: 'Trigger build pipeline',
        },
        {
          type: 'doc',
          id: 'dotnet/how-to/build-process',
          label: 'Build process',
        },
        {
          type: 'doc',
          id: 'dotnet/how-to/deploy-process',
          label: 'Deploy process',
        },
      ],
    },
    {
      type: 'category',
      label: 'Maintenance & Monitoring',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'dotnet/how-to/logs',
          label: 'Setup & access logs',
        },
        {
          type: 'doc',
          id: 'dotnet/how-to/filebrowser',
          label: 'Browse container files',
        },
      ],
    },
  ],
  java: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'java/overview',
      label: 'Java',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'java',
      },
    },
    {
      type: 'category',
      label: 'Management',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'java/how-to/create',
          label: 'Create Java service',
        },
        {
          type: 'doc',
          id: 'java/how-to/upgrade',
          label: 'Upgrade Java service',
        },
        {
          type: 'doc',
          id: 'java/how-to/controls',
          label: 'Stop, start & delete Java runtime service',
        },
      ],
    },
    {
      type: 'category',
      label: 'Configuration & Environment',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'java/how-to/env-variables',
          label: 'Manage environment variables',
        },
        {
          type: 'doc',
          id: 'java/how-to/customize-runtime',
          label: 'Customize Java runtime',
        },
        {
          type: 'doc',
          id: 'java/how-to/scaling',
          label: 'Scale Java runtime service',
        },
      ],
    },
    {
      type: 'category',
      label: 'Build & Deployment',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'java/how-to/build-pipeline',
          label: 'Configure build & deploy pipeline',
        },
        {
          type: 'doc',
          id: 'java/how-to/trigger-pipeline',
          label: 'Trigger build pipeline',
        },
        {
          type: 'doc',
          id: 'java/how-to/build-process',
          label: 'Build process',
        },
        {
          type: 'doc',
          id: 'java/how-to/deploy-process',
          label: 'Deploy process',
        },
      ],
    },
    {
      type: 'category',
      label: 'Maintenance & Monitoring',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'java/how-to/logs',
          label: 'Setup & access logs',
        },
        {
          type: 'doc',
          id: 'java/how-to/filebrowser',
          label: 'Browse container files',
        },
      ],
    },
  ],
  nginx: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'nginx/overview',
      label: 'Nginx Static',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'nginx',
      },
    },
    {
      type: 'category',
      label: 'Management',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'nginx/how-to/create',
          label: 'Create Nginx static service',
        },
        {
          type: 'doc',
          id: 'nginx/how-to/upgrade',
          label: 'Upgrade Nginx service',
        },
        {
          type: 'doc',
          id: 'nginx/how-to/controls',
          label: 'Stop, start & delete Nginx static service',
        },
      ],
    },
    {
      type: 'category',
      label: 'Configuration & Environment',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'nginx/how-to/env-variables',
          label: 'Manage environment variables',
        },
        {
          type: 'doc',
          id: 'nginx/how-to/customize-runtime',
          label: 'Customize Nginx static runtime',
        },
        {
          type: 'doc',
          id: 'nginx/how-to/customize-web-server',
          label: 'Customize web server',
        },
        {
          type: 'doc',
          id: 'nginx/how-to/scaling',
          label: 'Scale Nginx static service',
        },
      ],
    },
    {
      type: 'category',
      label: 'Build & Deployment',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'nginx/how-to/build-pipeline',
          label: 'Configure build & deploy pipeline',
        },
        {
          type: 'doc',
          id: 'nginx/how-to/trigger-pipeline',
          label: 'Trigger build pipeline',
        },
        {
          type: 'doc',
          id: 'nginx/how-to/deploy-process',
          label: 'Deploy process',
        },
      ],
    },
    {
      type: 'category',
      label: 'Maintenance & Monitoring',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'nginx/how-to/logs',
          label: 'Setup & access logs',
        },
        {
          type: 'doc',
          id: 'nginx/how-to/filebrowser',
          label: 'Browse container files',
        },
      ],
    },
    {
      type: 'doc',
      id: 'nginx/faq',
      label: 'FAQ',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'chat-bubble-left-right',
      },
    },
  ],
  static: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'static/overview',
      label: 'Static Service',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'computer-desktop',
      },
    },
  ],
  ubuntu: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'ubuntu/overview',
      label: 'Ubuntu',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'ubuntu',
      },
    },
    {
      type: 'category',
      label: 'Management',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'ubuntu/how-to/create',
          label: 'Create Ubuntu service',
        },
        {
          type: 'doc',
          id: 'ubuntu/how-to/upgrade',
          label: 'Upgrade Ubuntu service',
        },
        {
          type: 'doc',
          id: 'ubuntu/how-to/controls',
          label: 'Stop, start & delete Ubuntu runtime service',
        },
      ],
    },
    {
      type: 'category',
      label: 'Configuration & Environment',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'ubuntu/how-to/env-variables',
          label: 'Manage environment variables',
        },
        {
          type: 'doc',
          id: 'ubuntu/how-to/customize-runtime',
          label: 'Customize Ubuntu runtime',
        },
        {
          type: 'doc',
          id: 'ubuntu/how-to/scaling',
          label: 'Scale Ubuntu runtime service',
        },
      ],
    },
    {
      type: 'category',
      label: 'Build & Deployment',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'ubuntu/how-to/build-pipeline',
          label: 'Configure build & deploy pipeline',
        },
        {
          type: 'doc',
          id: 'ubuntu/how-to/trigger-pipeline',
          label: 'Trigger build pipeline',
        },
        {
          type: 'doc',
          id: 'ubuntu/how-to/build-process',
          label: 'Build process',
        },
        {
          type: 'doc',
          id: 'ubuntu/how-to/deploy-process',
          label: 'Deploy process',
        },
      ],
    },
    {
      type: 'category',
      label: 'Maintenance & Monitoring',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'ubuntu/how-to/logs',
          label: 'Setup & access logs',
        },
        {
          type: 'doc',
          id: 'ubuntu/how-to/filebrowser',
          label: 'Browse container files',
        },
      ],
    },
  ],
  alpine: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'alpine/overview',
      label: 'Alpine',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'alpine',
      },
    },
    {
      type: 'category',
      label: 'Management',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'alpine/how-to/create',
          label: 'Create Alpine service',
        },
        {
          type: 'doc',
          id: 'alpine/how-to/upgrade',
          label: 'Upgrade Alpine service',
        },
        {
          type: 'doc',
          id: 'alpine/how-to/controls',
          label: 'Stop, start & delete Alpine runtime service',
        },
      ],
    },
    {
      type: 'category',
      label: 'Configuration & Environment',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'alpine/how-to/env-variables',
          label: 'Manage environment variables',
        },
        {
          type: 'doc',
          id: 'alpine/how-to/customize-runtime',
          label: 'Customize Alpine runtime',
        },
        {
          type: 'doc',
          id: 'alpine/how-to/scaling',
          label: 'Scale Alpine runtime service',
        },
      ],
    },
    {
      type: 'category',
      label: 'Build & Deployment',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'alpine/how-to/build-pipeline',
          label: 'Configure build & deploy pipeline',
        },
        {
          type: 'doc',
          id: 'alpine/how-to/trigger-pipeline',
          label: 'Trigger build pipeline',
        },
        {
          type: 'doc',
          id: 'alpine/how-to/build-process',
          label: 'Build process',
        },
        {
          type: 'doc',
          id: 'alpine/how-to/deploy-process',
          label: 'Deploy process',
        },
      ],
    },
    {
      type: 'category',
      label: 'Maintenance & Monitoring',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'alpine/how-to/logs',
          label: 'Setup & access logs',
        },
        {
          type: 'doc',
          id: 'alpine/how-to/filebrowser',
          label: 'Browse container files',
        },
      ],
    },
  ],
  docker: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'docker/overview',
      label: 'Docker Service',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'docker',
      },
    },
  ],
  swarm: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'swarm/overview',
      label: 'Swarm Service',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'servers-connected',
      },
    },
    {
      type: 'category',
      label: 'How-to',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'swarm/how-to/create',
          label: 'Create & import',
        },
        {
          type: 'doc',
          id: 'swarm/how-to/connect',
          label: 'Connect & authenticate',
        },
        {
          type: 'doc',
          id: 'swarm/how-to/use',
          label: 'Work with the pool',
        },
        {
          type: 'doc',
          id: 'swarm/how-to/deploy',
          label: 'Custom image & rollout',
        },
      ],
    },
  ],
  mate: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'mate/overview',
      label: 'Zerops Mate',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'chat-bubble-left-right',
      },
    },
    {
      type: 'category',
      label: 'Start here',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/how-it-works',
          label: 'How Mate works',
        },
      ],
    },
    {
      type: 'category',
      label: 'Build and review',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/first-project',
          label: 'Build your first app',
        },
        {
          type: 'doc',
          id: 'mate/review-changes',
          label: 'Review and merge changes',
        },
        {
          type: 'doc',
          id: 'mate/which-address',
          label: 'Places and addresses',
        },
      ],
    },
    {
      type: 'category',
      label: 'Release and run',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/release',
          label: 'Release to Production',
        },
      ],
    },
    {
      type: 'category',
      label: 'People and depth',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/team',
          label: 'Work as a team',
        },
        {
          type: 'doc',
          id: 'mate/troubleshooting',
          label: 'Troubleshooting',
        },
      ],
    },
  ],
  zbox: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'zbox/overview',
      label: 'Zerops Box',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'zerops-box',
      },
    },
    {
      type: 'category',
      label: 'Start here',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/how-it-works',
          label: 'How Mate works',
        },
      ],
    },
    {
      type: 'category',
      label: 'Build and review',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/first-project',
          label: 'Build your first app',
        },
        {
          type: 'doc',
          id: 'mate/review-changes',
          label: 'Review and merge changes',
        },
        {
          type: 'doc',
          id: 'mate/which-address',
          label: 'Places and addresses',
        },
      ],
    },
    {
      type: 'category',
      label: 'Release and run',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/release',
          label: 'Release to Production',
        },
        {
          type: 'doc',
          id: 'mate/change-a-live-app',
          label: 'Change a live app',
        },
      ],
    },
    {
      type: 'category',
      label: 'People and depth',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/team',
          label: 'Work as a team',
        },
        {
          type: 'doc',
          id: 'mate/troubleshooting',
          label: 'Troubleshooting',
        },
      ],
    },
  ],
  zbox: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'zbox/overview',
      label: 'Zerops Box',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'zerops-box',
      },
    },
    {
      type: 'category',
      label: 'Start here',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/how-it-works',
          label: 'How Mate works',
        },
      ],
    },
    {
      type: 'category',
      label: 'Build and review',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/first-project',
          label: 'Build your first app',
        },
        {
          type: 'doc',
          id: 'mate/review-changes',
          label: 'Review and merge changes',
        },
        {
          type: 'doc',
          id: 'mate/which-address',
          label: 'Places and addresses',
        },
      ],
    },
    {
      type: 'category',
      label: 'Release and run',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/release',
          label: 'Release to Production',
        },
        {
          type: 'doc',
          id: 'mate/change-a-live-app',
          label: 'Change a live app',
        },
        {
          type: 'doc',
          id: 'mate/running-your-app',
          label: 'Run and recover your app',
        },
      ],
    },
    {
      type: 'category',
      label: 'People and depth',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/team',
          label: 'Work as a team',
        },
        {
          type: 'doc',
          id: 'mate/troubleshooting',
          label: 'Troubleshooting',
        },
      ],
    },
  ],
  zbox: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'zbox/overview',
      label: 'Zerops Box',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'zerops-box',
      },
    },
    {
      type: 'category',
      label: 'Start here',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/how-it-works',
          label: 'How Mate works',
        },
      ],
    },
    {
      type: 'category',
      label: 'Build and review',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/first-project',
          label: 'Build your first app',
        },
        {
          type: 'doc',
          id: 'mate/review-changes',
          label: 'Review and merge changes',
        },
        {
          type: 'doc',
          id: 'mate/which-address',
          label: 'Places and addresses',
        },
      ],
    },
    {
      type: 'category',
      label: 'Release and run',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/release',
          label: 'Release to Production',
        },
        {
          type: 'doc',
          id: 'mate/change-a-live-app',
          label: 'Change a live app',
        },
      ],
    },
    {
      type: 'category',
      label: 'People and depth',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/team',
          label: 'Work as a team',
        },
        {
          type: 'doc',
          id: 'mate/troubleshooting',
          label: 'Troubleshooting',
        },
      ],
    },
  ],
  zbox: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'zbox/overview',
      label: 'Zerops Box',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'zerops-box',
      },
    },
    {
      type: 'category',
      label: 'Start here',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/how-it-works',
          label: 'How Mate works',
        },
      ],
    },
    {
      type: 'category',
      label: 'Build and review',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/first-project',
          label: 'Build your first app',
        },
        {
          type: 'doc',
          id: 'mate/working-with-your-mate',
          label: 'Work with your Mate',
        },
        {
          type: 'doc',
          id: 'mate/review-changes',
          label: 'Review and merge changes',
        },
        {
          type: 'doc',
          id: 'mate/which-address',
          label: 'Places and addresses',
        },
      ],
    },
    {
      type: 'category',
      label: 'Release and run',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/release',
          label: 'Release to Production',
        },
        {
          type: 'doc',
          id: 'mate/change-a-live-app',
          label: 'Change a live app',
        },
        {
          type: 'doc',
          id: 'mate/running-your-app',
          label: 'Run and recover your app',
        },
      ],
    },
    {
      type: 'category',
      label: 'People and depth',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/team',
          label: 'Work as a team',
        },
        {
          type: 'doc',
          id: 'mate/troubleshooting',
          label: 'Troubleshooting',
        },
      ],
    },
  ],
  zbox: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'zbox/overview',
      label: 'Zerops Box',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'zerops-box',
      },
    },
    {
      type: 'category',
      label: 'Start here',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/how-it-works',
          label: 'How Mate works',
        },
      ],
    },
    {
      type: 'category',
      label: 'Build and review',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/first-project',
          label: 'Build your first app',
        },
        {
          type: 'doc',
          id: 'mate/review-changes',
          label: 'Review and merge changes',
        },
        {
          type: 'doc',
          id: 'mate/which-address',
          label: 'Places and addresses',
        },
      ],
    },
    {
      type: 'category',
      label: 'Release and run',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/release',
          label: 'Release to Production',
        },
        {
          type: 'doc',
          id: 'mate/change-a-live-app',
          label: 'Change a live app',
        },
      ],
    },
    {
      type: 'category',
      label: 'People and depth',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/team',
          label: 'Work as a team',
        },
        {
          type: 'doc',
          id: 'mate/troubleshooting',
          label: 'Troubleshooting',
        },
      ],
    },
  ],
  zbox: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'zbox/overview',
      label: 'Zerops Box',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'zerops-box',
      },
    },
    {
      type: 'category',
      label: 'Start here',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/how-it-works',
          label: 'How Mate works',
        },
      ],
    },
    {
      type: 'category',
      label: 'Build and review',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/first-project',
          label: 'Build your first app',
        },
        {
          type: 'doc',
          id: 'mate/review-changes',
          label: 'Review and merge changes',
        },
        {
          type: 'doc',
          id: 'mate/which-address',
          label: 'Places and addresses',
        },
      ],
    },
    {
      type: 'category',
      label: 'Release and run',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/release',
          label: 'Release to Production',
        },
        {
          type: 'doc',
          id: 'mate/change-a-live-app',
          label: 'Change a live app',
        },
        {
          type: 'doc',
          id: 'mate/running-your-app',
          label: 'Run and recover your app',
        },
      ],
    },
    {
      type: 'category',
      label: 'People and depth',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/team',
          label: 'Work as a team',
        },
        {
          type: 'doc',
          id: 'mate/troubleshooting',
          label: 'Troubleshooting',
        },
      ],
    },
  ],
  zbox: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'zbox/overview',
      label: 'Zerops Box',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'zerops-box',
      },
    },
    {
      type: 'category',
      label: 'Start here',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/how-it-works',
          label: 'How Mate works',
        },
      ],
    },
    {
      type: 'category',
      label: 'Build and review',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/first-project',
          label: 'Build your first app',
        },
        {
          type: 'doc',
          id: 'mate/review-changes',
          label: 'Review and merge changes',
        },
        {
          type: 'doc',
          id: 'mate/which-address',
          label: 'Places and addresses',
        },
      ],
    },
    {
      type: 'category',
      label: 'Release and run',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/release',
          label: 'Release to Production',
        },
        {
          type: 'doc',
          id: 'mate/change-a-live-app',
          label: 'Change a live app',
        },
      ],
    },
    {
      type: 'category',
      label: 'People and depth',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/team',
          label: 'Work as a team',
        },
        {
          type: 'doc',
          id: 'mate/troubleshooting',
          label: 'Troubleshooting',
        },
      ],
    },
  ],
  zbox: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'zbox/overview',
      label: 'Zerops Box',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'zerops-box',
      },
    },
    {
      type: 'category',
      label: 'Start here',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/how-it-works',
          label: 'How Mate works',
        },
      ],
    },
    {
      type: 'category',
      label: 'Build and review',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/first-project',
          label: 'Build your first app',
        },
        {
          type: 'doc',
          id: 'mate/working-with-your-mate',
          label: 'Work with your Mate',
        },
        {
          type: 'doc',
          id: 'mate/review-changes',
          label: 'Review and merge changes',
        },
        {
          type: 'doc',
          id: 'mate/which-address',
          label: 'Places and addresses',
        },
      ],
    },
    {
      type: 'category',
      label: 'Release and run',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/release',
          label: 'Release to Production',
        },
        {
          type: 'doc',
          id: 'mate/change-a-live-app',
          label: 'Change a live app',
        },
        {
          type: 'doc',
          id: 'mate/running-your-app',
          label: 'Run and recover your app',
        },
      ],
    },
    {
      type: 'category',
      label: 'People and depth',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/team',
          label: 'Work as a team',
        },
        {
          type: 'doc',
          id: 'mate/under-the-hood',
          label: 'Under the hood',
        },
        {
          type: 'doc',
          id: 'mate/troubleshooting',
          label: 'Troubleshooting',
        },
      ],
    },
  ],
  zbox: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'zbox/overview',
      label: 'Zerops Box',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'zerops-box',
      },
    },
    {
      type: 'category',
      label: 'Start here',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/how-it-works',
          label: 'How Mate works',
        },
      ],
    },
    {
      type: 'category',
      label: 'Build and review',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/first-project',
          label: 'Build your first app',
        },
        {
          type: 'doc',
          id: 'mate/review-changes',
          label: 'Review and merge changes',
        },
        {
          type: 'doc',
          id: 'mate/which-address',
          label: 'Places and addresses',
        },
      ],
    },
    {
      type: 'category',
      label: 'Release and run',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/release',
          label: 'Release to Production',
        },
        {
          type: 'doc',
          id: 'mate/change-a-live-app',
          label: 'Change a live app',
        },
      ],
    },
    {
      type: 'category',
      label: 'People and depth',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/team',
          label: 'Work as a team',
        },
        {
          type: 'doc',
          id: 'mate/troubleshooting',
          label: 'Troubleshooting',
        },
      ],
    },
  ],
  zbox: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'zbox/overview',
      label: 'Zerops Box',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'zerops-box',
      },
    },
    {
      type: 'category',
      label: 'Start here',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/how-it-works',
          label: 'How Mate works',
        },
      ],
    },
    {
      type: 'category',
      label: 'Build and review',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/first-project',
          label: 'Build your first app',
        },
        {
          type: 'doc',
          id: 'mate/review-changes',
          label: 'Review and merge changes',
        },
        {
          type: 'doc',
          id: 'mate/which-address',
          label: 'Places and addresses',
        },
      ],
    },
    {
      type: 'category',
      label: 'Release and run',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/release',
          label: 'Release to Production',
        },
        {
          type: 'doc',
          id: 'mate/change-a-live-app',
          label: 'Change a live app',
        },
        {
          type: 'doc',
          id: 'mate/running-your-app',
          label: 'Run and recover your app',
        },
      ],
    },
    {
      type: 'category',
      label: 'People and depth',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/team',
          label: 'Work as a team',
        },
        {
          type: 'doc',
          id: 'mate/troubleshooting',
          label: 'Troubleshooting',
        },
      ],
    },
  ],
  zbox: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'zbox/overview',
      label: 'Zerops Box',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'zerops-box',
      },
    },
    {
      type: 'category',
      label: 'Start here',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/how-it-works',
          label: 'How Mate works',
        },
      ],
    },
    {
      type: 'category',
      label: 'Build and review',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/first-project',
          label: 'Build your first app',
        },
        {
          type: 'doc',
          id: 'mate/review-changes',
          label: 'Review and merge changes',
        },
        {
          type: 'doc',
          id: 'mate/which-address',
          label: 'Places and addresses',
        },
      ],
    },
    {
      type: 'category',
      label: 'Release and run',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/release',
          label: 'Release to Production',
        },
        {
          type: 'doc',
          id: 'mate/change-a-live-app',
          label: 'Change a live app',
        },
      ],
    },
    {
      type: 'category',
      label: 'People and depth',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/team',
          label: 'Work as a team',
        },
        {
          type: 'doc',
          id: 'mate/troubleshooting',
          label: 'Troubleshooting',
        },
      ],
    },
  ],
  zbox: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'zbox/overview',
      label: 'Zerops Box',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'zerops-box',
      },
    },
    {
      type: 'category',
      label: 'Start here',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/how-it-works',
          label: 'How Mate works',
        },
      ],
    },
    {
      type: 'category',
      label: 'Build and review',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/first-project',
          label: 'Build your first app',
        },
        {
          type: 'doc',
          id: 'mate/working-with-your-mate',
          label: 'Work with your Mate',
        },
        {
          type: 'doc',
          id: 'mate/review-changes',
          label: 'Review and merge changes',
        },
        {
          type: 'doc',
          id: 'mate/which-address',
          label: 'Places and addresses',
        },
      ],
    },
    {
      type: 'category',
      label: 'Release and run',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/release',
          label: 'Release to Production',
        },
        {
          type: 'doc',
          id: 'mate/change-a-live-app',
          label: 'Change a live app',
        },
        {
          type: 'doc',
          id: 'mate/running-your-app',
          label: 'Run and recover your app',
        },
      ],
    },
    {
      type: 'category',
      label: 'People and depth',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/team',
          label: 'Work as a team',
        },
        {
          type: 'doc',
          id: 'mate/troubleshooting',
          label: 'Troubleshooting',
        },
      ],
    },
  ],
  zbox: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'zbox/overview',
      label: 'Zerops Box',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'zerops-box',
      },
    },
    {
      type: 'category',
      label: 'Start here',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/how-it-works',
          label: 'How Mate works',
        },
      ],
    },
    {
      type: 'category',
      label: 'Build and review',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/first-project',
          label: 'Build your first app',
        },
        {
          type: 'doc',
          id: 'mate/review-changes',
          label: 'Review and merge changes',
        },
        {
          type: 'doc',
          id: 'mate/which-address',
          label: 'Places and addresses',
        },
      ],
    },
    {
      type: 'category',
      label: 'Release and run',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/release',
          label: 'Release to Production',
        },
        {
          type: 'doc',
          id: 'mate/change-a-live-app',
          label: 'Change a live app',
        },
      ],
    },
    {
      type: 'category',
      label: 'People and depth',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/team',
          label: 'Work as a team',
        },
        {
          type: 'doc',
          id: 'mate/troubleshooting',
          label: 'Troubleshooting',
        },
      ],
    },
  ],
  zbox: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'zbox/overview',
      label: 'Zerops Box',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'zerops-box',
      },
    },
    {
      type: 'category',
      label: 'Start here',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/how-it-works',
          label: 'How Mate works',
        },
      ],
    },
    {
      type: 'category',
      label: 'Build and review',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/first-project',
          label: 'Build your first app',
        },
        {
          type: 'doc',
          id: 'mate/review-changes',
          label: 'Review and merge changes',
        },
        {
          type: 'doc',
          id: 'mate/which-address',
          label: 'Places and addresses',
        },
      ],
    },
    {
      type: 'category',
      label: 'Release and run',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/release',
          label: 'Release to Production',
        },
        {
          type: 'doc',
          id: 'mate/change-a-live-app',
          label: 'Change a live app',
        },
        {
          type: 'doc',
          id: 'mate/running-your-app',
          label: 'Run and recover your app',
        },
      ],
    },
    {
      type: 'category',
      label: 'People and depth',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/team',
          label: 'Work as a team',
        },
        {
          type: 'doc',
          id: 'mate/troubleshooting',
          label: 'Troubleshooting',
        },
      ],
    },
  ],
  zbox: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'zbox/overview',
      label: 'Zerops Box',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'zerops-box',
      },
    },
    {
      type: 'category',
      label: 'Start here',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/how-it-works',
          label: 'How Mate works',
        },
      ],
    },
    {
      type: 'category',
      label: 'Build and review',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/first-project',
          label: 'Build your first app',
        },
        {
          type: 'doc',
          id: 'mate/review-changes',
          label: 'Review and merge changes',
        },
        {
          type: 'doc',
          id: 'mate/which-address',
          label: 'Places and addresses',
        },
      ],
    },
    {
      type: 'category',
      label: 'Release and run',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/release',
          label: 'Release to Production',
        },
        {
          type: 'doc',
          id: 'mate/change-a-live-app',
          label: 'Change a live app',
        },
      ],
    },
    {
      type: 'category',
      label: 'People and depth',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/team',
          label: 'Work as a team',
        },
        {
          type: 'doc',
          id: 'mate/troubleshooting',
          label: 'Troubleshooting',
        },
      ],
    },
  ],
  zbox: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'zbox/overview',
      label: 'Zerops Box',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'zerops-box',
      },
    },
    {
      type: 'category',
      label: 'Start here',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/how-it-works',
          label: 'How Mate works',
        },
      ],
    },
    {
      type: 'category',
      label: 'Build and review',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/first-project',
          label: 'Build your first app',
        },
        {
          type: 'doc',
          id: 'mate/working-with-your-mate',
          label: 'Work with your Mate',
        },
        {
          type: 'doc',
          id: 'mate/review-changes',
          label: 'Review and merge changes',
        },
        {
          type: 'doc',
          id: 'mate/which-address',
          label: 'Places and addresses',
        },
      ],
    },
    {
      type: 'category',
      label: 'Release and run',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/release',
          label: 'Release to Production',
        },
        {
          type: 'doc',
          id: 'mate/change-a-live-app',
          label: 'Change a live app',
        },
        {
          type: 'doc',
          id: 'mate/running-your-app',
          label: 'Run and recover your app',
        },
      ],
    },
    {
      type: 'category',
      label: 'People and depth',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/team',
          label: 'Work as a team',
        },
        {
          type: 'doc',
          id: 'mate/under-the-hood',
          label: 'Under the hood',
        },
        {
          type: 'doc',
          id: 'mate/troubleshooting',
          label: 'Troubleshooting',
        },
      ],
    },
  ],
  zbox: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'zbox/overview',
      label: 'Zerops Box',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'zerops-box',
      },
    },
    {
      type: 'category',
      label: 'Start here',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/how-it-works',
          label: 'How Mate works',
        },
      ],
    },
    {
      type: 'category',
      label: 'Build and review',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/first-project',
          label: 'Build your first app',
        },
        {
          type: 'doc',
          id: 'mate/review-changes',
          label: 'Review and merge changes',
        },
        {
          type: 'doc',
          id: 'mate/which-address',
          label: 'Places and addresses',
        },
      ],
    },
    {
      type: 'category',
      label: 'Release and run',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/release',
          label: 'Release to Production',
        },
        {
          type: 'doc',
          id: 'mate/change-a-live-app',
          label: 'Change a live app',
        },
      ],
    },
    {
      type: 'category',
      label: 'People and depth',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/team',
          label: 'Work as a team',
        },
        {
          type: 'doc',
          id: 'mate/troubleshooting',
          label: 'Troubleshooting',
        },
      ],
    },
  ],
  zbox: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'zbox/overview',
      label: 'Zerops Box',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'zerops-box',
      },
    },
    {
      type: 'category',
      label: 'Start here',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/how-it-works',
          label: 'How Mate works',
        },
      ],
    },
    {
      type: 'category',
      label: 'Build and review',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/first-project',
          label: 'Build your first app',
        },
        {
          type: 'doc',
          id: 'mate/review-changes',
          label: 'Review and merge changes',
        },
        {
          type: 'doc',
          id: 'mate/which-address',
          label: 'Places and addresses',
        },
      ],
    },
    {
      type: 'category',
      label: 'Release and run',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/release',
          label: 'Release to Production',
        },
        {
          type: 'doc',
          id: 'mate/change-a-live-app',
          label: 'Change a live app',
        },
        {
          type: 'doc',
          id: 'mate/running-your-app',
          label: 'Run and recover your app',
        },
      ],
    },
    {
      type: 'category',
      label: 'People and depth',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/team',
          label: 'Work as a team',
        },
        {
          type: 'doc',
          id: 'mate/troubleshooting',
          label: 'Troubleshooting',
        },
      ],
    },
  ],
  zbox: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'zbox/overview',
      label: 'Zerops Box',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'zerops-box',
      },
    },
    {
      type: 'category',
      label: 'Start here',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/how-it-works',
          label: 'How Mate works',
        },
      ],
    },
    {
      type: 'category',
      label: 'Build and review',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/first-project',
          label: 'Build your first app',
        },
        {
          type: 'doc',
          id: 'mate/review-changes',
          label: 'Review and merge changes',
        },
        {
          type: 'doc',
          id: 'mate/which-address',
          label: 'Places and addresses',
        },
      ],
    },
    {
      type: 'category',
      label: 'Release and run',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/release',
          label: 'Release to Production',
        },
        {
          type: 'doc',
          id: 'mate/change-a-live-app',
          label: 'Change a live app',
        },
      ],
    },
    {
      type: 'category',
      label: 'People and depth',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/team',
          label: 'Work as a team',
        },
        {
          type: 'doc',
          id: 'mate/troubleshooting',
          label: 'Troubleshooting',
        },
      ],
    },
  ],
  zbox: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'zbox/overview',
      label: 'Zerops Box',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'zerops-box',
      },
    },
    {
      type: 'category',
      label: 'Start here',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/how-it-works',
          label: 'How Mate works',
        },
      ],
    },
    {
      type: 'category',
      label: 'Build and review',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/first-project',
          label: 'Build your first app',
        },
        {
          type: 'doc',
          id: 'mate/working-with-your-mate',
          label: 'Work with your Mate',
        },
        {
          type: 'doc',
          id: 'mate/review-changes',
          label: 'Review and merge changes',
        },
        {
          type: 'doc',
          id: 'mate/which-address',
          label: 'Places and addresses',
        },
      ],
    },
    {
      type: 'category',
      label: 'Release and run',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/release',
          label: 'Release to Production',
        },
        {
          type: 'doc',
          id: 'mate/change-a-live-app',
          label: 'Change a live app',
        },
        {
          type: 'doc',
          id: 'mate/running-your-app',
          label: 'Run and recover your app',
        },
      ],
    },
    {
      type: 'category',
      label: 'People and depth',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/team',
          label: 'Work as a team',
        },
        {
          type: 'doc',
          id: 'mate/troubleshooting',
          label: 'Troubleshooting',
        },
      ],
    },
  ],
  zbox: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'zbox/overview',
      label: 'Zerops Box',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'zerops-box',
      },
    },
    {
      type: 'category',
      label: 'Start here',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/how-it-works',
          label: 'How Mate works',
        },
      ],
    },
    {
      type: 'category',
      label: 'Build and review',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/first-project',
          label: 'Build your first app',
        },
        {
          type: 'doc',
          id: 'mate/review-changes',
          label: 'Review and merge changes',
        },
        {
          type: 'doc',
          id: 'mate/which-address',
          label: 'Places and addresses',
        },
      ],
    },
    {
      type: 'category',
      label: 'Release and run',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/release',
          label: 'Release to Production',
        },
        {
          type: 'doc',
          id: 'mate/change-a-live-app',
          label: 'Change a live app',
        },
      ],
    },
    {
      type: 'category',
      label: 'People and depth',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/team',
          label: 'Work as a team',
        },
        {
          type: 'doc',
          id: 'mate/troubleshooting',
          label: 'Troubleshooting',
        },
      ],
    },
  ],
  zbox: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'zbox/overview',
      label: 'Zerops Box',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'zerops-box',
      },
    },
    {
      type: 'category',
      label: 'Start here',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/how-it-works',
          label: 'How Mate works',
        },
      ],
    },
    {
      type: 'category',
      label: 'Build and review',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/first-project',
          label: 'Build your first app',
        },
        {
          type: 'doc',
          id: 'mate/review-changes',
          label: 'Review and merge changes',
        },
        {
          type: 'doc',
          id: 'mate/which-address',
          label: 'Places and addresses',
        },
      ],
    },
    {
      type: 'category',
      label: 'Release and run',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/release',
          label: 'Release to Production',
        },
        {
          type: 'doc',
          id: 'mate/change-a-live-app',
          label: 'Change a live app',
        },
        {
          type: 'doc',
          id: 'mate/running-your-app',
          label: 'Run and recover your app',
        },
      ],
    },
    {
      type: 'category',
      label: 'People and depth',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/team',
          label: 'Work as a team',
        },
        {
          type: 'doc',
          id: 'mate/troubleshooting',
          label: 'Troubleshooting',
        },
      ],
    },
  ],
  zbox: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'zbox/overview',
      label: 'Zerops Box',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'zerops-box',
      },
    },
    {
      type: 'category',
      label: 'Start here',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/how-it-works',
          label: 'How Mate works',
        },
      ],
    },
    {
      type: 'category',
      label: 'Build and review',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/first-project',
          label: 'Build your first app',
        },
        {
          type: 'doc',
          id: 'mate/review-changes',
          label: 'Review and merge changes',
        },
        {
          type: 'doc',
          id: 'mate/which-address',
          label: 'Places and addresses',
        },
      ],
    },
    {
      type: 'category',
      label: 'Release and run',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/release',
          label: 'Release to Production',
        },
        {
          type: 'doc',
          id: 'mate/change-a-live-app',
          label: 'Change a live app',
        },
      ],
    },
    {
      type: 'category',
      label: 'People and depth',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/team',
          label: 'Work as a team',
        },
        {
          type: 'doc',
          id: 'mate/troubleshooting',
          label: 'Troubleshooting',
        },
      ],
    },
  ],
  zbox: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'zbox/overview',
      label: 'Zerops Box',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'zerops-box',
      },
    },
    {
      type: 'category',
      label: 'Start here',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/how-it-works',
          label: 'How Mate works',
        },
      ],
    },
    {
      type: 'category',
      label: 'Build and review',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/first-project',
          label: 'Build your first app',
        },
        {
          type: 'doc',
          id: 'mate/working-with-your-mate',
          label: 'Work with your Mate',
        },
        {
          type: 'doc',
          id: 'mate/review-changes',
          label: 'Review and merge changes',
        },
        {
          type: 'doc',
          id: 'mate/which-address',
          label: 'Places and addresses',
        },
      ],
    },
    {
      type: 'category',
      label: 'Release and run',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/release',
          label: 'Release to Production',
        },
        {
          type: 'doc',
          id: 'mate/change-a-live-app',
          label: 'Change a live app',
        },
        {
          type: 'doc',
          id: 'mate/running-your-app',
          label: 'Run and recover your app',
        },
      ],
    },
    {
      type: 'category',
      label: 'People and depth',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/team',
          label: 'Work as a team',
        },
        {
          type: 'doc',
          id: 'mate/under-the-hood',
          label: 'Under the hood',
        },
        {
          type: 'doc',
          id: 'mate/troubleshooting',
          label: 'Troubleshooting',
        },
      ],
    },
  ],
  zbox: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'zbox/overview',
      label: 'Zerops Box',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'zerops-box',
      },
    },
    {
      type: 'category',
      label: 'Start here',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/how-it-works',
          label: 'How Mate works',
        },
      ],
    },
    {
      type: 'category',
      label: 'Build and review',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/first-project',
          label: 'Build your first app',
        },
        {
          type: 'doc',
          id: 'mate/review-changes',
          label: 'Review and merge changes',
        },
        {
          type: 'doc',
          id: 'mate/which-address',
          label: 'Places and addresses',
        },
      ],
    },
    {
      type: 'category',
      label: 'Release and run',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/release',
          label: 'Release to Production',
        },
        {
          type: 'doc',
          id: 'mate/change-a-live-app',
          label: 'Change a live app',
        },
      ],
    },
    {
      type: 'category',
      label: 'People and depth',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/team',
          label: 'Work as a team',
        },
        {
          type: 'doc',
          id: 'mate/troubleshooting',
          label: 'Troubleshooting',
        },
      ],
    },
  ],
  zbox: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'zbox/overview',
      label: 'Zerops Box',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'zerops-box',
      },
    },
    {
      type: 'category',
      label: 'Start here',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/how-it-works',
          label: 'How Mate works',
        },
      ],
    },
    {
      type: 'category',
      label: 'Build and review',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/first-project',
          label: 'Build your first app',
        },
        {
          type: 'doc',
          id: 'mate/review-changes',
          label: 'Review and merge changes',
        },
        {
          type: 'doc',
          id: 'mate/which-address',
          label: 'Places and addresses',
        },
      ],
    },
    {
      type: 'category',
      label: 'Release and run',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/release',
          label: 'Release to Production',
        },
        {
          type: 'doc',
          id: 'mate/change-a-live-app',
          label: 'Change a live app',
        },
        {
          type: 'doc',
          id: 'mate/running-your-app',
          label: 'Run and recover your app',
        },
      ],
    },
    {
      type: 'category',
      label: 'People and depth',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/team',
          label: 'Work as a team',
        },
        {
          type: 'doc',
          id: 'mate/troubleshooting',
          label: 'Troubleshooting',
        },
      ],
    },
  ],
  zbox: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'zbox/overview',
      label: 'Zerops Box',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'zerops-box',
      },
    },
    {
      type: 'category',
      label: 'Start here',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/how-it-works',
          label: 'How Mate works',
        },
      ],
    },
    {
      type: 'category',
      label: 'Build and review',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/first-project',
          label: 'Build your first app',
        },
        {
          type: 'doc',
          id: 'mate/review-changes',
          label: 'Review and merge changes',
        },
        {
          type: 'doc',
          id: 'mate/which-address',
          label: 'Places and addresses',
        },
      ],
    },
    {
      type: 'category',
      label: 'Release and run',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/release',
          label: 'Release to Production',
        },
        {
          type: 'doc',
          id: 'mate/change-a-live-app',
          label: 'Change a live app',
        },
      ],
    },
    {
      type: 'category',
      label: 'People and depth',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/team',
          label: 'Work as a team',
        },
        {
          type: 'doc',
          id: 'mate/troubleshooting',
          label: 'Troubleshooting',
        },
      ],
    },
  ],
  zbox: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'zbox/overview',
      label: 'Zerops Box',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'zerops-box',
      },
    },
    {
      type: 'category',
      label: 'Start here',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/how-it-works',
          label: 'How Mate works',
        },
      ],
    },
    {
      type: 'category',
      label: 'Build and review',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/first-project',
          label: 'Build your first app',
        },
        {
          type: 'doc',
          id: 'mate/working-with-your-mate',
          label: 'Work with your Mate',
        },
        {
          type: 'doc',
          id: 'mate/review-changes',
          label: 'Review and merge changes',
        },
        {
          type: 'doc',
          id: 'mate/which-address',
          label: 'Places and addresses',
        },
      ],
    },
    {
      type: 'category',
      label: 'Release and run',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/release',
          label: 'Release to Production',
        },
        {
          type: 'doc',
          id: 'mate/change-a-live-app',
          label: 'Change a live app',
        },
        {
          type: 'doc',
          id: 'mate/running-your-app',
          label: 'Run and recover your app',
        },
      ],
    },
    {
      type: 'category',
      label: 'People and depth',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/team',
          label: 'Work as a team',
        },
        {
          type: 'doc',
          id: 'mate/troubleshooting',
          label: 'Troubleshooting',
        },
      ],
    },
  ],
  zbox: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'zbox/overview',
      label: 'Zerops Box',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'zerops-box',
      },
    },
    {
      type: 'category',
      label: 'Start here',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/how-it-works',
          label: 'How Mate works',
        },
      ],
    },
    {
      type: 'category',
      label: 'Build and review',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/first-project',
          label: 'Build your first app',
        },
        {
          type: 'doc',
          id: 'mate/review-changes',
          label: 'Review and merge changes',
        },
        {
          type: 'doc',
          id: 'mate/which-address',
          label: 'Places and addresses',
        },
      ],
    },
    {
      type: 'category',
      label: 'Release and run',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/release',
          label: 'Release to Production',
        },
        {
          type: 'doc',
          id: 'mate/change-a-live-app',
          label: 'Change a live app',
        },
      ],
    },
    {
      type: 'category',
      label: 'People and depth',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/team',
          label: 'Work as a team',
        },
        {
          type: 'doc',
          id: 'mate/troubleshooting',
          label: 'Troubleshooting',
        },
      ],
    },
  ],
  zbox: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'zbox/overview',
      label: 'Zerops Box',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'zerops-box',
      },
    },
    {
      type: 'category',
      label: 'Start here',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/how-it-works',
          label: 'How Mate works',
        },
      ],
    },
    {
      type: 'category',
      label: 'Build and review',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/first-project',
          label: 'Build your first app',
        },
        {
          type: 'doc',
          id: 'mate/review-changes',
          label: 'Review and merge changes',
        },
        {
          type: 'doc',
          id: 'mate/which-address',
          label: 'Places and addresses',
        },
      ],
    },
    {
      type: 'category',
      label: 'Release and run',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/release',
          label: 'Release to Production',
        },
        {
          type: 'doc',
          id: 'mate/change-a-live-app',
          label: 'Change a live app',
        },
        {
          type: 'doc',
          id: 'mate/running-your-app',
          label: 'Run and recover your app',
        },
      ],
    },
    {
      type: 'category',
      label: 'People and depth',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/team',
          label: 'Work as a team',
        },
        {
          type: 'doc',
          id: 'mate/troubleshooting',
          label: 'Troubleshooting',
        },
      ],
    },
  ],
  zbox: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'zbox/overview',
      label: 'Zerops Box',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'zerops-box',
      },
    },
    {
      type: 'category',
      label: 'Start here',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/how-it-works',
          label: 'How Mate works',
        },
      ],
    },
    {
      type: 'category',
      label: 'Build and review',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/first-project',
          label: 'Build your first app',
        },
        {
          type: 'doc',
          id: 'mate/review-changes',
          label: 'Review and merge changes',
        },
        {
          type: 'doc',
          id: 'mate/which-address',
          label: 'Places and addresses',
        },
      ],
    },
    {
      type: 'category',
      label: 'Release and run',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/release',
          label: 'Release to Production',
        },
        {
          type: 'doc',
          id: 'mate/change-a-live-app',
          label: 'Change a live app',
        },
      ],
    },
    {
      type: 'category',
      label: 'People and depth',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mate/team',
          label: 'Work as a team',
        },
        {
          type: 'doc',
          id: 'mate/troubleshooting',
          label: 'Troubleshooting',
        },
      ],
    },
  ],
  zbox: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'zbox/overview',
      label: 'Zerops Box',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'zerops-box',
      },
    },
    {
      type: 'category',
      label: 'Get started',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'zbox/getting-started',
          label: 'Getting started',
        },
        {
          type: 'doc',
          id: 'zbox/access',
          label: 'Console, API, CLI & MCP',
        },
      ],
    },
    {
      type: 'category',
      label: 'Workspace',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'zbox/workspace-service',
          label: 'Workspace as a Zerops service',
        },
        {
          type: 'doc',
          id: 'zbox/workspace-settings',
          label: 'Settings & capacity',
        },
        {
          type: 'doc',
          id: 'zbox/pricing',
          label: 'Pricing',
        },
      ],
    },
    {
      type: 'category',
      label: 'Sandboxes',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'zbox/images',
          label: 'Images: bases & templates',
        },
        {
          type: 'doc',
          id: 'zbox/lifecycle',
          label: 'Lifecycle',
        },
        {
          type: 'doc',
          id: 'zbox/commands',
          label: 'Running commands',
        },
        {
          type: 'doc',
          id: 'zbox/networking',
          label: 'Networking & access',
        },
        {
          type: 'doc',
          id: 'zbox/secrets',
          label: 'Secrets & credentials proxy',
        },
        {
          type: 'doc',
          id: 'zbox/connectors',
          label: 'Connectors',
        },
        {
          type: 'doc',
          id: 'zbox/docker',
          label: 'Docker in sandboxes',
        },
        {
          type: 'doc',
          id: 'zbox/lineages',
          label: 'Lineages',
        },
        {
          type: 'doc',
          id: 'zbox/export',
          label: 'Export & import',
        },
      ],
    },
    {
      type: 'category',
      label: 'Operate',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'zbox/monitoring',
          label: 'Events, webhooks, metrics & logs',
        },
        {
          type: 'doc',
          id: 'zbox/isolation',
          label: 'Isolation & security',
        },
        {
          type: 'doc',
          id: 'zbox/faq',
          label: 'FAQ & limitations',
        },
      ],
    },
  ],
  mariadb: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'mariadb/overview',
      label: 'Zerops MariaDB Service',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'mariadb',
      },
    },
    {
      type: 'category',
      label: 'How-to',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mariadb/how-to/create',
          label: 'Create MariaDB service',
        },
        {
          type: 'doc',
          id: 'mariadb/how-to/connect',
          label: 'Connect to MariaDB',
        },
        {
          type: 'doc',
          id: 'mariadb/how-to/manage',
          label: 'Manage users and databases',
        },
        {
          type: 'doc',
          id: 'mariadb/how-to/export-import-data',
          label: 'Export and import data',
        },
        {
          type: 'doc',
          id: 'mariadb/how-to/backup',
          label: 'Backup & restore data',
        },
        {
          type: 'doc',
          id: 'mariadb/how-to/scale',
          label: 'Scale MariaDB service',
        },
        {
          type: 'doc',
          id: 'mariadb/how-to/control',
          label: 'Stop, start and delete MariaDB service',
        },
      ],
    },
    {
      type: 'category',
      label: 'Technical details',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'mariadb/tech-details/cluster',
          label: 'MariaDB cluster asynchronous behaviour',
        },
        {
          type: 'doc',
          id: 'mariadb/tech-details/limitations',
          label: 'Technical limitations of MariaDB cluster',
        },
      ],
    },
    // {
    //   type: 'doc',
    //   id: 'mariadb/faq',
    //   label: 'FAQ',
    //   customProps: {
    //     sidebar_is_title: true,
    //     sidebar_icon: 'chat-bubble-left-right',
    //   },
    // },
  ],
  postgresql: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'postgresql/overview',
      label: 'Zerops PostgreSQL Service',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'postgresql',
      },
    },
    {
      type: 'category',
      label: 'How-to',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'postgresql/how-to/create',
          label: 'Create & import',
        },
        {
          type: 'doc',
          id: 'postgresql/how-to/connect',
          label: 'Connect',
        },
        {
          type: 'doc',
          id: 'postgresql/how-to/scale',
          label: 'Scale & profiles',
        },
        {
          type: 'doc',
          id: 'postgresql/how-to/manage',
          label: 'Manage & data',
        },
        {
          type: 'doc',
          id: 'postgresql/how-to/control',
          label: 'Stop, start & delete',
        },
      ],
    },
    //    {
    //      type: "category",
    //      label: "Technical details",
    //      collapsible: false,
    //      customProps: {
    //        sidebar_is_group_headline: true,
    //      },
    //      items: [
    //        {
    //          type: "doc",
    //          id: "postgresql/tech-details/cluster",
    //          label: "PostgreSQL cluster asynchronous behaviour",
    //        },
    //        {
    //          type: "doc",
    //          id: "postgresql/tech-details/limitations",
    //          label: "Technical limitations of PostgreSQL cluster",
    //        },
    //      ],
    //    },
  ],
  elasticsearch: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'elasticsearch/overview',
      label: 'Zerops Elasticsearch Service',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'elasticsearch',
      },
    },
  ],
  typesense: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'typesense/overview',
      label: 'Zerops Typesense Service',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'typesense',
      },
    },
  ],
  meilisearch: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'meilisearch/overview',
      label: 'Zerops Meilisearch Service',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'meilisearch',
      },
    },
  ],
  valkey: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'valkey/overview',
      label: 'Zerops Valkey Service',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'valkey',
      },
    },
  ],
  qdrant: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'qdrant/overview',
      label: 'Zerops Qdrant Service',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'qdrant',
      },
    },
  ],
  nats: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'nats/overview',
      label: 'Zerops NATS Service',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'nats',
      },
    },
  ],
  kafka: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'kafka/overview',
      label: 'Zerops Kafka Service',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'kafka',
      },
    },
  ],
  clickhouse: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'clickhouse/overview',
      label: 'Zerops Clickhouse Service',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'clickhouse',
      },
    },
  ],
  storage: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'storage/overview',
      label: 'Storage overview',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'archive-box',
      },
    },
  ],
  localstorage: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'local-storage/overview',
      label: 'Local Storage overview',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'circle-stack',
      },
    },
    {
      type: 'category',
      label: 'How-to',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
        sidebar_icon: 'academic-cap-solid',
      },
      items: [
        {
          type: 'doc',
          id: 'local-storage/how-to/create',
          label: 'Create Local Storage',
        },
        {
          type: 'doc',
          id: 'local-storage/how-to/connect',
          label: 'Mount to a service',
        },
        {
          type: 'doc',
          id: 'local-storage/how-to/manage',
          label: 'Manage & backups',
        },
        {
          type: 'doc',
          id: 'local-storage/how-to/migrate-from-shared-storage',
          label: 'Migrate from Shared Storage',
        },
      ],
    },
    {
      type: 'doc',
      id: 'local-storage/tech-details',
      label: 'Technical details',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'document-text',
      },
    },
  ],
  seaweedfs: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'seaweedfs/overview',
      label: 'SeaweedFS overview',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'seaweedfs',
      },
    },
    {
      type: 'category',
      label: 'How-to',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
        sidebar_icon: 'academic-cap-solid',
      },
      items: [
        {
          type: 'doc',
          id: 'seaweedfs/how-to/migrate-from-shared-storage',
          label: 'Migrate from Shared Storage',
        },
      ],
    },
  ],
  sharedstorage: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'shared-storage/overview',
      label: 'Shared storage (deprecated)',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'servers-connected',
      },
    },
  ],
  objectstorage: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'object-storage/overview',
      label: 'Object Storage Overview',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'server',
      },
    },
    {
      type: 'category',
      label: 'How-to',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
        sidebar_icon: 'academic-cap-solid',
      },
      items: [
        {
          type: 'doc',
          id: 'object-storage/how-to/create',
          label: 'Create object storage service',
        },
        {
          type: 'doc',
          id: 'object-storage/how-to/update-bucket',
          label: 'Change bucket size or access policy',
        },
        {
          type: 'doc',
          id: 'object-storage/how-to/access',
          label: 'Access object storage service',
        },
        {
          type: 'doc',
          id: 'object-storage/how-to/controls',
          label: 'Stop, start & delete object storage service',
        },
        {
          type: 'doc',
          id: 'object-storage/how-to/curl-file',
          label: 'Download file from a private bucket',
        },
      ],
    },
  ],
  deno: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'deno/overview',
      label: 'Deno',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'deno',
      },
    },
    {
      type: 'category',
      label: 'Management',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'deno/how-to/create',
          label: 'Create Deno service',
        },
        {
          type: 'doc',
          id: 'deno/how-to/upgrade',
          label: 'Upgrade Deno service',
        },
        {
          type: 'doc',
          id: 'deno/how-to/controls',
          label: 'Stop, start & delete Deno runtime service',
        },
      ],
    },
    {
      type: 'category',
      label: 'Configuration & Environment',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'deno/how-to/env-variables',
          label: 'Manage environment variables',
        },
        {
          type: 'doc',
          id: 'deno/how-to/customize-runtime',
          label: 'Customize Deno runtime',
        },
        {
          type: 'doc',
          id: 'deno/how-to/scaling',
          label: 'Scale Deno runtime service',
        },
      ],
    },
    {
      type: 'category',
      label: 'Build & Deployment',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'deno/how-to/build-pipeline',
          label: 'Configure build & deploy pipeline',
        },
        {
          type: 'doc',
          id: 'deno/how-to/trigger-pipeline',
          label: 'Trigger build pipeline',
        },
        {
          type: 'doc',
          id: 'deno/how-to/build-process',
          label: 'Build process',
        },
        {
          type: 'doc',
          id: 'deno/how-to/deploy-process',
          label: 'Deploy process',
        },
      ],
    },
    {
      type: 'category',
      label: 'Maintenance & Monitoring',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'deno/how-to/logs',
          label: 'Setup & access logs',
        },
        {
          type: 'doc',
          id: 'deno/how-to/filebrowser',
          label: 'Browse container files',
        },
      ],
    },
  ],
  bun: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'bun/overview',
      label: 'Bun',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'bun',
      },
    },
    {
      type: 'category',
      label: 'Management',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'bun/how-to/create',
          label: 'Create Bun service',
        },
        {
          type: 'doc',
          id: 'bun/how-to/upgrade',
          label: 'Upgrade Bun service',
        },
        {
          type: 'doc',
          id: 'bun/how-to/controls',
          label: 'Stop, start & delete Bun runtime service',
        },
      ],
    },
    {
      type: 'category',
      label: 'Configuration & Environment',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'bun/how-to/env-variables',
          label: 'Manage environment variables',
        },
        {
          type: 'doc',
          id: 'bun/how-to/customize-runtime',
          label: 'Customize Bun runtime',
        },
        {
          type: 'doc',
          id: 'bun/how-to/scaling',
          label: 'Scale Bun runtime service',
        },
      ],
    },
    {
      type: 'category',
      label: 'Build & Deployment',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'bun/how-to/build-pipeline',
          label: 'Configure build & deploy pipeline',
        },
        {
          type: 'doc',
          id: 'bun/how-to/trigger-pipeline',
          label: 'Trigger build pipeline',
        },
        {
          type: 'doc',
          id: 'bun/how-to/build-process',
          label: 'Build process',
        },
        {
          type: 'doc',
          id: 'bun/how-to/deploy-process',
          label: 'Deploy process',
        },
      ],
    },
    {
      type: 'category',
      label: 'Maintenance & Monitoring',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'bun/how-to/logs',
          label: 'Setup & access logs',
        },
        {
          type: 'doc',
          id: 'bun/how-to/filebrowser',
          label: 'Browse container files',
        },
      ],
    },
  ],
  gleam: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'gleam/overview',
      label: 'Gleam',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'gleam',
      },
    },
    {
      type: 'category',
      label: 'Management',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'gleam/how-to/create',
          label: 'Create Gleam service',
        },
        {
          type: 'doc',
          id: 'gleam/how-to/upgrade',
          label: 'Upgrade Gleam service',
        },
        {
          type: 'doc',
          id: 'gleam/how-to/controls',
          label: 'Stop, start & delete Gleam runtime service',
        },
      ],
    },
    {
      type: 'category',
      label: 'Configuration & Environment',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'gleam/how-to/env-variables',
          label: 'Manage environment variables',
        },
        {
          type: 'doc',
          id: 'gleam/how-to/customize-runtime',
          label: 'Customize Gleam runtime',
        },
        {
          type: 'doc',
          id: 'gleam/how-to/scaling',
          label: 'Scale Gleam runtime service',
        },
      ],
    },
    {
      type: 'category',
      label: 'Build & Deployment',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'gleam/how-to/build-pipeline',
          label: 'Configure build & deploy pipeline',
        },
        {
          type: 'doc',
          id: 'gleam/how-to/trigger-pipeline',
          label: 'Trigger build pipeline',
        },
        {
          type: 'doc',
          id: 'gleam/how-to/build-process',
          label: 'Build process',
        },
        {
          type: 'doc',
          id: 'gleam/how-to/deploy-process',
          label: 'Deploy process',
        },
      ],
    },
    {
      type: 'category',
      label: 'Maintenance & Monitoring',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'gleam/how-to/logs',
          label: 'Setup & access logs',
        },
        {
          type: 'doc',
          id: 'gleam/how-to/filebrowser',
          label: 'Browse container files',
        },
      ],
    },
  ],
  ruby: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'ruby/overview',
      label: 'Ruby',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'ruby',
      },
    },
    {
      type: 'category',
      label: 'Management',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'ruby/how-to/create',
          label: 'Create Ruby service',
        },
        {
          type: 'doc',
          id: 'ruby/how-to/upgrade',
          label: 'Upgrade Ruby service',
        },
        {
          type: 'doc',
          id: 'ruby/how-to/controls',
          label: 'Stop, start & delete Ruby runtime service',
        },
      ],
    },
    {
      type: 'category',
      label: 'Configuration & Environment',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'ruby/how-to/env-variables',
          label: 'Manage environment variables',
        },
        {
          type: 'doc',
          id: 'ruby/how-to/customize-runtime',
          label: 'Customize Ruby runtime',
        },
        {
          type: 'doc',
          id: 'ruby/how-to/scaling',
          label: 'Scale Ruby runtime service',
        },
      ],
    },
    {
      type: 'category',
      label: 'Build & Deployment',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'ruby/how-to/build-pipeline',
          label: 'Configure build & deploy pipeline',
        },
        {
          type: 'doc',
          id: 'ruby/how-to/trigger-pipeline',
          label: 'Trigger build pipeline',
        },
        {
          type: 'doc',
          id: 'ruby/how-to/build-process',
          label: 'Build process',
        },
        {
          type: 'doc',
          id: 'ruby/how-to/deploy-process',
          label: 'Deploy process',
        },
      ],
    },
    {
      type: 'category',
      label: 'Maintenance & Monitoring',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'ruby/how-to/logs',
          label: 'Setup & access logs',
        },
        {
          type: 'doc',
          id: 'ruby/how-to/filebrowser',
          label: 'Browse container files',
        },
      ],
    },
  ],
  elixir: [
    {
      type: 'ref',
      id: 'homepage',
      label: 'Back to home',
      customProps: {
        sidebar_is_back_link: true,
        sidebar_icon: 'back-arrow',
      },
    },
    {
      type: 'doc',
      id: 'elixir/overview',
      label: 'Elixir',
      customProps: {
        sidebar_is_title: true,
        sidebar_icon: 'elixir',
      },
    },
    {
      type: 'category',
      label: 'Management',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'elixir/how-to/create',
          label: 'Create Elixir service',
        },
        {
          type: 'doc',
          id: 'elixir/how-to/upgrade',
          label: 'Upgrade Elixir service',
        },
        {
          type: 'doc',
          id: 'elixir/how-to/controls',
          label: 'Stop, start & delete Elixir runtime service',
        },
      ],
    },
    {
      type: 'category',
      label: 'Configuration & Environment',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'elixir/how-to/env-variables',
          label: 'Manage environment variables',
        },
        {
          type: 'doc',
          id: 'elixir/how-to/customize-runtime',
          label: 'Customize Elixir runtime',
        },
        {
          type: 'doc',
          id: 'elixir/how-to/scaling',
          label: 'Scale Elixir runtime service',
        },
      ],
    },
    {
      type: 'category',
      label: 'Build & Deployment',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'elixir/how-to/build-pipeline',
          label: 'Configure build & deploy pipeline',
        },
        {
          type: 'doc',
          id: 'elixir/how-to/trigger-pipeline',
          label: 'Trigger build pipeline',
        },
        {
          type: 'doc',
          id: 'elixir/how-to/build-process',
          label: 'Build process',
        },
        {
          type: 'doc',
          id: 'elixir/how-to/deploy-process',
          label: 'Deploy process',
        },
      ],
    },
    {
      type: 'category',
      label: 'Maintenance & Monitoring',
      collapsible: false,
      customProps: {
        sidebar_is_group_headline: true,
      },
      items: [
        {
          type: 'doc',
          id: 'elixir/how-to/logs',
          label: 'Setup & access logs',
        },
        {
          type: 'doc',
          id: 'elixir/how-to/filebrowser',
          label: 'Browse container files',
        },
      ],
    },
  ],
  //  laravel: [
  //    {
  //      type: 'ref',
  //      id: 'homepage',
  //      label: 'Back to home',
  //      customProps: {
  //        sidebar_is_back_link: true,
  //        sidebar_icon: 'back-arrow',
  //      },
  //    },
  //    {
  //      type: 'doc',
  //      id: 'frameworks/laravel',
  //      label: 'Laravel',
  //      customProps: {
  //        sidebar_is_title: true,
  //        sidebar_icon: 'laravel',
  //      },
  //    },
  //    {
  //      type: 'doc',
  //      id: 'frameworks/laravel/introduction',
  //      label: 'Quickstart Guide',
  //      customProps: {
  //        sidebar_icon: 'rocket-launch',
  //      },
  //    },
  //    {
  //      type: 'category',
  //      label: 'Features',
  //      collapsible: false,
  //      customProps: {
  //        sidebar_is_group_headline: true,
  //      },
  //      items: [
  //        {
  //          type: 'doc',
  //          id: 'frameworks/laravel/env-variables',
  //          label: 'Environment Variables',
  //        },
  ////        {
  ////          type: 'doc',
  ////          id: 'frameworks/laravel/local-development',
  ////          label: 'Local Development',
  ////        },
  //        {
  //          type: 'doc',
  //          id: 'frameworks/laravel/migrations',
  //          label: 'Database Migrations',
  //        },
  //        {
  //          type: 'doc',
  //          id: 'frameworks/laravel/redis',
  //          label: 'Cache & Queue with Redis',
  //        },
  //        {
  //          type: 'doc',
  //          id: 'frameworks/laravel/cron',
  //          label: 'Schedule Jobs & CRON',
  //        },
  //        {
  //          type: 'doc',
  //          id: 'frameworks/laravel/smtp',
  //          label: 'SMTP Configuration',
  //        },
  //        {
  //          type: 'doc',
  //          id: 'frameworks/laravel/logs',
  //          label: 'Logs',
  //        },
  //      ],
  //    },
  //      {
  //        type: 'html',
  //        value: 'Recipes',
  //        customProps: {
  //          sidebar_is_group_divider: true,
  //        },
  //        className: 'homepage-sidebar-item',
  //      },
  //    {
  //      type: 'category',
  //      label: 'Minimal',
  //      collapsible: true,
  //      customProps: {
  //        sidebar_is_group_headline: true,
  //      },
  //      items: [
  //        {
  //          type: 'doc',
  //          id: 'frameworks/laravel/recipes/minimal-local',
  //          label: 'Local Development',
  //        },
  //        {
  //          type: 'doc',
  //          id: 'frameworks/laravel/recipes/minimal-devel',
  //          label: 'Stage Environment',
  //        },
  //        {
  //          type: 'doc',
  //          id: 'frameworks/laravel/recipes/minimal-prod',
  //          label: 'Production',
  //        },
  //      ],
  //    },
  //    {
  //      type: 'category',
  //      label: 'Jetstream',
  //      collapsible: true,
  //      customProps: {
  //        sidebar_is_group_headline: true,
  //      },
  //      items: [
  //        {
  //          type: 'doc',
  //          id: 'frameworks/laravel/recipes/jetstream-local',
  //          label: 'Local Development',
  //        },
  //        {
  //          type: 'doc',
  //          id: 'frameworks/laravel/recipes/jetstream-devel',
  //          label: 'Stage Environment',
  //        },
  //        {
  //          type: 'doc',
  //          id: 'frameworks/laravel/recipes/jetstream-prod',
  //          label: 'Production',
  //        },
  //      ],
  //    },
  //    {
  //      type: 'category',
  //      label: 'Filament',
  //      collapsible: true,
  //      customProps: {
  //        sidebar_is_group_headline: true,
  //      },
  //      items: [
  //        {
  //          type: 'doc',
  //          id: 'frameworks/laravel/recipes/filament-local',
  //          label: 'Local Development',
  //        },
  //        {
  //          type: 'doc',
  //          id: 'frameworks/laravel/recipes/filament-devel',
  //          label: 'Stage Environment',
  //        },
  //        {
  //          type: 'doc',
  //          id: 'frameworks/laravel/recipes/filament-prod',
  //          label: 'Production',
  //        },
  //      ],
  //    },
  //    {
  //      type: 'category',
  //      label: 'Twill CMS',
  //      collapsible: true,
  //      customProps: {
  //        sidebar_is_group_headline: true,
  //      },
  //      items: [
  //        {
  //          type: 'doc',
  //          id: 'frameworks/laravel/recipes/twill-local',
  //          label: 'Local Development',
  //        },
  //        {
  //          type: 'doc',
  //          id: 'frameworks/laravel/recipes/twill-devel',
  //          label: 'Stage Environment',
  //        },
  //        {
  //          type: 'doc',
  //          id: 'frameworks/laravel/recipes/twill-prod',
  //          label: 'Production',
  //        },
  //      ],
  //    },
  //    {
  //      type: 'doc',
  //      id: 'frameworks/laravel/faq',
  //      label: 'FAQ',
  //      customProps: {
  //        sidebar_is_title: true,
  //        sidebar_icon: 'chat-bubble-left-right',
  //      },
  //    },
  //  ],
};
