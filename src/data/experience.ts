export interface Role {
  title: string;
  start: string;
  end: string;
}
export interface Experience {
  id: string;
  org: string;
  location: string;
  roles: Role[];
  /** Shown on the home page and the CV. */
  highlights: string[];
  /** Shown on the CV only. */
  more?: string[];
  /** Home page timeline. */
  featured: boolean;
}

export const experience: Experience[] = [
  {
    id: 'roku',
    org: 'Roku',
    location: 'San Jose, California',
    roles: [{ title: 'Senior Data Engineer', start: 'Jul 2022', end: 'Present' }],
    highlights: [
      'Build and maintain data pipelines supporting advertising, subscription, and platform revenue analytics using Spark, SQL, Python, and Airflow.',
      'Develop and operate ML data pipelines for customer lifetime value prediction and user inactivity modeling, including feature engineering, training-data generation, model execution, and batch inference.',
      'Optimize distributed processing workflows and improve pipeline reliability through validation, dependency management, monitoring, and troubleshooting.',
    ],
    more: ['Contribute to the migration of production data infrastructure from AWS to GCP.'],
    featured: true,
  },
  {
    id: 'jd',
    org: 'JD.com',
    location: 'Mountain View, California',
    roles: [
      { title: 'Senior Research Scientist', start: 'Jan 2020', end: 'Jul 2022' },
      { title: 'Research Scientist', start: 'Mar 2019', end: 'Jan 2020' },
    ],
    highlights: [
      'Led the building and productionization of a customer lifetime value system from the ground up, supporting daily predictions at approximately 500-million-customer scale and site-wide, category, and brand-level use cases.',
      'Worked across feature pipelines, feature engineering, modeling, evaluation, testing, productionization, and later upgrades of the system.',
      'Worked on two-stage classification and regression modeling, customer value segmentation, advertising and recommendation applications, and long-term-value-oriented coupon uplift with experiment evaluation.',
    ],
    more: [
      'The prediction target was customer spend over the following year, across customers at different lifecycle stages and activity levels.',
      'Led the development of an end-to-end uplift modeling pipeline to estimate the individual-level effect of marketing campaigns, applied to customer acquisition, retention, and promotion campaigns.',
      'Analyzed the downstream impact of marketing activities and customer behaviors on long-term customer value, and worked on a mechanism for designing delayed-reward campaigns.',
      'Developed machine-learning-based detectors for a fake-order detection system.',
    ],
    featured: true,
  },
  {
    id: 'ucdavis',
    org: 'University of California, Davis',
    location: 'Davis, California',
    roles: [{ title: 'Research Assistant', start: 'Sep 2013', end: 'Mar 2019' }],
    highlights: ['Research in networking, security, game theory, and related computational methods.'],
    more: [
      'Dissertation: Game Theoretic Models and Behavioral Study for Cybersecurity.',
      'Modeled a three-player security game among insiders, attackers, and defenders.',
      'Introduced persuasion and signaling strategies to moving target defense.',
      'Studied bounded rationality and strategic behavior of attackers: instance-based learning models of rationality levels, data collected through Amazon Mechanical Turk, and a neural network to predict attacker behavior.',
    ],
    featured: true,
  },
  {
    id: 'skhynix',
    org: 'SK hynix memory solutions',
    location: 'San Jose, California',
    roles: [{ title: 'Research Engineer Intern', start: 'Jun 2017', end: 'Dec 2017' }],
    highlights: ['Developed a Deep Q-Network-based energy-saving decoder for solid-state drives.'],
    featured: false,
  },
];

export interface Education {
  degree: string;
  school: string;
  field?: string;
  dates?: string;
  note?: string;
  /** Shown on the home page as well as the CV. */
  featured: boolean;
}

export const education: Education[] = [
  { degree: 'Ph.D.', field: 'Electrical and Computer Engineering', school: 'University of California, Davis', dates: 'Sep 2013 – Mar 2019', note: 'Minor in Computer Science', featured: true },
  { degree: 'M.Eng.', field: 'Electronics Engineering', school: 'Peking University', dates: 'Sep 2009 – Jul 2012', featured: true },
  { degree: 'B.Eng.', field: 'Electronics Engineering', school: 'Beijing Jiaotong University', dates: 'Sep 2005 – Jul 2009', featured: false },
];

export const focus: { area: string; items: string }[] = [
  { area: 'Data systems', items: 'Spark / PySpark, SQL, Airflow, Python' },
  { area: 'Production ML', items: 'Feature pipelines, batch inference, customer lifetime value, inactivity modeling, PyTorch Lightning' },
  { area: 'Infrastructure', items: 'Distributed processing, data quality, observability, AWS and GCP' },
  { area: 'Research', items: 'Causal inference, uplift modeling, game theory, network security' },
];

export const languages = [
  { name: 'Chinese', level: 'Native or bilingual proficiency' },
  { name: 'English', level: 'Full professional proficiency' },
];
