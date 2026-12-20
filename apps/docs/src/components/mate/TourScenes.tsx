import React, { useEffect, useRef } from 'react';
import {
  ArrowPath,
  ArrowUpMini,
  ArrowUpRightMini,
  Check,
  ChevronDownMini,
  ChevronRight,
  CircleStack,
  Folder,
  GlobeEurope,
  PaperClip,
  Plus,
  ServerStack,
  SquareTwoStack,
  XMark,
} from '@medusajs/icons';
import IconMate from '@site/src/theme/Icon/Mate';
import { CHANGES, PROJECT, RELEASE, TOUR, WORDS } from './fixture.cjs';
import { Face, Icon } from './parts';
import { StepRow } from './WorkCard';
import NightWalk from './NightWalk';
import tokens from './tokens.module.css';
import s from './reel.module.css';

type Shot = {
  from: number;
  line: string;
  aim?: string;
  panel?:
    | 'git'
    | 'draft'
    | 'services'
    | 'preview'
    | 'data'
    | 'new'
    | 'connect'
    | 'project'
    | 'setup'
    | 'deploy'
    | 'public'
    | 'release';
  writing?: boolean;
  work?: string;
  status?: 'building' | 'checked' | 'merged';
  form?: boolean;
  booked?: boolean;
  entering?: boolean;
  west?: boolean;
};
// A cut is a complete still. Nothing from a previous seek can leak into a later
// shot. Each cue names the actual element under the simulated pointer.
const cuts: Record<string, Shot[]> = {
  start: [
    {
      from: 0,
      panel: 'new',
      aim: 'start',
      line: 'Create Night Walk, a site for an evening walk. Pip will be your AI developer.',
    },
    {
      from: 3,
      panel: 'connect',
      line: 'Pip gets a computer in your own Zerops cloud. Connect your AI provider.',
    },
  ],
  draft: [
    {
      from: 0,
      writing: true,
      aim: 'send',
      line: 'Tell Pip what someone should be able to do.',
    },
    {
      from: 3,
      work: 'Writing the page and saving the first commit',
      line: 'Pip writes the code, saves it in private Git and starts a web server.',
    },
    {
      from: 5,
      work: 'Starting the web service',
      line: 'Pip writes the code, saves it in private Git and starts a web server.',
    },
    {
      from: 7,
      aim: 'web',
      line: 'Open web on change #1 to try the running Draft.',
    },
    {
      from: 9,
      panel: 'draft',
      aim: 'point',
      line: 'Check the button in the Draft. Does it show the right meeting point?',
    },
    {
      from: 11,
      panel: 'draft',
      line: 'Check the button in the Draft. Does it show the right meeting point?',
    },
  ],
  form: [
    {
      from: 0,
      panel: 'draft',
      aim: 'ask',
      line: 'The page works. Now ask Pip to let visitors book a spot.',
    },
    {
      from: 2,
      panel: 'draft',
      writing: true,
      aim: 'send',
      line: 'Keep working on the same change until the app does what you need.',
    },
    {
      from: 5,
      panel: 'draft',
      work: 'Creating a PostgreSQL database',
      line: 'Pip adds a database and connects it to the form.',
    },
    {
      from: 7,
      panel: 'draft',
      form: true,
      line: 'The form is running. Each booking needs to survive a page refresh.',
    },
    {
      from: 9,
      panel: 'draft',
      form: true,
      aim: 'settings',
      line: 'Choose Services in Pip’s settings to inspect your cloud.',
    },
    {
      from: 11,
      panel: 'services',
      form: true,
      line: 'You can inspect the services behind this form in your own Zerops project.',
    },
  ],
  check: [
    {
      from: 0,
      panel: 'draft',
      form: true,
      aim: 'accept',
      line: 'Accept selects this commit for review. You can still ask for changes.',
    },
    {
      from: 2,
      panel: 'git',
      status: 'building',
      form: true,
      line: 'Mate builds a Preview with your commit and the shared branch, main.',
    },
    {
      from: 6,
      status: 'checked',
      form: true,
      aim: 'web',
      line: 'Open web again. This time you’re testing the combined code.',
    },
    {
      from: 8,
      status: 'checked',
      panel: 'preview',
      form: true,
      entering: true,
      aim: 'reserve',
      line: 'Make a test reservation in the Preview.',
    },
    {
      from: 10,
      status: 'checked',
      panel: 'preview',
      form: true,
      booked: true,
      aim: 'more',
      line: 'One place taken. Open Data to see where the booking went.',
    },
    {
      from: 12,
      status: 'checked',
      panel: 'data',
      form: true,
      booked: true,
      line: 'The test address is in your development database.',
    },
    {
      from: 15,
      status: 'checked',
      form: true,
      aim: 'merge',
      line: 'Merge adds the reviewed change to main in your private Git repository.',
    },
  ],
  publish: [
    {
      from: 0,
      status: 'merged',
      form: true,
      aim: 'project',
      line: 'The code is merged. There’s no live site yet.',
    },
    {
      from: 2,
      panel: 'project',
      aim: 'first',
      line: 'Open the project to create Production on Zerops.',
    },
    {
      from: 4,
      panel: 'setup',
      aim: 'tier',
      line: 'Choose the size of your Production environment.',
    },
    {
      from: 6,
      panel: 'setup',
      aim: 'publish',
      line: 'The core plan is free. The web service and database use paid resources.',
    },
    {
      from: 9,
      panel: 'deploy',
      line: 'Zerops builds and deploys the app, then checks that it runs.',
    },
    {
      from: 12,
      panel: 'public',
      form: true,
      line: 'The public site opens in a new tab. All 12 spots are available.',
    },
    {
      from: 15,
      panel: 'public',
      form: true,
      booked: true,
      line: 'A visitor books a spot. This reservation belongs to Production.',
    },
  ],
  update: [
    {
      from: 0,
      writing: true,
      aim: 'send',
      line: 'Back in Mate, ask for a change while people use the live site.',
    },
    {
      from: 3,
      work: 'Updating the meeting point',
      line: 'Pip edits the location. Dana and her Mate add a map in a separate change.',
    },
    {
      from: 6,
      panel: 'draft',
      west: true,
      form: true,
      line: 'Try West gate in the Draft. Visitors still see East gate.',
    },
    {
      from: 8,
      panel: 'draft',
      west: true,
      form: true,
      aim: 'accept',
      line: 'Accept the new location to test it with Dana’s merged map.',
    },
    {
      from: 10,
      status: 'building',
      panel: 'git',
      west: true,
      line: 'Mate builds both changes together in a Preview.',
    },
    {
      from: 13,
      panel: 'preview',
      status: 'checked',
      west: true,
      form: true,
      line: 'Check the pin against the new meeting point.',
    },
    {
      from: 16,
      panel: 'preview',
      status: 'checked',
      west: true,
      form: true,
      aim: 'merge',
      line: 'Merge the new location. Visitors still see the previous release.',
    },
  ],
  release: [
    {
      from: 0,
      panel: 'public',
      form: true,
      booked: true,
      line: 'Still live at East gate. Merging both changes didn’t publish them.',
    },
    {
      from: 3,
      status: 'merged',
      west: true,
      aim: 'release',
      line: 'You decide when to release the two changes together.',
    },
    {
      from: 5,
      panel: 'release',
      west: true,
      aim: 'handle',
      line: 'Review the changes in main and slide to release v0.1.1.',
    },
    {
      from: 8,
      panel: 'release',
      west: true,
      aim: 'end',
      line: 'Review the changes in main and slide to release v0.1.1.',
    },
    {
      from: 9,
      panel: 'deploy',
      west: true,
      line: 'Zerops deploys the updated site to the same Production address.',
    },
    {
      from: 12,
      panel: 'public',
      form: true,
      west: true,
      booked: true,
      line: 'The map now shows West gate. The visitor’s booking is still there.',
    },
  ],
};
const poster: Shot = { from: 0, panel: 'draft', form: true, line: '' };

