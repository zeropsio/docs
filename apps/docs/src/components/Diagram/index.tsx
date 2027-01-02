import React from 'react';
import { Arrow, Containers, Frame, Logo, Mark, Note, Say, Step, Tile } from '../Look';
import { Boxhour, Boxlife, Cloudday, Cloudprice, Matesort, Mateway } from './compare';
import texts from './texts.js';

// <Diagram name="deploy" />. Every diagram also has a text version in texts.js, which the .md pages and llms.txt print.

/** The end of a path: its arrow into what the paths lead to. Stacked on a phone, the arrow names it. */
function Into({ name }: { name: string }) {
  return <Arrow to="down"><span className="z-pill z-pill--code z-narrow">{name}</span></Arrow>;
}

function Deploy() {
  return (
    <>
      <div className="z-row z-row--center">
        <span className="z-pill"><Logo icon="github" ink="text" />push to GitHub or GitLab</span>
        <span className="z-pill z-pill--code"><Mark name="cloud" />zcli push</span>
        <span className="z-pill"><Mark name="mate" />your Mate</span>
      </div>
      <svg className="z-curve z-wide" viewBox="0 0 632 38" fill="none" aria-hidden="true"><path d="M316 4C316 24 98 12 98 34M93.5 29.5L98 34L102.5 29.5" /></svg>
      <div className="z-narrow"><Arrow to="down" /></div>
      <div className="z-flow">
        <Frame name="build" chip="Temporary">
          <ul>
            <Step>Install build tools</Step>
            <Step>Download your code</Step>
            <Step state="optional">Prepare commands</Step>
            <Step>Build commands</Step>
            <Step>Store the result</Step>
            <Step state="optional">Cache files</Step>
          </ul>
          <Note><b>Deleted</b> after the build.</Note>
        </Frame>
        <Arrow />
        <Frame name="prepare" chip="Optional" tone="dashed">
          <ul>
            <Step>Start from the base</Step>
            <Step state="optional">Copy build files</Step>
            <Step>Prepare commands</Step>
            <Step>Save as an image</Step>
          </ul>
          <Note><b>For extra packages.</b> The image is kept and reused.</Note>
        </Frame>
        <Arrow />
        <Frame name="run" chip="New" tone="mint">
          <ul>
            <Step>Set up the runtime</Step>
            <Step>Download the result</Step>
            <Step state="optional">Init commands</Step>
            <Step>Start command</Step>
            <Step state="optional">Readiness check</Step>
          </ul>
          <Note><b>As many containers</b> as you run now.</Note>
        </Frame>
      </div>
      <svg className="z-curve z-wide" viewBox="0 0 632 44" fill="none" aria-hidden="true"><path d="M534 4C534 26 470 16 470 40M465.5 35.5L470 40L474.5 35.5" /></svg>
      <div className="z-narrow"><Arrow to="down" /></div>
      <div className="z-visit">
        <span className="z-address z-wide">https://my-app.com</span>
        <div className="z-wide"><Arrow /></div>
        <Frame name="app" chip="No downtime" tone="mint">
          <div className="z-grid z-grid--2">
            <Tile name="v12 · now" icon="bun" n={3} faded />
            <Tile name="v13 · new" icon="bun" n={3} tone="mint" />
          </div>
          <Note><b>Visitors move to v13 once it’s ready.</b> v12 answers until then and gets 5 seconds to finish. If the build fails, v12 just keeps running.</Note>
        </Frame>
      </div>
      <p className="z-legend"><i aria-hidden="true" />Only if you set it in <code>zerops.yaml</code></p>
    </>
  );
}

function Live() {
  return (
    <>
      <div className="z-request"><Mark name="mate" size={36} /><span>“Let customers reorder from their last order.”</span></div>
      <svg className="z-curve z-curve--start" width="120" height="30" viewBox="0 0 120 30" fill="none" aria-hidden="true"><path d="M18 4C18 18 78 10 78 26M73.5 21.5L78 26L82.5 21.5" /></svg>
      <Frame name="Your Mate’s environment" chip="Development">
        <div className="z-path">
          <Tile name="Draft" icon="bun" />
          <p>Changes while you talk</p>
          <Arrow><Say>you accept</Say></Arrow>
          <Tile name="Preview" icon="bun" />
          <p>Built with everything merged so far</p>
          <Arrow><Say>you merge</Say></Arrow>
          <Tile name="Merged app" icon="bun" tone="mint" />
          <p>All merged work</p>
        </div>
        <div className="z-shared">
          <p className="z-label">One real set, shared by all three</p>
          <div className="z-grid z-grid--3">
            <Tile name="db" icon="postgresql" ink="deep" />
            <Tile name="cache" icon="valkey" ink="deep" />
            <Tile name="storage" icon="storage" ink="text" />
          </div>
        </div>
      </Frame>
      <div className="z-release"><Arrow to="down"><Say>you release</Say></Arrow></div>
      <Frame name="Production" chip="Only you release" tone="mint">
        <div className="z-grid z-grid--4">
          <Tile name="app" icon="bun" n={2} />
          <Tile name="db" icon="postgresql" ink="deep" n={3} />
          <Tile name="cache" icon="valkey" ink="deep" n={2} />
          <Tile name="storage" icon="storage" ink="text" n={3} />
        </div>
        <Note><b>What your visitors use.</b> It has data of its own, and your Mate can’t change it. The first time, Release is called Put live.</Note>
      </Frame>
    </>
  );
}

function Core() {
  return (
    <>
      <div className="z-pair">
        <Frame name="Lightweight" chip="One container">
          <div className="z-core">
            <Containers />
            <ul><li>balancer + firewall</li><li>HTTP balancer</li><li>logger</li><li>statistics</li></ul>
          </div>
          <ul><Step state="waiting">Out of reach during maintenance</Step></ul>
          <Note><b>Everything in one place.</b> Good for development and small apps.</Note>
        </Frame>
        <Frame name="Serious" chip="Highly available" tone="mint">
          <div className="z-core z-core--parts">
            <div><Containers standby />balancer + firewall</div>
            <div><Containers n={2} />HTTP balancer</div>
            <div><Containers />logger</div>
            <div><Containers />statistics</div>
          </div>
          <ul><Step>Reachable during maintenance</Step></ul>
          <Note><b>Each part runs on its own,</b> the first with a standby. Logs and statistics can miss a few minutes.</Note>
        </Frame>
      </div>
      <Note>This is the project’s own core. <b>Your app and databases need more than one container too</b> to stay up. Moving to Serious can’t be undone.</Note>
    </>
  );
}

