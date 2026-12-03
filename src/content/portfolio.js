// Single source of truth for the site AND the AI assistant.
// Every item id is stable: the AI cites it as [item-id] and the page scrolls to it.
// Source: Som's resume (Dec 2026) merged with the previous site's content.

export const profile = {
  name: 'Som Chakravarty',
  role: 'Senior Product Leader',
  location: 'Bengaluru, India',
  headline: 'Eighteen years of product and design leadership, now building production AI.',
  intro:
    'I scaled a $100M+ ARR platform at Planview, led a product organisation of 50+, and since 2025 have been designing and shipping agentic AI systems for enterprise clients. Trained in human-computer interaction at Carnegie Mellon.',
  availability: 'Open to Director, Senior Director and VP of Product roles',
  targetRoles: 'Director, Senior Director or VP of Product',
  // Set to a public PDF path (e.g. '/som-chakravarty-resume.pdf') once a version without a phone number exists.
  resume: null,
  email: 'somnath686@gmail.com',
  linkedin: 'https://www.linkedin.com/in/somchakravarty/',
  headshot: '/headshot.jpg',
}

export const categories = [
  {
    id: 'accomplishments',
    kicker: 'Career',
    title: 'From design systems to a $100M platform, then into agentic AI',
    navTitle: 'Experience',
    dek: 'A decade at Planview rising from Principal Designer to Director of Product, followed by production AI systems for enterprise clients.',
    art: 'growth',
    stat: { value: '$100M+', label: 'ARR platform owned' },
    storyLabel: 'Experience',
    items: [
      {
        id: 'agentic-legal-system',
        title: 'An agentic IP filing and litigation system for an Indian law firm',
        org: 'SC Consulting',
        role: 'Founder & Principal, Product + AI Advisory',
        period: '2025 – present',
        summary: 'Cut patent filing cycle time from 4–6 months to 6 weeks and halved the legal staffing required.',
        points: [
          'Designed and deployed multi-agent workflows with evaluation frameworks and a human-in-the-loop orchestration harness.',
          'Integrated public and proprietary legal data sources.',
          'Filing cycle time went from 4–6 months to 6 weeks; required legal staffing halved.',
        ],
        tags: ['Agentic AI', 'Evals', 'Legal'],
      },
      {
        id: 'cognx-founder',
        title: 'Founded CognX.ai, an AI chief of staff for engineering teams',
        org: 'CognX.ai',
        role: 'Founder',
        period: '2025 – 2026',
        summary: 'Took it single-handedly from user research to a launched, self-serve SaaS, then sunset it after structured product-market-fit validation.',
        points: [
          'Owned research, positioning, UX, data pipelines, RAG architecture and agentic workflows.',
          'Shipped tiered pricing and Slack-native distribution.',
          'Sunset it deliberately: an evidence-over-attachment call. Full story in Case Studies.',
        ],
        links: [{ label: 'Read the case study', href: '#/case-studies/cognx' }],
        tags: ['0→1', 'RAG', 'SaaS'],
      },
      {
        id: 'ai-training',
        title: 'Enterprise AI training for corporates and GCCs',
        org: 'SC Consulting',
        period: '2025 – present',
        summary: 'Delivers hands-on AI training for corporate teams and Global Capability Centres, including facilitation at ISB Hyderabad.',
        tags: ['Training', 'ISB'],
      },
      {
        id: 'planview-director',
        title: 'Director of Product Management, Planview',
        org: 'Planview',
        period: 'Apr 2024 – Sep 2025',
        summary: 'Owned portfolio and platform strategy for the flagship PPM platform generating $100M+ ARR, and headed product for the India GCC.',
        points: [
          'Owned portfolio and platform strategy for a $100M+ ARR PPM platform.',
          'Head of Product for the India GCC: led 50+ product managers, designers and engineers.',
          "Delivered APAC's first enterprise PPM implementation, adding $1.8M ARR and setting the regional growth playbook.",
        ],
        tags: ['Leadership', 'Platform', 'APAC'],
      },
      {
        id: 'planview-senior-pm',
        title: 'Senior Product Manager, Planview',
        org: 'Planview',
        period: 'Mar 2021 – Apr 2024',
        summary: 'Raised customer renewal rate from 81% to over 92%, and drove AI/ML capabilities that fed into Planview’s Gartner Magic Quadrant Leader placement.',
        points: [
          'Renewal rate up from 81% to 92%+ through structured engagement and enablement programmes.',
          'Drove AI/ML capabilities across portfolio management, a key input to the Gartner Magic Quadrant Leader placement.',
          'Led COVID-era collaboration features (Zoom integration, real-time whiteboarding) adopted from day one.',
        ],
        tags: ['Retention', 'AI/ML'],
      },
      {
        id: 'planview-pm',
        title: 'Product Manager, Planview',
        org: 'Planview',
        period: 'Jul 2016 – Mar 2021',
        summary: 'Migrated a $47M ARR customer base from a legacy product to the modernised platform, with churn prevention as the mandate.',
        points: [
          'Migrated a $47M ARR customer base to the modernised platform.',
          'Led legacy product consolidation, securing at-risk renewals and laying the foundation for the unified Planview Platform.',
        ],
        tags: ['Migration', 'Consolidation'],
      },
      {
        id: 'planview-uxd-manager',
        title: 'UXD Manager, Planview',
        org: 'Planview',
        period: 'Nov 2015 – Jul 2016',
        summary: 'Lifted user activation from 20% to over 60% through redesigned onboarding, and delivered Planview’s first mobile-first project management experience.',
        tags: ['Activation', 'Mobile'],
      },
      {
        id: 'planview-principal-designer',
        title: 'Principal Designer, Planview',
        org: 'Planview',
        period: 'Feb 2015 – Nov 2015',
        summary: 'Built the design system that unified Planview’s acquired product portfolio, reducing task failure and drop-out in legacy workflows.',
        tags: ['Design systems'],
      },
      {
        id: 'earlier-projectplace',
        title: 'Product design, Projectplace',
        org: 'Projectplace, Stockholm / Bengaluru',
        period: 'Feb 2013 – Jul 2013',
        summary: 'Product design for the collaboration platform later acquired by Planview; left for graduate study at CMU.',
      },
      {
        id: 'earlier-rsa',
        title: 'Federated login for RSA SecurID',
        org: 'Dell EMC (RSA)',
        period: 'Apr 2012 – Feb 2013',
        summary: 'Delivered RSA’s first cloud-based federated login for RSA SecurID.',
      },
      {
        id: 'earlier-fico',
        title: 'Global usability testing framework',
        org: 'FICO',
        period: 'Oct 2010 – Apr 2012',
        summary: 'Built the global usability testing framework that refined a claims processing system to prevent compliance breaches.',
      },
      {
        id: 'earlier-cognizant',
        title: 'UX practice across four industries',
        org: 'Cognizant',
        period: 'Nov 2007 – Oct 2010',
        summary: 'UX work across healthcare, insurance, banking and financial services, and entertainment.',
      },
    ],
  },
  {
    id: 'case-studies',
    kicker: 'Case studies',
    title: 'Built in six weeks, stopped on evidence',
    navTitle: 'Case Studies',
    dek: 'A 10-agent AI team in daily production, a SaaS product shipped in six weeks and deliberately shut down, and the products around them.',
    image: '/cognx-morning-brief.png',
    imageAlt: 'CognX morning brief inside Slack',
    stat: { value: '6 wks', label: 'idea to launched SaaS' },
    items: [
      {
        id: 'ai-team',
        title: 'Mission Control: my 10-agent AI team',
        period: 'In production since early 2026',
        image: '/mc-dashboard.png',
        summary: 'A 10-agent autonomous system that runs research, marketing, content, competitive intelligence and daily operations with minimal human input.',
        points: [
          'Agents: Chief of Staff (orchestration), Engineer, Architect, Researcher, Marketeer, Designer, Project Manager, QA, Reviewer, Trader.',
          'Agents keep memory across sessions and hand work to each other without a human in the loop for routine operations.',
          'Outputs: competitive intelligence across 4 markets in one week, a 3-posts-a-week LinkedIn pipeline, sprint-based development, daily briefings.',
          'Built on OpenClaw with Slack integration, persistent memory and full audit trails.',
        ],
        tags: ['Multi-agent', 'Orchestration', 'Production AI'],
      },
      {
        id: 'cognx',
        title: 'CognX: zero to production in six weeks, then a deliberate stop',
        period: '2025 – 2026',
        image: '/cognx-morning-brief.png',
        summary: 'An AI chief of staff living inside Slack. Built solo with a 10-agent AI dev team in six weeks, then shut down after PMF validation showed platform AI owns the data and distribution.',
        points: [
          'Weeks 1–2: OAuth, Slack integration, RAG pipeline.',
          'Weeks 3–4: graph-augmented RAG, work item materialisation, self-serve onboarding and billing.',
          'Weeks 5–6: contextual Q&A and morning briefs, with AI evaluations as the quality gate before launch.',
          'Why it stopped: speed is no longer a moat; platform AI owns both data and distribution. Strategic clarity over sunk cost.',
        ],
        tags: ['Next.js', 'Supabase', 'RAG', 'Slack API'],
      },
      {
        id: 'mission-control-app',
        title: 'Mission Control: a second-brain app built from scratch',
        image: '/mc-kanban.png',
        summary: 'Product strategy, UX architecture and AI integration in one product: documents and kanban under one mental model, with an AI agent that acts on tasks.',
        tags: ['React 19', 'Supabase', 'AI'],
      },
      {
        id: 'pulse',
        title: 'PULSE: when AI is the interface',
        image: '/pulse-mockup.png',
        summary: 'A strategic teardown of the $5B inventory management market and a concept where AI handles 80% of decisions autonomously, with conversation instead of navigation.',
        tags: ['Strategy', 'AI-first UX'],
      },
    ],
  },
  {
    id: 'skills',
    kicker: 'How I lead',
    title: 'Six core skills, each with proof',
    navTitle: 'Skills',
    dek: 'Strategy, execution, leadership, user empathy, AI delivery and judgement, each tied to evidence rather than adjectives.',
    art: 'compass',
    stat: { value: '6', label: 'skills with evidence' },
    items: [
      { id: 'skill-strategy', title: 'Strategy', icon: 'target', summary: 'Owned portfolio and platform strategy for Planview’s flagship PPM platform, a $100M+ ARR business.', proof: 'planview-director' },
      { id: 'skill-execution', title: 'Execution', icon: 'trending', summary: 'Migrated a $47M ARR customer base to the modernised platform, and delivered APAC’s first enterprise PPM implementation (+$1.8M ARR).', proof: 'planview-pm' },
      { id: 'skill-leadership', title: 'Leadership', icon: 'users', summary: 'Head of Product for Planview’s India GCC, leading 50+ product managers, designers and engineers.', proof: 'planview-director' },
      { id: 'skill-empathy', title: 'User empathy', icon: 'heart', summary: 'CMU-trained in human-computer interaction; lifted user activation from 20% to 60%+ through redesigned onboarding.', proof: 'planview-uxd-manager' },
      { id: 'skill-ai', title: 'AI delivery', icon: 'sparkles', summary: 'Built an agentic legal system that cut patent filing time from 4–6 months to 6 weeks, and runs a 10-agent AI team in daily production.', proof: 'agentic-legal-system' },
      { id: 'skill-judgement', title: 'Judgement', icon: 'scale', summary: 'Shut down CognX after structured product-market-fit validation: evidence over attachment, strategy over sunk cost.', proof: 'cognx' },
    ],
  },
  {
    id: 'thought-leadership',
    kicker: 'Writing',
    title: 'On friction, value, and the way we work',
    navTitle: 'Thought Leadership',
    dek: 'A whitepaper on how products create value, and essays on product craft, metrics, identity and work.',
    image: '/whitepaper-art.jpg',
    imageAlt: 'Illustration from the whitepaper: actual, perceived and relative value',
    stat: { value: '9', label: 'published pieces' },
    items: [
      {
        id: 'tripartite-whitepaper',
        title: 'The Tripartite Architecture of Product Value',
        type: 'Whitepaper',
        period: 'Early 2026',
        image: '/whitepaper-cover.png',
        summary: 'An analysis of the three drivers of product value: actual (utility and reliability), perceived (brand, UX, emotion) and relative (competitive position).',
        links: [{ label: 'Download PDF', href: '/tripartite-whitepaper.pdf' }],
        tags: ['Strategy'],
      },
      {
        id: 'downshift-to-discover',
        title: 'Downshift to Discover',
        type: 'Essay', period: 'Jul 2025',
        summary: 'Why a deliberate career break might be the most productive thing you ever do.',
        links: [{ label: 'Read on LinkedIn', href: 'https://www.linkedin.com/pulse/downshift-discover-epiphany-wheels-som-chakravarty-zaouc' }],
        tags: ['Life'],
      },
      {
        id: 'right-friction',
        title: 'The Art of Crafting the Right Friction',
        type: 'Essay', period: 'Dec 2024',
        summary: 'Not all friction is bad: how intentional resistance in product design turns free users into paying ones.',
        links: [{ label: 'Read on LinkedIn', href: 'https://www.linkedin.com/pulse/art-crafting-right-friction-turning-free-users-paying-som-chakravarty-0qtbc' }],
        tags: ['Product'],
      },
      {
        id: 'identities',
        title: 'How Our Identities Shape Our Lives',
        type: 'Essay', period: 'Nov 2024',
        summary: 'The invisible narratives we carry, and the identity–action–habit loop.',
        links: [{ label: 'Read on LinkedIn', href: 'https://www.linkedin.com/pulse/how-our-identities-shape-lives-som-chakravarty-q7smc' }],
        tags: ['Philosophy'],
      },
      {
        id: 'metrics-that-matter',
        title: 'Metrics that Matter',
        type: 'Essay', period: '2024',
        summary: 'Moving beyond vanity metrics to what actually drives product success.',
        links: [{ label: 'Read on LinkedIn', href: 'https://www.linkedin.com/pulse/metrics-matter-how-move-beyond-vanity-product-som-chakravarty-39zrc' }],
        tags: ['Product'],
      },
      {
        id: 'work-and-people',
        title: 'We Need to Change How We Look at Work and People',
        type: 'Essay', period: 'Nov 2023',
        summary: 'A critique of the 70-hour-week mindset.',
        links: [{ label: 'Read on LinkedIn', href: 'https://www.linkedin.com/pulse/we-need-change-how-look-work-people-som-chakravarty-giqac' }],
        tags: ['Work'],
      },
      {
        id: 'technical-art-ux',
        title: 'The Technical Art of UX Design',
        type: 'Essay', period: '2024',
        summary: 'A product manager’s journey through the technical foundations of UX.',
        links: [{ label: 'Read on LinkedIn', href: 'https://www.linkedin.com/pulse/technical-art-ux-design-product-managers-journey-som-chakravarty-72l8c' }],
        tags: ['UX'],
      },
      {
        id: 'user-story-mapping',
        title: 'User Story Mapping',
        type: 'Essay', period: '2024',
        summary: 'A practical guide to turning user needs into actionable product roadmaps.',
        links: [{ label: 'Read on LinkedIn', href: 'https://www.linkedin.com/pulse/user-story-mapping-som-chakravarty' }],
        tags: ['Product'],
      },
      {
        id: 'process-consulting',
        title: 'The Art of Process Consulting',
        type: 'Essay', period: '2024',
        summary: 'Why your digital transformation might be turning into a disaster.',
        links: [{ label: 'Read on LinkedIn', href: 'https://www.linkedin.com/pulse/art-process-consulting-why-your-digital-might-turning-som-chakravarty-tflwc' }],
        tags: ['Strategy'],
      },
    ],
  },
  {
    id: 'education',
    kicker: 'Education',
    title: 'An engineer’s training, a designer’s graduate school',
    navTitle: 'Education',
    dek: 'Mechanical engineering in Bhilai, then a Master’s in Human-Computer Interaction at Carnegie Mellon, taken six years into his career.',
    art: 'study',
    stat: { value: 'CMU', label: 'MS in HCI, 2014' },
    items: [
      {
        id: 'cmu-hci',
        title: 'MS, Human-Computer Interaction',
        org: 'Carnegie Mellon University',
        period: '2013 – 2014',
        summary: 'Graduate study in Pittsburgh, taken after six years in industry. He describes himself as CMU-trained in HCI and leading with design-grounded product judgment.',
        tags: ['HCI', 'Research'],
      },
      {
        id: 'bit-mechanical',
        title: 'BE, Mechanical Engineering',
        org: 'Bhilai Institute of Technology',
        period: '2003 – 2007',
        summary: 'Undergraduate degree in mechanical engineering, before moving into UX at Cognizant in 2007.',
        tags: ['Engineering'],
      },
    ],
  },
  {
    id: 'interests',
    kicker: 'Off the clock',
    title: 'Arctic roads, Himalayan passes and high summits',
    navTitle: 'Interests',
    dek: 'Long motorcycle journeys, mountaineering, and a workshop full of side projects.',
    image: '/kilimanjaro.jpg',
    imageAlt: 'Som at the summit sign on Mount Kilimanjaro',
    stat: { value: '5,895 m', label: 'Kilimanjaro summit' },
    items: [
      { id: 'kilimanjaro', title: 'Kilimanjaro', type: 'Mountaineering', image: '/kilimanjaro.jpg', summary: 'Summit of Africa’s highest peak, 5,895 m, via the Machame Route: seven days through rainforest, alpine desert and glaciers.' },
      { id: 'mont-blanc', title: 'Mont Blanc', type: 'Mountaineering', summary: 'Western Europe’s highest peak, 4,808 m, on the Goûter Route with crampons and ice axes.', links: [{ label: 'Watch on YouTube', href: 'https://youtu.be/GOup-1qqo7k' }] },
      { id: 'everest-base-camp', title: 'Everest Base Camp', type: 'Trek', summary: 'The classic trek through the Khumbu Valley to the foot of the world’s tallest mountain.', links: [{ label: 'Watch on YouTube', href: 'https://youtu.be/h_pbYScQkxE' }] },
      { id: 'norway-sweden', title: 'Norway & Sweden', type: 'Motorcycling', summary: 'A cross-country ride through fjords, the Arctic Circle and coastal highways on a BMW GS.', links: [{ label: 'Watch on YouTube', href: 'https://youtu.be/ERWZ3BzMXT8' }] },
      { id: 'spiti-zanskar', title: 'Spiti & Zanskar', type: 'Motorcycling', image: '/spiti-zanskar.jpg', summary: 'Remote valleys, broken roads and river crossings in the most isolated regions of the Indian Himalayas.' },
      { id: 'ladakh', title: 'Ladakh', type: 'Motorcycling', summary: 'Several rides over the highest motorable passes: Khardung La, Chang La, Pangong Lake.', links: [{ label: 'Watch on YouTube', href: 'https://youtu.be/htic4FnpUSw' }] },
      {
        id: 'workshop',
        title: 'The workshop and other pursuits',
        type: 'Hobbies',
        summary: 'Life goal: ride around the world. In between, strength training, chess, 3D printing, electronics, and philosophy.',
        points: [
          'Strength training (not a fan of cardio).',
          'Chess, played regularly.',
          '3D printing on a Bambu Lab A1 for prototypes and hobby projects.',
          'Arduino and Raspberry Pi sensor projects.',
          'Woodworking and pottery, learned from proper teachers.',
          'Philosophy: ideas about identity, meaning and work.',
        ],
      },
    ],
  },
  {
    id: 'testimonials',
    kicker: 'Testimonials',
    title: 'In their words',
    navTitle: 'Testimonials',
    dek: 'Selected LinkedIn recommendations from people who managed or worked alongside Som.',
    hidden: true,
    items: [
      {
        id: 'rec-olle-dahlstrom',
        title: 'Olle Dahlström',
        org: 'Engineering leader, ex-GVP Product Development, Planview',
        role: 'Managed Som directly',
        period: '2013',
        quote: 'Somnath is a force of nature! He is extremely fast to “get things”, he finds easy solutions to complex problems, he argues for his designs but is the first to accept a better one.',
      },
      {
        id: 'rec-lisa-loof',
        title: 'Lisa Lööf',
        org: 'UX Research',
        role: 'Worked with Som on the same team',
        period: '2018',
        quote: '…Som is the perfect companion with his ability to make fuzzy ideas tangible and sharp. Adding to that his positive, solution oriented attitude and his straightforwardness makes it a pleasure working together with him.',
      },
      {
        id: 'rec-vikram-rao',
        title: 'Dr. Vikram Rao',
        org: 'Strategic UX Advisor',
        role: 'Managed Som directly at RSA',
        period: '2013',
        quote: 'Somnath was also able to step up based on the need of the hour and take on senior level responsibilities with ease. Somnath’s excellent communication and collaboration skills also allowed him to excel in his work and build good relationships with product and cross functional team members.',
      },
      {
        id: 'rec-sean-van-tyne',
        title: 'Sean Van Tyne',
        org: 'Product Design & CX Executive, best-selling author',
        role: 'Managed Som directly at FICO',
        period: '2012',
        quote: 'Somnath also knows how to balance business needs with user goals and technology constraints when designing a solution.',
      },
    ],
  },
  {
    id: 'contact',
    kicker: 'Contact',
    title: 'Let’s talk',
    navTitle: 'Contact',
    dek: 'Hiring a Director, Senior Director or VP of Product? Som would love to hear about the role and the team.',
    hidden: true,
    items: [
      {
        id: 'contact',
        title: 'Get in touch',
        summary: 'Som is open to full-time Director, Senior Director and VP of Product roles. Email somnath686@gmail.com or connect on LinkedIn. Based in Bengaluru.',
        links: [
          { label: 'Email', href: 'mailto:somnath686@gmail.com' },
          { label: 'LinkedIn', href: 'https://www.linkedin.com/in/somchakravarty/' },
        ],
      },
    ],
  },
]

