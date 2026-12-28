// ─────────────────────────────────────────────────────────────────────────────
// Single source of truth for the site's main copy.
//
// The React components render this data, and scripts/prerender.js bakes the
// same data into dist/index.html for crawlers and link previews. Keep this
// file plain data (no JSX, no CSS or asset imports) so Node can import it
// directly during the build.
// ─────────────────────────────────────────────────────────────────────────────

// "Join the beta" opens an email to PerfinLab support with the subject filled in,
// so Yury can send the person an invite. There is no separate beta signup page.
export const perfinlabBetaLink =
  'mailto:support@perfinlab.com?subject=' +
  encodeURIComponent('PerfinLab beta') +
  '&body=' +
  encodeURIComponent("Hi Yury, I'd like to try the PerfinLab beta.\n\nA bit about how I manage money today (optional):\n")

export const hero = {
  title: 'Economics',
  school: 'UC Berkeley',
  bio: 'I study economics and use Python and SQL to analyze financial and business data.',
}

// Numbers come from data/funnel_metrics.csv in the
// yshirokov05/product-analytics-case-study repo (July 2017 GA sample).
export const caseStudy = {
  eyebrow: 'Google Analytics sample · July 2017',
  title: 'Where an online store loses its buyers',
  intro:
    'A funnel analysis of 12M+ Google Analytics records, written up the way I would present it to a business team.',
  story: [
    {
      label: 'Question',
      text: 'Between viewing a product and paying for it, where does an online store lose the most would-be buyers, and which step should it fix first?',
    },
    {
      label: 'Approach',
      text: 'Queried 12M+ hit-level records in BigQuery SQL, collapsed them into about 72,000 sessions, and flagged how far each session got in the purchase funnel.',
    },
    {
      label: 'Finding',
      text: '56% of product viewers never add to cart. That first step loses about 5,900 sessions, more than every later step combined (about 3,600). Only 1.4% of all sessions end in a purchase.',
    },
    {
      label: 'Recommendation',
      text: 'Test changes on the product page first (pricing, shipping details, trust signals). Checkout is less urgent: half of the shoppers who reach it already buy.',
    },
  ],
  totalSessions: 71708,
  funnel: [
    { stage: 'Product view', sessions: 10539 },
    { stage: 'Add to cart', sessions: 4618 },
    { stage: 'Checkout', sessions: 2061 },
    { stage: 'Purchase', sessions: 1031 },
  ],
  tags: ['SQL', 'BigQuery', 'Python', 'pandas'],
  link: 'https://github.com/yshirokov05/product-analytics-case-study',
}

