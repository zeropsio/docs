import React from 'react';
import {
  CheckCircleSolid,
  CircleStack,
  Server,
  GlobeEurope,
  CommandLine,
  Folder,
  ArrowPath,
} from '@medusajs/icons';
import IconMate from '@site/src/theme/Icon/Mate';
import IconZerops from '@site/src/theme/Icon/Zerops';
import { Face } from './parts';
import tokens from './tokens.module.css';
import { GateMap } from './TwoAnswers';
import { MATES, PROJECT, TOUR } from './fixture.cjs';
import s from './tour.module.css';

type SceneProps = { part: (typeof TOUR)[number]; at: number };
function Pip() {
  return (
    <span className={tokens.kit}>
      <Face size={23} tint={MATES.pip.tint} shape={MATES.pip.shape} />
    </span>
  );
}

function Branch() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      width="21"
      height="21"
      aria-hidden="true"
    >
      <circle cx="6" cy="5" r="3" />
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="19" r="3" />
      <path d="M6 8V16M18 8C18 15 6 10 6 16" />
    </svg>
  );
}

/** The sample app and its sky have their own visual language, separate from Mate. */
function NightSky() {
  return (
    <div className={s.sky}>
      <svg
        viewBox="0 0 340 172"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        {Array.from({ length: 48 }, (_, i) => (
          <circle
            key={i}
            cx={(i * 71) % 338}
            cy={5 + ((i * i * 3 + i * 37) % 86)}
            r={i % 4 === 0 ? 1 : 0.6}
            fill="#fff2cd"
            opacity={0.45 + (i % 6) / 11}
          />
        ))}
        <g className={s.moon}>
          <circle cx="258" cy="51" r="23" fill="#ffdec0" opacity=".14" />
          <circle cx="258" cy="51" r="18" fill="#fff3cd" />
        </g>
        <path
          d="M0 64L54 87 98 63 123 82 146 74 188 91 215 78 237 88 284 52 340 85V151H0Z"
          fill="#a1809d"
        />
        <path
          d="M0 79L48 90 78 81 102 105 145 99 191 113 213 98 233 100 285 77 340 96V135H0Z"
          fill="#5c5b88"
        />
        <path
          d="M0 83L90 99 137 117 189 121 254 110 340 80V144H0Z"
          fill="#334469"
        />
        <path d="M0 124H340V172H0Z" fill="#637696" />
        <g stroke="#ffdfb6" strokeLinecap="round" opacity=".74">
          <path d="M246 126h22m-34 3h22m-10 4h32m-54 4h39m-6 4h14m-33 1h8" />
        </g>
        <path
          d="M0 97Q51 107 84 127T211 138Q296 122 340 91V172H0Z"
          fill="#162e4e"
        />
        <path d="M0 117Q59 127 119 146T340 117V172H0Z" fill="#091e36" />
        {[
          [4, 35, 2.1],
          [39, 67, 1.35],
          [55, 96, 0.87],
          [79, 105, 0.8],
          [98, 119, 0.52],
          [301, 104, 0.61],
          [314, 69, 1.18],
          [333, 29, 2.35],
          [275, 109, 0.73],
          [261, 126, 0.38],
          [127, 132, 0.35],
        ].map(([x, y, z]) => (
          <path
            key={x}
            transform={'translate(' + x + ' ' + y + ') scale(' + z + ')'}
            d="M0 0 L-7 19 -3 17 -11 32 -6 30 -15 44 -2 41 -2 55 2 55 2 41 15 44 6 30 11 32 3 17 7 19Z"
            fill="#091e36"
          />
        ))}
        <path
          d="M132 173Q227 160 178 151T193 139Q153 147 192 152T202 173"
          fill="#eaba8b"
          opacity=".76"
        />
      </svg>
      <strong>{PROJECT.name}</strong>
    </div>
  );
}

function Target({
  children,
  click = false,
}: {
  children: React.ReactNode;
  click?: boolean;
}) {
  return (
    <span className={s.target}>
      {children}
      {click && (
        <svg className={s.pointer} viewBox="0 0 25 29" aria-hidden="true">
          <path
            d="M2 2L22 15 13 16 19 25 14 27 9 18 3 24Z"
            fill="#121b2b"
            stroke="white"
            strokeWidth="2"
          />
        </svg>
      )}
    </span>
  );
}

