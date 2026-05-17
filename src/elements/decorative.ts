export type DecorativeGraphic = {
  id: string;
  name: string;
  svg: string;
};

const SIZE = 200;
const svg = (inner: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${SIZE}" height="${SIZE}" viewBox="0 0 ${SIZE} ${SIZE}">${inner}</svg>`;

export const DECORATIVE: DecorativeGraphic[] = [
  {
    id: 'star',
    name: 'Star',
    svg: svg(
      `<path d="M100 18 L124 78 L188 84 L138 126 L154 188 L100 154 L46 188 L62 126 L12 84 L76 78 Z" fill="#f59e0b"/>`,
    ),
  },
  {
    id: 'heart',
    name: 'Heart',
    svg: svg(
      `<path d="M100 174 C100 174 24 130 24 78 C24 50 46 32 70 32 C84 32 96 40 100 50 C104 40 116 32 130 32 C154 32 176 50 176 78 C176 130 100 174 100 174 Z" fill="#ef4444"/>`,
    ),
  },
  {
    id: 'arrow',
    name: 'Arrow',
    svg: svg(
      `<path d="M20 100 L140 100 L140 60 L188 110 L140 160 L140 120 L20 120 Z" fill="#7c3aed"/>`,
    ),
  },
  {
    id: 'lightning',
    name: 'Lightning',
    svg: svg(
      `<path d="M110 14 L40 110 L90 110 L70 186 L160 80 L106 80 Z" fill="#f59e0b"/>`,
    ),
  },
  {
    id: 'sparkle',
    name: 'Sparkle',
    svg: svg(
      `<path d="M100 14 L114 86 L186 100 L114 114 L100 186 L86 114 L14 100 L86 86 Z" fill="#7c3aed"/>`,
    ),
  },
  {
    id: 'plus',
    name: 'Plus',
    svg: svg(
      `<path d="M84 20 H116 V84 H180 V116 H116 V180 H84 V116 H20 V84 H84 Z" fill="#10b981"/>`,
    ),
  },
  {
    id: 'check',
    name: 'Check',
    svg: svg(
      `<path d="M30 100 L80 150 L180 50" fill="none" stroke="#10b981" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/>`,
    ),
  },
  {
    id: 'triangle',
    name: 'Triangle',
    svg: svg(
      `<path d="M100 24 L184 172 L16 172 Z" fill="#3b82f6"/>`,
    ),
  },
  {
    id: 'diamond',
    name: 'Diamond',
    svg: svg(
      `<path d="M100 20 L180 100 L100 180 L20 100 Z" fill="#ec4899"/>`,
    ),
  },
  {
    id: 'speech',
    name: 'Speech',
    svg: svg(
      `<path d="M30 30 H170 A14 14 0 0 1 184 44 V124 A14 14 0 0 1 170 138 H92 L60 174 L60 138 H30 A14 14 0 0 1 16 124 V44 A14 14 0 0 1 30 30 Z" fill="#7c3aed"/>`,
    ),
  },
];

export function svgToDataUrl(source: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(source)}`;
}
