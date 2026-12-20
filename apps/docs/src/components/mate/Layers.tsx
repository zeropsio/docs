import React, { useState } from 'react';
import ProjectDiagram, { BookingPreview } from './ProjectDiagram';

/** A test in the development project doesn't use up a visitor's spot. */
export default function Layers() {
  const [booked, setBooked] = useState(false);
  return (
    <ProjectDiagram
      booked={booked}
      onReset={() => setBooked(false)}
      message={
        booked
          ? 'Test booking saved in development.'
          : 'Book a spot to add a row here.'
      }
    >
      <BookingPreview booked={booked} onBook={() => setBooked(true)} />
    </ProjectDiagram>
  );
}
