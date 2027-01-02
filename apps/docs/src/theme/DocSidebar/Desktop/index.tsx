import React from 'react';
import AnnouncementBar from '@theme/AnnouncementBar';
import Content from '@theme/DocSidebar/Desktop/Content';
import type { Props } from '@theme/DocSidebar/Desktop';

function DocSidebarDesktop({ path, sidebar }: Props): JSX.Element {
  return (
    <div className="sidebar-desktop">
      <AnnouncementBar />
      <Content path={path} sidebar={sidebar} />
    </div>
  );
}

export default React.memo(DocSidebarDesktop);
