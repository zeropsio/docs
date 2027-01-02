// The text version of each <Diagram name="…" />. The .md pages and llms.txt print it in place of the drawing,
// so keep it in step with index.tsx.
module.exports = {
  home: {
    title: 'Where a Mate works and where your app runs',
    text: 'Your Mate builds in an environment of its own, with a real database, cache and storage. Production runs the same services, and only you release to it.',
  },
  deploy: {
    title: 'How a deploy works',
    text: [
      'A deploy starts with a push to GitHub or GitLab, with `zcli push`, or from your Mate.',
      '1. **Build**, in a temporary container: install build tools, download your code, run prepare commands (optional), run build commands, store the result, cache files (optional). The container is deleted after the build.',
      '2. **Prepare** (optional), for extra packages: start from the base, copy build files (optional), run prepare commands, save the result as an image. The image is kept and reused.',
      '3. **Run**, in as many new containers as you run now: set up the runtime, download the result, run init commands (optional), run the start command, wait for the readiness check (optional).',
      '',
      'Visitors move to the new version once it is ready. The old version answers until then and gets 5 seconds to finish. If the build fails, the old version keeps running.',
    ].join('\n'),
  },
  live: {
    title: 'From a request to a live app',
    text: [
      'In your Mate’s environment:',
      '1. **Draft** changes while you talk. You accept it.',
      '2. **Preview** is built with everything merged so far. You merge it.',
      '3. **Merged app** holds all merged work.',
      '',
      'All three share one real set of services, such as a database, a cache and storage. When you release, the merged app goes to **Production**, which your visitors use. Production has data of its own, and your Mate can’t change it. The first time, Release is called Put live.',
    ].join('\n'),
  },
  core: {
    title: 'The two project cores',
    text: [
      '- **Lightweight**: the balancer and firewall, HTTP balancer, logger and statistics share one container. The project is out of reach during maintenance.',
      '- **Serious**: each part runs on its own. The balancer and firewall have a standby, the HTTP balancer runs in two containers. The project stays reachable during maintenance. Logs and statistics can miss a few minutes.',
      '',
      'This is the project’s own core. Your app and databases need more than one container too to stay up. Moving to Serious can’t be undone.',
    ].join('\n'),
  },
  compute: {
    title: 'Where your code can run',
    text: [
      '- **Runtime service**, for your own code: containers that scale by themselves and start in about 2 seconds.',
      '- **Docker**, for an image or a Compose file: a virtual machine of the size you set. It starts in about 35 seconds.',
      '- **Swarm**, for many short tasks: your app asks for a container or a VM through an API, and hands it back.',
      '- **Box**, for code you don’t trust: isolated sandboxes in one workspace. Idle ones pause and wake where they stopped.',
    ].join('\n'),
  },
  request: {
    title: 'How a request reaches a service',
    text: [
      'A request from the internet comes in one of three ways:',
      '- **Zerops subdomain**, such as `app-1df2.prg1.zerops.app`: through a balancer shared by all Zerops projects. Made for testing, with uploads up to 50 MiB.',
      '- **Your own domain**, such as `https://my-app.com`: through your project’s own HTTP balancer, which terminates SSL and picks the service by its domain.',
      '- **IP address and port**, such as `203.0.113.7:5432`: through your project’s own balancer and firewall. Any TCP or UDP port, open to the addresses you allow.',
      '',
      'All three end in the private network inside your project. There, services call each other by hostname, such as `http://api:3000`, without HTTPS. Nothing is public until you open it. From your computer, the VPN brings you into this network.',
    ].join('\n'),
  },
  scaling: {
    title: 'Scaling and high availability',
    text: [
      '- **Resources**, in one container: CPU, RAM and disk grow and shrink with the load, between the limits you set.',
      '- **Containers**, for your code: containers join and leave with the load, between the fewest and the most you set. Two or more on different servers keep your app up during maintenance.',
      '- **HA mode**, for databases: a fixed group of containers with copies of your data. If one fails, the others answer. You choose it when you create the service.',
    ].join('\n'),
  },
  variables: {
    title: 'Where environment variables come from',
    text: [
      'An app reads variables from four places:',
      '- **`zerops.yaml`**: kept with your code, for the build or for the run. Changes with a deploy.',
      '- **Service variables**: custom and secret values kept in Zerops. A restart applies a change.',
      '- **Project variables**: go to every runtime service of the project. A restart applies a change.',
      '- **Generated variables**: made by Zerops, such as `hostname` or a database’s `connectionString`.',
      '',
      'The build and the running containers are separate. Each gets its own part of `zerops.yaml`, and both get the project variables.',
      '',
      'If the same key is set twice, the service wins over the project, and `zerops.yaml` wins over a custom or secret variable. A variable of another service is read by reference, such as `${db_password}`.',
    ].join('\n'),
  },
  backup: {
    title: 'Backup and restore',
    text: [
      '1. **Your data** is backed up every day, unless you change it. You can set your own schedule, or make a backup by hand, with a tag. Every backup is a full one.',
      '2. **Zerops keeps the backups,** encrypted with your project’s key. The newest daily, weekly and monthly ones stay, and so does every backup with a protected tag.',
      '3. **You restore:** download the backup, prepare the target, and restore with the service’s own tools. A backup goes into any service of the same type, in this project or another. The download is already decrypted.',
    ].join('\n'),
  },
  logs: {
    title: 'Where logs go',
    text: [
      '1. **Your services write:** runtime and database logs, and build and prepare logs. Each container has its own log.',
      '2. **The logger collects them.** It is part of the project core. You read every line in the Logs browser of the project, in the log of one service, with `zcli service log`, or in the VictoriaLogs UI.',
      '3. **Forwarding** (optional) sends a copy of every line to a service outside Zerops, for longer keeping and analysis: Better Stack, Papertrail, your own Logstash, or anything that reads syslog-ng.',
    ].join('\n'),
  },
  storage: {
    title: 'Where files can live',
    text: [
      '- **Container disk**, temporary: gone with every deploy. Each container has a disk of its own that the others can’t see. For scratch files only.',
      '- **Object storage**, for most files: reached over the S3 API. For uploads, media and backups. It stays available during maintenance.',
      '- **Local storage**, a real disk: attached to your containers, with real file locking. For SQLite and apps that keep their state in files. It lives on one machine.',
      '- **SeaweedFS**, for shared files: a network filesystem that your services mount or call over HTTP. It stays available during maintenance. Not for databases.',
    ].join('\n'),
  },
  box: {
    title: 'A Box workspace in your project',
    text: [
      'You manage a workspace with the `zbox` CLI, its HTTP API, the console at box.zerops.io, or `zbox mcp`.',
      '',
      'Inside your Zerops project:',
      '- **Box Workspace**, one VM, holds the sandboxes. Each sandbox is a small machine of its own, with its kernel, memory, disk and network. A parked one frees its CPU and memory and wakes where it stopped.',
      '- **Your services**, such as an app and a database, are on the same network. Sandboxes reach them only if you let them.',
      '',
      'You pay for the workspace like for any service, and the sandboxes in it cost nothing extra.',
    ].join('\n'),
  },
  balancer: {
    title: 'What the HTTP balancer does with a request',
    text: [
      '1. **A visitor** opens `https://my-app.com/api`. The encrypted connection ends at the balancer, which gets its certificates from Let’s Encrypt by itself.',
      '2. **The HTTP balancer** of your project terminates SSL, picks the service by domain and path, applies the rules of the location if it has any, and takes the containers of the service in turn. There is one for all your domains, free of charge.',
      '3. **The service** gets the request as plain HTTP. Only healthy containers get requests. Each request carries the visitor’s details in `X-Forwarded-*` headers.',
    ].join('\n'),
  },
  dns: {
    title: 'The DNS records for each kind of IP address',
    text: [
      '- **Dedicated IPv4**: an `A` record with the dedicated IPv4 of your project. An `AAAA` record with the IPv6 of your project is optional, for visitors with IPv6.',
      '- **Shared IPv4**: an `A` record with the shared IPv4 of the region, and a required `AAAA` record with the IPv6 of your project. It tells Zerops which project the domain belongs to.',
      '- **IPv6 only**: an `AAAA` record with the IPv6 of your project. Only visitors with IPv6 reach the domain.',
      '',
      'The records of your domain lead to your project. Its HTTP balancer passes each request to the service the domain belongs to.',
    ].join('\n'),
  },
  ssh: {
    title: 'Two ways into a container',
    text: [
      '- **Web terminal**, in the dashboard: a shell in your browser. It needs nothing and is always available.',
      '- **SSH**, in your own terminal: it needs zCLI and the VPN. SSH isolation can block it.',
      '',
      'Both open a shell in a container of a service on the private network of your project. Over SSH you name the service by its hostname, such as `ssh app`.',
    ].join('\n'),
  },
  cdn: {
    title: 'How the CDN delivers a file',
    text: [
      '1. **A visitor** asks for a file at its CDN address. Your page links the CDN address of a file, not the file on your service.',
      '2. **A CDN node** keeps a copy. On the first request it fetches the file from the origin. Later requests are answered from the copy. A copy stays 30 days unless you purge it sooner. Only public files are kept.',
      '3. **The origin** is in Zerops: the static files of a domain, or the files of an object storage.',
    ].join('\n'),
  },
  prepare: {
    title: 'Where the runtime is prepared in a deploy',
    text: [
      '1. **Build**, every deploy: runs your build commands in a temporary build container. It can hand files over with `addToRunPrepare`.',
      '2. **Prepare**, optional: the runtime prepare phase runs `run.prepareCommands` without your code and saves the result as a custom runtime image. The commands run once.',
      '3. **Run**: every new container of your app starts from the image. Zerops then puts the built code into it.',
    ].join('\n'),
  },
  release: {
    title: 'From development and stage to production',
    text: [
      '- **The development or staging project** holds the development and stage runtimes and a database without production data or secrets. You and your coding agent work here. Stage proves the change, and a push to the branch updates stage.',
      '- **The production project** has its own access, variables, backups and scaling. Your release process and you work here.',
      '',
      'A release tag takes a change from the first project to the second: it starts the build and the deploy in production.',
    ].join('\n'),
  },
  ways: {
    title: 'Three ways onto the private network of a project',
    text: [
      '- **Your computer and the VPN**: your editor and tools, your own Git credentials. Your computer joins the private network.',
      '- **A workspace in the browser**: VS Code in the browser, the tools in the hosted workspace. Nothing to install. The workspace is inside the project.',
      '- **Your editor over SSH**: your own editor, with the code and the tools in a container of the project.',
      '',
      'All three reach the same services by hostname and port, such as `db:5432`.',
    ].join('\n'),
  },
  mariadb: {
    title: 'A MariaDB cluster in HA mode',
    text: [
      '1. **Your app** talks to the proxies, not to a node.',
      '2. **Two proxies**, free of charge, run MaxScale. It reads each query and picks the node: writes go to the write node, reads go to the read nodes.',
      '3. **Three database containers** hold one write node and two read nodes. The read nodes follow a moment later, so a read right after a write can return old data.',
    ].join('\n'),
  },
  postgres: {
    title: 'The ports of a PostgreSQL service and who reaches them',
    text: [
      '- **`5432`, the primary**: from inside the project or over the VPN. Reads and writes. No TLS.',
      '- **`5433`, the replicas**, in HA mode only: from inside the project or over the VPN. Reads only, spread over both replicas. No TLS.',
      '- **`6432`, pgBouncer**: from the internet, by public IP. It pools connections to the primary. TLS is always required.',
      '',
      'Port `6432` also works inside the project, and is the one to use for many short connections.',
    ].join('\n'),
  },
  review: {
    title: 'From the agent’s change to production',
    text: [
      '1. **The development project** holds the development and stage runtimes, a database and the `zcp` service. The agent works here, through the `zcp` service, and pushes its change.',
      '2. **The pull request**, on GitHub: the agent stops here, and a person reviews it. Nothing is released before the review.',
      '3. **The production project**: the release runs into this project. It has no `zcp` service.',
    ].join('\n'),
  },
  cache: {
    title: 'What the build cache does during a build',
    text: [
      '1. **Before the build**: the build container starts and your code is loaded into `/build/source`. Cached files move in from `/build/cache`. Your code wins where a cached file and a source file collide.',
      '2. **The build**: the build commands run and the result is packaged. The files to deploy are the ones in `build.deployFiles`.',
      '3. **After the build**: the paths in `build.cache` move to `/build/cache`, the rest of `/build/source` is removed, and the build container is stopped and kept. Files are moved, not copied, inside the container.',
    ].join('\n'),
  },
  failover: {
    title: 'What happens when a container fails in HA mode',
    text: [
      '1. **A container fails**: it is disconnected from the cluster. The other nodes go on.',
      '2. **Zerops repairs**, automatically: it creates a new container on a different machine, synchronizes the data from the healthy copies and removes the failed container.',
      '3. **Three nodes again**: the service continues with minimal disruption.',
    ].join('\n'),
  },
  maintenance: {
    title: 'Who is affected by maintenance of a server',
    text: [
      '- **An app with 1 container**: unavailable. Visitors get a 502 error until the container starts again.',
      '- **An app with 2 or more containers**: stays available. The other containers serve the requests.',
      '- **A database in single mode**: unavailable while its server is in maintenance.',
      '- **A database in HA mode**: stays available, with a short failover. Your app reconnects and retries.',
    ].join('\n'),
  },
  modes: {
    title: 'Single mode and highly available mode',
    text: [
      '- **Single**, 1 container: for development and testing. Unavailable during maintenance of its server.',
      '- **Highly available**, 3 nodes: for production. When a node fails, the others go on and Zerops repairs the cluster.',
    ].join('\n'),
  },
  valkey: {
    title: 'The ports of a Valkey service in HA mode',
    text: [
      '- **Read and write**, `6379` and `6380` with TLS: always routed to the current primary, on whichever node it is.',
      '- **Read only**, `7000` and `7001` with TLS: spread over the 2 replicas. They can lag slightly behind the primary.',
      '',
      'Every node answers on all four ports. When the primary fails, a replica is promoted and writes follow it. The address never changes.',
    ].join('\n'),
  },
  roles: {
    title: 'Who does what once the app is live',
    text: [
      '- **Zerops**, by itself: scales each service, repairs a failed container, backs up and keeps the logs, renews its certificates. It runs the app, with no agent signed in.',
      '- **Your Mate**, when asked: reads status, versions and logs, proposes a restart, fixes the code as a change. It reads and proposes. It can’t change Production.',
      '- **You** decide: release and roll back, approve each action, and look after credit, keys, domain and data. Every change to Production is approved by a person.',
    ].join('\n'),
  },
  matedata: {
    title: 'Where a test writes its data',
    text: [
      '- **Development**: two Drafts and the merged app have separate code and addresses and use one development database. An entry made in one Draft can appear in the other.',
      '- **Production**: the live app has a database of its own. A release brings code, never development records.',
    ].join('\n'),
  },
  environments: {
    title: 'Development, Stage and Production',
    text: [
      '- **Development**, your Mate: the Mate’s cloud computer, the development services, the Drafts and the merged app. A Zerops project for each personal Mate.',
      '- **Stage**, optional: its own address and services. It follows `main`, or stays on one build. A project of its own, for a shared test site or a demo.',
      '- **Production**, live: the app your users reach, updated by a release. A separate project. It keeps running when you stop your Mate.',
    ].join('\n'),
  },
  putlive: {
    title: 'Standard, or High availability',
    text: [
      '- **Standard**: one container for each service and the Lightweight project core, with no monthly fee. The app goes offline for a few minutes while its server is updated.',
      '- **High availability**: two or more containers where a part can run in several, databases in highly available mode, and the Serious project core, with a monthly fee. The app stays online while servers are updated. The mode of a database can’t be changed later.',
    ].join('\n'),
  },
  ownpipeline: {
    title: 'A release with your own pipeline',
    text: [
      '1. **Mate**: you review what goes out and slide to release. Live in Mate means the push arrived.',
      '2. **Your repository**: Mate pushes to a branch reserved for it, such as `production`. Direct commits there can block later pushes.',
      '3. **Your pipeline** watches only that branch. It deploys and rolls back. Check the deployment there and open the public URL.',
    ].join('\n'),
  },
  pause: {
    title: 'What stays when you pause or remove',
    text: [
      '- **Pause**: the development services stop, files and conversations stay, Production stays online. CPU and RAM charges end. Disk, kept repositories and a paid project core still cost.',
      '- **Remove a Mate**: its workspace and services go, and so does a Stage sharing its project. The app and code stay while other Mates remain. Push your code first, and save conversations and data separately.',
      '- **Remove the project**, with the last Mate: Production stays unless you choose otherwise, you choose which repositories stay, and GitHub repositories stay intact. What stays still costs: retained services and Git storage.',
    ].join('\n'),
  },
  migration: {
    title: 'A change to stored data, split across releases',
    text: [
      '1. **Prepare**, release 1: add the field as optional, keep the behavior for records without it, and keep a saved value when a request omits it. Old and new code can both use the database.',
      '2. **Use**, release 2: release the new controls, and fill in older records that lack a value. Only once every API instance handles the field.',
      '3. **Require**, later: require a value. Wait until existing records have one and all supported clients send it.',
    ].join('\n'),
  },
  cron: {
    title: 'Where a cron job runs',
    text: [
      '- **allContainers: false**, the default: the command runs on only one container.',
      '- **allContainers: true**: the command runs on all containers.',
    ].join('\n'),
  },
  observe: {
    title: 'Where the observability stack runs',
    text: [
      '- **Local**: the stack, ELK or Prometheus with Grafana, is deployed within your target project, beside your services.',
      '- **Global**: a dedicated project is created specifically for observability, and your project forwards to the stack there.',
    ].join('\n'),
  },
  boxfit: {
    title: 'How a Box workspace fits into a project',
    text: [
      'A Zerops project holds:',
      '- **Your services**: runtimes, databases and others, on the project’s private network. Sandboxes can reach them if you let them.',
      '- **A Box Workspace service**, one workspace, a VM, with:',
      '  - port 8080: the HTTP API',
      '  - port 8081: sandbox ingress, the ports your sandboxes expose',
      '  - bases, templates and snapshots',
      '  - sandboxes, each a Firecracker microVM',
    ].join('\n'),
  },
  boxstates: {
    title: 'The statuses of a sandbox',
    text: [
      '1. **Start**: a sandbox that is created or forked is `CREATING`; one restored from a snapshot or imported is `RESTORING`. Both end in `RUNNING`.',
      '2. **Live**: `RUNNING`, the VM is up. Parking takes it through `PARKING` to `PARKED`, the VM is stopped; waking takes it through `WAKING` back to `RUNNING`. An idle TTL parks too. `FORKING` starts from `RUNNING` or `PARKED` and returns to it.',
      '3. **End**, only the record remains: `TERMINATED` after a removal, which passes through `TERMINATING`; `ARCHIVED` when the absolute TTL ran out.',
      '',
      '`FAILED` means something went wrong, such as a sandbox that could not boot.',
    ].join('\n'),
  },
  zcpsetups: {
    title: 'ZCP in a hosted workspace, or on your computer',
    text: [
      '- **Hosted workspace**, in Zerops: your agent and the `zcp` process run in a service of type `zcp@1` inside your project. The agent reaches your services over the private network and edits workspace files and mounted runtime files.',
      '- **Local setup**, on your computer: your agent and the `zcp` process run beside your files. The agent reaches your services over the Zerops VPN and deploys the directory on your computer.',
    ].join('\n'),
  },
  vpn: {
    title: 'How the VPN connects your computer to a project',
    text: [
      '1. **Your computer**: `zcli vpn up` starts the connection. zCLI works as the WireGuard client, and the VPN daemon keeps the connection and reconnects. One project at a time: a new connection closes the existing one.',
      '2. **Your project**, its private network: you reach every service by its hostname and internal port, for example `http://app:3000`.',
    ].join('\n'),
  },
  repo: {
    title: 'Two ways from a push to a deploy',
    text: [
      '- **Connected repository**, Zerops builds: a push or a new tag that matches the trigger > the webhook, the message the repository sends to Zerops > Zerops downloads the code, builds and deploys it.',
      '- **Your own CI**, your CI deploys: a push starts your workflow or job > your other steps, such as tests or approvals, then the Zerops action or zCLI > build and deploy, with an access token and the ID of the service.',
    ].join('\n'),
  },
  boxnet: {
    title: 'What reaches a sandbox, and what a sandbox reaches',
    text: [
      '1. **In**, HTTP requests: through a public URL, one per port and workspace domain, or from your services on the project network, with the port and sandbox ID as the `Host` header.',
      '2. **Box Workspace**, port 8081: the port’s access mode (`members`, `ticket`, `token`, `public` or `project`) decides who gets through to a port you declared on the sandbox, for example 3000.',
      '3. **Out**, the network mode, fixed when the sandbox is created: the internet, the project’s private network, both, or nothing (`airgapped`).',
    ].join('\n'),
  },
  swarm: {
    title: 'The parts of a Swarm service',
    text: [
      '1. **Your code** sends HTTP calls: create, reserve, run commands, snapshot, fork and remove. Each call answers when the work is done.',
      '2. **The Swarm service**, in your project: the orchestrator, always on, serves the control API on the project’s private network and controls the pool, the containers or virtual machines your work runs in. You decide which containers exist. The pool can be empty.',
    ].join('\n'),
  },
  crew: {
    title: 'Who does what in a crew',
    text: [
      '1. **The lead**, one: plans the pieces, assigns them and reviews the results. It accepts each piece or sends it back.',
      '2. **The builders**, one or more: each edits its own copy of the code. Only builders edit files.',
      '3. **The reviewers**, optional: read each finished piece and report problems to the lead.',
      '',
      'Accepted pieces are added to the combined work, one Draft.',
    ].join('\n'),
  },
  boxlife: {
    title: 'You start a sandbox, change no setting and come back the next day',
    text: [
      '- **Zerops Box:** still running. Files, memory and programs are as you left them. Set an idle time and it parks with its memory, then wakes on the next call.',
      '- **E2B:** deleted after 5 minutes, with its files. You can have it pause with its memory instead. It runs at most 1 hour (Hobby) or 24 hours (Pro) between pauses.',
      '- **Daytona:** deleted after 5 minutes, with its files. Create it as persistent and it pauses with its memory instead. It runs at most 24 hours (Starter) or 48 hours (Team) at a time.',
      '- **boat.dev:** stopped after 1 hour. Files are there, programs and memory aren’t. A paid plan can turn the stop off.',
    ].join('\n'),
  },
  matesort: {
    title: 'Whose agent works, and where your app lives',
    text: [
      '| | Your app lives somewhere else | Your app lives there too |',
      '|---|---|---|',
      '| **Your own agent** | T3 Code, Orca, Conductor. The work ends in a pull request. The databases and the host are up to you. | Mate, Northflank, Railway. Your agent works next to the databases, on the platform that runs the live app. |',
      '| **Their agent** | Devin. You hand over a task and get a pull request back. | Replit, Lovable. The agent, the database and the hosting come in one subscription. |',
    ].join('\n'),
  },
  mateway: {
    title: 'What a change goes through before it is live',
    text: [
      '| | Mate | T3 Code | Northflank | Replit |',
      '|---|---|---|---|---|',
      '| Your own agent does the work | Yes: Claude Code, Codex and others | Yes: Claude Code, Codex and others | Yes: each in a terminal | No: Replit’s own agent |',
      '| The app is built on the cloud it goes live on | Yes: Zerops | No: on your computer | Yes: Northflank | Yes: Replit |',
      '| You can open it and try it | Yes: Draft | Yes: built-in browser | Yes: public link | Yes: live preview |',
      '| It runs with the services the app needs | Yes: databases, cache, queues, files | Partly: if you set them up | Partly: once you define them | Partly: PostgreSQL and files |',
      '| It is built with the code your team merged | Yes: Preview | No: outside T3 Code | Its pages don’t say | Partly: after you apply it |',
      '| Everything merged runs together | Yes: merged app, or a Stage | No: outside T3 Code | Partly: staging you set up | Yes: main version |',
      '| A person releases it, and the agent can’t | Yes: numbered release | No: outside T3 Code | Partly: if you add an approval | Yes: you press Publish |',
    ].join('\n'),
  },
  cloudday: {
    title: 'One day of an app on one server',
    text: [
      'The app needs little at night and most in the evening. What you pay for follows it in a different way on each platform:',
      '',
      '- **Zerops:** grows and shrinks by itself. First the container gets bigger, then more of them start. On every project.',
      '- **Railway:** billed for what it uses. A server grows by itself up to the limit of the plan. More servers you add by hand.',
      '- **Render:** the size you picked. A bigger one is a new deploy. More servers start by themselves from the $25 plan.',
      '- **Heroku:** the size you picked. More servers start by themselves only from the size that costs $250 a month each.',
      '- **Fly.io:** whole machines. They start and stop with traffic, among the ones you created. Their size you change by hand.',
      '',
      'The drawing explains, it is not measured.',
    ].join('\n'),
  },
  cloudprice: {
    title: 'A website, a worker and PostgreSQL, for 30 days',
    text: [
      '| | With one database server | With a database that survives a failed server | |',
      '|---|---|---|---|',
      '| Zerops | $16 | $43 | $32 on dedicated cores. The second price includes the core for production. |',
      '| Railway | $54 | $104 | If the app uses all of its memory. The second price is at least that. |',
      '| Fly.io | Not sold | $93 | Its database always has a second server. |',
      '| Render | $110 | $156 | Servers have 2 GB, there is no size with 1 GB. |',
      '| Heroku | $150 | $300 | The database has 4 GB, its smallest server of its own. |',
    ].join('\n'),
  },
  boxhour: {
    title: 'One hour of a sandbox with 2 vCPU and 4 GB',
    text: [
      '- **Zerops Box:** 2 cents, in a full workspace, with 10 GB of disk for each sandbox.',
      '- **boat.dev:** 1.8 cents, with 51 GB of disk.',
      '- **E2B:** 16.6 cents, with 10 or 20 GB of disk, by plan.',
      '- **Daytona:** 16.6 cents, on its cheapest processor. Stored data is extra.',
    ].join('\n'),
  },
};
