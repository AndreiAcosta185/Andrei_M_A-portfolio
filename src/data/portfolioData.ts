// Image paths start from the site's base folder, so they work both at the root
// (local preview) and in a sub-folder (GitHub Pages: /Andrei_M_A-portfolio/).
const asset = (file: string) => `${import.meta.env.BASE_URL}assets/aistudio/${file}`;

export const PORTFOLIO_ASSETS = {
  portraitMain: asset('07_About_Portrait_1__main_80026b0a.png'),
  portraitCasualOne: asset('08_About_Portrait_2_ce6afbec.jpg'),
  portraitCasualTwo: asset('09_About_Portrait_3_1cfabd2a.jpg'),
  citrackerCover: asset('01_CiTracker_App__cover_e1af456d.jpg'),
  shallowSleepCover: asset('02_Shallow_Sleep_Game__cover_hospital_room_ca618d42.jpg'),
  shallowSleepLobby: asset('03_Shallow_Sleep_Game__gallery_hospital_lobby_3f353ad6.jpg'),
  shallowSleepDoctor: asset('04_Shallow_Sleep_Game__gallery_doctor_sprite_5fe04715.jpg'),
  shallowSleepDoll: asset('05_Shallow_Sleep_Game__gallery_doll_sprite_c20caac6.jpg'),
  ojtPortfolioCover: asset('06_OJT_Portfolio_Website__cover_e01437fe.jpg'),
};

export const ABOUT_PORTRAITS = [
  {
    id: 'formal',
    label: '01 · Formal',
    src: PORTFOLIO_ASSETS.portraitMain,
    alt: 'Portrait of Andrei Acosta',
    isCutout: true,
  },
  {
    id: 'casual-1',
    label: '02 · Studio',
    src: PORTFOLIO_ASSETS.portraitCasualOne,
    alt: 'Portrait of Andrei Acosta',
    isCutout: false,
  },
  {
    id: 'casual-2',
    label: '03 · Casual',
    src: PORTFOLIO_ASSETS.portraitCasualTwo,
    alt: 'Portrait of Andrei Acosta',
    isCutout: false,
  },
];

export const PROFILE = {
  name: 'Andrei Acosta',
  initials: 'AA',
  headline: 'Designing Meaningful Experiences. Building Digital Solutions.',
  supportingText:
    'UI/UX Designer & Developer focused on creating user-centered digital experiences through thoughtful design, front-end development, and full-stack technologies.',
  positioning: [
    'UI/UX Design',
    'Front-End Development',
    'Full-Stack Development',
  ],
  education: {
    degree: 'Bachelor of Industrial Technology, Major in Computer Technology',
    institution: 'Bulacan State University — College of Industrial Technology',
    expectedGraduation: '2027',
  },
  careerDirection:
    'Open to full-time employment and freelance opportunities across IT companies, software & UI/UX design agencies, web agencies, and corporate IT teams.',
  locationPreferences: 'On-site, hybrid, or remote (Bulacan, Manila, Pampanga)',
  email: 'atsocaandrei185@gmail.com',
  phone: '(+63) 928 898 6970',
  links: {
    linkedin: 'https://www.linkedin.com/in/andrei-acosta-276a3241b/',
    github: 'https://github.com/AndreiAcosta185',
    figma: 'https://www.figma.com/@andreiacosta1',
    existingPortfolio: 'https://andreiportfolio-opal.vercel.app/',
    portfolioRepo: 'https://github.com/phyacinth/ojt_portfolio_deliverables',
    inventoryFigmaProto:
      'https://www.figma.com/proto/b6q0jETsBfMK0U1Pf94TgQ/Group2-Final-IID1-3CG1--CIT-LABORATORY-SYSTEM?node-id=7-409&page-id=0%3A1&starting-point-node-id=7%3A409&t=mGReESxHVcTYlKqV-1',
    thesisDoc: 'https://sharetext.io/nr8ttv7s',
  },
};

