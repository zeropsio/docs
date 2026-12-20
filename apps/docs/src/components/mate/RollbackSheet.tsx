import React from 'react';
import ReleaseSheet from './ReleaseSheet';

// Both actions use the same release sheet. Only the target and the changes differ.
export default function RollbackSheet() {
  return <ReleaseSheet rollback />;
}
