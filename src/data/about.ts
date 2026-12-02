// Contenido de /about (about_practice_studio_profile + about_practice_mobile).
// Donde desktop y mobile difieren se usa desktop; los extras de mobile se marcan.
import studioInterior from '../assets/works/studio-interior-mobile.jpg';

export const about = {
  hero: {
    label: '/02 Manifesto & methodology',
    title: ['Practice &', 'Discipline'],
    subtitle: 'Systems-first graphic design & art direction for cultural institutions and progressive brands.',
    /** Solo mobile (about_practice_mobile) */
    intro:
      'An independent design practice operating between Zürich and Berlin. We construct rational visual systems, architectural typography, and enduring editorial artifacts.',
    image: {
      src: studioInterior,
      alt: 'Minimalist studio interior in Zürich: raw concrete walls, black drafting tables, directional light and stacks of grid-aligned monographs.',
      caption: 'Studio Zürich',
      figure: 'Fig. 01',
    },
    principle: {
      label: 'Ordnungsprinzip',
      text: 'A dogmatic pursuit of semantic legibility through pure geometric reduction and modular tension.',
    },
    edition: ['Edition 2024', 'Stauffer standard'],
  },

  axioms: [
    {
      label: 'Axiom one',
      title: 'Objectivity',
      text: 'Functionalism over decorative styling. We strip visual communication down to its essential structural syntax, liberating content from ephemeral trends.',
      footer: ['Rational form', 'Est. 1957'],
    },
    {
      label: 'Axiom two',
      title: 'Modularity',
      text: 'Strict mathematical grid structures derived from the Swiss typographic legacy of Reinhold Stauffer, Konrad Imhof and Lotte Brändli. Layout as spatial mathematics.',
      footer: ['Canon of proportion', '12-col matrix'],
    },
    {
      label: 'Axiom three',
      title: 'Contrast',
      text: 'Stark monochromatic tension, calibrated negative space, and surgical scale differentials. Tension between monumental scale and microscopic tabular records.',
      footer: ['Black & white & red', '100:1 tension'],
    },
  ],

  phases: {
    label: 'Sequential framework',
    title: '5 Phases of design discipline',
    note: 'Iterative rigor',
    items: [
      { title: 'Research & Audit', text: 'Gain deep insight into the problem via ethnographic observation, systemic artifact collection, and cataloging visual clutter.', status: 'Ingestion' },
      { title: 'System Definition', text: 'Organize raw findings into modular taxonomies. Define foundational mathematical axes, baseline grids, and typographic ratios.', status: 'Formalization' },
      { title: 'Typographic Arch.', text: 'Architect strict hierarchy using grotesk font weights, tabular data tiers, and macro scale shifts. Space becomes an active participant.', status: 'Structure' },
      { title: 'Prototyping & Test', text: 'Stress-test systems across print substrates and sub-pixel matrices. Gather precise user feedback to eliminate non-functional noise.', status: 'Stress-test' },
      { title: 'Archiving & Rollout', text: 'Production spec manuals, digital design system tokens, and permanence archiving for institutional sustainability.', status: 'Permanence' },
    ],
  },

  manifesto: {
    label: 'The manifesto / excerpt',
    quote: 'The grid does not inhibit invention; it exposes the vacuous.',
    paragraphs: [
      'Graphic design in the Swiss tradition is not a decorative craft but an intellectual discipline. It treats the 2D surface as an objective architectural plane where every element bears a direct mathematical relationship to the whole.',
      'When we eliminate personal whim, arbitrary ornament, and the tyranny of trends, what remains is the naked purity of information: balanced, uncompromising, and permanent.',
    ],
    source: ['Leitfaden für Typografie § 4', 'Zürich edition'],
    figure: { label: 'Fig. 08 — Modular kinship', ratio: '1:√2 canon', caption: 'Structural reduction of a Konrad Imhof geometric theorem' },
  },

  cv: {
    label: 'Curriculum vitae',
    title: 'Record of practice & tenure',
    note: 'Chronological discipline: 2012—present',
    rows: [
      { period: '2021 — Present', role: 'Principal Designer', studio: 'Schwarz & Co. Studio', location: 'Zürich, CH', text: 'Independent practice directing spatial branding, editorial publications, and algorithmic design systems for European cultural entities.' },
      { period: '2017 — 2021', role: 'Senior Art Director', studio: 'Halden & Roux', location: 'Berlin, DE', text: 'Led identity re-architectures for global architectural firms and civic publishing platforms. Spearheaded the Berlin type archive initiative.' },
      { period: '2014 — 2017', role: 'Typographic Researcher', studio: 'Rheinhafen School of Design', location: 'Basel, CH', text: 'Under the Konrad Imhof legacy; investigated computer-assisted typesetting constraints and grid variance matrices.' },
      { period: '2012 — 2014', role: 'Junior Typographer', studio: 'Atelier Vogt', location: 'Zürich, CH', text: 'Editorial typesetting, precise font geometry drawing, and catalog compilation for Kunsthaus Seefeld.' },
    ],
  },

  clients: {
    label: 'Collaborators',
    title: 'Selected clients',
    note: 'Alphabetical',
    items: [
      { name: 'Kunsthalle Rheinufer', city: 'Basel' },
      { name: 'Brandt Schriften', city: 'Basel' },
      { name: 'Meridian Quarterly', city: 'London / Zürich' },
      { name: 'Museum für Formgebung', city: 'Zürich' },
      { name: 'Aoi Classical Records', city: 'Tokyo' },
      { name: 'Helvetic Institute New York', city: 'New York' },
      { name: 'Lenz Design Museum', city: 'Weil am Rhein' },
      { name: 'Seebühne Festival', city: 'Zürich' },
    ],
  },

  recognition: {
    label: 'Honors & citations',
    title: 'Recognition',
    note: '2019—2023',
    items: [
      { title: 'Helvetic Form Prize — Winner', note: 'Federal Arts Council, Bern', year: '2023' },
      { title: 'Typographers’ Guild New York (TGNY 68)', note: 'Certificate of Typographic Excellence for “Neue Monograph”', year: '2022' },
      { title: '29th Graphic Form Biennial Trieste', note: 'Honorary Mention for International Poster Suite', year: '2020' },
      { title: 'Die 80 Plakate des Jahres D/A/CH', note: 'Multiple selections for Cultural Program Zürich', year: '2019 / 2021' },
    ],
  },

  closing: {
    name: 'Atelier Hans Schwarz',
    note: 'Founded in accordance with high Swiss typographic discipline',
    quote:
      'Order was always more than a design principle to me; it was an attitude to life. The grid is a system of will and thought, which grants visual elements dignity through spatial logic.',
  },
};