// ── Lookups ──
export const itemIndex = new Map()
for (const c of categories) for (const it of c.items) itemIndex.set(it.id, { ...it, categoryId: c.id, categoryTitle: c.navTitle })

export const starterQuestions = [
  'What did he achieve at Planview?',
  'Has he shipped AI in production?',
  'Where did he study?',
]
export const jdPrompt = 'Hiring? Paste a job description'

// Front-page "Impact" cards. before/after drive the bars; id links to the source item.
export const impact = [
  { id: 'planview-director', label: 'Platform owned', value: '$100M', unit: '+', context: 'ARR on Planview’s flagship PPM platform, plus $47M ARR migrated and $1.8M new ARR from APAC’s first enterprise deal.', where: 'Director of Product · Product Manager', lead: true },
  { id: 'planview-senior-pm', label: 'Customer renewal rate', value: '92', unit: '%+', before: { v: 81, t: '81%' }, after: { v: 92, t: '92%+' }, context: 'Structured engagement and enablement programmes.', where: 'Senior Product Manager · Planview' },
  { id: 'planview-uxd-manager', label: 'User activation', value: '3', unit: '×', before: { v: 20, t: '20%' }, after: { v: 60, t: '60%+' }, context: 'Redesigned onboarding flows.', where: 'UXD Manager · Planview' },
  { id: 'agentic-legal-system', label: 'Patent filing cycle time', value: '6', unit: ' wks', before: { v: 100, t: '4–6 mo' }, after: { v: 23, t: '6 wks' }, context: 'Agentic AI system for a law firm; legal staffing halved.', where: 'Founder · SC Consulting' },
]

