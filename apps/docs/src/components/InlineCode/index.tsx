import React from 'react';
import clsx from 'clsx';

// A name up to this many characters stays whole, and on one line: what a table counts as a short value
// (SHORT in plugins/rehype-wrap-tables.js)
const WHOLE = 28;
// From this many characters on, a name that stays whole may still give way where the page says so:
// in a table that cannot fit the text otherwise, before it would have to scroll
const SOFT = 16;

/**
 * A long name may break after a dot, a slash, a dash or an underscore and before an @, and nowhere else.
 * A shorter one only after a dot, a slash or a dash and before an @, and only where the page lets it.
 * The marks of the breaks are no characters, so what is copied is the name itself.
 */
function pieces(text: string): string[] {
  const whole = text.length <= WHOLE;
  if (whole && (text.length < SOFT || /\s/.test(text))) return [text];
  const marks = whole ? './-' : './-_';
  const parts: string[] = [];
  let part = '';
  // Only a word that is long itself may break: where a space can end the line, a short name stays whole
  for (const word of text.split(/(\s+)/)) {
    if (!whole && word.length <= WHOLE) {
      part += word;
      continue;
    }
    let seen = '';
    for (const character of word) {
      // Never right after the marks a word starts with: "--flag", "/var" and "<@call" keep their start
      const named = /[A-Za-z0-9]/.test(seen);
      if (character === '@' && named && part) {
        parts.push(part);
        part = '';
      }
      part += character;
      seen += character;
      if (marks.includes(character) && named) {
        parts.push(part);
        part = '';
      }
    }
  }
  if (part) parts.push(part);
  return parts;
}

/**
 * Where a short name written in camelCase may give way on the narrowest phone, in a heading or a list inside a list,
 * before it would be wider than the screen: before a capital that follows a small letter or a digit. The styles show
 * these marks only there.
 */
function humps(piece: string): string[] {
  return piece.length < SOFT ? [piece] : piece.split(/(?<=[a-z0-9])(?=[A-Z])/);
}

/**
 * The words of a command stay whole: a line may end at a space, never at a dash, a slash or an equals sign inside
 * a word. Only a word that is long itself (see pieces) gives way, at its marks, or where the line ends if it has none.
 */
function words(piece: string, key: number): React.ReactNode {
  if (!/\s/.test(piece)) return piece;
  return piece.split(/(\s+)/).map((word, i) =>
    word.length <= WHOLE && /[^A-Za-z0-9\s]/.test(word) ? (
      <span className="z-word" key={`${key}-${i}`}>
        {word}
      </span>
    ) : (
      word
    ),
  );
}

/** Code inside a sentence, a list or a table: text like the words around it, which selects and links as they do. */
export default function InlineCode({ children, className, ...rest }: React.ComponentProps<'code'>): JSX.Element {
  const text = React.Children.toArray(children).join('');
  const parts = pieces(text);
  const spaced = /\s/.test(text);
  return (
    <code
      {...rest}
      className={clsx(
        'border-medusa-tag-neutral-border border',
        'text-medusa-tag-neutral-text',
        'bg-medusa-tag-neutral-bg font-monospace text-code-label rounded-docs_sm py-0 px-[6px]',
        text.length <= WHOLE && 'z-whole',
        text.length <= WHOLE && parts.length > 1 && 'z-soft',
        // A short command of several words: where a table is narrower than the text it may end a line at a space
        text.length <= WHOLE && text.length >= SOFT && spaced && 'z-words',
        // A long name of one word: a table keeps it whole where it has the room (see the styles)
        text.length > WHOLE && !spaced && 'z-name',
        className
      )}
    >
      {parts.map((piece, i) => (
        <React.Fragment key={i}>
          {i > 0 && <wbr />}
          {text.length <= WHOLE && !spaced
            ? humps(piece).map((hump, j) => (
                <React.Fragment key={j}>
                  {j > 0 && <wbr className="z-hump" />}
                  {hump}
                </React.Fragment>
              ))
            : words(piece, i)}
        </React.Fragment>
      ))}
    </code>
  );
}
