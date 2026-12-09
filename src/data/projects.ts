import type { ImageMetadata } from 'astro';
import clv from '@/assets/projects/clv-observatory.png';
import deu from '@/assets/projects/data-engineering-universe.png';
import ocean from '@/assets/projects/ocean-explorer.png';
import gradients from '@/assets/projects/from-data-to-gradients.png';
import yourMove from '@/assets/projects/your-move.png';

export interface Project {
  id: string;
  title: string;
  eyebrow: string;
  summary: string;
  /** One line of context shown under the summary. */
  note?: string;
  points: string[];
  url: string;
  cta: string;
  image: ImageMetadata;
  imageAlt: string;
  /** Set only after the repository link has been verified to be public. */
  source?: string;
  /** 'work' appears under Selected Work, 'curiosity' under Built for Curiosity. */
  group: 'work' | 'curiosity';
}

export const projects: Project[] = [
  {
    id: 'clv',
    title: 'CLV Observatory',
    eyebrow: 'Customer value · Applied ML',
    summary:
      'An interactive look at customer value forecasting: what was known, what was predicted, and what happened next. Explore annual value predictions, customer histories, and model evaluation through reproducible experiments.',
    note: 'An independent demo on synthetic data, inspired by my work in customer value modeling.',
    points: ['Annual value forecasting', 'Customer-level exploration', 'Calibration and ranking'],
    url: 'https://infinalab.github.io/clv/',
    cta: 'Explore CLV Observatory',
    image: clv,
    imageAlt:
      'CLV Observatory, Customer Explorer view: a forecast for one synthetic customer, compared across three models, with the future outcome still hidden.',
    group: 'work',
  },
  {
    id: 'data-engineer',
    title: 'Data Engineering Universe',
    eyebrow: 'Distributed systems · Interactive learning',
    summary:
      'An interactive lab for understanding how data systems work. Explore Spark execution, joins and shuffles, streaming, distributed storage, lakehouse internals, and failure recovery through hands-on experiments.',
    note: 'Browser-based simulations in English and Chinese. Each figure is labelled as an actual algorithm, an event simulation, an estimate, or an illustration.',
    points: ['Spark execution and shuffles', 'Streaming, storage, and lakehouse', 'Chaos and incident challenges'],
    url: 'https://infinalab.github.io/data-engineer/',
    cta: 'Enter the Universe',
    image: deu,
    imageAlt:
      'Data Engineering Universe, Spark Execution Laboratory: a SQL query, its stage graph, and a simulated cluster of executors running tasks.',
    group: 'work',
  },
  {
    id: 'ai-infra',
    title: 'From Data to Gradients',
    eyebrow: 'AI infrastructure · Interactive learning',
    summary:
      'An interactive guide to pretraining data pipelines, training platforms, and distributed GPU systems. Trace a sample, inspect a training step, and diagnose what slows it down.',
    note: 'Browser-based teaching simulations in English and Chinese, built around a fictional training run. Every number is a model prediction, not a benchmark.',
    points: ['Pretraining data pipelines', 'Training platforms and checkpoints', 'Distributed GPU training'],
    url: 'https://infinalab.github.io/ai-infra/',
    cta: 'Open the lab',
    image: gradients,
    imageAlt:
      'From Data to Gradients, system map: a control plane spanning eight stages from raw sources to checkpoints, with the distributed training runtime beneath the training stages.',
    group: 'work',
  },
  {
    id: 'game-theory',
    title: 'Your Move — Game Theory, Played',
    eyebrow: 'Game theory · Interactive learning',
    summary:
      'Six interactive experiments in cooperation, competition, and strategic thinking. Make a choice, change the rules, and see what happens.',
    note: 'A general guide in English and Chinese, drawing on my doctoral research in game theory. All payoffs are illustrative.',
    points: ['Equilibria and best responses', 'Credible threats and repeated play', 'Auctions and a 2×2 sandbox'],
    url: 'https://infinalab.github.io/game-theory/',
    cta: 'Play Your Move',
    image: yourMove,
    imageAlt:
      'Your Move, first experiment: a two-by-two payoff matrix with one cell highlighted after both players’ choices are revealed.',
    group: 'work',
  },
  {
    id: 'ocean-explorer',
    title: 'Ocean Explorer / 深海探险家',
    eyebrow: 'Built for curiosity',
    summary:
      'A bilingual ocean adventure I built for my son. Dive through ocean layers, discover marine life, and turn a simple question—“what lives down there?”—into something we can explore together.',
    points: [],
    url: 'https://infinalab.github.io/ocean-explorer/',
    cta: 'Dive into Ocean Explorer',
    image: ocean,
    imageAlt:
      'Ocean Explorer start screen: a yellow submarine at the sea surface under a bilingual title, with a depth gauge reading zero metres.',
    group: 'curiosity',
  },
];
