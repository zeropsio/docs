import React from 'react';
import clsx from 'clsx';
import { useThemeConfig, usePrismTheme } from '@docusaurus/theme-common';
import {
  parseCodeBlockTitle,
  parseLanguage,
  parseLines,
  containsLineNumbers,
} from '@docusaurus/theme-common/internal';
import { Highlight, type Language } from 'prism-react-renderer';
import Line from '@theme/CodeBlock/Line';
import Container from '@theme/CodeBlock/Container';
import type { Props } from '@theme/CodeBlock/Content/String';
import useIsBrowser from '@docusaurus/useIsBrowser';
import { ThemeConfig } from '@medusajs/docs';
import { CopyCode, ReportCode } from '../Tools';

// Prism languages are always lowercase
// We want to fail-safe and allow both "php" and "PHP"
// See https://github.com/facebook/docusaurus/issues/9012
function normalizeLanguage(language: string | undefined): string | undefined {
  return language?.toLowerCase();
}

export default function CodeBlockString({
  children,
  className: blockClassName = '',
  metastring,
  title: titleProp,
  showLineNumbers: showLineNumbersProp,
  language: languageProp,
  noReport = false,
  noCopy = false,
}: Props): JSX.Element {
  const {
    prism: { defaultLanguage, magicComments },
    reportCodeLinkPrefix = '',
  } = useThemeConfig() as ThemeConfig;
  const language = normalizeLanguage(
    languageProp ?? parseLanguage(blockClassName) ?? defaultLanguage
  );

  const prismTheme = usePrismTheme();
  const isBrowser = useIsBrowser();

  // We still parse the metastring in case we want to support more syntax in the
  // future. Note that MDX doesn't strip quotes when parsing metastring:
  // "title=\"xyz\"" => title: "\"xyz\""
  const title = parseCodeBlockTitle(metastring) || titleProp;

  const { lineClassNames, code } = parseLines(children, {
    metastring,
    language,
    magicComments,
  });
  const showLineNumbers =
    showLineNumbersProp ?? containsLineNumbers(metastring);

  return (
    <Container
      as="div"
      className={clsx(
        blockClassName,
        language &&
          !blockClassName.includes(`language-${language}`) &&
          `language-${language}`
      )}
    >
      {title && <div>{title}</div>}
      {/* The code and, in a column of its own beside it, what can be done with it: no button lies over a line.
          The keyboard stands on the code only while it scrolls sideways (see utils/scroll-boxes). */}
      <div className={clsx('z-code', code.includes('\n') ? 'z-code--lines' : 'z-code--one')}>
        <Highlight
          theme={prismTheme}
          code={code}
          language={(language ?? 'text') as Language}
        >
          {({ className, tokens, getLineProps, getTokenProps }) => (
            <pre
              className={clsx('m-0 p-0', 'thin-scrollbar', className)}
            >
              <code
                className={clsx(
                  'font-[inherit] float-left min-w-full print:whitespace-pre-wrap',
                  showLineNumbers &&
                    tokens.length > 1 &&
                    'table p-1 code-block-numbering',
                  title && 'p-1',
                  !title && tokens.length > 1 && 'p-1',
                  !title && tokens.length === 1 && 'py-0.5 pr-0.5 pl-1'
                )}
              >
                {tokens.map((line, i) => (
                  <Line
                    key={i}
                    line={line}
                    getLineProps={getLineProps}
                    getTokenProps={getTokenProps}
                    classNames={lineClassNames[i]}
                    showLineNumbers={showLineNumbers && tokens.length > 1}
                  />
                ))}
              </code>
            </pre>
          )}
        </Highlight>
        {(!noReport || !noCopy) && (
          <div className="z-code__tools">
            {!noReport && (
              <ReportCode
                href={`${reportCodeLinkPrefix}&title=${encodeURIComponent(
                  `Docs(Code Issue): Code Issue in ${
                    isBrowser ? location.pathname : ''
                  }`
                )}`}
              />
            )}
            {!noCopy && <CopyCode text={code} />}
          </div>
        )}
      </div>
    </Container>
  );
}