function Pointer({ target }: { target?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const pointer = ref.current!;
    const stage = pointer.parentElement!;
    const handle =
      target && stage.querySelector<HTMLElement>('[data-aim="' + target + '"]');
    if (!handle) {
      return;
    }
    function move() {
      if (!handle) {
        return;
      }
      const rect = handle.getBoundingClientRect();
      const box = stage.getBoundingClientRect();
      pointer.style.transform =
        'translate3d(' +
        (rect.x - box.x + rect.width * 0.6) +
        'px,' +
        (rect.y - box.y + rect.height * 0.62) +
        'px,0)';
    }
    move();
    const observer = new ResizeObserver(move);
    observer.observe(stage);
    observer.observe(handle);
    return () => observer.disconnect();
  }, [target]);
  return (
    <div ref={ref} className={s.cursor} data-show={!!target}>
      {target && <i key={target} />}
      <svg width="26" height="28" viewBox="0 0 26 28">
        <path
          d="M2 2L22 15L13 16L18 24L13 26L9 18L3 24Z"
          fill="#141820"
          stroke="white"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

function Conversation({
  shot,
  request,
  update,
  teaser,
}: {
  shot: Shot;
  request: string;
  update: boolean;
  teaser: boolean;
}) {
  const checked = shot.status === 'checked';
  const merged = shot.status === 'merged';
  const building = shot.status === 'building';
  const change = update ? CHANGES[8] : CHANGES[1];
  const ready = !shot.writing && !shot.work;
  return (
    <div className={s.chat}>
      <div className={s.thread}>
        {shot.writing ? (
          <div className={s.invite}>
            <Face size={38} />
            {update
              ? 'What would you like to change?'
              : shot.panel
                ? 'Ask Pip to change it'
                : 'What do you want to build with Pip?'}
          </div>
        ) : (
          <>
            <div className={s.message} key={request}>
              {request}
            </div>
            <div className={s.reply}>
              <div>
                <Face size={19} /> <b>Pip</b>{' '}
                {teaser && <span className={s.role}>AI developer</span>}{' '}
                {shot.work && <i className={s.spinner} />}
              </div>
              {shot.work ??
                (update
                  ? 'I moved the meeting point to West gate.'
                  : shot.form
                    ? 'I connected the form to PostgreSQL. Try a booking.'
                    : 'Open the page and try the meeting point button.')}
            </div>
          </>
        )}
        {ready && (
          <div className={s.card}>
            <div className={s.title}>
              <span>#{change.number}</span>
              {change.title}
              {!merged && !building && <small>Needs you</small>}
            </div>
            <StepRow at={merged ? 2 : checked || building ? 1 : 0} />
            {merged ? (
              <div className={s.commit}>
                <Check /> Merged into main
              </div>
            ) : building ? (
              <div className={s.commit}>
                <i className={s.spinner} /> Building the Preview
              </div>
            ) : (
              <>
                <div className={s.service}>
                  <i />
                  <b data-aim="web">web</b>
                  <ArrowUpRightMini />
                </div>
                <div className={s.actions}>
                  <span
                    className={s.primary}
                    data-aim={checked ? 'merge' : 'accept'}
                  >
                    {checked ? (
                      'Merge'
                    ) : (
                      <>
                        Accept <ChevronDownMini />
                      </>
                    )}
                  </span>
                  <b data-aim="ask">Ask Pip to change it</b>
                </div>
              </>
            )}
          </div>
        )}
      </div>
      <div className={s.composer}>
        {shot.writing ? (
          <span className={s.typing}>{request}</span>
        ) : (
          <span>{WORDS.composer}</span>
        )}
        <div>
          <PaperClip /> Chat <ChevronDownMini />
          <i data-aim="send">
            <ArrowUpMini />
          </i>
        </div>
      </div>
      {teaser && (
        <span className={s.mobileReply}>
          <Face />
          <b>Pip</b> I connected the form to PostgreSQL.
        </span>
      )}
    </div>
  );
}
// An explanatory cutaway, deliberately distinct from the Mate window.
function Build({ update, elapsed }: { update: boolean; elapsed: number }) {
  return (
    <div className={s.build}>
      <span>Inside the build</span>
      <b>Private Git</b>
      <div className={s.inputs}>
        <div className={s.gitRow}>
          <i />
          <strong>#{update ? '8' : '1'} · commit</strong>
          <small>{update ? 'West gate' : 'Night Walk'}</small>
        </div>
        <div className={s.gitRow}>
          <i />
          <strong>main</strong>
          <small>{update ? 'Dana’s map' : 'Shared code'}</small>
        </div>
      </div>
      <svg viewBox="0 0 220 50" aria-hidden="true">
        <path
          d="M37 0C37 31 110 9 110 49M183 0C183 31 110 9 110 49"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
        />
      </svg>
      <div className={s.outcome}>
        {elapsed < 2 ? (
          <>
            <i className={s.spinner} />
            Building…
          </>
        ) : (
          <>
            <Check /> Preview #{update ? '8' : '1'} ready
          </>
        )}
      </div>
    </div>
  );
}
function Services() {
  return (
    <div className={s.inspect}>
      <strong>Services</strong>
      <div className={s.item}>
        <Face />
        Pip’s computer <i />
      </div>
      <div className={s.item}>
        <ServerStack />
        webpool <i />
      </div>
      <div className={s.item}>
        <ServerStack />
        webstage <i />
      </div>
      <div className={s.item}>
        <CircleStack />
        PostgreSQL <i />
      </div>
      <div className={s.link}>
        Open in Platform <ArrowUpRightMini />
      </div>
    </div>
  );
}

function SidePanel({ shot, update }: { shot: Shot; update: boolean }) {
  const data = shot.panel === 'data';
  return (
    <div className={s.side}>
      <div className={s.browserbar}>
        {data ? (
          <>
            <CircleStack /> Data
          </>
        ) : (
          <>
            <span>
              {shot.panel === 'preview' ? 'Preview' : 'Draft'} #
              {update ? '8' : '1'} <ChevronDownMini />
            </span>
            <small>Your app</small>
          </>
        )}
        <div />
        {!data && (
          <>
            <ArrowPath />
            <SquareTwoStack />
            <ArrowUpRightMini />
          </>
        )}
        <span data-aim="more">
          <Plus />
        </span>
      </div>
      {data ? (
        <div className={s.inspect}>
          <strong>PostgreSQL</strong>
          <div className={s.item}>
            <CircleStack /> registrations
          </div>
          <div className={s.table}>
            <span>id</span>
            <span>email</span>
            <b>1</b>
            <b>alex@example.com</b>
          </div>
        </div>
      ) : (
        <NightWalk
          map={shot.west && shot.panel === 'preview'}
          form={!!shot.form}
          west={!!shot.west}
          revealed={shot.aim !== 'point'}
          booked={!!shot.booked}
          existing={update}
          entering={!!shot.entering}
        />
      )}
    </div>
  );
}

function Launch({ shot, elapsed }: { shot: Shot; elapsed: number }) {
  const first = !shot.west;
  const show = shot.panel;
  const steps = ['Build', 'Deploy', 'Check it runs'];
  return (
    <div className={s.focus}>
      <div className={s.sheet} key={show}>
        {show === 'new' ? (
          <>
            <Face size={45} />
            <strong>New project</strong>
            <span className={s.field}>{PROJECT.name}</span>
            <div className={s.option}>
              Manage location &amp; access <ChevronDownMini />
            </div>
            <b className={s.primary} data-aim="start">
              Start a project
            </b>
          </>
        ) : show === 'connect' ? (
          <>
            <Face size={45} />
            <strong>
              {elapsed < 2 ? 'Starting Pip…' : 'Connect your AI provider'}
            </strong>
            {elapsed < 2 ? (
              <div className={s.item}>
                <i className={s.spinner} /> Creating project
              </div>
            ) : (
              <>
                <div className={s.item}>
                  <Check /> Pip’s computer is ready
                </div>
                <div className={s.option}>
                  Sign in to your coding agent <ArrowUpRightMini />
                </div>
              </>
            )}
          </>
        ) : show === 'project' ? (
          <>
            <strong>{PROJECT.name}</strong>
            <div className={s.item}>
              <GlobeEurope /> Not live yet{' '}
              <b className={s.secondary} data-aim="first">
                Put it live
              </b>
            </div>
            <div className={s.item}>
              <Face /> Pip <i />
            </div>
          </>
        ) : show === 'setup' ? (
          <>
            <strong>Put it live</strong>
            <b>Who is it for?</b>
            <div className={s.item} data-aim="tier">
              {shot.aim === 'tier' ? <i className={s.waiting} /> : <Check />}{' '}
              Trying it out <span>2 copies · free</span>
            </div>
            <div className={s.option}>
              What goes out <ChevronDownMini />
            </div>
            <div className={s.item}>
              #1 <Face size={16} /> Night Walk page
            </div>
            <b className={s.primary} data-aim="publish">
              Put it live
            </b>
          </>
        ) : show === 'release' ? (
          <>
            <strong>Release to production</strong>
            <b>{RELEASE.next.goes}</b>
            <div className={s.item}>
              #8 <Face size={16} /> West gate
            </div>
            <div className={s.item}>
              #9 <Face size={16} shape="square" tint="blue" /> Map of the walk
            </div>
            <div className={s.slide} data-done={shot.aim === 'end'}>
              <b data-aim="handle">
                <ChevronRight />
              </b>
              slide to release v0.1.1{' '}
              <span data-aim="end">
                <GlobeEurope />
              </span>
            </div>
          </>
        ) : (
          <>
            <strong>Production · {first ? 'v0.1.0' : 'v0.1.1'}</strong>
            <div className={s.deployParts}>
              <ServerStack />
              web <CircleStack /> {first ? 'PostgreSQL' : 'maps'}
            </div>{' '}
            {steps.map((step, i) => (
              <div className={s.buildStep} key={step}>
                {elapsed > i ? (
                  <Check />
                ) : elapsed === i ? (
                  <i className={s.spinner} />
                ) : (
                  <i className={s.waiting} />
                )}
                {step}
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
}

// A phone follows the action between the two panes instead of shrinking the workspace.
function mobilePanel(panel: Shot['panel'], aim: Shot['aim'], working: boolean) {
  if (panel === 'public') {
    return 'external';
  }
  if (panel === 'services' || panel === 'git') {
    return 'services';
  }
  const inApp = panel === 'draft' || panel === 'preview' || panel === 'data';
  if (
    inApp &&
    !working &&
    (!aim || ['point', 'more', 'reserve'].includes(aim))
  ) {
    return 'browser';
  }
  return 'chat';
}
export default function TourScenes({
  part,
  at,
  teaser,
}: {
  part: (typeof TOUR)[number];
  at: number;
  teaser: boolean;
}) {
  const shot = teaser
    ? poster
    : cuts[part.id].filter((frame) => frame.from <= at).slice(-1)[0];
  const { panel, aim } = shot;
  const git = panel === 'git';
  const mobile = mobilePanel(panel, aim, !!shot.work);
  const update = !teaser && (part.id === 'update' || part.id === 'release');
  const external = panel === 'public';
  const side = panel === 'draft' || panel === 'preview' || panel === 'data';
  const requestId = update
    ? 'update'
    : part.id === 'draft' || (part.id === 'form' && at < 2)
      ? 'draft'
      : 'form';
  const request = teaser
    ? 'Build a booking page for Night Walk with room for 12 people.'
    : (TOUR.find((section) => section.id === requestId)?.request ?? '');
  const full = panel && !side && panel !== 'services' && !git;
  return (
    <>
      <div
        aria-hidden="true"
        className={s.stage + ' ' + tokens.kit}
        data-poster={teaser}
        data-mobile={mobile}
      >
        {external ? (
          <div className={s.public}>
            <div className={s.browserbar}>
              <GlobeEurope />
              {PROJECT.address}
              <div />
              <b className={s.liveLabel}>
                Production · {shot.west ? 'v0.1.1' : 'v0.1.0'}
              </b>
              <ArrowPath />
            </div>
            <NightWalk
              west={!!shot.west}
              form
              revealed
              entering={false}
              existing={!!shot.west}
              booked={!!shot.booked && !shot.west}
            />
          </div>
        ) : (
          <>
            <div className={s.bar}>
              <IconMate width={23} height={26} />
              <b>Zerops Mate</b>
              {panel !== 'new' && (
                <>
                  <span data-aim="project">
                    <Folder />
                    {PROJECT.name}
                  </span>
                  <b>
                    <Face size={19} />
                    Pip <ChevronDownMini />
                  </b>
                </>
              )}
              {aim === 'settings' && (
                <span className={s.gear} data-aim="settings">
                  <Icon name="settings" size={16} /> Services
                </span>
              )}
              <div />
              {aim !== 'settings' && panel !== 'new' && panel !== 'connect' && (
                <>
                  <span>{WORDS.tasks('Pip')}</span>
                  <span data-aim="release">
                    Release <ChevronDownMini />
                  </span>
                </>
              )}
            </div>
            {full ? (
              <Launch shot={shot} elapsed={at - shot.from} />
            ) : (
              <div className={s.workspace}>
                <Conversation
                  shot={
                    git && at - shot.from >= 2
                      ? { ...shot, status: 'checked' }
                      : shot
                  }
                  request={request}
                  update={update}
                  teaser={teaser}
                />
                {side && <SidePanel shot={shot} update={update} />}
                {git && <Build update={update} elapsed={at - shot.from} />}
                {panel === 'services' && (
                  <div className={s.side}>
                    <div className={s.browserbar}>
                      <Face size={18} /> Pip <div />
                      <XMark />
                    </div>
                    <Services />
                  </div>
                )}
              </div>
            )}
          </>
        )}
        <Pointer target={aim} />
      </div>
      {!teaser && (
        <div className={s.annotation}>
          <b>{part.title}</b>
          <span>{shot.line}</span>
        </div>
      )}
    </>
  );
}
