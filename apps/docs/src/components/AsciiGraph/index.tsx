import React from 'react';
import graphs from './graphs';

type Graph = {
  text: string;
  highlights: string[];
};

type AsciiGraphProps = {
  children?: React.ReactNode;
  name?: string;
  className?: string;
  ariaLabel?: string;
};

const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const renderGraph = ({ text, highlights }: Graph) => {
  if (highlights.length === 0) {
    return text;
  }
  // Longer entries first, so an entry that contains a shorter one is highlighted whole.
  const entries = [...highlights].sort((a, b) => b.length - a.length).map(escapeRegExp);
  // The capturing group keeps each match in the split result, at the odd indexes.
  return text.split(new RegExp(`(${entries.join('|')})`)).map((part, index) =>
    index % 2 === 1 ? (
      <span key={index} className="ascii-graph__highlight">
        {part}
      </span>
    ) : (
      part
    ),
  );
};

const AsciiGraph: React.FC<AsciiGraphProps> = ({
  children,
  name,
  className,
  ariaLabel,
}) => {
  const graph: Graph | undefined = name ? graphs[name] : undefined;
  if (name && !graph) {
    throw new Error(`AsciiGraph: no graph named "${name}" in graphs.js`);
  }
  return (
    <pre
      className={`ascii-graph${className ? ` ${className}` : ''}`}
      aria-label={ariaLabel}
    >
      {graph ? renderGraph(graph) : children}
    </pre>
  );
};

export default AsciiGraph;
