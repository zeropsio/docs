import React, { useState } from 'react';
import { SHARED_PREVIEW } from './fixture.cjs';
import ProjectDiagram, { BookingPreview } from './ProjectDiagram';

/** Only the first Preview writes. The other shows the old count until its next read. */
export default function SharedPreview() {
  const [step, setStep] = useState<'empty' | 'saved' | 'reloaded'>('empty');
  const [first, second] = SHARED_PREVIEW.mate.previews;
  const messages = {
    empty: 'Both Previews use this table.',
    saved: 'Booking saved. Reload ' + second.line + ' to get the new count.',
    reloaded: 'One booking. Both Previews show 11 spots left.',
  };
  return (
    <ProjectDiagram
      shared
      message={messages[step]}
      booked={step !== 'empty'}
      onReset={() => setStep('empty')}
    >
      <BookingPreview
        title={first.line}
        booked={step !== 'empty'}
        onBook={() => setStep('saved')}
      />
      <BookingPreview
        title={second.line}
        booked={step === 'reloaded'}
        onReload={step === 'saved' ? () => setStep('reloaded') : undefined}
      />
    </ProjectDiagram>
  );
}
