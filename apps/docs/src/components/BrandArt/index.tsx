import React from 'react';

// Cube illustrations from the Zerops visual guide. Each one is drawn from
// boxes on an isometric grid: x goes right and down, y left and down, z up.

type Faces = [top: string, left: string, right: string];
type ArtProps = { className?: string };

const TEAL: Faces = ['#a9ede5', '#15d7c4', '#0cceba'];
const BLUE: Faces = ['#9dbcf5', '#5b8def', '#3f73dc'];
const GREEN: Faces = ['#a9dcc3', '#62b893', '#4a9f7b'];
const RED: Faces = ['#f0b3bf', '#dd8496', '#c96c80'];
const GLASS: Faces = ['#e6faf7aa', '#d5f5f088', '#bfeee788'];

const X = 0.866;
const pt = (x: number, y: number, z: number) =>
  `${((x - y) * X).toFixed(1)},${((x + y) / 2 - z).toFixed(1)}`;

const Block = ({ x, y, z, w, d, h, c, stroke }: {
  x: number; y: number; z: number; w: number; d: number; h: number;
  c: Faces; stroke?: string;
}) => (
  <g stroke={stroke} strokeWidth={stroke ? 0.8 : undefined} strokeLinejoin="round">
    <polygon fill={c[1]} points={[pt(x, y + d, z), pt(x + w, y + d, z), pt(x + w, y + d, z + h), pt(x, y + d, z + h)].join(' ')} />
    <polygon fill={c[2]} points={[pt(x + w, y, z), pt(x + w, y + d, z), pt(x + w, y + d, z + h), pt(x + w, y, z + h)].join(' ')} />
    <polygon fill={c[0]} points={[pt(x, y, z + h), pt(x + w, y, z + h), pt(x + w, y + d, z + h), pt(x, y + d, z + h)].join(' ')} />
  </g>
);

// The pillar that every product stands on. It fades out at the bottom.
const Pillar = ({ id, h = 62 }: { id: string; h?: number }) => (
  <>
    <defs>
      {[1, 2].map((i) => (
        <linearGradient key={i} id={`${id}-${i}`} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="30" y2={50 + h}>
          <stop offset="0.1" stopColor={TEAL[i]} />
          <stop offset="1" stopColor={TEAL[i]} stopOpacity="0" />
        </linearGradient>
      ))}
    </defs>
    <Block x={0} y={0} z={-h} w={60} d={60} h={h} c={[TEAL[0], `url(#${id}-1)`, `url(#${id}-2)`]} />
  </>
);

// One container: CPU, RAM and disk as three layers.
const Stack = ({ x, y, z = 0, n = 1, s = 13 }: { x: number; y: number; z?: number; n?: number; s?: number }) => (
  <>
    {[...Array(n)].map((_, i) => (
      <g key={i}>
        <Block x={x} y={y} z={z + i * 13} w={s} d={s} h={4} c={RED} />
        <Block x={x} y={y} z={z + i * 13 + 4} w={s} d={s} h={4} c={GREEN} />
        <Block x={x} y={y} z={z + i * 13 + 8} w={s} d={s} h={4} c={BLUE} />
      </g>
    ))}
  </>
);

const Svg = ({ className, children }: ArtProps & { children: React.ReactNode }) => (
  <svg viewBox="-70 -46 140 170" fill="none" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" className={className}>
    {children}
  </svg>
);

// Your services, each with its own resources.
export const PlatformArt = ({ className }: ArtProps) => (
  <Svg className={className}>
    <Pillar id="art-platform" />
    <Stack x={8} y={8} n={3} />
    <Stack x={36} y={6} n={2} />
    <Stack x={6} y={36} n={2} />
    <Block x={36} y={36} z={0} w={15} d={15} h={8} c={RED} />
  </Svg>
);

// The app on top, the infrastructure behind glass.
export const MateArt = ({ className }: ArtProps) => (
  <Svg className={className}>
    <Pillar id="art-mate" />
    <Stack x={8} y={8} />
    <Stack x={36} y={8} />
    <Stack x={8} y={36} />
    <Block x={36} y={36} z={0} w={13} d={13} h={6} c={RED} />
    <Block x={2} y={2} z={0} w={56} d={56} h={32} c={GLASS} stroke="#8fdcd3" />
    <Block x={0} y={0} z={32} w={60} d={60} h={4} c={TEAL} />
    <Block x={12} y={10} z={36} w={36} d={22} h={2} c={['#ffffff', '#dfe7e6', '#cfdbd9']} />
    <Block x={18} y={40} z={36} w={24} d={9} h={2} c={['#ffffff', '#dfe7e6', '#cfdbd9']} />
  </Svg>
);

// Many sandboxes, each one isolated.
export const BoxArt = ({ className }: ArtProps) => (
  <Svg className={className}>
    <Pillar id="art-box" />
    {[0, 1].map((x) =>
      [0, 1].map((y) => (
        <g key={`${x}${y}`}>
          <Stack x={9 + x * 26} y={9 + y * 26} s={14} />
          <Block x={5 + x * 26} y={5 + y * 26} z={0} w={23} d={23} h={21} c={GLASS} stroke="#8fdcd3" />
        </g>
      ))
    )}
  </Svg>
);

// A plain pillar for page backgrounds.
export const PillarArt = ({ className }: ArtProps) => (
  <Svg className={className}>
    <Pillar id="art-pillar" />
  </Svg>
);
