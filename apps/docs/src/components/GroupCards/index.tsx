import React from 'react';
import Link from '@docusaurus/Link';
import { Logo } from '../Look';

interface CardItem {
  name: string;
  link: string;
}

interface GroupCardsProps {
  heading: string;
  items: CardItem[];
}

// The logo of each language or base, and how it turns light on a dark page (see Look)
const LOGOS: Record<string, [string, ('logo' | 'deep' | 'text')?]> = {
  'Node.js': ['nodejs'],
  PHP: ['php'],
  Python: ['python'],
  Go: ['go'],
  '.NET': ['dotnet'],
  Rust: ['rust', 'text'],
  Java: ['java'],
  Elixir: ['elixir'],
  Deno: ['deno', 'text'],
  Bun: ['bun'],
  Gleam: ['gleam'],
  Ruby: ['ruby'],
  Alpine: ['alpine', 'deep'],
  Ubuntu: ['ubuntu'],
  Nginx: ['nginx'],
};

/** The same place on the page of each language: a list of links under a small label, in columns. */
const GroupCards: React.FC<GroupCardsProps> = ({ items, heading }) => {
  return (
    <nav className="z-links" aria-label={heading}>
      <p className="z-label">{heading}</p>
      <ul>
        {items.map((item) => {
          const logo = LOGOS[item.name];
          return (
            <li key={item.link}>
              <Link to={item.link}>
                {logo ? <Logo icon={logo[0]} ink={logo[1]} /> : null}
                {item.name}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default GroupCards;
