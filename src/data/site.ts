/** Site-wide configuration. Optional fields render nothing while empty. */
export const site = {
  name: 'Xiaotao Feng',
  monogram: 'XF',
  role: 'Senior Data Engineer · Data & ML Infrastructure',
  headline: 'I build data systems for decisions at scale.',
  description:
    'Xiaotao Feng is a Senior Data Engineer at Roku with a Ph.D. from UC Davis, working on data pipelines, customer value modeling, and production machine learning.',
  url: 'https://infinalab.github.io',
  location: 'San Francisco Bay Area',
  /**
   * Public contact email, written the way it should be displayed. It is shown as plain text and
   * deliberately not turned into a mailto link, so keep the "at" spelling. Empty hides it.
   */
  email: 'fxttony at gmail.com',
  /** Path of a headshot under src/assets, e.g. 'headshot.jpg'. Leave empty to hide it. */
  headshot: '',
  /** Path under public/ of a reviewed PDF, e.g. '/xiaotao-feng-cv.pdf'. Leave empty to offer Print / Save as PDF instead. */
  cvPdf: '/xiaotao-feng-cv.pdf',
  /** Google Scholar citation count, stated by hand with its date. Set `count` to '' to hide the sentence. */
  citations: { count: '2,700+', asOf: 'December 2026' },
  links: {
    linkedin: 'https://www.linkedin.com/in/xtfeng/',
    github: 'https://github.com/infinalab',
    scholar: 'https://scholar.google.com/citations?user=9VrnsnAAAAAJ&hl=en',
  },
} as const;

export const nav = [
  { label: 'Work', href: '/#work' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Research', href: '/#research' },
  { label: 'Writing', href: '/blog/' },
  { label: 'CV', href: '/cv/' },
] as const;