function Compute() {
  return (
    <div className="z-pair">
      <Frame name="runtime service" chip="Your own code">
        <div className="z-grid z-grid--2 z-fill">
          <Tile name="app" icon="nodejs" n={2} />
          <Tile name="worker" icon="python" />
        </div>
        <Note><b>Containers that scale by themselves</b> and start in about 2 seconds.</Note>
      </Frame>
      <Frame name="docker" chip="An image or Compose">
        <div className="z-grid z-grid--2 z-fill z-vm">
          <Tile name="web" icon="docker" ink="text" n={0} />
          <Tile name="redis" icon="docker" ink="text" n={0} />
        </div>
        <Note><b>A virtual machine</b> of the size you set. It starts in about 35 seconds.</Note>
      </Frame>
      <Frame name="swarm" chip="Many short tasks">
        <div className="z-swarm z-fill">
          {Array.from({ length: 12 }, (_, i) => (i < 7 ? <span key={i}><Containers /></span> : <i key={i} />))}
        </div>
        <Note><b>Your app asks for a container</b> or a VM through an API, and hands it back.</Note>
      </Frame>
      <Frame name="box" chip="Code you don’t trust">
        <ul className="z-boxes z-fill">
          <li>review-bot</li><li>docs-agent</li><li>eval-17</li><li className="z-paused">eval-16</li>
        </ul>
        <Note><b>Isolated sandboxes</b> in one workspace. Idle ones pause and wake where they stopped.</Note>
      </Frame>
    </div>
  );
}

function Home() {
  return (
    <>
      <Frame name="Your Mate’s environment" chip="Development">
        <div className="z-grid z-grid--4">
          <Tile name="Draft" icon="bun" tone="mint" />
          <Tile name="db" icon="postgresql" ink="deep" />
          <Tile name="cache" icon="valkey" ink="deep" />
          <Tile name="storage" icon="storage" ink="text" />
        </div>
      </Frame>
      <Arrow to="down"><Say>you say when it goes live</Say></Arrow>
      <Frame name="Production" chip="Only you release" tone="mint">
        <div className="z-grid z-grid--4">
          <Tile name="app" icon="bun" n={2} />
          <Tile name="db" icon="postgresql" ink="deep" n={3} />
          <Tile name="cache" icon="valkey" ink="deep" n={2} />
          <Tile name="storage" icon="storage" ink="text" n={3} />
        </div>
      </Frame>
    </>
  );
}

function Request() {
  return (
    <>
      <div className="z-lanes">
        <div className="z-lane">
          <p className="z-label">Zerops subdomain</p>
          <span className="z-address">app-1df2.prg1.zerops.app</span>
          <Arrow to="down" />
          <div className="z-item">
            <b>shared balancer</b>
            <p>One for all Zerops projects. Made for testing: uploads up to 50 MiB.</p>
          </div>
          <Into name="private network" />
        </div>
        <div className="z-lane">
          <p className="z-label">Your own domain</p>
          <span className="z-address">https://my-app.com</span>
          <Arrow to="down" />
          <div className="z-item z-item--mint">
            <b>HTTP balancer</b>
            <p>Your project’s own. It terminates SSL and picks the service by its domain.</p>
          </div>
          <Into name="private network" />
        </div>
        <div className="z-lane">
          <p className="z-label">IP address and port</p>
          <span className="z-address">203.0.113.7:5432</span>
          <Arrow to="down" />
          <div className="z-item z-item--mint">
            <b>balancer + firewall</b>
            <p>Your project’s own. Any TCP or UDP port, open to the addresses you allow.</p>
          </div>
          <Into name="private network" />
        </div>
      </div>
      <Frame name="private network" chip="Your project" tone="mint">
        <div className="z-grid z-grid--3">
          <Tile name="app" icon="nodejs" n={2} />
          <Tile name="api" icon="go" />
          <Tile name="db" icon="postgresql" ink="deep" n={3} />
        </div>
        <Note><b>Services call each other by hostname,</b> such as <code>http://api:3000</code>, without HTTPS. Nothing is public until you open it. From your computer, the VPN brings you into this network.</Note>
      </Frame>
    </>
  );
}

function Meter({ name, at }: { name: 'cpu' | 'ram' | 'disk'; at: number }) {
  return <div className={`z-meter z-meter--${name}`}><span>{name === 'disk' ? 'Disk' : name.toUpperCase()}</span><i aria-hidden="true"><s style={{ width: `${at}%` }} /></i></div>;
}

function Scaling() {
  return (
    <div className="z-trio">
      <Frame name="resources" chip="Automatic">
        <div className="z-meters z-fill">
          <Meter name="cpu" at={38} />
          <Meter name="ram" at={64} />
          <Meter name="disk" at={22} />
        </div>
        <Note><b>CPU, RAM and disk grow and shrink</b> with the load, between the limits you set.</Note>
      </Frame>
      <Frame name="containers" chip="Your code">
        <div className="z-swarm z-fill">
          {Array.from({ length: 6 }, (_, i) => (i < 2 ? <span key={i}><Containers /></span> : <i key={i} />))}
        </div>
        <Note><b>Containers join and leave</b> with the load, between the fewest and the most you set. Two or more on different servers keep your app up during maintenance.</Note>
      </Frame>
      <Frame name="HA mode" chip="Databases" tone="mint">
        <div className="z-grid z-fill">
          <Tile name="db" icon="postgresql" ink="deep" n={3} tone="mint" />
        </div>
        <Note><b>A fixed group of containers</b> with copies of your data. If one fails, the others answer. You choose it when you create the service.</Note>
      </Frame>
    </div>
  );
}

function Variables() {
  return (
    <>
      <div className="z-stack z-stack--2">
        <div className="z-item"><b>zerops.yaml</b><p>Kept with your code, for the build or for the run. Changes with a deploy.</p></div>
        <div className="z-item"><b>service variables</b><p>Custom and secret values kept in Zerops. A restart applies a change.</p></div>
        <div className="z-item"><b>project variables</b><p>Go to every runtime service of the project. A restart applies a change.</p></div>
        <div className="z-item"><b>generated variables</b><p>Made by Zerops, such as <code>hostname</code> or a database’s <code>connectionString</code>.</p></div>
      </div>
      <Arrow to="down" />
      <Frame name="app" chip="Reads them" tone="mint">
        <div className="z-grid z-grid--2">
          <Tile name="build" icon="nodejs" faded />
          <Tile name="run" icon="nodejs" n={2} tone="mint" />
        </div>
        <Note><b>The build and the running containers are separate.</b> Each gets its own part of <code>zerops.yaml</code>, and both get the project variables.</Note>
      </Frame>
      <Note><b>The same key twice?</b> The service wins over the project, and <code>zerops.yaml</code> wins over a custom or secret variable. A variable of another service is read by reference, such as <code>{'${db_password}'}</code>.</Note>
    </>
  );
}

