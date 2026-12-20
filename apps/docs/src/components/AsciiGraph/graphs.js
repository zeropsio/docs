// MDX strips the indentation of multi-line expressions, so the diagrams for <AsciiGraph name="…" /> are kept in this .js file.
// The markdown export requires this file too, so it stays CommonJS.

module.exports = {
  mateData: {
    highlights: ['Development', 'Production', 'dev db', 'live db'],
    text: `Development
  Draft #1 ─────┐
  Draft #2 ─────┼─► dev db
  Main preview ─┘

Production
  Live service ───► live db`,
  },
  developLoop: {
    highlights: ['zcp (local or remote)', 'appdev', 'appstage'],
    text: `    zcp (local or remote)
             │
             ▼
    edit code on appdev   ◀────────────────────────┐
       └ dev server, hot reload                    │
             │                                     │
             ▼                                     │
    deploy to appstage                             │
             │                                     │
             ▼                                     │
    check reachability                             │
             │                                     │
             ▼                                     │
    verify behavior   ─── fail ─────┐              │
             │                      │              │
             │ pass                 ▼              │
             ▼               read logs / events    │
    URL (proof)             fix from evidence ─────┘`,
  },
  accessPaths: {
    highlights: ['zcli vpn up', 'VS Code Server', 'ssh apidev', 'api:3000', 'db:5432', 'cache:6379'],
    text: `   Laptop + editor          Browser tab          Laptop + native IDE
          │                      │                        │
     zcli vpn up          VS Code Server             zcli vpn up
     (WireGuard)          on the project             + ssh apidev
          │                      │                        │
          └──────────────────────┴────────────────────────┘
                                 │
                                 ▼
         ┌─────────── project private network ───────────┐
         │                                               │
         │     api:3000      db:5432      cache:6379     │
         │                                               │
         └───────────────────────────────────────────────┘`,
  },
};
