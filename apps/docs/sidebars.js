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
        sidebar_icon: 'mate',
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
      label: 'Get started',
      collapsible: false,
      customProps: { sidebar_is_group_headline: true },
      items: [
        { type: 'doc', id: 'mate/first-project', label: 'Quickstart' },
        { type: 'doc', id: 'mate/existing-project', label: 'Start from existing code' },
        { type: 'doc', id: 'mate/comparison', label: 'Mate and other tools' },
      ],
    },
    {
      type: 'category',
      label: 'Core concepts',
      collapsible: false,
      customProps: { sidebar_is_group_headline: true },
      items: [
        { type: 'doc', id: 'mate/how-it-works', label: 'How changes work' },
        { type: 'doc', id: 'mate/under-the-hood', label: 'Infrastructure and environments' },
        { type: 'doc', id: 'mate/workspace', label: 'Projects and workspaces' },
        { type: 'doc', id: 'mate/agents', label: 'Coding agents and models' },
      ],
    },
    {
      type: 'category',
      label: 'Development',
      collapsible: false,
      customProps: { sidebar_is_group_headline: true },
      items: [
        { type: 'doc', id: 'mate/working-with-your-mate', label: 'Working with your Mate' },
        { type: 'doc', id: 'mate/git', label: 'Git and GitHub' },
        { type: 'doc', id: 'mate/which-address', label: 'Previews, URLs and Stages' },
        { type: 'doc', id: 'mate/review-changes', label: 'Review and merge' },
      ],
    },
    {
      type: 'category',
      label: 'Collaboration and automation',
      collapsible: false,
      customProps: { sidebar_is_group_headline: true },
      items: [
        { type: 'doc', id: 'mate/team', label: 'Team access and approvals' },
        { type: 'doc', id: 'mate/task-board', label: 'Task Board' },
        { type: 'doc', id: 'mate/automated-mates', label: 'Automated Mates' },
        { type: 'doc', id: 'mate/task-sources', label: 'Task sources' },
        { type: 'doc', id: 'mate/crews', label: 'Agent crews' },
      ],
    },
    {
      type: 'category',
      label: 'Deployment and operations',
      collapsible: false,
      customProps: { sidebar_is_group_headline: true },
      items: [
        { type: 'doc', id: 'mate/release', label: 'Release to Production' },
        { type: 'doc', id: 'mate/domains', label: 'Custom domains' },
        { type: 'doc', id: 'mate/secrets', label: 'Secrets and environment variables' },
        { type: 'doc', id: 'mate/change-a-live-app', label: 'Update a live app' },
        { type: 'doc', id: 'mate/running-your-app', label: 'Logs and rollback' },
      ],
    },
    {
      type: 'category',
      label: 'Reference',
      collapsible: false,
      customProps: { sidebar_is_group_headline: true },
      items: [
        { type: 'doc', id: 'mate/usage', label: 'Usage, costs and limits' },
        { type: 'doc', id: 'mate/troubleshooting', label: 'Troubleshooting' },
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