function Site({
  label,
  west = false,
  spots,
  book,
  ready = false,
}: {
  label: string;
  west?: boolean;
  spots?: number;
  book?: string;
  ready?: boolean;
}) {
  return (
    <div className={s.site}>
      <div className={s.url}>
        <GlobeEurope />
        {label}
        <i />
        <i />
        <i />
      </div>
      <NightSky />
      <div className={s.availability} data-new={west}>
        <strong key={String(west)}>
          {west && '← '}
          {west ? 'West gate' : 'East gate'}
        </strong>
        {spots !== undefined && (
          <span key={spots} data-booked={spots === 11}>
            {spots} spots left
          </span>
        )}
      </div>
      {book && (
        <div className={s.form}>
          <span>{book}</span>
          <Target click={ready}>
            {spots === 11 && book !== 'Your email'
              ? 'Spot reserved'
              : 'Reserve a spot'}
          </Target>
        </div>
      )}
    </div>
  );
}

export function Poster() {
  return (
    <div className={s.poster}>
      <div className={s.teaser}>
        <div className={s.brand}>
          <IconMate width={21} height={25} />
          Zerops Mate · Guided tour
        </div>
        <strong>Build and run a booking app</strong>
        <div className={s.features}>
          <span>
            <Pip />
            Your AI developer
          </span>
          <span>
            <Branch />
            Private Git and builds
          </span>
          <span>
            <Server />
            Your cloud services
          </span>
        </div>
      </div>
      <div className={s.preview}>
        <Site label="Night Walk · Production" spots={12} />
        <div className={s.under}>
          <span>
            <Server />
            web
          </span>
          <i />
          <span>
            <CircleStack />
            PostgreSQL
          </span>
        </div>
      </div>
    </div>
  );
}

function Panel({
  title,
  children,
  kind = 'mate',
}: {
  title: string;
  children: React.ReactNode;
  kind?: 'mate' | 'cloud' | 'git' | 'data';
}) {
  return (
    <div className={s.panel} data-kind={kind}>
      <div className={s.panelBar}>
        {kind === 'cloud' ? (
          <IconZerops width={16} height={19} />
        ) : kind === 'git' ? (
          <Branch />
        ) : kind === 'data' ? (
          <CircleStack />
        ) : (
          <IconMate width={16} height={19} />
        )}
        {title}
      </div>
      <div className={s.body}>{children}</div>
    </div>
  );
}

function Items({ items, completed }: { items: string[]; completed: number }) {
  return (
    <div className={s.items}>
      {items.map((item, i) => (
        <div
          key={item}
          data-state={
            i < completed ? 'done' : i === completed ? 'wait' : 'later'
          }
        >
          {i < completed ? <CheckCircleSolid /> : <i />}
          {item}
        </div>
      ))}
    </div>
  );
}

function Chat({
  request,
  children,
}: {
  request?: string;
  children: React.ReactNode;
}) {
  return (
    <Panel title="Mate · Night Walk">
      <span className={s.request}>{request}</span>
      <div className={s.speaker}>
        <Pip />
        Pip
      </div>
      {children}
    </Panel>
  );
}

function Path({ label }: { label: string }) {
  return (
    <div className={s.path}>
      <i />
      <span>{label}</span>
    </div>
  );
}

function Git({ merged }: { merged: boolean }) {
  return (
    <div className={s.graph}>
      <span>Draft</span>
      <svg viewBox="0 0 222 66" aria-hidden="true">
        <g fill="none" strokeWidth="3" strokeLinecap="round">
          <path d="M10 55H210" stroke="#99b8c5" />
          <path d="M29 55C52 55 42 13 72 13H150" stroke="#bea3ff" />
          {merged && (
            <path
              className={s.join}
              d="M150 13C180 13 171 55 198 55"
              stroke="#64e3c4"
            />
          )}
        </g>
        {[28, 72, 110, 150].map((x) => (
          <circle
            key={x}
            cx={x}
            cy={x === 28 ? 55 : 13}
            r="7"
            stroke={x === 28 ? '#99b8c5' : '#bea3ff'}
            strokeWidth="3"
            fill="#17283c"
          />
        ))}
        {merged && <circle cx="198" cy="55" r="8" fill="#64e3c4" />}
      </svg>
      <span>main</span>
    </div>
  );
}

function Gate({ west, view }: { west: boolean; view: string }) {
  return (
    <div className={s.gate} data-west={west}>
      <span>{view}</span>
      <GateMap west={west} />
      <strong>{west ? '← West gate' : 'East gate →'}</strong>
    </div>
  );
}

