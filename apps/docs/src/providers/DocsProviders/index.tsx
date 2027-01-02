import {
  ColorModeProvider,
  ModalProvider,
  NotificationProvider,
} from 'docs-ui';
import React from 'react';

type DocsProvidersProps = {
  children?: React.ReactNode;
};

const DocsProviders = ({ children }: DocsProvidersProps) => {
  return (
    <ColorModeProvider>
      <ModalProvider>
        <NotificationProvider>
          {children}
        </NotificationProvider>
      </ModalProvider>
    </ColorModeProvider>
  );
};

export default DocsProviders;
