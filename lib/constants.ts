export interface PracticeArea {
  id: string;
  title: string;
  category: 'Corporate' | 'Individual' | 'Defense' | 'All';
  icon: string; // Key for matching custom SVGs
  summary: string;
  details: string;
}

export interface Attorney {
  name: string;
  title: string;
  focus: string;
  bio: string;
  gradient: string; // Tailwind class string for gradient profile backgrounds
  image?: string; // Optional actual portrait image
}

export interface Testimonial {
  name: string;
  rating: number;
  quote: string;
  caseType: string;
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}

export interface ValueItem {
  num: string;
  title: string;
  description: string;
}

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    id: 'corporate-law',
    title: 'Corporate Law',
    category: 'Corporate',
    icon: 'balance',
    summary: 'Strategic counsel for mergers, governance, venture transactions, and cross-border deals.',
    details: 'Our corporate practice serves as counsel to high-growth startups, global enterprises, and venture funds. We advise on restructuring, regulatory compliance, venture financing rounds, intellectual asset strategy, and multi-jurisdictional mergers and acquisitions. We protect your company\'s commercial interests with unparalleled operational precision.'
  },
  {
    id: 'criminal-defense',
    title: 'White-Collar Defense',
    category: 'Defense',
    icon: 'shield',
    summary: 'Aggressive representation and thorough defense strategies for high-stakes white-collar investigations.',
    details: 'Defending executives, corporate boards, and enterprises against state and federal allegations. Our team excels at pre-indictment advocacy, internal audits, SEC investigations, tax fraud allegations, and complex litigation. We understand that in reputation-critical trials, absolute defense begins before a courtroom is even entered.'
  },
  {
    id: 'real-estate',
    title: 'Commercial Real Estate',
    category: 'Corporate',
    icon: 'building',
    summary: 'Structuring institutional-grade acquisitions, developments, leases, and zoning matters.',
    details: 'We guide real estate trusts, institutional developers, and capital networks through high-value commercial property transactions. Our expertise spans complex land acquisitions, environmental diligence, structural zoning permits, triple-net lease agreements, and multi-million dollar equity-backed real estate financings.'
  },
  {
    id: 'intellectual-property',
    title: 'Intellectual Property',
    category: 'Corporate',
    icon: 'scale',
    summary: 'Securing patents, registering international trademarks, and prosecuting proprietary trade secrets.',
    details: 'Protecting technological breakthroughs, creative designs, and brand sovereignty worldwide. We provide patent litigation, trademark portfolio management, trade secret protection programs, and transactional software licensing strategies. We transform intellectual capital into defensible business barriers.'
  },
  {
    id: 'family-law',
    title: 'Private Wealth & Asset Divestment',
    category: 'Individual',
    icon: 'briefcase',
    summary: 'Discreet negotiation of high-net-worth matrimonial transitions, estates, and family capital trusts.',
    details: 'Providing elegant solutions for generational transitions, asset preservation, and high-net-worth dissolutions. We manage pre-marital asset declarations, complex trust partitions, custody allocations, and generational tax planning with absolute confidentiality, honoring the delicate boundaries of family governance.'
  },
  {
    id: 'immigration',
    title: 'Global Mobility & Immigration',
    category: 'Individual',
    icon: 'globe',
    summary: 'Securing executive visas, international investor status, and corporate talent transfers.',
    details: 'Guiding global executives, extraordinary-ability individuals, and sovereign investors through complex immigration pathways. We handle EB-5 investor visas, L-1 corporate intra-company transfers, O-1 talent visas, and permanent residency programs, ensuring seamless worldwide operational mobility.'
  }
];

