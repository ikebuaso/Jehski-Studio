import { Project } from './entities';

export const ALL_PROJECTS: Project[] = [
  {
    id: 'pentraq',
    title: 'Pentraq',
    category: 'PROJECTS',
    categoryLabel: 'PENETRATION TESTING SAAS',
    tagline: 'Autonomous Offensive Security & Threat Vector Emulation Platform',
    description: 'An engineered SaaS platform designed for high-consequence offensive security audits, threat vector emulation, and automated vulnerability management.',
    fullCaseStudy: 'Pentraq represents the pinnacle of automated cyber security engineering. Built for enterprise infrastructure and high-value targets, Pentraq combines real-time payload generation, sandboxed exploit evaluation, and continuous security telemetry. Designed with an austere, distraction-free control panel that optimizes cognitive load for red team operators.',
    year: '2024',
    client: 'Jeski Security Labs',
    role: 'Developer',
    heroImage: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1600',
    galleryImages: [
      'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=1200'
    ],
    techStack: ['Figma', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Design Systems'],
    specifications: [
      { label: 'EXECUTION TIME', value: '< 120ms' },
      { label: 'ISOLATION LEVEL', value: 'MicroVM Container' },
      { label: 'REPORT GENERATION', value: 'Instant CISO PDF' },
      { label: 'ENCRYPTION', value: 'AES-256-GCM / Post-Quantum' }
    ],
    featuredInGrid: true,
    liveUrl: 'https://pentraq.jeski.studio'
  },
  {
    id: 'aura',
    title: 'Aura',
    category: 'PROJECTS',
    categoryLabel: 'FINTECH & LIFESTYLE',
    tagline: 'Hyper-Exclusive Financial Telemetry & Concierge Wealth Interface',
    description: 'A bespoke financial lifestyle OS engineered for ultra-high-net-worth individuals, integrating real-time liquidity tracking and luxury asset management.',
    fullCaseStudy: 'Aura redefines wealth management interfaces through hyper-minimalist telemetry. Rather than cluttering the screen with dense market noise, Aura distills multi-jurisdictional liquidity, luxury asset valuation (hypercars, real estate, fine art), and private concierge transaction routing into a unified, dark-canvas interface.',
    year: '2024',
    client: 'Private Wealth Syndicate',
    role: 'Developer',
    heroImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1600',
    galleryImages: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=1200'
    ],
    techStack: ['Figma', 'React', 'Next.js', 'Tailwind CSS', 'Design Tokens', 'Framer Motion'],
    specifications: [
      { label: 'ASSET COVERAGE', value: '$2.4B Global' },
      { label: 'LATENCY', value: 'Sub-second WebSocket' },
      { label: 'SECURITY', value: 'Hardware Key Auth' },
      { label: 'INTERFACE', value: 'Monochrome Dark Canvas' }
    ],
    featuredInGrid: true,
    liveUrl: 'https://aura.jeski.studio'
  },
  {
    id: 'menospot',
    title: 'MenoSpot',
    category: 'PROJECTS',
    categoryLabel: 'WOMEN-ONLY SAFETY MAPPING',
    tagline: 'Cryptographic Geo-Spatial Safe Haven & Emergency Telemetry Network',
    description: 'A privacy-first safety mapping app engineered to provide verified safe zones, encrypted incident reporting, and zero-knowledge location sharing for women.',
    fullCaseStudy: 'MenoSpot leverages peer-verified spatial analytics to create safe navigation corridors. Designed with strict cryptographic privacy, location data never touches central database logs in plaintext, ensuring complete user anonymity while maintaining crowd-sourced threat intelligence.',
    year: '2024',
    client: 'MenoSpot Foundation',
    role: 'Developer',
    heroImage: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&q=80&w=1600',
    galleryImages: [
      'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&q=80&w=1200'
    ],
    techStack: ['Figma', 'React Native', 'TypeScript', 'Tailwind CSS', 'UI/UX Prototyping', 'Mapbox GL'],
    specifications: [
      { label: 'PRIVACY MODEL', value: 'Zero-Knowledge GeoHash' },
      { label: 'RESPONSE TIME', value: '< 3.2s Alert Broadcast' },
      { label: 'VERIFICATION', value: 'Peer Consensus' }
    ],
    featuredInLifestyle: true,
    liveUrl: 'https://menospot.jeski.studio'
  },
  {
    id: 'vita',
    title: 'Vita',
    category: 'PROJECTS',
    categoryLabel: 'CRYPTOGRAPHIC ACADEMIC VERIFICATION',
    tagline: 'Immutable Credential Protocol & Academic Proof Sovereign Engine',
    description: 'A decentralized protocol for issuing, verifying, and preserving academic credentials on public immutable ledgers without third-party audit dependency.',
    fullCaseStudy: 'Vita replaces fragile paper diplomas and vulnerable registrar databases with tamper-proof cryptographic proofs. Institutions issue zero-knowledge credentials directly to student sovereign vaults, allowing employers to verify degrees instantly in seconds without contacting university staff.',
    year: '2023',
    client: 'Global Academic Consortium',
    role: 'Developer',
    heroImage: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=1600',
    galleryImages: [
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1200'
    ],
    techStack: ['Figma', 'React', 'TypeScript', 'Tailwind CSS', 'UI Architecture', 'W3C Standards'],
    specifications: [
      { label: 'VERIFICATION TIME', value: '< 400ms' },
      { label: 'GAS OPTIMIZATION', value: 'Merkle Batch Minting' },
      { label: 'COMPLIANCE', value: 'W3C DID Standard' }
    ],
    featuredInLifestyle: true,
    liveUrl: 'https://vita.jeski.studio'
  },
  {
    id: 'garbage-controller',
    title: 'GARBAGE Controller',
    category: 'ENGINEERING',
    categoryLabel: 'IOT & URBAN TELEMETRY',
    tagline: 'Autonomous Smart Waste Logistics & Fleet Optimization Kernel',
    description: 'An embedded telemetry controller and route optimizer for municipal smart waste collection networks across metropolitan hubs.',
    fullCaseStudy: 'GARBAGE Controller connects ultrasonic bin sensors with algorithmic routing engines to eliminate empty collection runs and cut diesel emissions by 42%. Designed for extreme durability and zero-maintenance continuous field operation.',
    year: '2023',
    client: 'Lagos Smart City Initiative',
    role: 'Developer',
    heroImage: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1600',
    galleryImages: [],
    techStack: ['Figma', 'React', 'Tailwind CSS', 'UI Dashboards', 'Grafana', 'Node.js'],
    specifications: [
      { label: 'FLEET EFFICIENCY', value: '+42% Saved' },
      { label: 'SENSOR LATENCY', value: '15 min telemetry' }
    ]
  },
  {
    id: 'telecom-vtu',
    title: 'Telecom VTU',
    category: 'ENGINEERING',
    categoryLabel: 'HIGH-THROUGHPUT FINANCIAL SWITCH',
    tagline: 'Sub-Millisecond Airtime & Data Transaction Switching Gateway',
    description: 'A high-concurrency micro-transaction switch connecting telecom carriers with mobile banking pipelines at 10,000 requests per second.',
    fullCaseStudy: 'Engineered with zero-downtime architecture, Telecom VTU handles peak billing traffic across major telecommunication providers with automated failover circuits and strict ACID compliance.',
    year: '2023',
    client: 'Telecom Alliance',
    role: 'Developer',
    heroImage: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=1600',
    galleryImages: [],
    techStack: ['Figma', 'React', 'Tailwind CSS', 'UI Design System', 'TypeScript'],
    specifications: [
      { label: 'THROUGHPUT', value: '10,000 req/sec' },
      { label: 'UPTIME SLA', value: '99.999%' }
    ]
  },
  {
    id: 'meditrack',
    title: 'MediTrack',
    category: 'ENGINEERING',
    categoryLabel: 'CLINICAL LOGISTICS & PHARMA TELEMETRY',
    tagline: 'Cold-Chain Pharmaceutical Tracking & Verification Protocol',
    description: 'Real-time temperature and authenticity tracking system for critical biopharmaceutical distribution across West Africa.',
    fullCaseStudy: 'MediTrack protects life-saving vaccines and medications by continuous Bluetooth Low Energy (BLE) temperature logging and automatic smart contract release upon verified safe delivery.',
    year: '2023',
    client: 'HealthCare Logistics',
    role: 'Developer',
    heroImage: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=1600',
    galleryImages: [],
    techStack: ['Figma', 'React', 'TypeScript', 'Tailwind CSS', 'UI Wireframing'],
    specifications: [
      { label: 'TEMP TOLERANCE', value: '±0.1°C Precision' },
      { label: 'ALERT DELAY', value: '< 2 Seconds' }
    ]
  },
  {
    id: 'fieldops',
    title: 'FieldOps',
    category: 'ENGINEERING',
    categoryLabel: 'TACTICAL DISPATCH ENGINE',
    tagline: 'Offline-First Emergency Repair Fleet Orchestration Platform',
    description: 'An offline-resilient field engine for dispatching maintenance crews to energy grids, telecommunication towers, and critical infrastructure.',
    fullCaseStudy: 'FieldOps operates seamlessly in zero-connectivity environments, storing vector maps and job queues locally before syncing delta payloads via peer mesh networks.',
    year: '2024',
    client: 'Infrastructure Grid Services',
    role: 'Developer',
    heroImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1600',
    galleryImages: [],
    techStack: ['Figma', 'React', 'Tailwind CSS', 'UI/UX Design', 'Framer Motion'],
    specifications: [
      { label: 'OFFLINE MODE', value: '100% Autonomous' },
      { label: 'SYNC SPEED', value: 'Instant Delta Push' }
    ]
  },
  {
    id: 'lagos-heritage',
    title: 'Lagos Heritage',
    category: 'AGENCY',
    categoryLabel: 'ARCHITECTURAL DIGITAL EXPERIENCE',
    tagline: 'Interactive Architectural Showcase & Historic Legacy Museum',
    description: 'A digital museum experience preserving and celebrating historic colonial and modern West African architectural landmarks.',
    fullCaseStudy: 'Designed with ultra-clean Bugatti-inspired typography, high-definition photogrammetry, and spatial lighting, Lagos Heritage brings architectural history into immersive browser canvases.',
    year: '2024',
    client: 'Lagos Heritage College',
    role: 'Developer',
    heroImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1600',
    galleryImages: [],
    techStack: ['Figma', 'Three.js', 'React', 'Tailwind CSS', 'WebGL Graphics', 'UI Prototyping'],
    specifications: [
      { label: 'MODEL QUALITY', value: '4K PBR Materials' },
      { label: 'FRAME RATE', value: 'Constant 60 FPS' }
    ],
    featuredInMaison: true
  },
  {
    id: 'duplex-16-enugu',
    title: 'Duplex 16 Enugu',
    category: 'AGENCY',
    categoryLabel: 'LUXURY REAL ESTATE BRAND & PORTAL',
    tagline: 'Private High-End Residence Virtual Tour & Reservation System',
    description: 'An bespoke digital presentation for an ultra-luxury residential architectural masterpiece in Enugu State.',
    fullCaseStudy: 'A custom-built showcase reflecting the raw concrete, brushed steel, and floor-to-ceiling glass design of Duplex 16. Includes interactive floor plans, material swatches, and private buyer inquiry portals.',
    year: '2024',
    client: 'Enugu Private Estate',
    role: 'Developer',
    heroImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1600',
    galleryImages: [],
    techStack: ['Figma', 'React', 'Tailwind CSS', 'Framer Motion', 'UI/UX Architecture'],
    specifications: [
      { label: 'VISUALS', value: 'High-Dynamic HDR' },
      { label: 'RESERVATION', value: 'Encrypted Concierge' }
    ],
    featuredInMaison: true
  },
  {
    id: 'novoview-properties',
    title: 'Novoview Properties',
    category: 'AGENCY',
    categoryLabel: 'COMMERCIAL REAL ESTATE & LAND BANK',
    tagline: 'Commercial Property Investment & Spatial Portfolio Portal',
    description: 'A streamlined web application for high-value real estate development firms managing prime urban acreage.',
    fullCaseStudy: 'Combining GIS mapping with investment analytics, Novoview Properties provides institutional investors with detailed land yield projections, zoning regulations, and immediate deal-room access.',
    year: '2024',
    client: 'Novoview Group',
    role: 'Developer',
    heroImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1600',
    galleryImages: [],
    techStack: ['Figma', 'React', 'Mapbox', 'Tailwind CSS', 'UI/UX Design'],
    specifications: [
      { label: 'PORTFOLIO VALUE', value: '$180M Managed' },
      { label: 'MAP ENGINE', value: 'Custom Vector Tiles' }
    ],
    featuredInMaison: true
  },
  {
    id: 'content-pipelines',
    title: 'Content Pipelines',
    category: 'AGENCY',
    categoryLabel: 'AUTOMATED DIGITAL PUBLISHING ENGINE',
    tagline: 'High-Volume Editorial Workflow & Multi-Channel Syndication Tool',
    description: 'An automated content publishing system designed for luxury magazines and high-end agency media publications.',
    fullCaseStudy: 'Streamlines editorial review, automated image optimization, multi-platform publishing, and performance analytics into a single dark-mode studio environment.',
    year: '2023',
    client: 'Jeski Media Agency',
    role: 'Developer',
    heroImage: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=1600',
    galleryImages: [],
    techStack: ['Figma', 'TypeScript', 'React', 'Tailwind CSS', 'UI Design System'],
    specifications: [
      { label: 'SYNDICATION', value: 'Instant Multi-Platform' },
      { label: 'ASSET OPTIMIZATION', value: 'Automated WebP/AVIF' }
    ]
  }
];

export const JESSE_BIO = {
  name: 'Jesse Ikebuaso',
  brandName: 'JESKI',
  quote: 'If comparable, it is no longer Jeski.',
  title: 'Developer',
  statement: 'I AM JESSE IKEBUASO AND THIS IS MY PORTFOLIO.',
  location: 'Lagos / Global',
  description: 'Jeski operates at the intersection of austere European-engineered luxury and high-consequence software systems. From offensive cyber security platforms to ultra-high-throughput financial switches and real estate showcases, every line of code is written with uncompromising precision.',
  stats: [
    { label: 'ARCHITECTURAL PROJECTS', value: '12+' },
    { label: 'SYSTEMS UPTIME SLA', value: '99.99%' },
    { label: 'DESIGN PHILOSOPHY', value: 'AUSTERE MONOCHROME' },
    { label: 'HEADQUARTERS', value: 'JESKI GLOBAL' }
  ]
};