export interface SkillCategory {
  id: string;
  label: string;
  fileTag: string;
  summary: string;
  items: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'ui-ux',
    label: 'UI/UX Design',
    fileTag: 'ui-ux-design.spec',
    summary:
      'End-to-end interface architecture from user research and low-fidelity wireframes to high-contrast editorial systems.',
    items: [
      'UI/UX Design',
      'Wireframing',
      'Prototyping',
      'Responsive Design',
      'Visual Design',
    ],
  },
  {
    id: 'development',
    label: 'Development',
    fileTag: 'development.stack',
    summary:
      'Translating visual specifications into structured interfaces, back-end workflows, and relational data schemas.',
    items: [
      'Front-End Development',
      'Basic Back-End Development',
      'Full-Stack Development',
      'Database Management',
    ],
  },
  {
    id: 'programming',
    label: 'Programming & Tech',
    fileTag: 'programming-tech.md',
    summary:
      'Foundational languages and query tooling supporting web applications, mobile builds, and relational databases.',
    items: ['HTML', 'CSS', 'Python', 'C++', 'Java', 'MySQL'],
  },
  {
    id: 'tools',
    label: 'Tools & Platforms',
    fileTag: 'tools-workflow.json',
    summary:
      'Daily design, development, documentation, and team coordination environment.',
    items: [
      'Figma',
      'Visual Studio Code',
      'MySQL',
      'Microsoft 365',
      'Google Workspace',
      'Canva',
    ],
  },
];

export type ProjectTier = 'primary' | 'secondary';
export type ProjectFilter = 'all' | 'primary' | 'ui-ux' | 'systems';

export interface ProjectGalleryItem {
  id: string;
  label: string;
  src: string;
  alt: string;
  fit: 'cover' | 'contain';
  bgClass?: string;
}