function Backup() {
  return (
    <div className="z-flow">
      <Frame name="db" chip="Your data">
        <div className="z-grid"><Tile name="db" icon="postgresql" ink="deep" n={3} /></div>
        <ul>
          <Step>Every day, unless you change it</Step>
          <Step state="optional">On your own schedule</Step>
          <Step state="optional">By hand, with a tag</Step>
        </ul>
        <Note><b>Every backup is a full one.</b></Note>
      </Frame>
      <Arrow />
      <Frame name="backups" chip="In Zerops" tone="mint">
        <ul className="z-tags">
          <li>daily</li><li>daily</li><li>weekly</li><li>monthly</li><li className="z-kept">before-migration</li>
        </ul>
        <Note><b>Encrypted with your project’s key.</b> The newest daily, weekly and monthly ones stay, and so does every backup with a protected tag.</Note>
      </Frame>
      <Arrow />
      <Frame name="restore" chip="You do it" tone="dashed">
        <ul>
          <Step>Download the backup</Step>
          <Step>Prepare the target</Step>
          <Step>Restore with the service’s own tools</Step>
        </ul>
        <Note><b>Into any service of the same type,</b> in this project or another. The download is already decrypted.</Note>
      </Frame>
    </div>
  );
}

function Logs() {
  return (
    <div className="z-flow">
      <Frame name="services" chip="Write">
        <div className="z-grid z-grid--2">
          <Tile name="app" icon="nodejs" n={2} />
          <Tile name="db" icon="postgresql" ink="deep" />
        </div>
        <ul>
          <Step>Runtime and database logs</Step>
          <Step>Build and prepare logs</Step>
        </ul>
        <Note><b>Each container</b> has its own log.</Note>
      </Frame>
      <Arrow />
      <Frame name="logger" chip="Collects" tone="mint">
        <ul>
          <Step>Logs browser of the project</Step>
          <Step>Log of one service</Step>
          <Step><code>zcli service log</code></Step>
          <Step>VictoriaLogs UI</Step>
        </ul>
        <Note><b>Part of the project core.</b> Every line of the project is read here.</Note>
      </Frame>
      <Arrow />
      <Frame name="forwarding" chip="Optional" tone="dashed">
        <ul>
          <Step state="optional">Better Stack</Step>
          <Step state="optional">Papertrail</Step>
          <Step state="optional">Your own Logstash</Step>
          <Step state="optional">Anything that reads syslog-ng</Step>
        </ul>
        <Note><b>A copy of every line</b> goes to a service outside Zerops, for longer keeping and analysis.</Note>
      </Frame>
    </div>
  );
}

function Storage() {
  return (
    <div className="z-pair">
      <Frame name="container disk" chip="Temporary" tone="dashed">
        <div className="z-grid z-grid--2 z-fill">
          <Tile name="app" icon="nodejs" />
          <Tile name="app" icon="nodejs" />
        </div>
        <Note><b>Gone with every deploy.</b> Each container has a disk of its own that the others can’t see. For scratch files only.</Note>
      </Frame>
      <Frame name="object storage" chip="Most files" tone="mint">
        <div className="z-grid z-grid--2 z-fill">
          <Tile name="app" icon="nodejs" n={2} />
          <Tile name="storage" icon="storage" ink="text" n={3} tone="mint" />
        </div>
        <Note><b>Reached over the S3 API.</b> For uploads, media and backups. It stays available during maintenance.</Note>
      </Frame>
      <Frame name="local storage" chip="A real disk">
        <div className="z-grid z-grid--2 z-fill">
          <Tile name="app" icon="nodejs" n={2} />
          <Tile name="disk" icon="storage" ink="text" />
        </div>
        <Note><b>A disk attached to your containers,</b> with real file locking. For SQLite and apps that keep their state in files. It lives on one machine.</Note>
      </Frame>
      <Frame name="seaweedfs" chip="Shared files">
        <div className="z-grid z-grid--2 z-fill">
          <Tile name="app" icon="nodejs" n={2} />
          <Tile name="files" icon="storage" ink="text" n={3} />
        </div>
        <Note><b>A network filesystem</b> that your services mount or call over HTTP. It stays available during maintenance. Not for databases.</Note>
      </Frame>
    </div>
  );
}

function Box() {
  return (
    <>
      <div className="z-row z-row--center">
        <span className="z-pill z-pill--code">zbox</span>
        <span className="z-pill">HTTP API</span>
        <span className="z-pill"><Mark name="box" />box.zerops.io</span>
        <span className="z-pill z-pill--code">zbox mcp</span>
      </div>
      <Arrow to="down" />
      <div className="z-bound">
        <p className="z-label">Your Zerops project</p>
        <div className="z-pair">
          <Frame name="Box Workspace" chip="One VM" tone="mint">
            <ul className="z-boxes z-fill">
              <li>review-bot</li><li>docs-agent</li><li>eval-17</li><li className="z-paused">eval-16</li>
            </ul>
            <Note><b>Each sandbox is a small machine of its own,</b> with its kernel, memory, disk and network. A parked one frees its CPU and memory and wakes where it stopped.</Note>
          </Frame>
          <Frame name="your services" chip="Same network">
            <div className="z-grid z-grid--2 z-fill">
              <Tile name="app" icon="nodejs" n={2} />
              <Tile name="db" icon="postgresql" ink="deep" />
            </div>
            <Note><b>Sandboxes reach them only if you let them.</b> You pay for the workspace like for any service, and the sandboxes in it cost nothing extra.</Note>
          </Frame>
        </div>
      </div>
    </>
  );
}

function Balancer() {
  return (
    <div className="z-flow">
      <Frame name="visitor" chip="HTTPS">
        <span className="z-address">my-app.com/api</span>
        <Note><b>The encrypted connection ends at the balancer.</b> It gets its certificates from Let’s Encrypt by itself.</Note>
      </Frame>
      <Arrow />
      <Frame name="balancer" chip="HTTP" tone="mint">
        <ul>
          <Step>Terminates SSL</Step>
          <Step>Picks the service by domain and path</Step>
          <Step state="optional">Applies the rules of the location</Step>
          <Step>Takes the containers in turn</Step>
        </ul>
        <Note><b>One for all your domains,</b> free of charge.</Note>
      </Frame>
      <Arrow />
      <Frame name="service" chip="Plain HTTP">
        <div className="z-grid"><Tile name="app" icon="nodejs" n={3} /></div>
        <Note><b>Only healthy containers get requests.</b> Each request carries the visitor’s details in <code>X-Forwarded-*</code> headers.</Note>
      </Frame>
    </div>
  );
}

