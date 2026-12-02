// Contenido de /archive (archive_contact_directory + archive_contact_mobile).
// Los registros del índice viven en la collection `archive` (src/content/archive.yaml).
import monoHalftone from '../assets/works/archive-mono-halftone-mobile.jpg';
import concursNumerals from '../assets/works/archive-concurs-numerals-mobile.jpg';
import kineticType from '../assets/works/archive-kinetic-type-mobile.jpg';
import dotEqualizer from '../assets/works/archive-dot-equalizer-mobile.jpg';

export const archive = {
  hero: {
    label: '/03 Index repository & direct terminal',
    code: 'Retrieval code: ARC-2024-V4',
    since: 2014,
    text: 'Mathematical classification of all recorded visual monographs, generative systems, and spatial typography commissioned by global cultural institutions.',
  },
  /** Años sueltos desde este; los anteriores se agrupan en un solo filtro */
  historicBefore: 2021,

  plates: {
    index: '02',
    label: 'Documented visual plates',
    note: 'Figures 01—04',
    items: [
      { src: monoHalftone, alt: 'Swiss modernist poster with a dense grid of halftone dots in slate, coral-red and amber, with the word “mono” in white at the bottom.', figure: 'Fig. 01 — Point raster', title: 'Mono series' },
      { src: concursNumerals, alt: 'Typographic poster with white numerals 114, 120, 32 and 3057 aligned on a strict two-column grid.', figure: 'Fig. 02 — Numerical grid', title: 'Clara Prats 53' },
      { src: kineticType, alt: 'Kinetic typography poster with white grotesque letters sliced into vertical strips and shifted across a black canvas.', figure: 'Fig. 03 — Displacement', title: 'Study on silence' },
      { src: dotEqualizer, alt: 'Data-visualization poster with rising columns of white dots arranged like an acoustic equalizer on black.', figure: 'Fig. 04 — Gravity stack', title: 'Sonic archive' },
    ],
  },

  inquiry: {
    index: '03',
    label: 'Commission directory',
    title: ['Initiate a', 'commission'],
    text: 'We collaborate with cultural foundations, publishers, architectural studios, and forward-thinking enterprises on identity systems, spatial typography, and experimental digital platforms.',
    responseTime: 'Average response protocol: < 24h',
    /** Sin URL todavía: se muestran como texto */
    indices: [{ label: 'Are.na' }, { label: 'Read.cv' }, { label: 'GitHub' }],
  },

  form: {
    title: 'Structured inquiry protocol',
    scope: ['Brand identity matrix', 'Typographic system', 'Editorial monograph', 'Digital archive / exp', 'Spatial exhibition'],
    minBrief: 20,
  },

  colophon: [
    { label: '01 / Typographic specification', text: 'Typeset in Inter, with tabular figures for every date, index and metric. Labels aligned on a 4px baseline rhythm.' },
    { label: '02 / Architectural division', text: '12-column mathematical grid with 2.0rem desktop gutters. No ambient drop shadows. Enclosure communicated purely through planar 1px rules.' },
    { label: '03 / Print antecedents', text: 'Compositions derived from Reinhold Stauffer, Konrad Imhof, and the archive of the 53rd Clara Prats International Piano Competition.' },
    { label: '04 / Legal & repository', text: 'All cataloged works © 2014—2025 Schwarz & Co. Studio. Non-commercial reproduction permitted under CC-BY-NC 4.0.' },
  ],
};

/** Próximos dos trimestres + "más adelante", calculados en build (Stitch tenía Q3/Q4 2025 fijos) */
export function timelineOptions(now = new Date()) {
  const q = Math.floor(now.getMonth() / 3) + 1;
  const out: { value: string; label: string }[] = [];
  let year = now.getFullYear();
  let quarter = q;
  for (let i = 0; i < 2; i++) {
    quarter += 1;
    if (quarter > 4) { quarter = 1; year += 1; }
    out.push({ value: `q${quarter}-${year}`, label: `Q${quarter} ${year}` });
  }
  out.push({ value: 'later', label: `${year + 1} forward` });
  return out;
}
