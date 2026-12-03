/**
 * All site copy lives here.
 * Inline markup in strings (rendered by <Rich />):
 *   [[keyword]]  -> highlighted keyword
 *   **bold**     -> strong text
 */

export const profile = {
  name: 'Denys Kondratiev',
  role: 'Full-Stack Software Engineer',
  focus: ['React', 'TypeScript', 'Node.js', 'AI'],
  location: 'Vinnytsia, Ukraine',
  timezone: 'UTC+2',
  availability: ['Remote or hybrid', 'Open to relocation', 'English B2'],
  headline: ['Full-stack engineer', 'who ships', 'growth', 'features.'],
  intro:
    'Product-minded engineer with 7 years in web, the last 4 in a [[growth team]] on a [[global B2B SaaS]] used by millions of users monthly. ' +
    '[[React]], [[TypeScript]] and [[Node.js]] across frontend and backend — I own features [[from idea to production metrics]] and ship [[LLM-powered features]] and [[AI agents]].',
} as const;

export type ContactKind = 'email' | 'linkedin' | 'github' | 'cv';

export interface Contact {
  kind: ContactKind;
  label: string;
  value: string;
  href: string;
}

export const contacts: Contact[] = [
  {
    kind: 'email',
    label: 'Email',
    value: 'denys.kondratiev.job@gmail.com',
    href: 'mailto:denys.kondratiev.job@gmail.com',
  },
  {
    kind: 'linkedin',
    label: 'LinkedIn',
    value: 'in/den-kondratiev',
    href: 'https://www.linkedin.com/in/den-kondratiev',
  },
  {
    kind: 'github',
    label: 'GitHub',
    value: 'denkondratiev',
    href: 'https://github.com/denkondratiev',
  },
  {
    kind: 'cv',
    label: 'CV',
    value: 'PDF',
    href: '/Denys_Kondratiev_CV_FullStack_Software_Engineer.pdf',
  },
];

export const stats = [
  { value: '7', label: 'years in web development' },
  { value: '4', label: 'years in a SaaS growth team' },
  { value: '~950', label: 'commits to the core React app' },
  { value: 'M+', label: 'monthly users of the product' },
];

export interface Win {
  title: string;
  text: string;
}

export const wins: Win[] = [
  {
    title: 'Lifted trial-to-paid conversion',
    text: 'Co-designed a data-driven feature with the PM and shipped it as a [[multi-variant A/B test]]; the winner significantly improved the new-payments funnel.',
  },
  {
    title: 'Shipped a personalized AI feature',
    text: 'An [[LLM-powered onboarding]] built with an AI SDK that increased user engagement at that step.',
  },
  {
    title: 'Cut onboarding to one step',
    text: 'A radically shorter flow that sends new users straight to the core feature; the team then built on this approach.',
  },
  {
    title: 'Automated team workflows with AI agents',
    text: '[[Claude Code]] skills for review and epic decomposition, a QA agent turning Jira tickets into tests, a [[multi-agent]] HLD drafter.',
  },
  {
    title: 'Made the funnel measurable end to end',
    text: 'Designed a cross-app analytics identity model in [[Amplitude]], from landing page to first completed flow.',
  },
  {
    title: 'Saved weeks of engineering time',
    text: 'Led the Selenium → [[Playwright]] migration; one day of analysis showed most legacy tests were obsolete and cancelled a multi-week rewrite.',
  },
];

export interface Project {
  name: string;
  url: string;
  type: string;
  note: string;
  current?: boolean;
}

export const projects: Project[] = [
  {
    name: 'signNow',
    url: 'https://www.signnow.com/',
    type: 'B2B SaaS',
    note: 'Growth team: onboarding, monetization, AI features',
    current: true,
  },
  {
    name: 'The Deal Execution Group',
    url: 'https://www.thedealexecutiongroup.org/',
    type: 'Fintech SaaS',
    note: 'Funds Flow product: data-heavy deal management SPA',
  },
  {
    name: 'Megasport',
    url: 'https://megasport.ua/',
    type: 'B2C e-commerce',
    note: 'High-load online store',
  },
  {
    name: 'Obstava',
    url: 'https://obstava.ua/',
    type: 'B2C e-commerce',
    note: 'Online store',
  },
  {
    name: 'KM23',
    url: 'https://km23.com.ua/',
    type: 'B2B e-commerce',
    note: 'Wholesale store',
  },
];

export const projectsMore = 'Plus smaller freelance projects and landing pages.';

export interface Job {
  period: string;
  role: string;
  company: string;
  place: string;
  points: string[];
}

export const experience: Job[] = [
  {
    period: '2022 — now',
    role: 'Software Engineer, Growth team',
    company: 'signNow · global B2B SaaS',
    place: 'Remote',
    points: [
      'Own features end to end — [[high-level design]], frontend and backend, release and [[A/B testing]]; REST APIs in [[Node.js]] and [[PHP / Laravel]].',
      'Frontend architecture of a large monorepo: [[micro-frontends]], design system, [[SSR]] shell; set up the team’s AI-native workflow with Claude Code.',
    ],
  },
  {
    period: '2020 — 2022',
    role: 'Front-end Developer',
    company: 'Memcrab · product development',
    place: 'Vinnytsia',
    points: [
      'Migrated a high-load multi-brand B2C store to [[React / TypeScript]] with custom SSR; improved [[Core Web Vitals]].',
      'Built two B2B e-commerce stores from scratch and a fintech deal-management SPA on [[Angular]] + RxJS.',
    ],
  },
  {
    period: '2019 — 2020',
    role: 'Freelance Web Developer',
    company: 'Self-employed',
    place: 'Ukraine',
    points: ['Websites and web apps (WordPress, PHP, JavaScript, React) — from domain and hosting to support.'],
  },
];

export interface StackGroup {
  title: string;
  items: string[];
  /** Items rendered as filled "primary" chips. */
  primary?: string[];
}

export const stack: StackGroup[] = [
  {
    title: 'Frontend',
    items: ['React', 'TypeScript', 'Redux Toolkit', 'SSR', 'Micro-frontends', 'Storybook', 'LESS / SCSS', 'Angular'],
    primary: ['React', 'TypeScript'],
  },
  {
    title: 'Backend',
    items: ['Node.js', 'Express', 'PHP / Laravel', 'MySQL', 'Redis', 'REST API'],
    primary: ['Node.js'],
  },
  {
    title: 'AI',
    items: ['Claude Code', 'Cursor', 'AI agents', 'Vercel AI SDK', 'Anthropic API', 'OpenAI API'],
    primary: ['Claude Code', 'AI agents'],
  },
  {
    title: 'Product & quality',
    items: ['A/B testing', 'Amplitude', 'Playwright', 'Jest', 'Docker', 'CI/CD', 'Sentry', 'Grafana'],
    primary: ['A/B testing'],
  },
];

export const navLinks = [
  { id: 'wins', label: 'Wins' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'stack', label: 'Stack' },
];