function Dns() {
  return (
    <>
      <div className="z-lanes">
        <div className="z-lane">
          <p className="z-label">Dedicated IPv4</p>
          <div className="z-item z-item--mint">
            <b>A</b>
            <p>The dedicated IPv4 of your project.</p>
            <b>AAAA, optional</b>
            <p>The IPv6 of your project, for visitors with IPv6.</p>
          </div>
          <Into name="HTTP balancer" />
        </div>
        <div className="z-lane">
          <p className="z-label">Shared IPv4</p>
          <div className="z-item">
            <b>A</b>
            <p>The shared IPv4 of the region.</p>
            <b>AAAA, required</b>
            <p>The IPv6 of your project. It tells Zerops which project the domain belongs to.</p>
          </div>
          <Into name="HTTP balancer" />
        </div>
        <div className="z-lane">
          <p className="z-label">IPv6 only</p>
          <div className="z-item">
            <b>AAAA</b>
            <p>The IPv6 of your project. Only visitors with IPv6 reach the domain.</p>
          </div>
          <Into name="HTTP balancer" />
        </div>
      </div>
      <Frame name="HTTP balancer" chip="Your project" tone="mint">
        <div className="z-grid z-grid--2">
          <Tile name="app" icon="nodejs" n={2} />
          <Tile name="api" icon="go" />
        </div>
        <Note><b>The records of your domain lead to your project.</b> Its HTTP balancer passes each request to the service the domain belongs to.</Note>
      </Frame>
    </>
  );
}

function Ssh() {
  return (
    <>
      <div className="z-pair">
        <div className="z-lane">
          <p className="z-label">Web terminal</p>
          <div className="z-item z-item--mint">
            <b>In the dashboard</b>
            <p>A shell in your browser. It needs nothing and is always available.</p>
          </div>
          <Into name="private network" />
        </div>
        <div className="z-lane">
          <p className="z-label">SSH</p>
          <div className="z-item">
            <b>In your own terminal</b>
            <p>It needs zCLI and the VPN. SSH isolation can block it.</p>
          </div>
          <Into name="private network" />
        </div>
      </div>
      <Frame name="private network" chip="Your project" tone="mint">
        <div className="z-grid z-grid--3">
          <Tile name="app" icon="nodejs" n={2} />
          <Tile name="api" icon="go" />
          <Tile name="db" icon="postgresql" ink="deep" />
        </div>
        <Note><b>Both open a shell in a container of a service.</b> Over SSH you name the service by its hostname, such as <code>ssh app</code>.</Note>
      </Frame>
    </>
  );
}

function Cdn() {
  return (
    <div className="z-flow">
      <Frame name="visitor" chip="Asks">
        <ul>
          <Step>Asks for a file at its CDN address</Step>
        </ul>
        <Note><b>Your page links the CDN address</b> of a file, not the file on your service.</Note>
      </Frame>
      <Arrow />
      <Frame name="CDN node" chip="Caches" tone="mint">
        <ul>
          <Step>First request: fetches the file from the origin</Step>
          <Step>Later requests: answers from its copy</Step>
          <Step state="optional">You purge it sooner</Step>
        </ul>
        <Note><b>A copy stays 30 days.</b> Only public files are kept.</Note>
      </Frame>
      <Arrow />
      <Frame name="origin" chip="In Zerops">
        <div className="z-grid">
          <Tile name="app" icon="nodejs" n={2} />
          <Tile name="storage" icon="storage" ink="text" />
        </div>
        <Note><b>The static files of a domain,</b> or the files of an object storage.</Note>
      </Frame>
    </div>
  );
}

function Prepare() {
  return (
    <div className="z-flow">
      <Frame name="build" chip="Every deploy">
        <ul>
          <Step>Runs your build commands</Step>
          <Step state="optional"><span>Hands files over with <code>addToRunPrepare</code></span></Step>
        </ul>
        <Note><b>Your code is built</b> in a temporary build container.</Note>
      </Frame>
      <Arrow />
      <Frame name="prepare" chip="Optional" tone="dashed">
        <ul>
          <Step state="optional"><span>Runs <code>run.prepareCommands</code></span></Step>
          <Step state="optional">Saves the custom runtime image</Step>
        </ul>
        <Note><b>Without your code.</b> The commands run once, and the result is saved.</Note>
      </Frame>
      <Arrow />
      <Frame name="run" chip="Your app" tone="mint">
        <div className="z-grid"><Tile name="app" icon="nodejs" n={3} /></div>
        <Note><b>Every new container starts from the image.</b> Zerops then puts the built code into it.</Note>
      </Frame>
    </div>
  );
}

function Release() {
  return (
    <div className="z-flow z-flow--2">
      <Frame name="development, stage" chip="Project">
        <div className="z-grid z-grid--3">
          <Tile name="dev" icon="nodejs" />
          <Tile name="stage" icon="nodejs" />
          <Tile name="db" icon="postgresql" ink="deep" />
        </div>
        <ul>
          <Step>You and your coding agent work here</Step>
          <Step>Stage proves the change</Step>
          <Step>A push to the branch updates stage</Step>
        </ul>
        <Note><b>No production data or secrets.</b></Note>
      </Frame>
      <Arrow />
      <Frame name="production" chip="Project" tone="mint">
        <div className="z-grid z-grid--2">
          <Tile name="app" icon="nodejs" n={2} />
          <Tile name="db" icon="postgresql" ink="deep" n={3} />
        </div>
        <ul>
          <Step>Your release process and you work here</Step>
          <Step>A release tag starts the build and the deploy</Step>
        </ul>
        <Note><b>Its own access, variables, backups and scaling.</b></Note>
      </Frame>
    </div>
  );
}

function Ways() {
  return (
    <>
      <div className="z-trio">
        <Frame name="your computer" chip="VPN">
          <ul>
            <Step>Your editor and tools</Step>
            <Step>Your own Git credentials</Step>
          </ul>
          <Note><b>Your computer joins</b> the private network.</Note>
        </Frame>
        <Frame name="workspace" chip="Browser">
          <ul>
            <Step>VS Code in the browser</Step>
            <Step>Tools in the hosted workspace</Step>
          </ul>
          <Note><b>Nothing to install.</b> The workspace is inside the project.</Note>
        </Frame>
        <Frame name="your editor" chip="SSH">
          <ul>
            <Step>Your own editor</Step>
            <Step>Code and tools in a container</Step>
          </ul>
          <Note><b>The editor connects</b> to a container of the project.</Note>
        </Frame>
      </div>
      <Arrow to="down" />
      <Frame name="private network" chip="Your project" tone="mint">
        <div className="z-grid z-grid--3">
          <Tile name="api" icon="nodejs" />
          <Tile name="db" icon="postgresql" ink="deep" />
          <Tile name="redis" icon="valkey" ink="deep" />
        </div>
        <Note><b>All three reach the same services</b> by hostname and port, such as <code>db:5432</code>.</Note>
      </Frame>
    </>
  );
}

