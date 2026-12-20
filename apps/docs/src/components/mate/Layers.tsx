import React, { useState } from 'react';
import { MATE } from './fixture.cjs';
import ProjectDiagram, { Environment, Service, Site } from './ProjectDiagram';
import s from './boundary.module.css';

/** A test write never crosses from one project's database to the other. */
export default function Layers() {
  const [booked, setBooked] = useState(false);
  return (
    <ProjectDiagram
      action={booked ? undefined : 'Make a test booking'}
      update={() => setBooked(!booked)}
      message={
        booked
          ? `Only ${MATE}’s database gained a row. The public site still has 11 spots left.`
          : `Reserve a spot in ${MATE}’s Preview. Which database will store it?`
      }
    >
      {[false, true].map((live) => (
        <Environment key={String(live)} live={live}>
          <div className={s.path} data-active={!live && booked}>
            <Site
              title={live ? 'Public site' : MATE + '’s Preview'}
              booked={live || booked}
              changed={!live && booked}
            />
            <div className={s.link} />
            <div className={s.site}>
              <Service storage />
              <span>PostgreSQL</span>
              <strong>
                {live
                  ? 'Visitor booking'
                  : booked
                    ? '✓ Test booking'
                    : 'No bookings'}
              </strong>
            </div>
          </div>
        </Environment>
      ))}
    </ProjectDiagram>
  );
}
