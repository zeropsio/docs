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

const heading = (value) => ({ type: 'html', value, customProps: { sidebar_is_group_divider: true }, className: 'homepage-sidebar-item' });
const doc = (id, label, icon) => ({ type: 'doc', id, label, customProps: { sidebar_icon: icon }, className: 'homepage-sidebar-item' });
const page = (id, label) => ({ type: 'doc', id, label });
// A page that belongs to another tab. The arrow in the menu says so.
const elsewhere = (href, label, icon) => ({ type: 'link', href, label, customProps: { sidebar_icon: icon }, className: 'homepage-sidebar-item other-tab-link' });
const group = (label, icon, items, id) => ({ type: 'category', label, collapsed: true, ...(id && { link: { type: 'doc', id } }), customProps: { sidebar_icon: icon }, className: 'homepage-sidebar-item', items });
// A language, web server, data or storage service: one page, listed in the Building blocks menu.
const language = (id, label, icon) => ({ type: 'doc', id, label, customProps: { sidebar_icon: icon } });
const section = (label, items) => ({ type: 'category', label, collapsible: false, customProps: { sidebar_is_group_headline: true }, items });

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
module.exports = {
  // Building blocks: what is true whoever built the app, you or a Mate.
  homepage: [
    heading('Start'),
    doc('features/infrastructure', 'Projects, services and containers', 'server-stack'),
    doc('features/services', 'All services', 'squares-plus'),

    heading('Compute'),
    doc('features/container-vs-vm', 'Containers, VMs and sandboxes', 'zerops-box'),
    group('Languages and web servers', 'command-line', [
      language('nodejs/overview', 'Node.js', 'nodejs'),
      language('php/overview', 'PHP', 'php'),
      language('python/overview', 'Python', 'python'),
      language('go/overview', 'Go', 'go'),
      language('dotnet/overview', '.NET', 'dotnet'),
      language('rust/overview', 'Rust', 'rust'),
      language('java/overview', 'Java', 'java'),
      language('deno/overview', 'Deno', 'deno'),
      language('bun/overview', 'Bun', 'bun'),
      language('elixir/overview', 'Elixir', 'elixir'),
      language('gleam/overview', 'Gleam', 'gleam'),
      language('ruby/overview', 'Ruby', 'ruby'),
      language('nginx/overview', 'Nginx', 'nginx'),
      language('static/overview', 'Static', 'computer-desktop'),
    ]),
    group('Linux, Docker and Swarm', 'servers-connected', [
      language('ubuntu/overview', 'Ubuntu', 'ubuntu'),
      language('alpine/overview', 'Alpine', 'alpine'),
      language('docker/overview', 'Docker', 'docker'),
      language('swarm/overview', 'Swarm', 'servers-connected'),
      language('swarm/how-to/use', 'Swarm: work with the pool', 'command-line'),
    ]),
    doc('agents/choose-runtime-base', 'Choose a base', 'adjustments'),
    group('Work with a service', 'tools', [
      page('features/create-service', 'Create a service'),
      page('features/manage-service', 'Stop, start, restart and delete'),
      page('features/customize-runtime', 'Customize the runtime and web server'),
      page('features/upgrade-runtime', 'Change the version'),
      page('features/file-browser', 'Browse container files'),
    ]),

    heading('Data'),
    group('Choose a service', 'magnifying-glass', [
      page('agents/choose-database', 'Database'),
      page('agents/choose-queue', 'Message queue'),
      page('agents/choose-search', 'Search engine'),
    ]),
    group('Databases, search and queues', 'circle-stack', [
      language('postgresql/overview', 'PostgreSQL', 'postgresql'),
      language('mariadb/overview', 'MariaDB (MySQL)', 'mariadb'),
      language('clickhouse/overview', 'ClickHouse', 'clickhouse'),
      language('valkey/overview', 'Valkey (Redis)', 'valkey'),
      language('elasticsearch/overview', 'Elasticsearch', 'elasticsearch'),
      language('meilisearch/overview', 'Meilisearch', 'meilisearch'),
      language('typesense/overview', 'Typesense', 'typesense'),
      language('qdrant/overview', 'Qdrant', 'qdrant'),
      language('nats/overview', 'NATS', 'nats'),
      language('kafka/overview', 'Kafka', 'kafka'),
    ]),
    group('Files', 'cube-solid', [
      language('storage/overview', 'Choose a storage', 'archive-box'),
      language('object-storage/overview', 'Object storage', 'cube-solid'),
      language('local-storage/overview', 'Local Storage', 'circle-stack'),
      language('seaweedfs/overview', 'SeaweedFS', 'seaweedfs'),
      language('shared-storage/overview', 'Migrate from Shared Storage', 'archive-box'),
    ]),
    doc('features/backup', 'Backup and restore', 'archive-box'),

    heading('Network'),
    doc('features/access', 'Networking', 'globe-europe'),
    doc('references/networking/public-access', 'Public access', 'globe-europe'),
    group('DNS records', 'dns', [
      page('references/networking/cloudflare', 'Cloudflare'),
    ], 'references/networking/dns'),
    doc('references/networking/l7-balancer-config', 'HTTP balancer', 'balancer'),
    doc('references/networking/vpn', 'VPN', 'vpn'),
    doc('references/networking/ssh', 'SSH', 'command-line'),
    doc('references/networking/firewall', 'Outbound ports and email', 'firewall'),
    doc('references/networking/zerops-ca', 'Zerops CA', 'key-solid'),
    doc('features/cdn', 'CDN', 'cdn'),

    heading('Run'),
    group('How a deploy works', 'rocket-launch', [
      page('features/build-cache', 'Build cache'),
    ], 'features/pipeline'),
    group('zerops.yaml', 'document-text', [
      page('zerops-yaml/base-list', 'Bases'),
    ], 'zerops-yaml/specification'),
    doc('zerops-yaml/cron', 'Cron jobs', 'arrow-path'),
    doc('features/scaling', 'Scaling and high availability', 'adjustments'),
    doc('features/env-variables', 'Environment variables', 'key'),
    doc('references/logging', 'Logs', 'list-bullet'),
    doc('references/metrics', 'Metrics and tracing', 'chart-bar'),

    heading('Control Zerops'),
    doc('references/api', 'API', 'curly-braces'),
    group('zCLI', 'window', [
      page('references/zcli/configuration', 'Configuration'),
      page('references/zcli/commands', 'Commands'),
    ], 'references/cli'),
    doc('references/zsc', 'zsc', 'command-line'),
    group('Import YAML', 'cloud-arrow-up', [
      page('references/import-yaml/pre-processor', 'Generated values'),
      page('references/import-yaml/type-list', 'Service types'),
    ], 'references/import'),
    group('Terraform and others', 'terraform', [
      page('references/terraform', 'Terraform and OpenTofu'),
      page('references/pulumi', 'Pulumi'),
      page('references/alchemy', 'Alchemy'),
    ]),
    group('Zerops in your own editor (ZCP)', 'sparkles', [
      page('zcp/setup/hosted-workspace', 'Hosted workspace'),
      page('zcp/setup/local-agent-bridge', 'On your computer'),
      page('zcp/workflows/build-with-zcp', 'Build, check and deliver'),
      page('zcp/security/tokens-and-project-access', 'Access and tokens'),
      page('zcp/reference/troubleshooting', 'Troubleshooting and reference'),
      { type: 'link', href: '/cloud/production', label: 'Take your app to production', className: 'other-tab-link' },
    ], 'zcp/overview'),
    group('Docs for AI agents', 'book-open', [
      page('agents/configuration', 'Configuration reference'),
      page('agents/managed-services', 'Managed services reference'),
    ], 'agents/overview'),

    heading('Account and billing'),
    doc('features/rbac', 'Team and roles', 'users'),
    doc('features/account-security', 'Account and security', 'key'),
    doc('features/access-tokens', 'Access tokens', 'key-solid'),
    doc('billing/pricing', 'Pricing', 'currency-dollar'),
    doc('billing/overview', 'Billing', 'receipt-percent'),

    heading('Help'),
    doc('help/troubleshooting', 'Troubleshooting', 'tools'),
    doc('help/maintenance', 'Maintenance and availability', 'cloudok'),
    doc('help/contacts', 'Contact us', 'chat-bubble-left-right'),
    doc('company/about', 'About Zerops', 'information-circle'),
    doc('company/branding', 'Brand assets', 'photo-solid'),
  ],
  // Cloud: what you do yourself with your own code.
  cloud: [
    { type: 'doc', id: 'cloud/overview', label: 'Zerops Cloud', customProps: { sidebar_is_title: true, sidebar_icon: 'cloud' } },
    section('Start', [
      page('quickstart/quickstart', 'Quickstart'),
      page('quickstart/quickstart-going-further', 'Deploy your first app'),
      page('cloud/how-it-works', 'How Zerops Cloud works'),
      page('cloud/comparison', 'Cloud vs other platforms'),
    ]),
    section('Build and deploy', [
      page('references/github-integration', 'GitHub and GitLab'),
      page('features/debug-mode', 'Debug a build'),
      page('features/local-remote-development', 'Develop against your project'),
    ]),
    section('Go live', [
      page('cloud/production', 'Take your app to production'),
      page('agents/production-checklist', 'Production checklist'),
    ]),
    section('Building blocks', [
      elsewhere('/features/pipeline', 'How a deploy works'),
      elsewhere('/zerops-yaml/specification', 'zerops.yaml'),
      elsewhere('/references/networking/public-access', 'Public access and domains'),
      elsewhere('/features/env-variables', 'Environment variables'),
      elsewhere('/features/scaling', 'Scaling and high availability'),
      elsewhere('/references/logging', 'Logs'),
      elsewhere('/features/services', 'All services'),
    ]),
  ],
  // In the order that people meet it: start, work, go live, then the team.
  mate: [
    { type: 'doc', id: 'mate/overview', label: 'Zerops Mate', customProps: { sidebar_is_title: true, sidebar_icon: 'mate' } },
    section('Start', [
      page('mate/first-project', 'Quickstart'),
      page('mate/how-it-works', 'From a request to a live app'),
      page('mate/existing-project', 'Start from existing code'),
      page('mate/agents', 'Coding agents and models'),
      page('mate/comparison', 'Mate vs other tools'),
    ]),
    section('Work with your Mate', [
      page('mate/working-with-your-mate', 'Working with your Mate'),
      page('mate/review-changes', 'Review and merge'),
      page('mate/which-address', 'Links and addresses'),
      page('mate/workspace', 'Find your way around'),
      page('mate/your-computer', 'Your own computer'),
    ]),
    section('Go live and keep it running', [
      page('mate/release', 'Release to Production'),
      page('mate/domains', 'Domains'),
      page('mate/secrets', 'Secrets'),
      page('mate/keep-running', 'Keep your app running'),
      page('mate/change-a-live-app', 'Update a live app'),
      page('mate/running-your-app', 'Fix a live app'),
      page('mate/stages', 'Stages'),
      page('mate/own-pipeline', 'Deploy with your own pipeline'),
    ]),
    section('Team and automation', [
      page('mate/team', 'Team access and approvals'),
      page('mate/task-board', 'Task Board'),
      page('mate/automated-mates', 'Automated Mates'),
      page('mate/task-sources', 'Task sources'),
      page('mate/crews', 'Crews'),
      page('mate/across-projects', 'Other Mates and Chief'),
    ]),
    section('Reference', [
      page('mate/under-the-hood', 'Infrastructure and environments'),
      page('mate/git', 'Git and GitHub'),
      page('mate/usage', 'Costs and limits'),
      page('mate/pause-or-remove', 'Pause, keep or remove'),
      page('mate/troubleshooting', 'Troubleshooting'),
    ]),
  ],
  // First sandbox first, then the workspace they all run in.
  zbox: [
    { type: 'doc', id: 'zbox/overview', label: 'Zerops Box', customProps: { sidebar_is_title: true, sidebar_icon: 'box' } },
    section('Start', [
      page('zbox/getting-started', 'Your first sandbox'),
      page('zbox/access', 'Console, API key and tokens'),
      page('zbox/comparison', 'Box vs other sandboxes'),
    ]),
    section('Sandboxes', [
      page('zbox/lifecycle', 'Lifecycle'),
      page('zbox/commands', 'Commands and files'),
      page('zbox/networking', 'Ports, SSH and network'),
      page('zbox/secrets', 'Secrets'),
      page('zbox/connectors', 'Connectors'),
      page('zbox/images', 'Images: bases and templates'),
    ]),
    section('Workspace', [
      page('zbox/workspace-service', 'The Box Workspace service'),
      page('zbox/workspace-settings', 'Capacity and policy'),
      page('zbox/isolation', 'Isolation and security'),
      page('zbox/monitoring', 'Events, webhooks, metrics and logs'),
      page('zbox/export', 'Export and import'),
    ]),
    section('Reference', [
      page('zbox/api', 'HTTP API'),
      page('zbox/cli', 'zbox CLI and MCP server'),
      page('zbox/pricing', 'Pricing'),
      page('zbox/faq', 'Limits and common questions'),
    ]),
  ],
};
