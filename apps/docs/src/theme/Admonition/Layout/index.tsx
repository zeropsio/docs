import React, { type ReactNode } from 'react';
import clsx from 'clsx';

import Translate from '@docusaurus/Translate';
import type { Props } from '@theme/Admonition/Layout';

// The look of a note is in css/zerops.css (.alert): a wash in the colour of its kind, the name of the kind above.
function AdmonitionContainer({ className, children }: Pick<Props, 'className'> & { children: ReactNode }) {
  return (
    <div className={clsx('alert', className)}>
      <div>{children}</div>
    </div>
  );
}

// What each kind of note is called. The name stands above every note, so the kind is said in a word and not by
// the colour alone; a title of the note's own follows it on a line of its own.
const KINDS: Record<string, string> = {
  note: 'Note',
  tip: 'Tip',
  info: 'Info',
  important: 'Important',
  caution: 'Caution',
  warning: 'Warning',
  danger: 'Danger',
};

/** A title the page wrote itself, and not the name of the kind that a note gets when it has none. */
function isOwnTitle(title: ReactNode, type: string): boolean {
  if (!title) return false;
  if (typeof title === 'string') return title.trim().toLowerCase() !== type;
  return !(React.isValidElement(title) && title.type === Translate);
}

function AdmonitionContent({ children, title, type }: Pick<Props, 'children' | 'title' | 'type'>) {
  return children ? (
    <div>
      <span className="z-note__kind">{KINDS[type] ?? type}</span>
      {isOwnTitle(title, type) && <strong className="z-note__title">{title}</strong>}
      {children}
    </div>
  ) : null;
}

export default function AdmonitionLayout(props: Props): JSX.Element {
  const { type, children, className, title } = props;
  return (
    <AdmonitionContainer className={className}>
      <AdmonitionContent title={title} type={type}>
        {children}
      </AdmonitionContent>
    </AdmonitionContainer>
  );
}