function Mariadb() {
  return (
    <div className="z-flow">
      <Frame name="your app" chip="Connects">
        <div className="z-grid"><Tile name="app" icon="nodejs" n={2} /></div>
        <Note><b>The app talks to the proxies,</b> not to a node.</Note>
      </Frame>
      <Arrow />
      <Frame name="proxies" chip="2, free" tone="mint">
        <ul>
          <Step>Writes go to the write node</Step>
          <Step>Reads go to the read nodes</Step>
        </ul>
        <Note><b>MaxScale</b> reads each query and picks the node.</Note>
      </Frame>
      <Arrow />
      <Frame name="database" chip="3 nodes">
        <div className="z-stack">
          <div className="z-item z-item--mint"><b>write node</b></div>
          <div className="z-item"><b>read node</b></div>
          <div className="z-item"><b>read node</b></div>
        </div>
        <Note><b>The read nodes follow a moment later.</b> A read right after a write can return old data.</Note>
      </Frame>
    </div>
  );
}

function Postgres() {
  return (
    <>
      <div className="z-lanes">
        <div className="z-lane">
          <p className="z-label">Private network</p>
          <span className="z-address">db:5432</span>
          <Arrow to="down" />
          <div className="z-item z-item--mint">
            <b>primary</b>
            <p>From the project or over the VPN. Reads and writes, without TLS.</p>
          </div>
          <Into name="db" />
        </div>
        <div className="z-lane">
          <p className="z-label">The same, HA only</p>
          <span className="z-address">db:5433</span>
          <Arrow to="down" />
          <div className="z-item">
            <b>replicas</b>
            <p>Reads only, spread over both replicas, without TLS.</p>
          </div>
          <Into name="db" />
        </div>
        <div className="z-lane">
          <p className="z-label">Public IP address</p>
          <span className="z-address">203.0.113.7:6432</span>
          <Arrow to="down" />
          <div className="z-item">
            <b>pgBouncer</b>
            <p>From the internet. Pools connections to the primary, always with TLS.</p>
          </div>
          <Into name="db" />
        </div>
      </div>
      <Frame name="db" chip="PostgreSQL" tone="mint">
        <div className="z-grid"><Tile name="db" icon="postgresql" ink="deep" n={3} /></div>
        <Note><b>Port <code>6432</code> also works inside the project,</b> and is the one to use for many short connections.</Note>
      </Frame>
    </>
  );
}

function Review() {
  return (
    <div className="z-flow">
      <Frame name="development" chip="Project">
        <div className="z-grid z-grid--2">
          <Tile name="dev" icon="nodejs" />
          <Tile name="stage" icon="nodejs" />
          <Tile name="db" icon="postgresql" ink="deep" />
          <Tile name="zcp" icon="zerops" ink="text" tone="mint" />
        </div>
        <Note><b>The agent works here,</b> through the <code>zcp</code> service, and pushes its change.</Note>
      </Frame>
      <Arrow />
      <Frame name="review" chip="Pull request" tone="dashed">
        <ul>
          <Step>The agent stops at the pull request</Step>
          <Step>A person reviews it</Step>
        </ul>
        <Note><b>Nothing is released</b> before the review.</Note>
      </Frame>
      <Arrow />
      <Frame name="production" chip="Project" tone="mint">
        <div className="z-grid z-grid--2">
          <Tile name="app" icon="nodejs" n={2} />
          <Tile name="db" icon="postgresql" ink="deep" n={3} />
        </div>
        <Note><b>The release runs into this project.</b> It has no <code>zcp</code> service.</Note>
      </Frame>
    </div>
  );
}

function Cache() {
  return (
    <div className="z-flow">
      <Frame name="before" chip="Restore">
        <ul>
          <Step>The build container starts</Step>
          <Step><span>Your code is loaded into <code>/build/source</code></span></Step>
          <Step state="optional"><span>Cached files move in from <code>/build/cache</code></span></Step>
        </ul>
        <Note><b>Your code wins</b> where a cached file and a source file collide.</Note>
      </Frame>
      <Arrow />
      <Frame name="build" chip="Your commands" tone="mint">
        <ul>
          <Step>The build commands run</Step>
          <Step>The result is packaged</Step>
        </ul>
        <Note><b>The files to deploy</b> are the ones in <code>build.deployFiles</code>.</Note>
      </Frame>
      <Arrow />
      <Frame name="after" chip="Keep">
        <ul>
          <Step state="optional"><span>The paths in <code>build.cache</code> move to <code>/build/cache</code></span></Step>
          <Step><span>The rest of <code>/build/source</code> is removed</span></Step>
          <Step state="optional">The build container is stopped and kept</Step>
        </ul>
        <Note><b>Files are moved, not copied,</b> inside the container.</Note>
      </Frame>
    </div>
  );
}

function Failover() {
  return (
    <div className="z-flow">
      <Frame name="failure" chip="HA mode">
        <div className="z-stack">
          <div className="z-item"><b>node</b></div>
          <div className="z-item"><b>node</b></div>
          <div className="z-item z-item--faded"><b>failed node</b></div>
        </div>
        <Note><b>The failed container</b> is disconnected from the cluster.</Note>
      </Frame>
      <Arrow />
      <Frame name="repair" chip="Automatic" tone="mint">
        <ul>
          <Step>A new container on a different machine</Step>
          <Step>Data is synchronized from the healthy copies</Step>
          <Step>The failed container is removed</Step>
        </ul>
      </Frame>
      <Arrow />
      <Frame name="after" chip="Healthy">
        <div className="z-stack">
          <div className="z-item"><b>node</b></div>
          <div className="z-item"><b>node</b></div>
          <div className="z-item z-item--mint"><b>new node</b></div>
        </div>
        <Note><b>The service continues</b> with minimal disruption.</Note>
      </Frame>
    </div>
  );
}

function Maintenance() {
  return (
    <div className="z-pair">
      <Frame name="app" chip="1 container">
        <div className="z-grid"><Tile name="app" icon="nodejs" faded /></div>
        <Note><b>Unavailable.</b> Visitors get a 502 error until the container starts again.</Note>
      </Frame>
      <Frame name="app" chip="2 or more" tone="mint">
        <div className="z-grid"><Tile name="app" icon="nodejs" n={2} /></div>
        <Note><b>Stays available.</b> The other containers serve the requests.</Note>
      </Frame>
      <Frame name="db" chip="Single mode">
        <div className="z-grid"><Tile name="db" icon="postgresql" ink="deep" faded /></div>
        <Note><b>Unavailable</b> while its server is in maintenance.</Note>
      </Frame>
      <Frame name="db" chip="HA mode" tone="mint">
        <div className="z-grid"><Tile name="db" icon="postgresql" ink="deep" n={3} /></div>
        <Note><b>Stays available,</b> with a short failover. Your app reconnects and retries.</Note>
      </Frame>
    </div>
  );
}

