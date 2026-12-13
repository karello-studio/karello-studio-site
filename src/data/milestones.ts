export interface StudioMilestone {
  date: string;
  topic: string;
  title: string;
  summary: string;
  href?: string;
  linkLabel?: string;
}

export const MILESTONES: StudioMilestone[] = [
  {
    date: '2026-12-02',
    topic: 'Release',
    title: 'Three Pebbles launches on the App Store and Google Play',
    summary:
      'First public store release of Three Pebbles across iOS and Android: offline strategy play, on-device search AI, and local nearby multiplayer.',
    href: '/three-pebbles/',
    linkLabel: 'See Three Pebbles',
  },
];
