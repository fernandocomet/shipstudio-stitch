// Navegación y datos globales. Desktop y mobile comparten los mismos destinos.
export const site = {
  name: 'Schwarz & Co.',
  wordmark: 'Schwarz & Co. / Studio',
  city: 'Zürich, CH',
  cities: 'Zürich / Berlin',
  timeZone: 'Europe/Zurich',
  availability: 'Available for commissions Q3/Q4',
  founded: 2016,
  coordinates: '47.3769° N, 8.5417° E',
  /** Una sola fuente para direcciones y contacto (Stitch daba direcciones distintas en cada pantalla) */
  offices: [
    {
      label: 'HQ / Main office',
      city: 'Zürich',
      lines: ['Hardturmgasse 18', 'CH-8005 Zürich, Schweiz'],
      phone: '+41 44 000 00 00',
    },
    {
      label: 'Project room',
      city: 'Berlin',
      lines: ['Mühlenhof 14', 'D-10179 Berlin, Deutschland'],
      phone: '+49 30 000 000 00',
    },
  ],
  emails: [
    { label: 'Formal proposals & commissions', address: 'commissions@schwarz-studio.example' },
    { label: 'Editorial & press archive', address: 'press@schwarz-studio.example' },
  ],
  description:
    'Schwarz & Co. — editorial design studio. Rational structure, typographic clarity and mathematical order across print, identity and spatial systems.',
};

export interface NavItem {
  index: string;
  label: string;      // etiqueta corta (barra inferior mobile)
  longLabel: string;  // etiqueta de la barra superior
  href: string;
  /** Rutas que marcan este item como activo además de href */
  match?: string[];
}

export const nav: NavItem[] = [
  { index: '01', label: 'Works', longLabel: 'Works', href: '/', match: ['/work'] },
  { index: '02', label: 'About', longLabel: 'About', href: '/about' },
  { index: '03', label: 'Archive', longLabel: 'Archive & Contact', href: '/archive' },
];

export function isActive(item: NavItem, pathname: string): boolean {
  const path = pathname.replace(/\/+$/, '') || '/';
  if (item.href === '/') {
    return path === '/' || (item.match ?? []).some((m) => path === m || path.startsWith(`${m}/`));
  }
  return [item.href, ...(item.match ?? [])].some((m) => path === m || path.startsWith(`${m}/`));
}