// Featured case study, in the frame: context → problem → approach → decision.
export const featuredCase = {
  id: 'cognx',
  label: 'CognX.ai · 2025–2026',
  title: 'Zero to production in six weeks, then a deliberate stop',
  meta: [
    ['Role', 'Founder: research, UX, architecture'],
    ['Team', 'Solo, with a 10-agent AI dev team'],
    ['Skills', 'Strategy · Execution · Judgement'],
    ['Stack', 'Next.js, Supabase, RAG, Slack'],
  ],
  steps: [
    ['Context', 'AI chief of staff', 'Engineering leads drown in Slack. CognX would brief them every morning, inside Slack.'],
    ['Problem', 'Speed vs. moat', 'Could a solo founder with AI ship a production-grade, trustworthy product fast enough to matter?'],
    ['Approach', 'Ship, then test hard', 'Graph-augmented RAG, Slack-native briefs, self-serve onboarding and billing, with AI evaluations as the quality gate.'],
    ['Decision', 'Stop on evidence', 'PMF validation showed platform AI owns the data and distribution. Sunset over sunk cost.'],
  ],
  artifacts: [
    ['/cognx-morning-brief.png', 'Morning brief in Slack'],
    ['/cognx-contextual-qa.png', 'Contextual Q&A'],
    ['/cognx-onboarding.png', 'Self-serve onboarding'],
  ],
  outcomes: [['6 wks', 'idea to launched SaaS'], ['10', 'AI agents on the dev team'], ['1', 'clear call: stop on evidence']],
}