export const ATTORNEYS: Attorney[] = [
  {
    name: 'Julian Blackwood',
    title: 'Senior Managing Partner',
    focus: 'Corporate Mergers & Private Equity',
    bio: 'Julian founded the firm in 1987 with a philosophy of absolute excellence. With over three decades of experience orchestrating cross-border corporate mergers and managing regulatory disputes, he remains the lead strategist for our largest corporate clients. He holds a J.D. from Harvard Law School.',
    gradient: 'from-amber-900/60 to-zinc-950',
    image: '/julian_blackwood.png'
  },
  {
    name: 'Elena Rostova',
    title: 'Partner, White-Collar Defense',
    focus: 'Criminal Advocacy & Investigations',
    bio: 'Elena is a former federal prosecutor who brings razor-sharp criminal advocacy to white-collar defense cases. Celebrated for her strategic counter-investigations, she defends corporate leaders against SEC and DOJ enforcement actions with a record of pre-trial dismissals. She holds a J.D. from Yale Law School.',
    gradient: 'from-zinc-800 to-amber-950/70',
    image: '/elena_rostova.png'
  },
  {
    name: 'Marcus Vance',
    title: 'Senior Partner, Private Wealth & Assets',
    focus: 'Institutional Trusts & Estate Governance',
    bio: 'Marcus represents sovereign families, private equity founders, and institutional trusts in securing wealth transfers and complex asset structures. Known for his absolute discretion and creative structural mastery of tax frameworks, he advises on family governance. He holds a J.D. from Stanford Law School.',
    gradient: 'from-neutral-900 via-amber-900/40 to-neutral-950',
    image: '/marcus_vance.png'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Victoria Montgomery',
    rating: 5,
    quote: 'Blackwood & Associates provided invaluable counsel during a highly contentious $400M international merger. Their precision, round-the-clock focus, and strategic negotiations saved the transaction from collapsing.',
    caseType: 'Corporate M&A'
  },
  {
    name: 'Dr. Raymond Sinclair',
    rating: 5,
    quote: 'When my healthcare startup faced an aggressive federal compliance audit, Elena Rostova\'s white-collar defense team acted immediately. Their swift internal investigation completely vindicated our clinical protocols.',
    caseType: 'Regulatory Defense'
  },
  {
    name: 'Alastair Stirling',
    rating: 5,
    quote: 'In restructuring our multi-generational family estate and overseas trusts, Marcus Vance demonstrated not only profound legal mastery but a level of personal discretion that is vanishingly rare today.',
    caseType: 'Asset Governance'
  },
  {
    name: 'Serena Vance-Cruz',
    rating: 5,
    quote: 'Protecting our core neural network patents required a firm that understands high-level technical innovation as well as courtroom combat. Their IP prosecution team secured our global patents with speed and authority.',
    caseType: 'IP Litigation'
  }
];

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    year: '1987',
    title: 'The Foundation',
    description: 'Julian Blackwood establishes Blackwood & Associates in a small office overlooking Manhattan, determined to bring rigorous, boutique legal advisory to elite enterprises.'
  },
  {
    year: '1998',
    title: 'National Prominence',
    description: 'The firm expands to defend key financial institutions in major federal investigations, establishing our highly acclaimed White-Collar Defense practice.'
  },
  {
    year: '2008',
    title: 'Global Reach',
    description: 'Blackwood & Associates opens its International Transatlantic Desk, facilitating multi-jurisdictional mergers and cross-border wealth management for global families.'
  },
  {
    year: '2018',
    title: 'Technological Frontier',
    description: 'Coinciding with the rise of AI and biotechnology, we launch our dedicated Intellectual Property and High-Tech Litigation group to defend frontier inventions.'
  },
  {
    year: '2026',
    title: 'A Modern Dynasty',
    description: 'Still operating from our Manhattan headquarters with a highly curated group of partners, the firm is named a premier trusted counsel for high-stakes disputes.'
  }
];

export const FIRM_VALUES: ValueItem[] = [
  {
    num: '01',
    title: 'Sovereignty',
    description: 'We believe in protecting our clients\' independence and commercial rights. Every strategy is forged to assert your legal sovereignty, ensuring you operate from a position of absolute leverage.'
  },
  {
    num: '02',
    title: 'Precision',
    description: 'Legal outcomes are decided by millimeters. Our team operates with painstaking thoroughness, conducting deep analytical diligence to turn ambiguous statutes into clear strategic pathways.'
  },
  {
    num: '03',
    title: 'Discretion',
    description: 'The finest battles are those won in complete silence. We operate with elite, uncompromising confidentiality, ensuring your corporate and personal affairs are shielded from public theater.'
  }
];