function Modes() {
  return (
    <div className="z-pair">
      <Frame name="single" chip="1 container">
        <div className="z-stack">
          <div className="z-item"><b>node</b></div>
        </div>
        <Note><b>For development and testing.</b> Unavailable during maintenance of its server.</Note>
      </Frame>
      <Frame name="highly available" chip="3 nodes" tone="mint">
        <div className="z-stack">
          <div className="z-item z-item--mint"><b>node</b></div>
          <div className="z-item z-item--mint"><b>node</b></div>
          <div className="z-item z-item--mint"><b>node</b></div>
        </div>
        <Note><b>For production.</b> When a node fails, the others go on and Zerops repairs the cluster.</Note>
      </Frame>
    </div>
  );
}

function Valkey() {
  return (
    <>
      <div className="z-pair">
        <div className="z-lane">
          <p className="z-label">Read and write</p>
          <span className="z-address">cache:6379 · 6380 with TLS</span>
          <Arrow to="down" />
          <div className="z-item z-item--mint">
            <b>primary</b>
            <p>Always routed to the current primary, on whichever node it is.</p>
          </div>
          <Into name="cache" />
        </div>
        <div className="z-lane">
          <p className="z-label">Read only</p>
          <span className="z-address">cache:7000 · 7001 with TLS</span>
          <Arrow to="down" />
          <div className="z-item">
            <b>2 replicas</b>
            <p>Spread over the replicas. They can lag slightly behind the primary.</p>
          </div>
          <Into name="cache" />
        </div>
      </div>
      <Frame name="cache" chip="Valkey HA" tone="mint">
        <div className="z-grid"><Tile name="cache" icon="valkey" ink="deep" n={3} /></div>
        <Note><b>Every node answers on all four ports.</b> When the primary fails, a replica is promoted and writes follow it. The address never changes.</Note>
      </Frame>
    </>
  );
}

function Roles() {
  return (
    <div className="z-trio">
      <Frame name="Zerops" chip="By itself" tone="mint">
        <ul>
          <Step>Scales each service</Step>
          <Step>Repairs a failed container</Step>
          <Step>Backs up and keeps the logs</Step>
          <Step>Renews its certificates</Step>
        </ul>
        <Note><b>Runs the app,</b> with no agent signed in.</Note>
      </Frame>
      <Frame name="Mate" chip="When asked">
        <ul>
          <Step>Reads status, versions and logs</Step>
          <Step>Proposes a restart</Step>
          <Step>Fixes the code as a change</Step>
        </ul>
        <Note><b>Reads and proposes.</b> It can’t change Production.</Note>
      </Frame>
      <Frame name="you" chip="Decide" tone="dashed">
        <ul>
          <Step>Release and roll back</Step>
          <Step>Approve each action</Step>
          <Step>Credit, keys, domain, data</Step>
        </ul>
        <Note><b>Every change to Production</b> is approved by a person.</Note>
      </Frame>
    </div>
  );
}

function Matedata() {
  return (
    <div className="z-flow z-flow--2">
      <Frame name="development" chip="Shared data">
        <div className="z-grid z-grid--3">
          <Tile name="draft" icon="nodejs" />
          <Tile name="draft" icon="nodejs" />
          <Tile name="merged" icon="nodejs" />
        </div>
        <Arrow to="down" />
        <div className="z-grid"><Tile name="db" icon="postgresql" ink="deep" /></div>
        <Note><b>Separate code and addresses,</b> one development database. An entry made in one Draft can appear in the other.</Note>
      </Frame>
      <Arrow />
      <Frame name="production" chip="Own data" tone="mint">
        <div className="z-grid"><Tile name="app" icon="nodejs" n={2} /></div>
        <Arrow to="down" />
        <div className="z-grid"><Tile name="db" icon="postgresql" ink="deep" /></div>
        <Note><b>A release brings code,</b> never development records.</Note>
      </Frame>
    </div>
  );
}

function Environments() {
  return (
    <div className="z-trio">
      <Frame name="development" chip="Your Mate">
        <ul>
          <Step>The Mate’s cloud computer</Step>
          <Step>Development services</Step>
          <Step>Drafts and the merged app</Step>
        </ul>
        <Note><b>A Zerops project</b> for each personal Mate.</Note>
      </Frame>
      <Frame name="Stage" chip="Optional" tone="dashed">
        <ul>
          <Step state="optional">Its own address and services</Step>
          <Step state="optional">Follows main, or one build</Step>
        </ul>
        <Note><b>A project of its own,</b> for a shared test site or a demo.</Note>
      </Frame>
      <Frame name="Production" chip="Live" tone="mint">
        <ul>
          <Step>The app your users reach</Step>
          <Step>Updated by a release</Step>
        </ul>
        <Note><b>A separate project.</b> It keeps running when you stop your Mate.</Note>
      </Frame>
    </div>
  );
}

function Putlive() {
  return (
    <div className="z-pair">
      <Frame name="Standard" chip="Lower price">
        <div className="z-grid z-grid--2">
          <Tile name="app" icon="nodejs" />
          <Tile name="db" icon="postgresql" ink="deep" />
        </div>
        <ul>
          <Step>One container for each service</Step>
          <Step>Lightweight project core, no monthly fee</Step>
        </ul>
        <Note><b>Offline for a few minutes</b> while its server is updated.</Note>
      </Frame>
      <Frame name="High availability" chip="Stays online" tone="mint">
        <div className="z-grid z-grid--2">
          <Tile name="app" icon="nodejs" n={2} />
          <Tile name="db" icon="postgresql" ink="deep" n={3} />
        </div>
        <ul>
          <Step>Two or more containers where a part can run in several</Step>
          <Step>Databases in highly available mode</Step>
          <Step>Serious project core, with a monthly fee</Step>
        </ul>
        <Note><b>Choose before you put the app live.</b> The mode of a database can’t be changed later.</Note>
      </Frame>
    </div>
  );
}

function Ownpipeline() {
  return (
    <div className="z-flow">
      <Frame name="Mate" chip="Release">
        <ul>
          <Step>You review what goes out</Step>
          <Step>You slide to release</Step>
        </ul>
        <Note><b>Live in Mate</b> means the push arrived.</Note>
      </Frame>
      <Arrow />
      <Frame name="repository" chip="Branch" tone="dashed">
        <span className="z-address">production</span>
        <Note><b>A branch reserved for Mate.</b> Direct commits there can block later pushes.</Note>
      </Frame>
      <Arrow />
      <Frame name="pipeline" chip="Yours" tone="mint">
        <ul>
          <Step>Watches only that branch</Step>
          <Step>Deploys and rolls back</Step>
        </ul>
        <Note><b>Check the deployment there</b> and open the public URL.</Note>
      </Frame>
    </div>
  );
}

