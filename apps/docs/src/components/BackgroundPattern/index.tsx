import React from 'react';
import { PillarArt } from '../BrandArt';

const BackgroundPattern = () => {
  return (
    <div className="brand-background absolute top-0 right-0 -z-10 pointer-events-none">
      <PillarArt />
    </div>
  );
};

export default BackgroundPattern;
