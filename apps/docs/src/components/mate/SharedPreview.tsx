import React, { useState } from 'react';
import { SHARED_PREVIEW } from './fixture.cjs';
import ProjectDiagram, { Environment, Service, Site } from './ProjectDiagram';
import s from './data.module.css';

/** The second page only reflects the shared write once the reader reloads it. */
export default function SharedPreview() {
  const { mate, production } = SHARED_PREVIEW;
  const [step, setStep] = useState(0);
  const [first, second] = mate.previews;
  return (
    <ProjectDiagram
      shared
      action={[`Book in ${first.line}`, `Reload ${second.line}`][step]}
      update={() => setStep((step + 1) % 3)}
      message={
        [
          'Try a test booking on the first site. Both Previews use the same database.',
          `Test booking saved. ${second.line} still shows the old count until you reload.`,
          'Both Previews show 11 spots left. Visitors can still book all 12 spots.',
        ][step]
      }
    >
      {[false, true].map((live) => (
        <Environment live={live} key={String(live)}>
          <div className={s.sites}>
            {(live ? [production.parts[0]] : mate.previews).map(
              ({ line }: { line: string }, i: number) => (
                <Site
                  key={line}
                  title={live ? 'Public site' : line}
                  booked={!live && step > i}
                  changed={!live && step > i}
                />
              )
            )}
          </div>
          <div className={s.path} data-joined={!live} />
          <div className={s.api}>
            API · {live ? production.parts[1].line : mate.main[0].line}
          </div>
          <div className={s.store} data-written={!live && step > 0}>
            <Service storage />
            <span>{live ? 'Live' : 'Shared'} PostgreSQL</span>
            <strong>{!live && step ? '1 test booking' : 'No bookings'}</strong>
          </div>
        </Environment>
      ))}
    </ProjectDiagram>
  );
}