export function Scene({ part, at: t }: SceneProps) {
  const pair = (a: React.ReactNode, b: React.ReactNode, label: string) => (
    <div className={s.pair}>
      <div>{a}</div>
      <Path label={label} />
      <div>{b}</div>
    </div>
  );
  switch (part.id) {
    case 'start':
      return pair(
        <Panel title="Mate · New project">
          <div className={s.speaker}>
            <Pip />
            Pip
          </div>
          <div className={s.name}>{t < 1 ? 'Project name' : PROJECT.name}</div>
          <Target click={t === 2 || t === 3}>Start a project</Target>
        </Panel>,
        <Panel title="Zerops · Development" kind="cloud">
          <Items
            items={['Isolated project', 'Pip’s computer', 'Private Git']}
            completed={t < 3 ? -1 : Math.min(t - 2, 3)}
          />
          {t >= 6 && <span className={s.pill}>Ready to build</span>}
        </Panel>,
        t < 3 ? 'Create' : t < 6 ? 'Setup' : 'Ready'
      );
    case 'site':
      return pair(
        <Chat request={part.request}>
          <Items
            items={['Write the page', 'Commit to Git', 'Run web service']}
            completed={Math.min(3, Math.max(-1, t - 1))}
          />
        </Chat>,
        t < 4 ? (
          <Panel title="Pip’s computer" kind="cloud">
            <span className={s.file}>
              <Folder /> night-walk
            </span>
            {t >= 1 && (
              <span className={s.file}>
                <CommandLine /> index.html
              </span>
            )}
            {t >= 2 && (
              <span className={s.file}>
                <CommandLine /> zerops.yml
              </span>
            )}
          </Panel>
        ) : (
          <Site label="Draft · web" />
        ),
        t < 4 ? 'Build' : 'Open'
      );
    case 'signup':
      return pair(
        t < 5 ? (
          <Chat request={part.request}>
            <Items
              items={['Provision PostgreSQL', 'Connect web to database']}
              completed={t < 2 ? -1 : t - 2}
            />
          </Chat>
        ) : (
          <Site label="Draft · web" spots={12} book="Your email" />
        ),
        <Panel title="Zerops · Development" kind="cloud">
          <span className={s.file}>
            <Server /> web
          </span>
          <div className={s.cable} data-on={t >= 4} />
          <span className={s.file} data-dim={t < 3}>
            <CircleStack /> PostgreSQL
          </span>
          {t >= 5 && <span className={s.pill}>0 test bookings</span>}
        </Panel>,
        t < 5 ? 'Set up' : 'Save'
      );
    case 'inspect':
      return pair(
        t < 6 ? (
          <Panel title="Mate · Pip’s settings">
            <div className={s.speaker}>
              <Pip /> Services
            </div>
            <div className={s.inspect}>
              <Target click={t === 2 || t === 3}>
                <Server /> web
              </Target>
              <span>Running</span>
            </div>
            <div className={s.inspect}>
              <span>
                <CircleStack /> PostgreSQL
              </span>
              <span>Running</span>
            </div>
          </Panel>
        ) : (
          <Panel title="Mate · Pip">
            <div className={s.tabs}>
              <span>Files</span>
              <strong>Terminal</strong>
              <span>Data</span>
            </div>
            <div className={s.shell}>
              $ ls night-walk
              <br />
              {t < 7 ? '…' : 'index.html  zerops.yml'}
            </div>
          </Panel>
        ),
        t < 3 ? (
          <Panel title="Zerops · Development" kind="cloud">
            <span className={s.file}>
              <Server /> web
            </span>
            <div className={s.cable} data-on="true" />
            <span className={s.file}>
              <CircleStack /> PostgreSQL
            </span>
          </Panel>
        ) : (
          <Panel title="Zerops · web" kind="cloud">
            <div className={s.speaker}>Runtime logs</div>
            <div className={s.log} key="get">
              GET / <b>200 OK</b>
            </div>
            {t >= 4 && (
              <div className={s.log}>
                GET /spots <b>200 OK</b>
              </div>
            )}
            {t >= 5 && <div className={s.pill}>Web service running</div>}
          </Panel>
        ),
        t < 6 ? 'Open' : 'Inspect'
      );
    case 'accept':
      return pair(
        <Panel title="Mate · Add reservations">
          <div className={s.speaker}>
            <Pip />
            {t < 3 ? 'Ready to accept' : 'In review'}
          </div>
          <div className={s.file}>
            <Branch /> {t < 3 ? 'Draft' : 'Accepted commit'}
          </div>
          {t < 3 ? (
            <Target click={t === 2}>Accept</Target>
          ) : (
            <Items
              items={['Build with main', 'Start Preview']}
              completed={Math.floor((t - 3) / 2)}
            />
          )}
        </Panel>,
        t < 7 ? (
          <Panel title="Private Git" kind="git">
            <Git merged={false} />
          </Panel>
        ) : (
          <Site label="Preview · web" spots={12} book="Your email" />
        ),
        t < 3 ? 'Check' : t < 7 ? 'Build' : 'Passed'
      );
    case 'booking':
      return pair(
        <Site
          label={t >= 7 ? 'Preview · reloaded' : 'Preview · web'}
          spots={t >= 4 ? 11 : 12}
          book={t === 0 || t >= 7 ? 'Your email' : 'alex@example.com'}
          ready={t === 2 || t === 3}
        />,
        <Panel title="Mate · Development" kind="data">
          <div className={s.tabs}>
            <span>Files</span>
            <span>Terminal</span>
            <strong>Data</strong>
          </div>
          <span className={s.file}>
            <CircleStack /> registrations
          </span>
          <div
            className={s.record}
            data-booked={t >= 4}
            key={t >= 4 ? 'row' : 'empty'}
          >
            {t >= 4 ? 'alex@example.com' : '0 rows'}
          </div>
          {t >= 7 && (
            <span className={s.pill}>
              <ArrowPath /> 1 saved booking
            </span>
          )}
        </Panel>,
        t < 4 ? 'Test' : t < 7 ? 'Save' : 'Reload'
      );
    case 'merge':
      return pair(
        <Panel title="Mate · Code review">
          <Items items={['Build passed', 'Booking verified']} completed={2} />
          {t < 3 ? (
            <Target click={t >= 1}>Merge</Target>
          ) : (
            <span className={s.pill}>Merged</span>
          )}
        </Panel>,
        <Panel title="Private Git" kind="git">
          <Git merged={t >= 3} />
          {t >= 4 && <span className={s.pill}>Ready to release</span>}
        </Panel>,
        t < 3 ? 'Review' : 'Merge'
      );
    case 'deploy':
      return pair(
        <Panel title="Mate · Night Walk">
          <div className={s.speaker}>
            <Pip />
            Development
          </div>
          <span className={s.file}>
            <CircleStack /> 1 test booking
          </span>
          {t < 3 ? (
            <Target click={t >= 1}>Put it live</Target>
          ) : (
            <span className={s.hint}>Test data stays here</span>
          )}
        </Panel>,
        t < 7 ? (
          <Panel title="Zerops · Production" kind="cloud">
            <Items
              items={[
                'Create project',
                'Start database',
                'Deploy web',
                'Check services',
              ]}
              completed={t < 3 ? -1 : t - 2}
            />
          </Panel>
        ) : (
          <Site label="Production · v0.1.0" spots={12} book="Your email" />
        ),
        t < 7 ? 'Deploy' : 'Live'
      );
    case 'visitor':
      return pair(
        <Panel title="Mate · Night Walk">
          <div className={s.speaker}>
            <Pip /> Pip
          </div>
          {t < 2 ? (
            <Target click={t === 1}>Stop</Target>
          ) : (
            <span className={s.sleep}>Development stopped</span>
          )}
        </Panel>,
        <Site
          label="Production · v0.1.0"
          spots={t >= 5 ? 11 : 12}
          book={t < 3 ? 'Your email' : 'sam@example.com'}
          ready={t === 3 || t === 4}
        />,
        'Live'
      );
    case 'change':
      return pair(
        t < 3 ? (
          <Chat request={part.request}>
            <span className={s.hint}>Development restarted</span>
          </Chat>
        ) : (
          <Gate
            view={
              t < 5
                ? 'Your Draft'
                : t < 6
                  ? 'Accept · building…'
                  : t < 8
                    ? 'Your Preview'
                    : t < 9
                      ? 'Merge'
                      : 'Merged on main'
            }
            west
          />
        ),
        <Gate view="Visitors · v0.1.0" west={false} />,
        t < 3
          ? 'Edit'
          : t < 5
            ? 'Draft'
            : t < 7
              ? 'Accept'
              : t < 8
                ? 'Check'
                : t < 9
                  ? 'Merge'
                  : 'Ready'
      );
    case 'release':
      return pair(
        <Panel title="Mate · Production">
          {t < 3 ? (
            <>
              <span className={s.file}>
                <Branch /> main · West gate
              </span>
              <Target click={t >= 1}>Slide to release v0.1.1</Target>
            </>
          ) : (
            <Items items={['Build', 'Deploy', 'Check']} completed={t - 3} />
          )}
          {t >= 6 && (
            <span className={s.pill}>
              <CircleStack /> 1 live booking kept
            </span>
          )}
        </Panel>,
        <Site
          label={t < 6 ? 'Production · v0.1.0' : 'Production · v0.1.1'}
          spots={11}
          book="Your email"
          west={t >= 6}
        />,
        t < 3 ? 'Review' : t < 6 ? 'Deploy' : 'Live'
      );
    default:
      return null;
  }
}