// "The path" rows on the front page.
export const path = [
  { id: 'agentic-legal-system', org: 'SC Consulting', role: 'Founder & Principal', what: 'Agentic AI for a law firm: 4–6 months → 6 weeks. Founded CognX. AI training incl. ISB.', years: '2025 – now', now: true },
  { id: 'planview-director', org: 'Planview', role: 'Director of Product', what: '$100M+ ARR platform strategy; Head of Product India GCC, 50+ people.', years: '2024 – 2025' },
  { id: 'planview-senior-pm', org: 'Planview', role: 'Senior Product Manager', what: 'Renewals 81% → 92%+; AI/ML behind the Gartner MQ Leader placement.', years: '2021 – 2024' },
  { id: 'planview-pm', org: 'Planview', role: 'Product Manager', what: 'Migrated $47M ARR; consolidated legacy products.', years: '2016 – 2021' },
  { id: 'planview-uxd-manager', org: 'Planview', role: 'Principal Designer → UXD Manager', what: 'Unified design system; activation 20% → 60%+.', years: '2015 – 2016' },
  { id: 'earlier-rsa', org: 'Earlier', role: 'Projectplace · RSA · FICO · Cognizant', what: 'Product design and UX across collaboration, security, finance and healthcare.', years: '2007 – 2013' },
]

// Plain-text corpus for the AI prompt, one block per item, tagged with its id.
export function toCorpus() {
  const lines = [`PROFILE: ${profile.name}, ${profile.role}, ${profile.location}. ${profile.intro} ${profile.availability} (full-time). Contact: ${profile.email}, ${profile.linkedin}.`]
  for (const c of categories) {
    lines.push(`\n## ${c.navTitle}`)
    for (const it of c.items) {
      const parts = [it.title, it.org, it.role, it.period, it.type, it.summary, it.quote && `Recommendation: "${it.quote}"`, ...(it.points || [])].filter(Boolean)
      lines.push(`[${it.id}] ${parts.join(' | ')}`)
    }
  }
  return lines.join('\n')
}