export interface ProjectItem {
  id: string;
  file: string;
  title: string;
  subtitle: string;
  tier: ProjectTier;
  category: string;
  filterGroups: ProjectFilter[];
  role: string;
  year: string;
  description: string;
  highlights: string[];
  tags: string[];
  image?: {
    src: string;
    alt: string;
    fit?: 'cover' | 'contain';
  };
  gallery?: ProjectGalleryItem[];
  placeholderMeta?: {
    code: string;
    label: string;
    specs: string[];
  };
  customVisual?: 'amplified-cit' | 'auth-ui';
  caseStudyId?: 'citracker' | 'posture-vest';
  externalLinks?: { label: string; href: string }[];
  note?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'citracker',
    file: 'citracker.apk',
    title: 'CiTracker',
    subtitle: 'Classroom Attendance and Performance Monitoring App',
    tier: 'primary',
    category: 'Primary Case Study · Mobile & Full-Stack Thesis',
    filterGroups: ['all', 'primary', 'ui-ux', 'systems'],
    role: 'UI Designer, Android Developer, Back-End, Database & QA',
    year: '2025–2026',
    description:
      'A capstone Android application enabling students to join classes, log attendance via QR or NFC, submit academic concerns, and monitor grade breakdowns in real time.',
    highlights: [
      'QR & NFC classroom check-in workflows designed for rapid roll call',
      'Unified student grade-breakdown visibility and concern submission flow',
      'End-to-end participation across UI/UX, front-end, back-end, MySQL schema, testing, and documentation',
    ],
    tags: ['Android', 'UI/UX Design', 'QR & NFC', 'Database Management', 'Thesis'],
    image: {
      src: PORTFOLIO_ASSETS.citrackerCover,
      alt: 'CiTracker app screens: the sign-in page and the student home dashboard',
      fit: 'contain',
    },
    caseStudyId: 'citracker',
    externalLinks: [{ label: 'Thesis Documentation', href: PROFILE.links.thesisDoc }],
    note: 'Full Case Study Available',
  },
  {
    id: 'posture-vest',
    file: 'posture-vest.study',
    title: 'Smart Posture-Assisting Vest',
    subtitle: 'Ergonomic Wearable Form-Factor & User Evaluation Study',
    tier: 'primary',
    category: 'Primary Case Study · Wearable Design & Evaluation',
    filterGroups: ['all', 'primary', 'ui-ux'],
    role: 'Vest Design Lead, Ergonomic Requirements, Testing & Evaluation',
    year: '2025',
    description:
      'An ergonomic posture-assisting vest project centered on wearable garment geometry, user comfort considerations, structured usability testing, and iterative evaluation.',
    highlights: [
      'Defined ergonomic vest form-factor, strap placement, and comfort constraints',
      'Designed and executed structured posture-wearability testing and evaluation sessions',
      'Documented user feedback, alignment issues, and design iteration improvements',
    ],
    tags: ['Product Design', 'Ergonomics', 'Usability Testing', 'Evaluation'],
    placeholderMeta: {
      code: 'ERGONOMIC WEARABLE STUDY',
      label: 'Smart Posture-Assisting Vest Documentation',
      specs: [
        'Ergonomic Garment Pattern',
        'Testing Protocol',
        'Usability Evaluation',
      ],
    },
    caseStudyId: 'posture-vest',
    note: 'Full Case Study Available — Photo placeholder retained until prototype photography is supplied',
  },
  {
    id: 'shallow-sleep',
    file: 'shallow-sleep.art',
    title: 'Shallow Sleep Game',
    subtitle: 'Pixel-Art Environments & Character Sprite Assets',
    tier: 'secondary',
    category: 'Game Art & Pixel Asset Design',
    filterGroups: ['all', 'ui-ux'],
    role: 'Sprite Designer & Environment Pixel Artist',
    year: '2025',
    description:
      'Original pixel-art environments and horror character sprites created for Shallow Sleep, featuring atmospheric hospital interiors and eerie NPC/creature designs.',
    highlights: [
      'Designed moody hospital room and reception lobby pixel-art scene backgrounds',
      'Illustrated distinct character sprites including the many-eyed doctor and button-eyed doll',
      'Maintained crisp silhouette readability and consistent 2D lighting across game scenes',
    ],
    tags: ['Pixel Art', 'Sprite Design', 'Game Backgrounds', 'Character Art'],
    image: {
      src: PORTFOLIO_ASSETS.shallowSleepCover,
      alt: 'Shallow Sleep background: a hospital room with a bed, monitor and curtained window',
      fit: 'contain',
    },
    gallery: [
      {
        id: 'hospital-room',
        label: 'Hospital Room (Cover)',
        src: PORTFOLIO_ASSETS.shallowSleepCover,
        alt: 'Shallow Sleep background: a hospital room with a bed, monitor and curtained window',
        fit: 'contain',
        bgClass: 'bg-black',
      },
      {
        id: 'hospital-lobby',
        label: 'Hospital Lobby',
        src: PORTFOLIO_ASSETS.shallowSleepLobby,
        alt: 'Hospital lobby background with a reception desk, vending machine and elevator',
        fit: 'contain',
        bgClass: 'bg-black',
      },
      {
        id: 'doctor-sprite',
        label: 'Doctor Sprite',
        src: PORTFOLIO_ASSETS.shallowSleepDoctor,
        alt: 'Character sprite: a many-eyed doctor creature in a bloodied lab coat',
        fit: 'contain',
        bgClass: 'bg-black',
      },
      {
        id: 'doll-sprite',
        label: 'Doll Sprite',
        src: PORTFOLIO_ASSETS.shallowSleepDoll,
        alt: 'Character sprite: a doll-like girl with button eyes and a stitched mouth',
        fit: 'contain',
        bgClass: 'bg-black',
      },
    ],
    note: '4 real pixel-art backgrounds & sprites viewable in Project Details',
  },
  {
    id: 'ojt-portfolio',
    file: 'ojt-portfolio.tsx',
    title: 'OJT Portfolio Website',
    subtitle: 'Interactive Retro-Desktop Web Portfolio',
    tier: 'secondary',
    category: 'Front-End Development & UI/UX',
    filterGroups: ['all', 'ui-ux', 'systems'],
    role: 'UI/UX Designer, Front-End Developer',
    year: '2025–2026',
    description:
      'Personal web portfolio engineered with React, TypeScript, Vite, and Tailwind CSS, featuring draggable desktop windows, a scroll-fanned project deck, pixel-grid cursor bursts, and split-curtain contact interactions.',
    highlights: [
      'Custom interaction choreography with zero external animation dependencies',
      'Responsive retro-desktop cards paired with accessible keyboard navigation',
    ],
    tags: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    image: {
      src: PORTFOLIO_ASSETS.ojtPortfolioCover,
      alt: 'The portfolio\'s opening screen: the "AA, open for internships!" card',
      fit: 'contain',
    },
    externalLinks: [
      { label: 'Live Portfolio', href: PROFILE.links.existingPortfolio },
      { label: 'Source Repository', href: PROFILE.links.portfolioRepo },
    ],
  },
  {
    id: 'cit-inventory',
    file: 'cit-inventory.fig',
    title: 'CIT Laboratory Inventory System',
    subtitle: 'Equipment Tracking & Lab Resource Dashboard',
    tier: 'secondary',
    category: 'Systems & UI/UX Architecture',
    filterGroups: ['all', 'ui-ux', 'systems'],
    role: 'UI/UX Designer & System Flow Architect',
    year: '2025',
    description:
      'Interactive Figma prototype and structured inventory workflow designed for the College of Industrial Technology laboratories to track tools, borrowing status, and equipment accountability.',
    highlights: [
      'Structured tabular inventory view with clear borrow/return status indicators',
      'Designed role-aware views for lab custodians and student borrowers',
    ],
    tags: ['Figma', 'Information Architecture', 'Inventory System', 'UI Design'],
    placeholderMeta: {
      code: 'INVENTORY WORKFLOW PROTOTYPE',
      label: 'CIT Lab Equipment Tracking Screens',
      specs: [
        'Tool Checkout Logs',
        'Custodian Dashboard',
        'Live Figma Prototype Linked',
      ],
    },
    externalLinks: [
      { label: 'Interactive Figma Prototype', href: PROFILE.links.inventoryFigmaProto },
    ],
    note: 'Neutral placeholder shown — inspect interactive prototype via link',
  },
  {
    id: 'amplified-cit',
    file: 'amplified-cit.brand',
    title: 'Amplified CIT Organizations',
    subtitle: 'Student Organization Visual Identity & Digital Hub',
    tier: 'secondary',
    category: 'Editorial & Visual System Design',
    filterGroups: ['all', 'ui-ux'],
    role: 'Visual & UI Designer',
    year: '2025',
    description:
      'A cohesive visual direction and digital presentation concept unifying College of Industrial Technology student organizations with clearer event discovery and editorial hierarchy.',
    highlights: [
      'Unified typographic system and publication layout templates for campus orgs',
      'Clear hierarchy separating announcements, officer directories, and membership calls',
    ],
    tags: ['Visual Design', 'Brand System', 'Canva', 'Figma'],
    customVisual: 'amplified-cit',
    note: 'Neutral visual placeholder — final organization media pending',
  },
  {
    id: 'bulsu-redesign',
    file: 'bulsu-redesign.web',
    title: 'BulSU Website Redesign',
    subtitle: 'Academic Portal Information Architecture Concept',
    tier: 'secondary',
    category: 'Web Redesign & UX Restructuring',
    filterGroups: ['all', 'ui-ux'],
    role: 'UI/UX Designer',
    year: '2025',
    description:
      'A user-centered web redesign exploration for Bulacan State University focused on reducing navigation friction for prospective students, enrollees, and faculty.',
    highlights: [
      'Reorganized primary campus pathways into direct task-oriented entry points',
      'Editorial typography paired with high-contrast accessible navigation',
    ],
    tags: ['Web Design', 'UX Restructuring', 'Responsive Design', 'Figma'],
    placeholderMeta: {
      code: 'WEB REDESIGN CONCEPT',
      label: 'Bulacan State University Academic Portal',
      specs: [
        'Student Portal IA',
        'High-Contrast Navigation',
        'Responsive Wireframes',
      ],
    },
    note: 'Neutral placeholder shown — redesign screens pending export',
  },
  {
    id: 'login-registration-ui',
    file: 'auth-flow.ui',
    title: 'Login and Registration UI',
    subtitle: 'Accessible Authentication Flow & Validation Pattern',
    tier: 'secondary',
    category: 'UI Component & Interaction Study',
    filterGroups: ['all', 'ui-ux', 'systems'],
    role: 'UI Designer & Front-End Prototyper',
    year: '2025',
    description:
      'A focused authentication interface exploration emphasizing clear field validation, progressive disclosure between sign-in and account creation, and keyboard-first accessibility.',
    highlights: [
      'Inline field validation states with clear error recovery guidance',
      'Interactive mode switch between Sign In and Create Account views',
    ],
    tags: ['UI Design', 'Form UX', 'HTML/CSS', 'Accessibility'],
    customVisual: 'auth-ui',
    note: 'Interactive micro-preview embedded below',
  },
];