function Pause() {
  return (
    <div className="z-trio">
      <Frame name="pause" chip="Mate">
        <ul>
          <Step>Development services stop</Step>
          <Step>Files and conversations stay</Step>
          <Step>Production stays online</Step>
        </ul>
        <Note><b>CPU and RAM charges end.</b> Disk, kept repositories and a paid project core still cost.</Note>
      </Frame>
      <Frame name="remove" chip="Mate" tone="dashed">
        <ul>
          <Step>Its workspace and services go</Step>
          <Step>A Stage sharing its project goes</Step>
          <Step>The app and code stay while other Mates remain</Step>
        </ul>
        <Note><b>Push your code first.</b> Save conversations and data separately.</Note>
      </Frame>
      <Frame name="remove" chip="Project" tone="dashed">
        <ul>
          <Step>Production stays unless you choose otherwise</Step>
          <Step>You choose which repositories stay</Step>
          <Step>GitHub repositories stay intact</Step>
        </ul>
        <Note><b>What stays still costs:</b> retained services and Git storage.</Note>
      </Frame>
    </div>
  );
}

function Migration() {
  return (
    <div className="z-flow">
      <Frame name="prepare" chip="Release 1">
        <ul>
          <Step>Add the field as optional</Step>
          <Step>Keep the behavior for records without it</Step>
          <Step>Keep a saved value when a request omits it</Step>
        </ul>
        <Note><b>Old and new code</b> can both use the database.</Note>
      </Frame>
      <Arrow />
      <Frame name="use" chip="Release 2" tone="mint">
        <ul>
          <Step>Release the new controls</Step>
          <Step state="optional">Fill in older records that lack a value</Step>
        </ul>
        <Note><b>Only once</b> every API instance handles the field.</Note>
      </Frame>
      <Arrow />
      <Frame name="require" chip="Later" tone="dashed">
        <ul>
          <Step state="optional">Require a value</Step>
        </ul>
        <Note><b>Wait</b> until existing records have one and all supported clients send it.</Note>
      </Frame>
    </div>
  );
}

function Cron() {
  return (
    <div className="z-pair">
      <Frame name="allContainers: false" chip="default">
        <div className="z-stack">
          <div className="z-item z-item--mint"><b>container</b><p>runs the command</p></div>
          <div className="z-item z-item--faded"><b>container</b></div>
          <div className="z-item z-item--faded"><b>container</b></div>
        </div>
        <Note>The command runs on only one container.</Note>
      </Frame>
      <Frame name="allContainers: true" chip="all" tone="mint">
        <div className="z-stack">
          <div className="z-item z-item--mint"><b>container</b><p>runs the command</p></div>
          <div className="z-item z-item--mint"><b>container</b><p>runs the command</p></div>
          <div className="z-item z-item--mint"><b>container</b><p>runs the command</p></div>
        </div>
        <Note>The command runs on all containers.</Note>
      </Frame>
    </div>
  );
}

function Observe() {
  return (
    <div className="z-pair">
      <Frame name="local" chip="1 project">
        <div className="z-stack">
          <div className="z-item"><b>your services</b></div>
          <div className="z-item z-item--mint"><b>the stack</b><p>ELK or Prometheus with Grafana</p></div>
        </div>
        <Note>The stack is deployed within your target project.</Note>
      </Frame>
      <Frame name="global" chip="own project" tone="mint">
        <div className="z-stack">
          <div className="z-item"><b>your project</b><p>forwards to the stack</p></div>
          <Arrow to="down" />
          <div className="z-item z-item--mint"><b>the stack</b><p>ELK or Prometheus with Grafana</p></div>
        </div>
        <Note>A dedicated project is created specifically for observability.</Note>
      </Frame>
    </div>
  );
}

function Boxfit() {
  return (
    <div className="z-bound">
      <p className="z-label">Zerops project</p>
      <Frame name="your services" chip="Same network">
        <div className="z-grid z-grid--2">
          <Tile name="app" icon="nodejs" n={2} />
          <Tile name="db" icon="postgresql" ink="deep" />
        </div>
        <Note><b>On the project's private network.</b> Sandboxes can reach them if you let them.</Note>
      </Frame>
      <Frame name="Box Workspace" chip="One VM" tone="mint">
        <div className="z-stack z-stack--2">
          <div className="z-item"><b>port 8080</b><p>HTTP API</p></div>
          <div className="z-item"><b>port 8081</b><p>Sandbox ingress, the ports your sandboxes expose</p></div>
          <div className="z-item"><b>images</b><p>Bases, templates and snapshots</p></div>
          <div className="z-item z-item--mint"><b>sandboxes</b><p>Each a Firecracker microVM</p></div>
        </div>
      </Frame>
    </div>
  );
}

function Boxstates() {
  return (
    <div className="z-flow">
      <Frame name="start" chip="New sandbox">
        <div className="z-stack">
          <div className="z-item"><b>CREATING</b><p>Create or fork</p></div>
          <div className="z-item"><b>RESTORING</b><p>Restore from a snapshot, or import</p></div>
        </div>
        <Note><b>Both end in RUNNING.</b></Note>
      </Frame>
      <Arrow />
      <Frame name="live" chip="Park and wake" tone="mint">
        <div className="z-stack">
          <div className="z-item z-item--mint"><b>RUNNING</b><p>The VM is up</p></div>
          <div className="z-item"><b>PARKING · WAKING</b><p>On the way between the two</p></div>
          <div className="z-item"><b>PARKED</b><p>The VM is stopped</p></div>
        </div>
        <Note><b>FORKING</b> starts from RUNNING or PARKED and returns to it. An idle TTL parks too.</Note>
      </Frame>
      <Arrow />
      <Frame name="end" chip="Record only" tone="dashed">
        <div className="z-stack">
          <div className="z-item"><b>TERMINATED</b><p>Removed, after TERMINATING</p></div>
          <div className="z-item"><b>ARCHIVED</b><p>The absolute TTL ran out</p></div>
        </div>
        <Note><b>FAILED</b> means something went wrong, such as a sandbox that could not boot.</Note>
      </Frame>
    </div>
  );
}

function Zcpsetups() {
  return (
    <div className="z-pair">
      <Frame name="hosted workspace" chip="In Zerops" tone="mint">
        <div className="z-stack">
          <div className="z-item z-item--mint"><b>zcp service</b><p>Your agent and the zcp process, of type zcp@1</p></div>
          <Arrow to="down" />
          <div className="z-grid z-grid--2">
            <Tile name="app" icon="nodejs" />
            <Tile name="db" icon="postgresql" ink="deep" />
          </div>
        </div>
        <Note><b>Inside your project.</b> The agent reaches your services over the private network and edits workspace files and mounted runtime files.</Note>
      </Frame>
      <Frame name="local setup" chip="Your computer">
        <div className="z-stack">
          <div className="z-item"><b>your computer</b><p>Your agent and the zcp process, beside your files</p></div>
          <Arrow to="down" />
          <div className="z-grid z-grid--2">
            <Tile name="app" icon="nodejs" />
            <Tile name="db" icon="postgresql" ink="deep" />
          </div>
        </div>
        <Note><b>Outside your project.</b> The agent reaches your services over the Zerops VPN and deploys the directory on your computer.</Note>
      </Frame>
    </div>
  );
}