export const projects = [
  {
    // Facts checked against the yshirokov05/perfinlab repo (CLAUDE.md, landing
    // page, CHANGELOG v1.8.0) on 2026-11-18; forecast added 2026-11-23. Re-check there before editing.
    title: 'PerfinLab',
    logo: '/perfinlab-logo.png',
    // Same sample-data card the PerfinLab landing page uses (frontend/public/landing/q-cashflow.png).
    // The hero already shows the net worth card, so this one shows cash flow.
    screenshot: '/perfinlab-cashflow.png',
    screenshotAlt: 'PerfinLab monthly cash flow card with income, spending, and savings rate',
    description:
      'A personal finance app I designed, built, and run myself. It shows net worth, cash flow, and a running tax estimate for all 50 states, and a Show Math button opens the calculation behind each figure. Premium ($9.99 a month or $99.99 a year) links accounts through Plaid and adds a Claude-powered AI Analyst, a daily portfolio briefing, and a net worth forecast.',
    tags: ['Python', 'Flask', 'React', 'Firebase', 'Plaid API', 'Claude API', 'Stripe'],
    highlights: ['50-state tax estimate', 'Show Math on every number', 'AI Analyst + daily briefing'],
    // "Latest updates" log, newest first. The weekly website-update routine adds
    // entries here (playbook: .claude/skills/weekly-progress-update/SKILL.md).
    // `prs` lists the perfinlab pull requests each line is based on, so a later
    // run never writes the same milestone twice. The card shows the first 3.
    updates: [
      {
        date: '2026-12-27',
        text: 'Locked the database so only the app\'s own server can read it, and made Factory Reset truly delete all of a user\'s financial data and disconnect their linked banks.',
        prs: [323, 324],
      },
      {
        date: '2026-12-21',
        text: 'Added automatic production health checks after every release, plus site-down alerts that open a tracked issue and close it once the site recovers.',
        prs: [320],
      },
      {
        date: '2026-12-07',
        text: 'Added insurance tracking: the app spots recurring premiums in bank charges and confirms each policy with a few taps, or fills one in from a photo of the card for the user to check before saving.',
        prs: [309, 310],
      },
      {
        date: '2026-12-07',
        text: 'Made the tax estimate cover more cases: retirement contribution limits by age, the IRA deduction phase-out, a spouse\'s age, the kiddie tax, and gross pay estimated from take-home paychecks.',
        prs: [313],
      },
      {
        date: '2026-12-07',
        text: 'Turned on a strict security policy that blocks scripts from unknown sites, and made the database\'s access rules go live automatically with every release.',
        prs: [311],
      },
      {
        date: '2026-11-30',
        text: 'Made brokerage accounts linkable through Plaid with their own "Link brokerage" button, and kept a second login at the same bank as its own connection.',
        prs: [298],
      },
    ],
    link: 'https://perfinlab.com/',
    demo: 'https://perfinlab.com/demo',
    beta: perfinlabBetaLink,
    repo: null,
    privateRepo: true,
    featured: true,
  },
  {
    title: 'E-commerce Funnel Analysis',
    description:
      'Where does an online store lose its buyers? A BigQuery SQL funnel analysis of 12M+ Google Analytics records. The full write-up is in the Analysis section below.',
    tags: ['SQL', 'BigQuery', 'Python', 'pandas'],
    highlights: ['12M+ records', '56% drop before add-to-cart', '1.4% overall conversion'],
    link: null,
    caseStudyAnchor: '#analysis',
    repo: 'https://github.com/yshirokov05/product-analytics-case-study',
  },
  {
    title: 'Quantbot',
    description:
      // Updated 2026-12-02 at Yury's request with the final research results (no edge
      // found). Keep it honest: never claim the bot is profitable or that buy-and-hold
      // was "proved" best. Wording matches the master resume.
      'An options paper-trading system (simulated money only): technical indicators flag setups, Claude reviews them and picks contracts, and a React dashboard shows what the bot sees. It runs 24/7 on a Google Cloud server. The real work was testing it honestly. An 18-month backtest on 1-minute data (303 trades, modeled bid/ask fills, 200 random-entry baselines) found no edge: about -1.6% per trade. I then ran a planned program of 30 strategies, each checked for look-ahead bias and against random timing, with later years held back for testing. None beat simply holding SPY after costs and taxes on 2016 to 2021 data.',
    tags: ['Python', 'FastAPI', 'React', 'Claude API'],
    highlights: ['18-month backtest, 303 trades', '30 strategies tested', 'Honest result: no edge found'],
    link: null,
    repo: null,
    privateRepo: true,
  },
  {
    // Owner confirmed 2026-11-18 that he can't back the old "1.6M timesteps" or
    // "200 steps/sec" figures from the rust-rl-agent README. Don't add metrics here
    // unless he confirms them. Wording matches the master resume.
    title: 'RustBot',
    description:
      'In progress: an AI agent that learns by trial and error to survive and gather resources in the video game Rust. A custom C# plugin on a private game server talks to a Python training loop (PPO with Stable-Baselines3), with checkpointing and Weights & Biases tracking.',
    tags: ['Python', 'C#', 'PyTorch', 'Stable-Baselines3'],
    highlights: ['Reinforcement learning (PPO)', 'C# game plugin + Python', 'In progress'],
    link: null,
    repo: 'https://github.com/yshirokov05/rust-rl-agent',
  },
]

export const skillCategories = [
  {
    name: 'Economics coursework',
    skills: [
      'Econometrics (ECON\u00a0140)',
      'Corporate & Personal Finance (ECON\u00a0158)',
      'Money & Banking (ECON\u00a0165, in progress)',
      'Microeconomics (ECON\u00a0100A)',
      'Macroeconomics (ECON\u00a0100B)',
      'Labor Economics (ECON\u00a0151, in progress)',
    ],
  },
  {
    name: 'Methods',
    skills: ['Regression analysis', 'Hypothesis testing', 'Funnel & conversion analysis'],
  },
  {
    name: 'Data tools',
    skills: ['Python', 'pandas', 'matplotlib', 'SQL', 'BigQuery'],
  },
  {
    name: 'Built with',
    skills: ['React', 'Flask', 'FastAPI', 'Firebase', 'Plaid API', 'Claude API', 'PyTorch'],
  },
]