export interface CaseStudySectionBlock {
  id: string;
  label: string;
  heading: string;
  body: string | string[];
  bullets?: string[];
  placeholderNote?: string;
}

export interface CaseStudyData {
  id: 'citracker' | 'posture-vest';
  title: string;
  subtitle: string;
  discipline: string;
  timeline: string;
  roleSummary: string;
  heroImage?: string;
  heroAlt?: string;
  scopeBoundaryNote?: string;
  quickFacts: { label: string; value: string }[];
  sections: CaseStudySectionBlock[];
}

export const CASE_STUDIES: Record<'citracker' | 'posture-vest', CaseStudyData> = {
  citracker: {
    id: 'citracker',
    title: 'CiTracker',
    subtitle: 'Classroom Attendance and Performance Monitoring App',
    discipline: 'Mobile UI/UX · Full-Stack Development · Thesis Capstone',
    timeline: 'A.Y. 2025–2026',
    roleSummary:
      'UI/UX Designer, Front-End Developer, Basic Back-End Developer, Database Management, Testing, Documentation & Team Coordination',
    heroImage: PORTFOLIO_ASSETS.citrackerCover,
    heroAlt: 'CiTracker app screens: the sign-in page and the student home dashboard',
    quickFacts: [
      { label: 'Platform', value: 'Android Mobile Application' },
      { label: 'Core Mechanisms', value: 'QR Code & NFC Attendance' },
      { label: 'Institution', value: 'BulSU — College of Industrial Technology' },
      {
        label: 'Responsibilities',
        value: 'UI/UX · Front-End · Back-End · DB · QA · Docs · Coordination',
      },
    ],
    sections: [
      {
        id: 'overview',
        label: '01',
        heading: 'Overview',
        body: 'CiTracker is a thesis-driven Android application built to modernize classroom attendance logging and academic performance visibility. Instead of relying on fragmented paper roll calls and delayed grade updates, students and instructors operate inside one synchronized mobile workflow.',
      },
      {
        id: 'background',
        label: '02',
        heading: 'Background',
        body: 'In laboratory and lecture classes at the College of Industrial Technology, instructors routinely balance large class sections, equipment-heavy lab sessions, and manual attendance sheets. Students frequently lack timely visibility into how attendance, quizzes, and lab outputs affect their standing until late in the term.',
      },
      {
        id: 'problem',
        label: '03',
        heading: 'Problem Statement',
        body: 'Manual attendance verification consumes valuable class minutes and introduces transcription errors, while disconnected communication channels make it harder for students to raise grading or attendance concerns early.',
      },
      {
        id: 'objectives',
        label: '04',
        heading: 'Objectives',
        body: 'The project aimed to deliver a reliable, low-friction classroom tool:',
        bullets: [
          'Enable fast class onboarding and verifiable attendance check-ins via QR or NFC.',
          'Provide students with transparent, structured grade breakdowns across grading periods.',
          'Offer a formal in-app channel for submitting attendance or grade concerns.',
          'Maintain clean relational records linking students, classes, sessions, and assessments.',
        ],
      },
      {
        id: 'target-users',
        label: '05',
        heading: 'Target Users',
        body: 'Designed primarily for two complementary academic user groups within Bulacan State University:',
        bullets: [
          'College Students — joining enrolled classes, scanning QR/NFC check-ins, reviewing grade breakdowns, and filing concerns.',
          'Instructors / Faculty — managing class rosters, generating session check-ins, recording scores, and resolving student concerns.',
        ],
      },
      {
        id: 'my-role',
        label: '06',
        heading: 'My Role',
        body: 'I served across both design and technical delivery to bridge product usability with system reliability:',
        bullets: [
          'UI/UX Design: User flows, wireframes, mobile component layouts, and visual hierarchy.',
          'Front-End Development: Implementing sign-in, student dashboard, class joining, and grade breakdown screens.',
          'Back-End & Database Management: Structuring relational tables, data queries, and attendance/grade synchronization.',
          'Testing, Documentation & Coordination: Authoring thesis documentation, running feature verification tests, and coordinating deliverables across team members.',
        ],
      },
      {
        id: 'research',
        label: '07',
        heading: 'Research',
        body: 'Initial discovery focused on observing typical classroom check-in bottlenecks and reviewing how students currently track scores and file corrections with instructors.',
        placeholderNote:
          '[Placeholder — Insert finalized survey sample size & respondent breakdown from supplied thesis Chapter 3/4 before Phase 6.]',
      },
      {
        id: 'ui-ux-process',
        label: '08',
        heading: 'UI/UX Process',
        body: 'Design iterations moved from task-flow mapping and low-fidelity wireframes in Figma to high-contrast mobile screens optimized for quick one-handed scanning in brightly lit classrooms.',
        bullets: [
          'Prioritized immediate access to the active class card and QR/NFC check-in trigger on the home screen.',
          'Separated grade breakdown components clearly so students can see weighted contributions without visual clutter.',
        ],
      },
      {
        id: 'system-design',
        label: '09',
        heading: 'System Design',
        body: 'Architected around clear entity relationships linking user accounts (student and faculty roles), enrolled class sections, timestamped attendance logs (QR/NFC verified), gradebook entries, and concern tickets.',
      },
      {
        id: 'development',
        label: '10',
        heading: 'Development',
        body: 'Built as a mobile Android client paired with structured server/database operations so attendance scans and class updates reflect consistently across student and instructor views.',
      },
      {
        id: 'features',
        label: '11',
        heading: 'Key Features',
        body: 'Core capabilities delivered in the application prototype:',
        bullets: [
          'Class Join Workflow: Frictionless enrollment into course sections using class codes.',
          'QR & NFC Attendance: Dual check-in support accommodating devices with or without NFC hardware.',
          'Grade Breakdown View: Transparent per-category score tracking for students.',
          'Concern Submission: Structured form allowing students to flag attendance or grading discrepancies.',
        ],
      },
      {
        id: 'challenges',
        label: '12',
        heading: 'Challenges',
        body: 'Supporting consistent check-in behavior across varied student Android devices—especially devices lacking NFC hardware—required designing QR scanning as a first-class parallel pathway alongside NFC.',
      },
      {
        id: 'testing',
        label: '13',
        heading: 'Testing',
        body: 'Conducted functional validation across authentication, class joining, QR/NFC attendance capture, grade computation display, and concern submission flows.',
        placeholderNote:
          '[Placeholder — Add exact ISO/IEC 25010 or SUS evaluation scores once supplied from thesis testing tables.]',
      },
      {
        id: 'results',
        label: '14',
        heading: 'Results & Impact',
        body: 'Demonstrated a unified digital workflow replacing manual attendance tracking and scattered grade inquiries with a single auditable student-faculty interface.',
        placeholderNote:
          '[Placeholder — Final quantitative benchmark metrics pending official thesis defense documentation.]',
      },
      {
        id: 'gallery',
        label: '15',
        heading: 'Project Gallery',
        body: 'Featured mobile interface showcase highlighting the sign-in flow, QR attendance card, and student dashboard layout. Additional raw screen exports can be linked directly from the thesis repository.',
      },
    ],
  },
  'posture-vest': {
    id: 'posture-vest',
    title: 'Smart Posture-Assisting Vest',
    subtitle: 'Ergonomic Vest Design, Testing Methodology & User Evaluation',
    discipline: 'Wearable Product Design · Usability Testing · Evaluation',
    timeline: '2025',
    roleSummary:
      'Vest Form-Factor Design, Ergonomic Considerations, Testing Methodology, User Evaluation & Documentation',
    heroImage: undefined,
    heroAlt: 'Smart Posture-Assisting Vest ergonomic case study neutral placeholder',
    scopeBoundaryNote:
      'Role Scope Clarification: My responsibilities focused exclusively on ergonomic vest design, wearable structure, user testing methodology, and evaluation—not electrical components, circuit design, hardware engineering, electronics integration, or firmware development.',
    quickFacts: [
      { label: 'Focus Area', value: 'Ergonomic Wearable Garment & UX Evaluation' },
      { label: 'My Responsibility', value: 'Vest Design · Requirements · Testing · Evaluation' },
      { label: 'Excluded Scope', value: 'No Electronics / Circuit / Firmware Engineering' },
      { label: 'Primary Artifact', value: 'Structured Testing & Evaluation Study' },
    ],
    sections: [
      {
        id: 'overview',
        label: '01',
        heading: 'Project Overview',
        body: 'The Smart Posture-Assisting Vest project explores how a wearable garment can encourage healthier upper-back alignment during prolonged seated study or desk work without causing physical discomfort or social self-consciousness.',
      },
      {
        id: 'background',
        label: '02',
        heading: 'Background',
        body: 'Students and computer technology practitioners spend extended hours working at laptops and lab benches, often developing forward-shoulder slouching and upper-back fatigue. Existing rigid braces frequently feel clinical, restrictive, or uncomfortable for daily wear.',
      },
      {
        id: 'design-problem',
        label: '03',
        heading: 'Design Problem',
        body: 'How can a posture-assisting vest remain breathable, adjustable across varied body proportions, and unobtrusive enough for extended seated sessions while maintaining reliable structural positioning on the shoulders and spine?',
      },
      {
        id: 'objectives',
        label: '04',
        heading: 'Objectives',
        body: 'My design and evaluation goals centered on human factors and real-world wearability:',
        bullets: [
          'Define a lightweight vest silhouette compatible with everyday campus and studio attire.',
          'Establish adjustable strap and panel geometry to accommodate diverse torso sizes.',
          'Design a structured testing protocol to measure comfort, fit stability, and user perception.',
          'Synthesize evaluation findings into actionable next-iteration garment refinements.',
        ],
      },
      {
        id: 'design-requirements',
        label: '05',
        heading: 'Design Requirements',
        body: 'Key wearable requirements established prior to prototyping:',
        bullets: [
          'Breathable back and underarm zones to prevent heat buildup during indoor wear.',
          'Non-abrasive strap edges and balanced shoulder tension distribution.',
          'Quick donning and adjustment without requiring assistance from another person.',
        ],
      },
      {
        id: 'my-role',
        label: '06',
        heading: 'My Role',
        body: 'Within the collaborative team, I led the human-centered garment design and empirical evaluation workstreams:',
        bullets: [
          'Vest Design Process: Pattern silhouette planning, strap routing, and wearability sketches.',
          'Design Considerations: Comfort, breathability, adjustability, and aesthetic restraint.',
          'Testing & Evaluation: Structuring test trials, observing wearer posture behavior, collecting subjective comfort ratings, and compiling improvement recommendations.',
          'Scope Boundary: Hardware electronics, circuit layout, sensor wiring, and firmware programming were handled separately and are not claimed as my responsibilities.',
        ],
      },
      {
        id: 'vest-design-process',
        label: '07',
        heading: 'Vest Design Process',
        body: 'Iterated from anatomical posture reference mapping to physical vest pattern drafts, refining shoulder-anchor curves and side-tension straps so the vest stays seated when the wearer reaches forward at a desk.',
      },
      {
        id: 'design-considerations',
        label: '08',
        heading: 'Design Considerations',
        body: 'Balanced structural cueing against unrestricted arm mobility. Overly stiff back panels improved alignment initially but reduced user willingness to wear the vest beyond short intervals.',
      },
      {
        id: 'testing-methodology',
        label: '09',
        heading: 'Testing Methodology',
        body: 'Participants completed timed seated desk-work tasks while wearing the vest prototype, followed by structured observation checklists and post-session comfort/fit questionnaires.',
        bullets: [
          'Fit & Adjustability Check: Time to put on and adjust straps independently.',
          'Seated Mobility Trial: Typing, note-taking, and reaching tasks to check strap shifting.',
          'Post-Trial Evaluation: Structured rating of shoulder pressure, breathability, and posture awareness.',
        ],
      },
      {
        id: 'testing-results',
        label: '10',
        heading: 'Testing Results',
        body: 'Qualitative observation showed that dual-anchor shoulder routing minimized upward collar riding during seated typing, while users highlighted strap-edge softness as the primary factor governing multi-hour comfort.',
        placeholderNote:
          '[Placeholder — Insert exact participant count (n) and tabulated evaluation averages once supplied from the project test log.]',
      },
      {
        id: 'evaluation',
        label: '11',
        heading: 'Evaluation',
        body: 'Evaluating the prototype against the original wearability criteria confirmed strong baseline posture awareness and easy independent fastening, while pinpointing localized strap friction under tighter tension settings.',
      },
      {
        id: 'challenges',
        label: '12',
        heading: 'Challenges',
        body: 'Accommodating wide variance in shoulder width and torso length using a single prototype pattern without introducing bulky buckle hardware.',
      },
      {
        id: 'improvements',
        label: '13',
        heading: 'Recommended Improvements',
        body: 'Based on evaluation findings, next-iteration priorities include:',
        bullets: [
          'Adding padded microfiber binding along high-contact underarm strap edges.',
          'Expanding micro-adjustment range at the lower rib anchor.',
          'Offering modular sizing tiers (S/M and L/XL base patterns).',
        ],
      },
      {
        id: 'lessons-learned',
        label: '14',
        heading: 'Lessons Learned',
        body: 'Ergonomic UX extends far beyond screens: physical tolerance, ease of adjustment, and honest user testing under realistic task conditions determine whether a supportive product actually gets worn.',
      },
      {
        id: 'gallery',
        label: '15',
        heading: 'Project Gallery',
        body: 'Studio prototype documentation highlighting rear ergonomic strap geometry and breathable mesh paneling.',
      },
    ],
  },
};

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  category: string;
  credentialId: string;
  issueDate: string;
  verifyUrl?: string;
  summary: string;
  isPlaceholderAsset?: boolean;
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'sololearn-cpp',
    title: 'Introduction to C++',
    issuer: 'Sololearn',
    category: 'Programming Foundations',
    credentialId: 'CC-IFWLSTNZ',
    issueDate: 'Verified Credential',
    verifyUrl: 'https://www.sololearn.com/certificates/CC-IFWLSTNZ',
    summary:
      'Covers core C++ syntax, control flow, functions, arrays, pointers, and structured problem-solving fundamentals.',
  },
  {
    id: 'sololearn-sql-intro',
    title: 'Introduction to SQL',
    issuer: 'Sololearn',
    category: 'Database Management',
    credentialId: 'lsql-cert-E7423B-11-2025',
    issueDate: 'November 2025',
    verifyUrl:
      'https://bulsumain.sharepoint.com/sites/CT3023CG11stSemS.Y.2025-2026/Student%20Work/Working%20files/Andrei%20M.%20Acosta/FINAL%20PROJECT/lsql-cert-E7423B-11-2025.pdf',
    summary:
      'Relational database querying, filtering, sorting, aggregation, and foundational table operations.',
  },
  {
    id: 'sololearn-sql-intermediate',
    title: 'SQL Intermediate',
    issuer: 'Sololearn',
    category: 'Relational Queries & Joins',
    credentialId: '[Placeholder — Credential ID pending upload]',
    issueDate: '[Placeholder — Issue date pending]',
    summary:
      'Multi-table joins, subqueries, constraints, set operations, and structured data manipulation for multi-entity applications.',
    isPlaceholderAsset: true,
  },
];
