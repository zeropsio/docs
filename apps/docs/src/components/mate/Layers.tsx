import React, { useState } from 'react';
import {
  ArrowPath,
  CircleStack,
  GlobeEurope,
  Check,
  ServerStack,
} from '@medusajs/icons';
import { Face } from './parts';
import { LAYERS } from './fixture.cjs';
import s from './boundary.module.css';

/** One example write. The public service and its existing row stay in place. */
export default function Layers() {
  const [test, setTest] = useState(false);
  const [pip, , , live] = LAYERS;
  return (
    <div className={s.demo}>
      <div className={s.environments}>
        {[pip, live].map((project, i) => (
          <div className={s.environment} key={project.title} data-live={!!i}>
            <strong>
              {i ? <GlobeEurope /> : <Face />}
              {i ? 'Production' : 'Development'}
            </strong>
            <div className={s.server}>
              <ServerStack />
              {i ? 'Public site' : 'Pip’s Preview'}
            </div>
            <div className={s.storage} data-written={!i && test}>
              <span>
                <CircleStack />
                {project.data}
              </span>
              <b key={i ? 'live' : String(test)}>
                {i
                  ? 'Visitor booking'
                  : test
                    ? 'New test booking'
                    : 'No bookings'}
              </b>
              <span>
                {i
                  ? test
                    ? '11 spots left · Unchanged'
                    : '11 spots left'
                  : test
                    ? '12 → 11 spots left'
                    : '12 spots left'}
              </span>
            </div>
          </div>
        ))}
      </div>
      <div className={s.experiment}>
        <button onClick={() => setTest(!test)} type="button">
          {test ? (
            <>
              <ArrowPath />
              Reset demo
            </>
          ) : (
            'Make a test booking'
          )}
        </button>
        <div role="status">
          {test ? (
            <>
              <Check />
              Only Pip’s database changed. All 11 public spots are still
              available.
            </>
          ) : (
            'Try the form in Pip’s Preview. Will the public site lose a spot?'
          )}
        </div>
      </div>
    </div>
  );
}