function Vpn() {
  return (
    <div className="z-flow z-flow--2">
      <Frame name="your computer" chip="zcli vpn up">
        <div className="z-stack">
          <div className="z-item"><b>zCLI</b><p>Works as the WireGuard client</p></div>
          <div className="z-item"><b>VPN daemon</b><p>Keeps the connection and reconnects</p></div>
        </div>
        <Note><b>One project at a time.</b> A new connection closes the existing one.</Note>
      </Frame>
      <Arrow />
      <Frame name="your project" chip="Private network" tone="mint">
        <div className="z-grid z-grid--2">
          <Tile name="app" icon="nodejs" />
          <Tile name="db" icon="postgresql" ink="deep" />
        </div>
        <Note><b>Every service by its hostname</b> and internal port, for example <code>http://app:3000</code>.</Note>
      </Frame>
    </div>
  );
}

function Repo() {
  return (
    <div className="z-pair z-pair--top">
      <Frame name="repository" chip="Zerops builds" tone="mint">
        <div className="z-stack">
          <div className="z-item"><b>Push or new tag</b><p>One that matches the trigger</p></div>
          <Arrow to="down" />
          <div className="z-item"><b>Webhook</b><p>The message the repository sends to Zerops</p></div>
          <Arrow to="down" />
          <div className="z-item z-item--mint"><b>Build and deploy</b><p>Zerops downloads the code and builds it</p></div>
        </div>
      </Frame>
      <Frame name="your own CI" chip="Your CI deploys">
        <div className="z-stack">
          <div className="z-item"><b>Push</b><p>Starts your workflow or job</p></div>
          <Arrow to="down" />
          <div className="z-item"><b>Your other steps</b><p>Tests or approvals, then the Zerops action or zCLI</p></div>
          <Arrow to="down" />
          <div className="z-item z-item--mint"><b>Build and deploy</b><p>With an access token and the ID of the service</p></div>
        </div>
      </Frame>
    </div>
  );
}

function Boxnet() {
  return (
    <div className="z-flow">
      <Frame name="in" chip="HTTP requests">
        <div className="z-stack">
          <div className="z-item"><b>Public URL</b><p>One per port and workspace domain</p></div>
          <div className="z-item"><b>Project network</b><p>Your services, with the port and sandbox ID as the Host header</p></div>
        </div>
      </Frame>
      <Arrow />
      <Frame name="workspace" chip="Port 8081" tone="mint">
        <div className="z-stack">
          <div className="z-item"><b>Access mode</b><p>members, ticket, token, public or project decides who gets through</p></div>
          <Arrow to="down" />
          <div className="z-item z-item--mint"><b>sandbox</b><p>A port you declared, for example 3000</p></div>
        </div>
      </Frame>
      <Arrow />
      <Frame name="out" chip="Network mode">
        <ul>
          <Step>The internet</Step>
          <Step>The project's private network</Step>
          <Step state="optional"><span><code>airgapped</code>: nothing</span></Step>
        </ul>
        <Note><b>Fixed when the sandbox is created.</b></Note>
      </Frame>
    </div>
  );
}

function Swarm() {
  return (
    <div className="z-flow z-flow--2">
      <Frame name="your code" chip="HTTP calls">
        <div className="z-stack">
          <div className="z-item"><b>Create, reserve, run</b><p>Commands in a container of the pool</p></div>
          <div className="z-item"><b>Snapshot, fork, remove</b><p>Each call answers when the work is done</p></div>
        </div>
      </Frame>
      <Arrow />
      <Frame name="Swarm service" chip="In your project" tone="mint">
        <div className="z-stack">
          <div className="z-item z-item--mint"><b>orchestrator</b><p>Always on. Serves the control API at orch.&lt;hostname&gt;.zerops</p></div>
          <Arrow to="down" />
          <div className="z-item"><b>pool</b><p>Containers or virtual machines your work runs in</p></div>
        </div>
        <Note><b>You decide which containers exist.</b> The pool can be empty.</Note>
      </Frame>
    </div>
  );
}

function Crew() {
  return (
    <div className="z-flow">
      <Frame name="lead" chip="One">
        <div className="z-stack">
          <div className="z-item"><b>Plans the pieces</b><p>And assigns them</p></div>
          <div className="z-item"><b>Reviews the results</b><p>Accepts each piece or sends it back</p></div>
        </div>
      </Frame>
      <Arrow />
      <Frame name="builders" chip="1 or more" tone="mint">
        <div className="z-stack">
          <div className="z-item z-item--mint"><b>builder</b><p>Edits its own copy of the code</p></div>
          <div className="z-item z-item--mint"><b>builder</b><p>Edits its own copy of the code</p></div>
        </div>
        <Note><b>Only builders edit files.</b></Note>
      </Frame>
      <Arrow />
      <Frame name="reviewers" chip="Optional">
        <div className="z-stack">
          <div className="z-item z-item--whole"><b>Read each finished piece</b><p>And report problems to the lead</p></div>
        </div>
        <Note><b>Accepted pieces</b> are added to the combined work, one Draft.</Note>
      </Frame>
    </div>
  );
}

const DIAGRAMS = {
  home: Home, deploy: Deploy, live: Live, core: Core, compute: Compute,
  request: Request, scaling: Scaling, variables: Variables, backup: Backup, logs: Logs, storage: Storage, box: Box,
  balancer: Balancer, dns: Dns, ssh: Ssh, cdn: Cdn, prepare: Prepare, release: Release, ways: Ways, mariadb: Mariadb, postgres: Postgres, review: Review,
  cache: Cache, failover: Failover, maintenance: Maintenance, modes: Modes, valkey: Valkey, roles: Roles, matedata: Matedata, environments: Environments, putlive: Putlive, ownpipeline: Ownpipeline, pause: Pause, migration: Migration, cron: Cron, observe: Observe, boxfit: Boxfit, boxstates: Boxstates, zcpsetups: Zcpsetups, vpn: Vpn, repo: Repo, boxnet: Boxnet, swarm: Swarm, crew: Crew, boxlife: Boxlife, boxhour: Boxhour, cloudday: Cloudday, cloudprice: Cloudprice, matesort: Matesort, mateway: Mateway,
};

export default function Diagram({ name }: { name: keyof typeof DIAGRAMS }): JSX.Element {
  const Drawing = DIAGRAMS[name];
  return (
    <figure className={`z-diagram z-diagram--${name}`} aria-label={texts[name].title}>
      <div className="z-drawing"><Drawing /></div>
    </figure>
  );
}
