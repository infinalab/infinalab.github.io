export interface Publication {
  title: string;
  venue: string;
  year: number;
  summary: string;
  /** Add only after checking the author list against the paper itself. */
  authors?: string;
  links: { label: string; href: string }[];
}

/** Only entries verified against the published paper belong here. */
export const publications: Publication[] = [
  {
    title: 'A Stackelberg Game and Markov Modeling of Moving Target Defense',
    venue: 'GameSec',
    year: 2017,
    summary: 'Game-theoretic and Markov models for adaptive security configurations.',
    links: [{ label: 'Paper (PDF)', href: 'https://www.cs.tulane.edu/~zzheng3/publication/MTD-gamesec17.pdf' }],
  },
  {
    title: 'Stealthy Attacks with Insider Information: A Game Theoretic Model with Asymmetric Feedback',
    venue: 'IEEE MILCOM',
    year: 2016,
    summary: 'Strategic interactions among attackers, insiders, and defenders.',
    links: [{ label: 'Paper (PDF)', href: 'https://www.cs.tulane.edu/~zzheng3/publication/insider-milcom16.pdf' }],
  },
  {
    title: 'Visible Light Communication, Networking, and Sensing: A Survey, Potential and Challenges',
    venue: 'IEEE Communications Surveys & Tutorials',
    year: 2015,
    summary: 'A survey of communication and sensing through visible light.',
    links: [
      { label: 'Paper (PDF)', href: 'https://www.phpathak.com/files/vlc-comsoccst.pdf' },
      { label: 'DOI', href: 'https://doi.org/10.1109/COMST.2015.2476474' },
    ],
  },
];
