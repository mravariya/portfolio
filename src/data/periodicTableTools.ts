/**
 * Periodic Table of Educational Tools (PTTT)
 * A free, interdisciplinary tool directory for IB and Cambridge educators.
 *
 * Core organizing principle: Strictly the 5 IB Approaches to Learning (ATL) categories:
 * 1. Communication Skills (Co)
 * 2. Social Skills (So)
 * 3. Self-Management Skills (Sm)
 * 4. Research Skills (Re)
 * 5. Thinking Skills (Th)
 *
 * Exactly 118 elemental tools matching the IUPAC Periodic Table layout (Periods 1 to 7 + Lanthanoids & Actinoids).
 */

export type ATLGroup = 'Communication' | 'Social' | 'Self-Management' | 'Research' | 'Thinking';

export type AccessModel = 'OPEN' | 'FREE' | 'EDU' | 'FREEMIUM';

export type CurriculumLevel = 'Lower Sec' | 'MYP' | 'IGCSE' | 'DP' | 'A Level';

export type SubjectArea = 'Computing' | 'ICT' | 'IT' | 'Computer Science' | 'Design Technology';

export interface ClassroomActivities {
  beginner: {
    level: string;
    title: string;
    activity: string;
  };
  intermediate: {
    level: string;
    title: string;
    activity: string;
  };
  advanced: {
    level: string;
    title: string;
    activity: string;
  };
}

export interface SyllabusConnection {
  curriculum: string;
  code: string;
  topic: string;
}

export interface ToolEntry {
  id: string; // e.g. 'CO-01'
  atomicNumber: number; // 1 to 118
  period: number; // Period (Row 1 to 9)
  group: number; // Group (Column 1 to 18)
  symbol: string; // e.g. 'Cv', 'Py', 'Gh'
  name: string;
  officialUrl: string;
  primaryATL: ATLGroup;
  secondaryATL: ATLGroup[];
  skillClusters: string[];
  toolTypes: string[];
  subjects: SubjectArea[];
  ibProgrammes: string[];
  cambridgeLevels: string[];
  recommendedAgeRange: string;
  difficulty: 'Introductory' | 'Intermediate' | 'Advanced';
  accessModel: AccessModel;
  freeTierLimitations: string;
  browserBased: boolean;
  installationRequired: boolean;
  offlineSuitable: boolean;
  collaborationFeatures: string;
  privacySafeguarding: string;
  oneLinePurpose: string;
  description: string;
  atlJustification: string;
  classroomActivities: ClassroomActivities;
  courseworkProjectIdea: string;
  syllabusConnections: SyllabusConnection[];
  alternatives: string[];
}

export const ATL_GROUPS_META: Record<ATLGroup, {
  code: string;
  name: string;
  colorFamily: string;
  accentHex: string;
  bgRgba: string;
  borderHex: string;
  tagline: string;
  description: string;
}> = {
  Communication: {
    code: 'Co',
    name: 'Communication Skills',
    colorFamily: 'rose',
    accentHex: '#f43f5e',
    bgRgba: 'rgba(244, 63, 94, 0.12)',
    borderHex: '#f43f5e',
    tagline: 'Technical Articulation, Visual Storytelling & Digital Publishing',
    description: 'Tools that empower students to express, present, explain, document, and publish computational systems and creative ideas clearly.'
  },
  Social: {
    code: 'So',
    name: 'Social Skills',
    colorFamily: 'emerald',
    accentHex: '#10b981',
    bgRgba: 'rgba(16, 185, 129, 0.12)',
    borderHex: '#10b981',
    tagline: 'Collaborative Problem-Solving, Peer Review & Empathetic Making',
    description: 'Tools that cultivate shared responsibility, Driver-Navigator pair programming, respectful peer critique, and consensus building.'
  },
  'Self-Management': {
    code: 'Sm',
    name: 'Self-Management Skills',
    colorFamily: 'amber',
    accentHex: '#f59e0b',
    bgRgba: 'rgba(245, 158, 11, 0.12)',
    borderHex: '#f59e0b',
    tagline: 'Project Organization, Milestone Tracking & Affective Resilience',
    description: 'Tools that scaffold personal knowledge vaults, sprint backlogs, time-tracking, and emotional stamina when debugging complex problems.'
  },
  Research: {
    code: 'Re',
    name: 'Research Skills',
    colorFamily: 'purple',
    accentHex: '#8b5cf6',
    bgRgba: 'rgba(139, 92, 246, 0.12)',
    borderHex: '#8b5cf6',
    tagline: 'Information Literacy, Academic Integrity & Data Exploration',
    description: 'Tools for collecting, cleaning, evaluating, citing, and interrogating empirical datasets, literature, and generative AI outputs.'
  },
  Thinking: {
    code: 'Th',
    name: 'Thinking Skills',
    colorFamily: 'blue',
    accentHex: '#3b82f6',
    bgRgba: 'rgba(59, 130, 246, 0.12)',
    borderHex: '#3b82f6',
    tagline: 'Computational Abstraction, Algorithmic Logic & Design Prototyping',
    description: 'Tools that build critical reasoning, algorithmic trace modeling, physical computing simulation, 3D parametric CAD, and transfer of learning.'
  }
};

export const PERIODIC_TABLE_TOOLS: ToolEntry[] = [
  {
    "id": "CO-01",
    "atomicNumber": 1,
    "symbol": "Cv",
    "name": "Canva for Education",
    "officialUrl": "https://www.canva.com/education/",
    "primaryATL": "Communication",
    "secondaryATL": [
      "Social",
      "Thinking"
    ],
    "skillClusters": [
      "Visual Storytelling",
      "Infographic Design",
      "Digital Publishing"
    ],
    "toolTypes": [
      "Graphic Design",
      "Slide Deck",
      "Poster Builder"
    ],
    "subjects": [
      "Computing",
      "ICT",
      "Design Technology"
    ],
    "ibProgrammes": [
      "MYP",
      "DP",
      "CP"
    ],
    "cambridgeLevels": [
      "Lower Sec",
      "IGCSE"
    ],
    "recommendedAgeRange": "10\u201318",
    "difficulty": "Introductory",
    "accessModel": "EDU",
    "freeTierLimitations": "Free 100% Pro-equivalent access for verified K-12 teachers and their enrolled students via teacher invitation link.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": false,
    "collaborationFeatures": "Real-time multi-student canvas editing, teacher assignment distribution, inline comments, presentation live links.",
    "privacySafeguarding": "COPPA & FERPA certified. Education accounts restrict external sharing and require teacher-managed classroom domains.",
    "oneLinePurpose": "Rapid synthesis of technical research into publication-grade posters, system diagrams, and student portfolio slide decks.",
    "description": "A versatile visual layout suite offering responsive design canvases, rich icon libraries, and collaborative slide authoring for students across primary and secondary years.",
    "atlJustification": "Develops student capacity to translate complex computational and socio-technical findings into clear, audience-tailored visual narratives without cognitive overload.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1\u20132",
        "title": "Cybersecurity Awareness Infographic",
        "activity": "Students design a two-page infographic illustrating phishing vectors, password hygiene, and 2FA protocols for their school community."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3\u20134",
        "title": "Cambridge ICT Document Production & Brand Guide",
        "activity": "Students produce an authentic corporate identity package adhering to strict typographic hierarchy, corporate color palettes, and margin specifications."
      },
      "advanced": {
        "level": "IB DP / Cambridge A Level",
        "title": "Design Technology Portfolio Exhibition",
        "activity": "Students compile their Criterion A\u2013D design portfolio spreads with annotated user journey maps, ergonomics sketches, and client test results."
      }
    },
    "courseworkProjectIdea": "Produce a comprehensive public education campaign for Cambridge 0417 ICT Unit 8 on the societal impacts of biometric surveillance.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge IGCSE ICT",
        "code": "0417",
        "topic": "Section 17: Document Production & Layout Formatting"
      },
      {
        "curriculum": "IB MYP Design",
        "code": "Criteria B & D",
        "topic": "Developing Ideas & Communicating Design Solutions"
      },
      {
        "curriculum": "Cambridge Lower Sec",
        "code": "0860",
        "topic": "Digital Literacy & Effective Communication"
      }
    ],
    "alternatives": [
      "Google Slides",
      "LibreOffice Impress",
      "Penpot Presentation"
    ],
    "period": 1,
    "group": 1
  },
  {
    "id": "TH-01",
    "atomicNumber": 2,
    "symbol": "Sc",
    "name": "Scratch 3.0",
    "officialUrl": "https://scratch.mit.edu",
    "primaryATL": "Thinking",
    "secondaryATL": [
      "Communication",
      "Social"
    ],
    "skillClusters": [
      "Block-Based Abstraction",
      "Event-Driven Architecture",
      "Algorithmic Decomposition"
    ],
    "toolTypes": [
      "Visual Programming Studio",
      "Creative Computing",
      "Open Source"
    ],
    "subjects": [
      "Computing",
      "Computer Science"
    ],
    "ibProgrammes": [
      "MYP"
    ],
    "cambridgeLevels": [
      "Lower Sec",
      "IGCSE"
    ],
    "recommendedAgeRange": "8\u201314",
    "difficulty": "Introductory",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free and open-source (GPLv2/MIT). Zero subscriptions, zero ads, browser-based and downloadable offline desktop app.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": true,
    "collaborationFeatures": "Scratch Studio project galleries, project remixing culture with automated creative attribution lineage.",
    "privacySafeguarding": "MIT Lifelong Kindergarten non-profit. Teacher accounts manage student classrooms with private student credentials and moderation.",
    "oneLinePurpose": "MIT block-based studio eliminating syntax friction to build foundational mastery of sequencing, selection, iteration, and variables.",
    "description": "The world's leading visual programming environment where learners snap together color-coded blocks to create interactive games, animations, and simulations.",
    "atlJustification": "Isolates pure algorithmic thinking from syntax errors: students develop mental models of variables, loops, conditional branches, and event concurrency.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1\u20132",
        "title": "Maze Runner Algorithmic Navigation",
        "activity": "Students code sprite movement with keyboard event listeners, collision detection against colored walls, and victory state loops."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3\u20134",
        "title": "Simulating a Physical Pendulum with Trigonometry",
        "activity": "Students use variable arithmetic, gravity vectors, and sine/cosine blocks to simulate realistic harmonic pendulum motion."
      },
      "advanced": {
        "level": "IB DP / Cambridge A Level",
        "title": "Custom Block \"My Blocks\" Procedure Abstraction",
        "activity": "Students build recursive fractal tree generators using custom procedures with parameter inputs, modeling procedural decomposition."
      }
    },
    "courseworkProjectIdea": "Build an interactive educational game that teaches elementary students the principles of sorting algorithms using visual sprites.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge Lower Sec Computing",
        "code": "0860",
        "topic": "Computational Thinking, Sequencing & Control Structures"
      },
      {
        "curriculum": "Cambridge IGCSE CS",
        "code": "0478",
        "topic": "Section 2.2: Algorithm Design & Problem Solving"
      },
      {
        "curriculum": "IB MYP Design: Digital",
        "code": "Criterion B & C",
        "topic": "Developing & Creating Algorithmic Digital Solutions"
      }
    ],
    "alternatives": [
      "MakeCode",
      "Python IDLE",
      "Thonny IDE"
    ],
    "period": 1,
    "group": 18
  },
  {
    "id": "CO-02",
    "atomicNumber": 3,
    "symbol": "Gs",
    "name": "Google Slides",
    "officialUrl": "https://slides.google.com",
    "primaryATL": "Communication",
    "secondaryATL": [
      "Social",
      "Self-Management"
    ],
    "skillClusters": [
      "Interactive Presentations",
      "Peer Critique Decks",
      "Non-linear Storytelling"
    ],
    "toolTypes": [
      "Presentation",
      "Cloud Suite",
      "Hyperlinked Prototypes"
    ],
    "subjects": [
      "Computing",
      "ICT",
      "IT",
      "Computer Science"
    ],
    "ibProgrammes": [
      "MYP",
      "DP",
      "CP"
    ],
    "cambridgeLevels": [
      "Lower Sec",
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "9\u201319",
    "difficulty": "Introductory",
    "accessModel": "FREE",
    "freeTierLimitations": "Completely free with standard Google Workspace or personal Google account. 15GB shared cloud storage.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": true,
    "collaborationFeatures": "Synchronous multi-user co-authoring, version history audit logs, threaded comments, speaker notes, and presentation mode.",
    "privacySafeguarding": "FERPA/GDPR compliant under school Google Workspace for Education domain with administrator-enforced sharing restrictions.",
    "oneLinePurpose": "Lightweight, friction-free collaborative presentations, interactive wireframe click-throughs, and peer review decks.",
    "description": "The ubiquitous cloud-based presentation tool supporting hyperlinked branching logic, embedded media, and live collaborative editing.",
    "atlJustification": "Scaffolds clear oral communication and structured visual sequencing; students learn to structure technical arguments with concise slide layouts.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1\u20132",
        "title": "Interactive \"Choose Your Own Adventure\" Algorithm",
        "activity": "Students create a branched presentation using linked buttons to simulate an IF-THEN-ELSE decision tree algorithm."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3\u20134",
        "title": "Cambridge ICT Presentation Master Slides & Transitions",
        "activity": "Students configure slide masters, custom layout footers, automated transition timing, and speaker notes to meet past-paper scenario criteria."
      },
      "advanced": {
        "level": "IB DP / Cambridge A Level",
        "title": "Technical Viva-Voce Defense Deck",
        "activity": "Students present a 5-minute technical defense of their IB DP Computer Science Criterion C software architecture to peer evaluators."
      }
    },
    "courseworkProjectIdea": "Build a clickable low-fidelity app prototype demonstrating user flows for an IB MYP Design client before writing native code.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge IGCSE ICT",
        "code": "0417",
        "topic": "Section 20: Data Manipulation & Presentations"
      },
      {
        "curriculum": "IB DP Computer Science",
        "code": "Criterion D",
        "topic": "Functionality & Client Demonstration"
      }
    ],
    "alternatives": [
      "LibreOffice Impress",
      "Marp",
      "Reveal.js"
    ],
    "period": 2,
    "group": 1
  },
  {
    "id": "CO-03",
    "atomicNumber": 4,
    "symbol": "Li",
    "name": "LibreOffice Impress",
    "officialUrl": "https://www.libreoffice.org",
    "primaryATL": "Communication",
    "secondaryATL": [
      "Self-Management"
    ],
    "skillClusters": [
      "Open Standards Document Production",
      "Offline Presentation",
      "Data Sovereignty"
    ],
    "toolTypes": [
      "Desktop Application",
      "Office Suite",
      "Open Source"
    ],
    "subjects": [
      "Computing",
      "ICT"
    ],
    "ibProgrammes": [
      "MYP",
      "DP"
    ],
    "cambridgeLevels": [
      "Lower Sec",
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "11\u201319",
    "difficulty": "Intermediate",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free and open-source software (LGPLv3). Zero paywalls, zero subscriptions, unlimited installations.",
    "browserBased": false,
    "installationRequired": true,
    "offlineSuitable": true,
    "collaborationFeatures": "Local file-based collaboration; track changes and revision annotations via OpenDocument Presentation (ODP) files.",
    "privacySafeguarding": "Zero telemetry, zero user tracking, operates entirely on local disk without internet connectivity or student account creation.",
    "oneLinePurpose": "Privacy-first, open-standard presentation authoring adhering strictly to Cambridge offline practical examination standards.",
    "description": "An enterprise-grade open-source presentation suite providing complete local control over slide layout, vector shapes, animations, and export formats.",
    "atlJustification": "Cultivates student autonomy over open standards (ODF vs proprietary formats) and fosters presentation craft in privacy-constrained environments.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1\u20132",
        "title": "Local Hardware Anatomy Presentation",
        "activity": "Students build an offline presentation detailing CPU, RAM, and Secondary Storage components using vector callout diagrams."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3\u20134",
        "title": "Cambridge ICT Offline Practical Mock Examination",
        "activity": "Students execute Cambridge 0417 Paper 2 presentation tasks entirely in an offline lab environment with local media imports."
      },
      "advanced": {
        "level": "IB DP / Cambridge A Level",
        "title": "Open Source Software Advocacy Paper & Deck",
        "activity": "Students present an economic analysis comparing proprietary vendor lock-in against open-source infrastructure in education."
      }
    },
    "courseworkProjectIdea": "Design a standardized Cambridge exam template for regional test centers operating under air-gapped laboratory conditions.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge IGCSE ICT",
        "code": "0417",
        "topic": "Paper 2: Practical Presentation Authoring"
      },
      {
        "curriculum": "Cambridge AS/A Level IT",
        "code": "9626",
        "topic": "Section 1.1: Hardware & Software Licensing"
      }
    ],
    "alternatives": [
      "Google Slides",
      "Canva for Education",
      "Marp"
    ],
    "period": 2,
    "group": 2
  },
  {
    "id": "SO-01",
    "atomicNumber": 5,
    "symbol": "Fj",
    "name": "FigJam for Education",
    "officialUrl": "https://www.figma.com/education/",
    "primaryATL": "Social",
    "secondaryATL": [
      "Thinking",
      "Communication"
    ],
    "skillClusters": [
      "Collaborative Brainstorming",
      "Design Sprints",
      "Empathy Mapping"
    ],
    "toolTypes": [
      "Collaborative Whiteboard",
      "Design Thinking Canvas",
      "Cloud App"
    ],
    "subjects": [
      "Computing",
      "ICT",
      "Design Technology"
    ],
    "ibProgrammes": [
      "MYP",
      "DP",
      "CP"
    ],
    "cambridgeLevels": [
      "Lower Sec",
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "11\u201319",
    "difficulty": "Introductory",
    "accessModel": "EDU",
    "freeTierLimitations": "Free 100% Education plan for verified teachers and students with unlimited boards and full team permissions.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": false,
    "collaborationFeatures": "Real-time multi-cursor collaboration, audio huddles, sticky notes, dot-voting, widget timers, and emote stamps.",
    "privacySafeguarding": "COPPA/FERPA certified under school domains; teacher manages team workspace and restricts external sharing.",
    "oneLinePurpose": "Interactive whiteboard for team ideation, design sprint empathy synthesis, and structured agile retrospectives.",
    "description": "A playful yet rigorous collaborative canvas designed for team problem-solving, empathy maps, affinity grouping, and democratic voting.",
    "atlJustification": "Scaffolds active listening, collaborative ideation, constructive peer feedback, and consensus-building in design sprints.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1\u20132",
        "title": "Team Empathy Map for School Waste Reduction",
        "activity": "Student teams conduct interviews and cluster sticky notes into Says, Thinks, Does, and Feels quadrants."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3\u20134",
        "title": "Agile Sprint Retrospective (Rose, Thorn, Bud)",
        "activity": "Coding pairs review their robotics sprint, voting on successful algorithms (roses), blockers (thorns), and future ideas (buds)."
      },
      "advanced": {
        "level": "IB DP / Cambridge A Level",
        "title": "Design Technology User Journey Mapping",
        "activity": "Teams map every touchpoint of an elderly citizen using an assistive medication dispenser, identifying pain points."
      }
    },
    "courseworkProjectIdea": "Facilitate a full 5-stage Design Thinking sprint for an IB MYP Criterion A inquiry into community accessibility.",
    "syllabusConnections": [
      {
        "curriculum": "IB MYP Design",
        "code": "Criterion A",
        "topic": "Inquiring & Analysing User Needs"
      },
      {
        "curriculum": "IB DP Design Technology",
        "code": "Topic 1",
        "topic": "Human-Centred Design (HCD) & User Research"
      }
    ],
    "alternatives": [
      "CryptPad",
      "Excalidraw",
      "Miro for Education"
    ],
    "period": 2,
    "group": 13
  },
  {
    "id": "SO-02",
    "atomicNumber": 6,
    "symbol": "Gh",
    "name": "GitHub Classroom",
    "officialUrl": "https://classroom.github.com",
    "primaryATL": "Social",
    "secondaryATL": [
      "Self-Management",
      "Thinking"
    ],
    "skillClusters": [
      "Version Control Collaboration",
      "Pull Request Peer Review",
      "Automated CI Testing"
    ],
    "toolTypes": [
      "Git Platform",
      "LMS Integration",
      "Developer Tools"
    ],
    "subjects": [
      "Computer Science"
    ],
    "ibProgrammes": [
      "MYP",
      "DP",
      "CP"
    ],
    "cambridgeLevels": [
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "13\u201319",
    "difficulty": "Advanced",
    "accessModel": "EDU",
    "freeTierLimitations": "Free GitHub Global Campus for schools with unlimited private repositories, GitHub Actions minutes, and Codespaces.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": false,
    "collaborationFeatures": "Git branching, pull request code review discussions, line-by-line annotations, automated test suite feedback.",
    "privacySafeguarding": "FERPA compliant; student repositories are hosted inside teacher-controlled school organizations with strict privacy controls.",
    "oneLinePurpose": "Automated Git repository distribution, pair-programming branch workflows, and structured pull-request code reviews.",
    "description": "An educational platform built on Git that distributes starter code to students, runs automated unit tests on commits, and teaches professional pull request culture.",
    "atlJustification": "Cultivates authentic software engineering collaboration: respectful code critiques, shared code ownership, and resolving merge conflicts constructively.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1\u20132",
        "title": "First Git Commit & Branching Relay",
        "activity": "Student pairs clone a repository, edit a cooperative story on separate Git branches, and merge their contributions."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3\u20134",
        "title": "Peer Code Review via GitHub Pull Requests",
        "activity": "Students submit a Cambridge 0478 Python solution as a pull request; partners review code for readability and edge cases."
      },
      "advanced": {
        "level": "IB DP / Cambridge A Level",
        "title": "CI/CD Automated Test-Driven Development (TDD)",
        "activity": "Student teams write unit tests in GitHub Actions that validate recursive sorting routines before merging into `main`."
      }
    },
    "courseworkProjectIdea": "Manage a 4-month collaborative software development lifecycle for an IB DP Computer Science Criterion C group project.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge AS/A Level CS",
        "code": "9618",
        "topic": "Section 4.1: Software Development Life Cycle & Code Quality"
      },
      {
        "curriculum": "IB DP Computer Science",
        "code": "Criterion C",
        "topic": "Development of Solution & Version Management"
      }
    ],
    "alternatives": [
      "GitLab CE",
      "CryptPad",
      "Replit Teams"
    ],
    "period": 2,
    "group": 14
  },
  {
    "id": "SO-03",
    "atomicNumber": 7,
    "symbol": "Pd",
    "name": "Padlet",
    "officialUrl": "https://padlet.com",
    "primaryATL": "Social",
    "secondaryATL": [
      "Communication"
    ],
    "skillClusters": [
      "Classroom Gallery Walks",
      "Anonymous Inquiry Parking Lot",
      "Collective Resource Sharing"
    ],
    "toolTypes": [
      "Digital Bulletin Board",
      "Curation Canvas",
      "Cloud App"
    ],
    "subjects": [
      "Computing",
      "ICT",
      "IT",
      "Design Technology"
    ],
    "ibProgrammes": [
      "MYP",
      "DP",
      "CP"
    ],
    "cambridgeLevels": [
      "Lower Sec",
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "8\u201319",
    "difficulty": "Introductory",
    "accessModel": "FREEMIUM",
    "freeTierLimitations": "Free tier allows up to 3 active padlets with unlimited student posts. Older padlets can be archived and unarchived.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": false,
    "collaborationFeatures": "Real-time student card posting, multimedia file attachments, peer upvoting, teacher comment moderation.",
    "privacySafeguarding": "Teacher can enforce post-moderation, anonymous posting, and password protection to shield student identities.",
    "oneLinePurpose": "Collaborative digital bulletin board for anonymous question parking lots, classroom gallery walks, and peer feedback.",
    "description": "A visual corkboard allowing students to pin notes, code snippets, videos, links, and sketches, with customizable layouts (wall, stream, grid, map).",
    "atlJustification": "Lowers affective filters for introverted learners, democratizing whole-class contribution and fostering a culture of peer appreciation.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1\u20132",
        "title": "\"See \u2022 Think \u2022 Wonder\" Tech Artifact Gallery",
        "activity": "Students post photos of archaic computing devices (floppy disks, punch cards) and annotate their initial curiosities."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3\u20134",
        "title": "Robotics Design Gallery Walk & Peer Feedback",
        "activity": "Teams post photos of their LEGO/VEX chassis; peers leave constructive two-stars-and-a-wish feedback notes."
      },
      "advanced": {
        "level": "IB DP / Cambridge A Level",
        "title": "Ethical Dilemma Socratic Parking Lot",
        "activity": "Students post arguments addressing autonomous vehicle triage algorithms, voting and debating ethical perspectives asynchronously."
      }
    },
    "courseworkProjectIdea": "Curate a cohort-wide showcase board of final Cambridge IGCSE 0478 pre-release scenario solutions and user test logs.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge IGCSE CS",
        "code": "0478",
        "topic": "Section 1.5: Ethics, Ownership & Environmental Impact"
      },
      {
        "curriculum": "IB MYP Design",
        "code": "Criterion D",
        "topic": "Evaluating the Impact of Design Solutions"
      }
    ],
    "alternatives": [
      "FigJam",
      "CryptPad",
      "Google Docs"
    ],
    "period": 2,
    "group": 15
  },
  {
    "atomicNumber": 8,
    "period": 2,
    "group": 16,
    "symbol": "Dw",
    "name": "Datawrapper",
    "officialUrl": "https://www.datawrapper.de/",
    "primaryATL": "Research",
    "secondaryATL": [
      "Communication"
    ],
    "skillClusters": [
      "Data Visualization",
      "Responsive Charts",
      "Statistical Cartography"
    ],
    "toolTypes": [
      "Chart Builder",
      "Map Maker",
      "Data Presentation"
    ],
    "subjects": [
      "ICT",
      "IT",
      "Computing"
    ],
    "ibProgrammes": [
      "MYP",
      "DP"
    ],
    "cambridgeLevels": [
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "12-19",
    "difficulty": "Introductory",
    "accessModel": "FREE",
    "freeTierLimitations": "Free tier allows unlimited chart and map creation and exports with zero watermarks.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": false,
    "collaborationFeatures": "Shareable interactive embeds, responsive iframe code generation, public web publishing.",
    "privacySafeguarding": "GDPR compliant European hosting. No personal student data collected for basic charts.",
    "oneLinePurpose": "Clean, accessible data visualization engine for turning tabular datasets into interactive charts and maps.",
    "description": "An intuitive web-based visualization tool specifically designed for journalism and education, creating embeddable charts without coding.",
    "atlJustification": "Empowers students to formulate honest graphical arguments from raw data, understanding scale distortion and axes choices.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1-2",
        "title": "Carbon Footprint Bar Chart",
        "activity": "Students import a CSV of country emissions and configure formatted bar charts with descriptive annotations."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3-4",
        "title": "Cambridge ICT Data Presentation Exam Task",
        "activity": "Students convert spreadsheet summary tables into dual-axis line charts illustrating internet penetration trends."
      },
      "advanced": {
        "level": "IB DP / Cambridge A Level",
        "title": "Interactive Demographic Chloropleth Map",
        "activity": "Students bind geographic boundary GeoJSON with regional socio-economic metrics for an internal assessment report."
      }
    },
    "courseworkProjectIdea": "Build an interactive data infographic dashboard analyzing municipal public transport ridership trends.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge IGCSE ICT",
        "code": "0417",
        "topic": "Section 20: Data Analysis & Graphing"
      },
      {
        "curriculum": "IB DP ITGS / Digital Society",
        "code": "Strand 2",
        "topic": "Data Representation & Media Ethics"
      }
    ],
    "alternatives": [
      "RAWGraphs",
      "Flourish Data",
      "Google Sheets"
    ],
    "id": "RE-01"
  },
  {
    "id": "TH-02",
    "atomicNumber": 9,
    "symbol": "Mc",
    "name": "Microsoft MakeCode",
    "officialUrl": "https://makecode.microbit.org",
    "primaryATL": "Thinking",
    "secondaryATL": [
      "Communication"
    ],
    "skillClusters": [
      "Dual Block/Text Translation",
      "Physical Computing Simulation",
      "Hardware Event Loops"
    ],
    "toolTypes": [
      "Block & Python IDE",
      "Hardware Simulator",
      "Open Source"
    ],
    "subjects": [
      "Computing",
      "Computer Science",
      "Design Technology"
    ],
    "ibProgrammes": [
      "MYP",
      "CP"
    ],
    "cambridgeLevels": [
      "Lower Sec",
      "IGCSE"
    ],
    "recommendedAgeRange": "9\u201315",
    "difficulty": "Introductory",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free and open-source (MIT). Zero accounts required, includes full interactive virtual micro:bit simulator in the browser.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": true,
    "collaborationFeatures": "Share projects via one-click encrypted snapshot URLs; export compiled `.hex` files to physical microcontrollers.",
    "privacySafeguarding": "Zero student personal data collected; projects save to browser localStorage or local disk without cloud profile requirements.",
    "oneLinePurpose": "Dual block/JavaScript/Python IDE with real-time interactive microcontroller hardware simulator for physical computing.",
    "description": "A visual programming studio that features an interactive virtual BBC micro:bit on screen, allowing seamless toggling between Block code, JavaScript, and Python.",
    "atlJustification": "Scaffolds transfer of learning: students observe the direct 1:1 translation between visual block logic and textual syntax in real time.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1\u20132",
        "title": "Virtual Step Counter & Accelerometer Logger",
        "activity": "Students program the virtual accelerometer to increment a variable on shake, displaying current steps on the 5x5 LED matrix."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3\u20134",
        "title": "Micro:bit Radio Mesh Network Chat",
        "activity": "Students use MakeCode radio blocks to program packet transmission between simulated devices, demonstrating wireless broadcast."
      },
      "advanced": {
        "level": "IB DP / Cambridge A Level",
        "title": "Toggling from Blocks to Text Python/JS",
        "activity": "Students write a block program, switch to textual Python, refactor the code into functions, and inspect the underlying compiled logic."
      }
    },
    "courseworkProjectIdea": "Engineer an automated plant-watering IoT system using simulated soil moisture sensors and servo motor pins.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge Lower Sec Computing",
        "code": "0860",
        "topic": "Physical Computing, Sensors & Actuators"
      },
      {
        "curriculum": "Cambridge IGCSE CS",
        "code": "0478",
        "topic": "Section 1.3.4: Sensors & Automated Control Systems"
      },
      {
        "curriculum": "IB MYP Design",
        "code": "Criterion C",
        "topic": "Prototyping Interactive Physical Computing Systems"
      }
    ],
    "alternatives": [
      "Scratch 3.0",
      "Tinkercad Circuits",
      "Thonny IDE"
    ],
    "period": 2,
    "group": 17
  },
  {
    "id": "TH-03",
    "atomicNumber": 10,
    "symbol": "Py",
    "name": "Python IDLE & CPython",
    "officialUrl": "https://www.python.org",
    "primaryATL": "Thinking",
    "secondaryATL": [
      "Self-Management",
      "Communication"
    ],
    "skillClusters": [
      "Textual Programming",
      "Data Structures & OOP",
      "Algorithmic Complexity"
    ],
    "toolTypes": [
      "Programming Language",
      "Interactive REPL",
      "Open Source"
    ],
    "subjects": [
      "Computer Science"
    ],
    "ibProgrammes": [
      "MYP",
      "DP",
      "CP"
    ],
    "cambridgeLevels": [
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "12\u201319",
    "difficulty": "Intermediate",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free and open-source (Python Software Foundation License). Unlimited use, full standard library included.",
    "browserBased": false,
    "installationRequired": true,
    "offlineSuitable": true,
    "collaborationFeatures": "Universal open-source `.py` scripts shareable across all platforms, version control systems, and online judges.",
    "privacySafeguarding": "Zero data collection; official installer from python.org operates purely on local hardware with zero telemetric surveillance.",
    "oneLinePurpose": "The official reference language and runtime for Cambridge 0478/9618 and IB DP Computer Science examinations and practical coursework.",
    "description": "The standard CPython runtime bundled with IDLE (Integrated Development and Learning Environment), featuring an interactive REPL shell and syntax-highlighted editor.",
    "atlJustification": "Cultivates deep computational thinking: abstracting problem spaces into clean algorithms, managing state, handling exceptions, and structuring modular classes.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1\u20132",
        "title": "Interactive REPL Command-Line Math & Strings",
        "activity": "Students experiment with Python data types in the interactive shell, testing type conversions (`int()`, `str()`) and string slicing."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3\u20134",
        "title": "Cambridge 0478 File I/O & Validation Routine",
        "activity": "Students program a robust text-file parser that reads customer records, validates format with regex, and writes clean data to a CSV."
      },
      "advanced": {
        "level": "IB DP / Cambridge A Level",
        "title": "Object-Oriented Programming (OOP) Banking Simulation",
        "activity": "Students author BankAccount, SavingsAccount, and Customer classes implementing encapsulation, inheritance, and polymorphic methods."
      }
    },
    "courseworkProjectIdea": "Develop a full-featured algorithmic solution for the Cambridge 9618 Paper 4 practical exam, incorporating linked lists and binary trees.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge IGCSE CS",
        "code": "0478",
        "topic": "Paper 2: Problem-Solving, Programming & Algorithms"
      },
      {
        "curriculum": "Cambridge AS/A Level CS",
        "code": "9618",
        "topic": "Paper 4: Practical Programming (Python 3 Syntax)"
      },
      {
        "curriculum": "IB DP Computer Science",
        "code": "Paper 1 & Option D",
        "topic": "Object-Oriented Programming & Abstract Data Structures"
      }
    ],
    "alternatives": [
      "Thonny IDE",
      "JupyterLite",
      "Scratch 3.0"
    ],
    "period": 2,
    "group": 18
  },
  {
    "id": "CO-04",
    "atomicNumber": 11,
    "symbol": "Ob",
    "name": "OBS Studio",
    "officialUrl": "https://obsproject.com",
    "primaryATL": "Communication",
    "secondaryATL": [
      "Thinking",
      "Self-Management"
    ],
    "skillClusters": [
      "Screencasting",
      "Software Walkthroughs",
      "Multimedia Production"
    ],
    "toolTypes": [
      "Screen Recorder",
      "Video Studio",
      "Open Source"
    ],
    "subjects": [
      "Computing",
      "ICT",
      "Computer Science",
      "Design Technology"
    ],
    "ibProgrammes": [
      "MYP",
      "DP",
      "CP"
    ],
    "cambridgeLevels": [
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "13\u201319",
    "difficulty": "Intermediate",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free and open-source (GPLv2). Unlimited video recording length, zero watermarks, zero subscriptions.",
    "browserBased": false,
    "installationRequired": true,
    "offlineSuitable": true,
    "collaborationFeatures": "Exports open MP4/MKV video files that can be shared via student repositories or school learning management systems.",
    "privacySafeguarding": "Zero data collection. All video and audio streams record locally to the student workstation disk without cloud upload.",
    "oneLinePurpose": "Broadcast-grade screen recording for software demonstrations, code reviews, and IB DP Criterion D video evidence.",
    "description": "The industry-standard open-source screen recording and live streaming studio, featuring scene composition, window audio capture, and multi-source video switching.",
    "atlJustification": "Forces students to articulate technical logic verbally while synchronizing on-screen cursor movements, cultivating concise multi-modal technical expression.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1\u20132",
        "title": "60-Second Scratch Game Pitch & Gameplay Demo",
        "activity": "Students record their Scratch canvas with microphone voiceover explaining their scoring algorithm and sprite mechanics."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3\u20134",
        "title": "Cambridge CS Trace Table & Debugging Walkthrough",
        "activity": "Students record their screen as they step through a Python algorithm line-by-line, narrating variable state changes in real time."
      },
      "advanced": {
        "level": "IB DP / Cambridge A Level",
        "title": "Official IB DP Criterion D Video Product Demonstration",
        "activity": "Students compose a high-definition 7-minute video proving all functional requirements of their client software solution without editing breaks."
      }
    },
    "courseworkProjectIdea": "Produce an archive of asynchronous student-led debugging tutorials explaining common Cambridge 9618 assembly language traps.",
    "syllabusConnections": [
      {
        "curriculum": "IB DP Computer Science",
        "code": "Criterion D",
        "topic": "Video Demonstration of Developed Product"
      },
      {
        "curriculum": "Cambridge IGCSE CS",
        "code": "0478",
        "topic": "Section 2.2: Programming Concepts & Code Tracing"
      }
    ],
    "alternatives": [
      "Screenity",
      "Loom",
      "Audacity"
    ],
    "period": 3,
    "group": 1
  },
  {
    "id": "CO-05",
    "atomicNumber": 12,
    "symbol": "Au",
    "name": "Audacity",
    "officialUrl": "https://www.audacityteam.org",
    "primaryATL": "Communication",
    "secondaryATL": [
      "Thinking"
    ],
    "skillClusters": [
      "Audio Storytelling",
      "Voiceover Editing",
      "Waveform Analysis"
    ],
    "toolTypes": [
      "Audio Editor",
      "Podcast Studio",
      "Open Source"
    ],
    "subjects": [
      "Computing",
      "ICT",
      "Design Technology"
    ],
    "ibProgrammes": [
      "MYP",
      "DP"
    ],
    "cambridgeLevels": [
      "Lower Sec",
      "IGCSE"
    ],
    "recommendedAgeRange": "11\u201319",
    "difficulty": "Intermediate",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free and open-source software (GPLv2/GPLv3). Unlimited multi-track editing, zero licensing fees.",
    "browserBased": false,
    "installationRequired": true,
    "offlineSuitable": true,
    "collaborationFeatures": "Local multi-track audio project saving (.aup3) and universal WAV/MP3/OGG file export for peer critique.",
    "privacySafeguarding": "Operates completely locally; student voice recordings remain securely on physical storage without third-party cloud hosting.",
    "oneLinePurpose": "Multi-track audio workstation for producing student tech podcasts, clear voiceover tracks, and sound design for interactive games.",
    "description": "An established, open-source multi-track audio editor capable of spectral editing, noise reduction, dynamic compression, and high-fidelity mastering.",
    "atlJustification": "Develops acoustic communication, voice modulation, pacing, and clear verbal explanation of abstract STEM concepts to diverse audiences.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1\u20132",
        "title": "Computing History 3-Minute Podcast",
        "activity": "Students record and edit a short podcast episode interviewing a peer acting as Ada Lovelace or Alan Turing, with background music ducking."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3\u20134",
        "title": "Cambridge ICT Sound Sampling Rate & Bit Depth Lab",
        "activity": "Students record audio samples, test downsampling from 44.1kHz to 8kHz, and document the measurable impact on file size and perceptual quality."
      },
      "advanced": {
        "level": "IB DP / Cambridge A Level",
        "title": "Accessible Screen-Reader Audio Description Track",
        "activity": "Students engineer an alternate descriptive audio track for visually impaired users interacting with a software application."
      }
    },
    "courseworkProjectIdea": "Record and edit a 5-part student podcast series investigating the ethics of autonomous weapons and algorithmic bias in justice systems.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge IGCSE ICT",
        "code": "0417",
        "topic": "Section 1.3: Storage Devices & Media Types"
      },
      {
        "curriculum": "Cambridge AS/A Level CS",
        "code": "9618",
        "topic": "Section 1.1.2: Multimedia Sound Representation & Nyquist Theorem"
      }
    ],
    "alternatives": [
      "OBS Studio",
      "Canva for Education"
    ],
    "period": 3,
    "group": 2
  },
  {
    "id": "SO-04",
    "atomicNumber": 13,
    "symbol": "Cp",
    "name": "CryptPad",
    "officialUrl": "https://cryptpad.org",
    "primaryATL": "Social",
    "secondaryATL": [
      "Self-Management",
      "Research"
    ],
    "skillClusters": [
      "Encrypted Co-Authoring",
      "Privacy-Preserving Teamwork",
      "Zero-Knowledge Collaboration"
    ],
    "toolTypes": [
      "Encrypted Suite",
      "Office Collaboration",
      "Open Source"
    ],
    "subjects": [
      "Computing",
      "ICT",
      "IT"
    ],
    "ibProgrammes": [
      "MYP",
      "DP",
      "CP"
    ],
    "cambridgeLevels": [
      "Lower Sec",
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "11\u201319",
    "difficulty": "Introductory",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free and open-source (AGPLv3). Free managed tier includes 1GB encrypted storage. Self-hostable without limits.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": false,
    "collaborationFeatures": "Real-time collaborative text documents, code pads, Kanban boards, spreadsheets, and polling sheets.",
    "privacySafeguarding": "Zero-knowledge end-to-end encryption. Even the hosting server administrator cannot read student document contents.",
    "oneLinePurpose": "End-to-end encrypted collaborative workspace for privacy-conscious student teamwork, research notes, and team retrospectives.",
    "description": "A French-engineered open-source suite providing encrypted rich text, code editors with syntax highlighting, Kanban boards, and forms.",
    "atlJustification": "Connects social teamwork directly to digital ethics and privacy rights, demonstrating how teams collaborate securely without corporate tracking.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1\u20132",
        "title": "Collaborative Digital Rights Manifesto",
        "activity": "Student teams co-author a shared manifesto on privacy in an encrypted pad without creating individual user accounts."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3\u20134",
        "title": "Cambridge ICT Cyber Threats Collaborative Wiki",
        "activity": "Teams build a collaborative glossary comparing ransomware, spyware, Trojans, and DDoS attacks with peer review."
      },
      "advanced": {
        "level": "IB DP / Cambridge A Level",
        "title": "Client Cryptographic Requirements Specification",
        "activity": "Students collaborate on an encrypted technical specification evaluating symmetric vs asymmetric encryption for an IT case study."
      }
    },
    "courseworkProjectIdea": "Conduct a school-wide security audit report co-authored across student teams using zero-knowledge encrypted channels.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge IGCSE CS",
        "code": "0478",
        "topic": "Section 1.4: Network Security & Encryption"
      },
      {
        "curriculum": "Cambridge AS/A Level CS",
        "code": "9618",
        "topic": "Section 1.4.3: Asymmetric Cryptography & Digital Signatures"
      }
    ],
    "alternatives": [
      "Etherpad",
      "HedgeDoc",
      "Google Docs"
    ],
    "period": 3,
    "group": 13
  },
  {
    "id": "SO-05",
    "atomicNumber": 14,
    "symbol": "Ep",
    "name": "Etherpad",
    "officialUrl": "https://etherpad.org",
    "primaryATL": "Social",
    "secondaryATL": [
      "Communication"
    ],
    "skillClusters": [
      "Synchronous Text Co-Authoring",
      "Time Slider Version Playback",
      "Rapid Peer Brainstorming"
    ],
    "toolTypes": [
      "Collaborative Pad",
      "Text Editor",
      "Open Source"
    ],
    "subjects": [
      "Computing",
      "ICT"
    ],
    "ibProgrammes": [
      "MYP",
      "DP"
    ],
    "cambridgeLevels": [
      "Lower Sec",
      "IGCSE"
    ],
    "recommendedAgeRange": "10\u201319",
    "difficulty": "Introductory",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free and open-source software (Apache 2.0). Zero accounts needed on public instances; self-hostable.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": false,
    "collaborationFeatures": "Real-time multi-color author attribution, built-in chat sidebar, and interactive time slider playback.",
    "privacySafeguarding": "Zero account requirement; pads can be password-protected or self-hosted in an internal school subnet.",
    "oneLinePurpose": "Lightweight collaborative notepad with distinct author color-coding and time-slider revision playback for transparent teamwork.",
    "description": "An open-source collaborative text editor that highlights each collaborator\u2019s contributions in distinct colors and replays history like a video.",
    "atlJustification": "Makes group participation visually transparent; students see who wrote what in real time, encouraging equitable contribution and team accountability.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1\u20132",
        "title": "Collaborative Algorithm Pseudocode Relay",
        "activity": "Students take turns writing lines of pseudocode for a search algorithm; color-coding visibly tracks each contributor."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3\u20134",
        "title": "Cambridge ICT Peer Editing & Time Slider Analysis",
        "activity": "Students exchange and refine technical definitions; using the time-slider, the teacher replays the evolutionary editing process."
      },
      "advanced": {
        "level": "IB DP / Cambridge A Level",
        "title": "Live Socratic Debate Transcript Pad",
        "activity": "Teams transcribe and cross-examine ethical arguments regarding AI copyright in real time during a formal classroom debate."
      }
    },
    "courseworkProjectIdea": "Maintain an evolving student-curated troubleshooting FAQ pad during a 6-week intensive programming unit.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge IGCSE ICT",
        "code": "0417",
        "topic": "Section 17: Collaborative Document Production"
      },
      {
        "curriculum": "IB MYP Design",
        "code": "Criterion B",
        "topic": "Collaborative Problem Formulation"
      }
    ],
    "alternatives": [
      "CryptPad",
      "HedgeDoc",
      "Google Docs"
    ],
    "period": 3,
    "group": 14
  },
  {
    "id": "SO-06",
    "atomicNumber": 15,
    "symbol": "Hd",
    "name": "HedgeDoc",
    "officialUrl": "https://hedgedoc.org",
    "primaryATL": "Social",
    "secondaryATL": [
      "Communication",
      "Thinking"
    ],
    "skillClusters": [
      "Markdown Co-Authoring",
      "Live Graphviz / Mermaid Rendering",
      "Technical Meeting Notes"
    ],
    "toolTypes": [
      "Markdown Collaborative Editor",
      "Documentation Hub",
      "Open Source"
    ],
    "subjects": [
      "Computer Science",
      "ICT"
    ],
    "ibProgrammes": [
      "MYP",
      "DP"
    ],
    "cambridgeLevels": [
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "13\u201319",
    "difficulty": "Intermediate",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free and open-source (AGPLv3). Self-hostable on school servers with zero licensing costs.",
    "browserBased": true,
    "installationRequired": true,
    "offlineSuitable": false,
    "collaborationFeatures": "Real-time collaborative split-screen Markdown editing, live preview, permissions (freely editable, locked, protected).",
    "privacySafeguarding": "Self-hosted software; student data and technical drafts stay within school infrastructure without cloud tracking.",
    "oneLinePurpose": "Real-time collaborative Markdown editor with live preview, math rendering, and automated diagram generation.",
    "description": "A platform (formerly CodiMD) for co-authoring technical specifications, research notes, and meeting agendas with built-in Mermaid and KaTeX support.",
    "atlJustification": "Fosters disciplined technical co-authoring: students learn to document APIs, requirements, and meeting minutes collaboratively in plain text.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1\u20132",
        "title": "Shared Team Science Lab Protocol",
        "activity": "Pairs write a formatted lab protocol with checkboxes, headers, and bulleted materials lists in Markdown."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3\u20134",
        "title": "Collaborative Flowcharting via Mermaid in Markdown",
        "activity": "Students collaborate in text to generate a live Mermaid flowchart representing a binary search algorithm."
      },
      "advanced": {
        "level": "IB DP / Cambridge A Level",
        "title": "IB DP CS Client Requirement Specification (SRS)",
        "activity": "Student pairs co-author a formal Software Requirements Specification with user stories, acceptance criteria, and system diagrams."
      }
    },
    "courseworkProjectIdea": "Build an open classroom wiki documenting hardware pinouts, sensor calibrations, and test scripts for robotics competitions.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge AS/A Level CS",
        "code": "9618",
        "topic": "Section 4.1: Software Development Life Cycle & Requirements"
      },
      {
        "curriculum": "IB DP Computer Science",
        "code": "Criterion A",
        "topic": "Planning & Problem Definition with Stakeholders"
      }
    ],
    "alternatives": [
      "CryptPad",
      "Etherpad",
      "GitHub Classroom"
    ],
    "period": 3,
    "group": 15
  },
  {
    "atomicNumber": 16,
    "period": 3,
    "group": 16,
    "symbol": "Rg",
    "name": "RAWGraphs",
    "officialUrl": "https://www.rawgraphs.io/",
    "primaryATL": "Research",
    "secondaryATL": [
      "Communication"
    ],
    "skillClusters": [
      "Visual Data Mining",
      "Custom Chart Dimensions",
      "Vector Data Export"
    ],
    "toolTypes": [
      "Vector Visualizer",
      "Open Source",
      "Client-Side App"
    ],
    "subjects": [
      "Computing",
      "IT",
      "Computer Science"
    ],
    "ibProgrammes": [
      "MYP",
      "DP"
    ],
    "cambridgeLevels": [
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "13-19",
    "difficulty": "Intermediate",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free and open source (Apache 2.0). Client-side processing with zero server uploads.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": true,
    "collaborationFeatures": "SVG and PNG export for integration into design tools and academic reports.",
    "privacySafeguarding": "All data processing occurs entirely within the local browser memory; no dataset is transmitted to external servers.",
    "oneLinePurpose": "Open-source data visualization framework bridging spreadsheet tabular files and vector graphic editors.",
    "description": "A flexible visualization tool that provides exotic chart types (Sankey diagrams, Sunbursts, Beeswarm plots, Voronoi maps) directly in browser memory.",
    "atlJustification": "Develops structural data literacy: students understand how relational tabular dimensions map onto graphical visual channels.",
    "classroomActivities": {
      "beginner": {
        "level": "MYP 3-4",
        "title": "Alluvial Flow of School Energy Consumption",
        "activity": "Students map source energy types through consumption departments using an interactive Sankey diagram."
      },
      "intermediate": {
        "level": "Cambridge 9626",
        "title": "Hierarchical Sunburst of Corporate Org Structures",
        "activity": "Students transform nested CSV records into hierarchical circular partition charts."
      },
      "advanced": {
        "level": "IB DP Computer Science",
        "title": "Network Latency Beeswarm Plot",
        "activity": "Students visualize packet round-trip times across multi-hop routing paths to observe clustering patterns."
      }
    },
    "courseworkProjectIdea": "Generate publication-grade custom SVG diagrams of data structures and protocol handshakes for technical documentation.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge AS/A Level IT",
        "code": "9626",
        "topic": "Section 10: Data Representation & Analysis"
      },
      {
        "curriculum": "IB DP Computer Science",
        "code": "Topic 5",
        "topic": "Abstract Data Structures & Graph Representation"
      }
    ],
    "alternatives": [
      "Datawrapper",
      "Observable HQ",
      "D3.js"
    ],
    "id": "RE-02"
  },
  {
    "id": "TH-04",
    "atomicNumber": 17,
    "symbol": "Th",
    "name": "Thonny IDE",
    "officialUrl": "https://thonny.org",
    "primaryATL": "Thinking",
    "secondaryATL": [
      "Self-Management"
    ],
    "skillClusters": [
      "Step-by-Step Expression Evaluation",
      "Call Stack Visualization",
      "Variable State Inspection"
    ],
    "toolTypes": [
      "Python IDE",
      "Educational Debugger",
      "Open Source"
    ],
    "subjects": [
      "Computer Science"
    ],
    "ibProgrammes": [
      "MYP",
      "DP"
    ],
    "cambridgeLevels": [
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "11\u201319",
    "difficulty": "Intermediate",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free and open-source software (MIT). Unlimited desktop use; bundles clean Python runtime with zero setup.",
    "browserBased": false,
    "installationRequired": true,
    "offlineSuitable": true,
    "collaborationFeatures": "Local Python scripts save as standard `.py` files easily committed to Git or submitted via school assignment folders.",
    "privacySafeguarding": "Zero network telemetry. Completely offline desktop IDE created by University of Tartu for safe classroom use.",
    "oneLinePurpose": "Python IDE designed specifically for beginners, featuring step-by-step expression evaluation and call stack visualization.",
    "description": "An educational Python editor that visualizes how the interpreter evaluates expressions, stepping inside function calls and revealing local scopes clearly.",
    "atlJustification": "Demystifies the \"black box\" of code execution: students see exactly how variables mutate, how call stacks grow, and where runtime errors originate.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1\u20132",
        "title": "Stepping Through Nested Math Expressions",
        "activity": "Students use Thonny's \"Step into\" (F7) button to watch Python evaluate `(3 + 4) * (10 - 2)` step-by-step."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3\u20134",
        "title": "Visualizing Variable Trace Tables for Bubble Sort",
        "activity": "Students watch array elements swap in Thonny's Variables pane during a Bubble Sort, matching values to their written exam trace table."
      },
      "advanced": {
        "level": "IB DP / Cambridge A Level",
        "title": "Recursive Call Stack Frame Visualizer",
        "activity": "Students step through a recursive factorial or Fibonacci function, observing how call stack frames push and pop in memory."
      }
    },
    "courseworkProjectIdea": "Build an interactive Python trace-table visualizer module that helps Cambridge students debug multi-dimensional arrays.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge IGCSE CS",
        "code": "0478",
        "topic": "Section 2.2: Program Construction, Tracing & Debugging"
      },
      {
        "curriculum": "Cambridge AS/A Level CS",
        "code": "9618",
        "topic": "Section 4.1.2: Debugging Tools, Breakpoints & Stack Traces"
      },
      {
        "curriculum": "IB DP Computer Science",
        "code": "Core Topic 4",
        "topic": "Recursive Sub-Program Execution & Stack Frames"
      }
    ],
    "alternatives": [
      "Python IDLE",
      "JupyterLite",
      "VS Code"
    ],
    "period": 3,
    "group": 17
  },
  {
    "id": "TH-05",
    "atomicNumber": 18,
    "symbol": "Rp",
    "name": "Replit Teams for Education",
    "officialUrl": "https://replit.com",
    "primaryATL": "Thinking",
    "secondaryATL": [
      "Thinking"
    ],
    "skillClusters": [
      "Multiplayer Pair Programming",
      "Live In-Buffer Chat",
      "Instant Collaborative Hosting"
    ],
    "toolTypes": [
      "Cloud IDE",
      "Pair Programming",
      "Multiplayer REPL"
    ],
    "subjects": [
      "Computer Science"
    ],
    "ibProgrammes": [
      "MYP",
      "DP",
      "CP"
    ],
    "cambridgeLevels": [
      "Lower Sec",
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "11\u201319",
    "difficulty": "Intermediate",
    "accessModel": "FREEMIUM",
    "freeTierLimitations": "Free tier includes public Repls with collaborative multiplayer coding. Educational programs provide classroom assignment features.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": false,
    "collaborationFeatures": "Real-time multiplayer coding with simultaneous cursors, shared terminal, in-code threads, and live audio chat.",
    "privacySafeguarding": "Compliant with standard student privacy agreements under school organization accounts; anonymous public repls available.",
    "oneLinePurpose": "Cloud multiplayer coding workspace where students pair-program inside the same live buffer with instant terminal execution.",
    "description": "A browser-based development environment supporting 50+ languages, enabling instant multiplayer pair programming without local compiler configuration.",
    "atlJustification": "Implements agile Driver-Navigator pair programming; students alternate between writing syntax and actively guiding algorithmic architecture.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1\u20132",
        "title": "Python Turtle Pair-Programming Art Relay",
        "activity": "Partners take 5-minute turns at the keyboard: one drives turtle coordinates while the other plans geometric trigonometry."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3\u20134",
        "title": "Cambridge 0478 Linear Search Multiplayer Debugging",
        "activity": "One student introduces 3 subtle off-by-one errors into a search algorithm; the partner live-debugs the script in the shared terminal."
      },
      "advanced": {
        "level": "IB DP / Cambridge A Level",
        "title": "Concurrent Socket Server & Chat Client",
        "activity": "Two students program a client-server socket interface simultaneously, testing network message exchange in split terminals."
      }
    },
    "courseworkProjectIdea": "Conduct a 2-hour live collaborative hackathon where student duos build a text-based adventure game incorporating data structures.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge IGCSE CS",
        "code": "0478",
        "topic": "Section 2.2: Programming Concepts, Arrays & Validation"
      },
      {
        "curriculum": "IB DP Computer Science",
        "code": "Topic 4",
        "topic": "Resource Management & Abstract Data Types"
      }
    ],
    "alternatives": [
      "JupyterLite",
      "GitHub Classroom",
      "VS Code Live Share"
    ],
    "period": 3,
    "group": 18
  },
  {
    "id": "CO-06",
    "atomicNumber": 19,
    "symbol": "Ex",
    "name": "Excalidraw",
    "officialUrl": "https://excalidraw.com",
    "primaryATL": "Communication",
    "secondaryATL": [
      "Social",
      "Thinking"
    ],
    "skillClusters": [
      "Rapid Concept Sketching",
      "System Architecture Schematics",
      "Live Visual Explanations"
    ],
    "toolTypes": [
      "Virtual Whiteboard",
      "Sketch Tool",
      "Open Source"
    ],
    "subjects": [
      "Computing",
      "ICT",
      "Computer Science",
      "Design Technology"
    ],
    "ibProgrammes": [
      "MYP",
      "DP",
      "CP"
    ],
    "cambridgeLevels": [
      "Lower Sec",
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "9\u201319",
    "difficulty": "Introductory",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free open-source web application. Zero accounts required; save locally as .excalidraw, PNG, or SVG.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": true,
    "collaborationFeatures": "Real-time peer drawing sessions via encrypted room links without user sign-in.",
    "privacySafeguarding": "End-to-end encrypted peer-to-peer live collaboration. Zero registration, zero tracking of student student PII.",
    "oneLinePurpose": "Hand-drawn virtual whiteboard for sketching software architecture diagrams, algorithms, and wireframes with zero friction.",
    "description": "A minimalist virtual whiteboard with an authentic hand-drawn aesthetic that strips away visual perfectionism, encouraging rapid visual thinking and architectural layout.",
    "atlJustification": "Lowers barriers to visual articulation; encourages students to draw messy mental models, data structures, and entity relationships collaboratively.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1\u20132",
        "title": "Network Topologies Visual Diagram",
        "activity": "Students sketch and label Bus, Star, Mesh, and Ring network topologies using custom hand-drawn computer icons and arrows."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3\u20134",
        "title": "System Flowchart & Algorithm Logic Mapping",
        "activity": "Students draw standardized ISO flowcharts (Start/Stop, Process, Decision, Input/Output) mapping a vending machine algorithm."
      },
      "advanced": {
        "level": "IB DP / Cambridge A Level",
        "title": "Full-Stack Web System Architecture Blueprint",
        "activity": "Students diagram a client-server architecture illustrating reverse proxies, REST APIs, database clusters, and JWT authentication flows."
      }
    },
    "courseworkProjectIdea": "Collaboratively sketch an interactive visual sitemap and wireframe suite for an IB MYP Community Project web portal.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge IGCSE CS",
        "code": "0478",
        "topic": "Section 2.1: Flowcharts & Pseudocode"
      },
      {
        "curriculum": "Cambridge AS/A Level CS",
        "code": "9618",
        "topic": "Section 1.2: Communication & Internet Technologies"
      },
      {
        "curriculum": "IB DP Computer Science",
        "code": "Topic 1: Systems Life Cycle",
        "topic": "1.1 System Architecture & Flow"
      }
    ],
    "alternatives": [
      "Draw.io",
      "FigJam",
      "Miro"
    ],
    "period": 4,
    "group": 1
  },
  {
    "id": "CO-07",
    "atomicNumber": 20,
    "symbol": "Gt",
    "name": "Google Sites",
    "officialUrl": "https://sites.google.com",
    "primaryATL": "Communication",
    "secondaryATL": [
      "Self-Management",
      "Research"
    ],
    "skillClusters": [
      "Web Publishing",
      "E-Portfolio Curation",
      "Public Exhibition"
    ],
    "toolTypes": [
      "Website Builder",
      "Portfolio Platform",
      "Cloud Suite"
    ],
    "subjects": [
      "Computing",
      "ICT",
      "Design Technology"
    ],
    "ibProgrammes": [
      "MYP",
      "DP",
      "CP"
    ],
    "cambridgeLevels": [
      "Lower Sec",
      "IGCSE"
    ],
    "recommendedAgeRange": "10\u201319",
    "difficulty": "Introductory",
    "accessModel": "FREE",
    "freeTierLimitations": "Completely free with standard Google account or school Google Workspace domain. Unlimited published sites.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": false,
    "collaborationFeatures": "Simultaneous multi-editor site development with granular permission control (viewers, editors, domain-restricted publishing).",
    "privacySafeguarding": "FERPA/GDPR compliant. Sites can be restricted strictly to the school internal domain to prevent public indexing of student work.",
    "oneLinePurpose": "Zero-code responsive website builder for publishing student learning portfolios, exhibition sites, and community resources.",
    "description": "An accessible drag-and-drop web publishing canvas natively integrated with Google Drive documents, forms, sheets, and embedded video players.",
    "atlJustification": "Teaches web information hierarchy, multi-page user navigation, content curatorial judgment, and public-facing digital communication.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1\u20132",
        "title": "Personal Digital Literacy Portfolio",
        "activity": "Students publish a 3-page site showcasing their digital citizenship reflections, Scratch games, and vector graphics."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3\u20134",
        "title": "Cambridge ICT Web Authoring Concept Verification",
        "activity": "Students design a mobile-responsive community animal shelter website evaluating navigation menus, visual contrast, and form integration."
      },
      "advanced": {
        "level": "IB DP / Cambridge A Level",
        "title": "Extended Essay / Capstone Exhibition Showcase",
        "activity": "Students publish a digital research artifact featuring embedded interactive charts, bibliography links, and recorded viva presentations."
      }
    },
    "courseworkProjectIdea": "Build a functional school intranet portal for student clubs featuring embedded calendars, submission forms, and announcements.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge IGCSE ICT",
        "code": "0417",
        "topic": "Section 21: Website Authoring Concepts & Structure"
      },
      {
        "curriculum": "IB MYP Personal Project",
        "code": "Criterion C",
        "topic": "Demonstrating Communication & Reflection"
      }
    ],
    "alternatives": [
      "Canva for Education",
      "GitHub Pages",
      "Marp"
    ],
    "period": 4,
    "group": 2
  },
  {
    "id": "SM-01",
    "atomicNumber": 21,
    "symbol": "Od",
    "name": "Obsidian",
    "officialUrl": "https://obsidian.md",
    "primaryATL": "Self-Management",
    "secondaryATL": [
      "Research",
      "Thinking"
    ],
    "skillClusters": [
      "Zettelkasten Note Taking",
      "Knowledge Graph Mapping",
      "Personal Syllabus Vaults"
    ],
    "toolTypes": [
      "Markdown Knowledge Base",
      "Local Offline App",
      "Desktop & Mobile"
    ],
    "subjects": [
      "Computing",
      "Computer Science",
      "Design Technology"
    ],
    "ibProgrammes": [
      "MYP",
      "DP",
      "CP"
    ],
    "cambridgeLevels": [
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "13\u201319",
    "difficulty": "Intermediate",
    "accessModel": "FREE",
    "freeTierLimitations": "100% Free for personal and educational use. Zero subscription required; notes reside strictly on local disk as standard Markdown files.",
    "browserBased": false,
    "installationRequired": true,
    "offlineSuitable": true,
    "collaborationFeatures": "Vault folders can be backed up via Git, Google Drive, or shared networks without proprietary lock-in.",
    "privacySafeguarding": "100% Local data ownership. Zero telemetry required, zero account creation necessary; files remain on student workstation.",
    "oneLinePurpose": "Local-first Markdown knowledge graph for building personal revision vaults and connecting complex computing concepts over years.",
    "description": "A powerful plain-text personal knowledge management tool utilizing bi-directional `[[wiki-links]]` to construct a living graph of concepts.",
    "atlJustification": "Empowers learners to take ownership of their cognitive taxonomy: synthesizing fragmented syllabus topics into a cohesive, interconnected mental model.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1\u20132",
        "title": "Computing Vocabulary Interconnected Vault",
        "activity": "Students create linked notes connecting \"CPU\" to \"ALU\", \"Control Unit\", and \"Cache Memory\" using `[[brackets]]`."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3\u20134",
        "title": "Cambridge 0478 Comprehensive Syllabus Graph",
        "activity": "Students build a personal revision vault linking past-paper exam traps to corresponding theoretical explanations and Python snippets."
      },
      "advanced": {
        "level": "IB DP / Cambridge A Level",
        "title": "Computer Science Extended Essay Research Codex",
        "activity": "Students maintain an indexed research vault synthesizing 30 peer-reviewed papers on neural network optimization with bi-directional references."
      }
    },
    "courseworkProjectIdea": "Build an open personal syllabus index that travels with the student across their 2-year IB DP or Cambridge A Level journey.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge AS/A Level CS",
        "code": "9618",
        "topic": "Entire Syllabus: Networked Concept Revision"
      },
      {
        "curriculum": "IB DP Computer Science",
        "code": "Core Topics 1\u20137",
        "topic": "Holistic Conceptual Cross-Referencing"
      }
    ],
    "alternatives": [
      "Joplin",
      "Logseq",
      "Notion for Education"
    ],
    "period": 4,
    "group": 3
  },
  {
    "id": "SM-02",
    "atomicNumber": 22,
    "symbol": "Lq",
    "name": "Logseq",
    "officialUrl": "https://logseq.com",
    "primaryATL": "Self-Management",
    "secondaryATL": [
      "Thinking",
      "Research"
    ],
    "skillClusters": [
      "Outliner Thinking",
      "Flashcard Spaced Repetition",
      "Daily Development Journal"
    ],
    "toolTypes": [
      "Outliner",
      "Knowledge Graph",
      "Open Source"
    ],
    "subjects": [
      "Computing",
      "Computer Science"
    ],
    "ibProgrammes": [
      "MYP",
      "DP"
    ],
    "cambridgeLevels": [
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "13\u201319",
    "difficulty": "Intermediate",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free and open-source (AGPLv3). Zero fees, local-first architecture, saves as pure Markdown or Org-mode files.",
    "browserBased": false,
    "installationRequired": true,
    "offlineSuitable": true,
    "collaborationFeatures": "Vaults can be version-controlled directly using Git, allowing students to push study logs to GitHub repositories.",
    "privacySafeguarding": "Zero tracking, local-first storage. Data never touches external servers without explicit student synchronization setup.",
    "oneLinePurpose": "Privacy-first open-source outliner with built-in daily journals, task management (TODO/DOING/DONE), and flashcard spaced repetition.",
    "description": "A block-based knowledge manager built around an outliner workflow, automatically connecting daily journal logs with interconnected topic tags.",
    "atlJustification": "Scaffolds cognitive decomposition: students break complex projects into atomic bullet points and track task states systematically.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1\u20132",
        "title": "Daily Lab TODO Outlining",
        "activity": "Students begin every coding lesson by outlining 3 nested sub-tasks, updating tags from TODO to DOING to DONE."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3\u20134",
        "title": "Built-in Spaced Repetition Flashcards for CS Exam Prep",
        "activity": "Students tag revision bullet points with `#card` to generate automated spaced repetition flashcard drills on Cambridge binary rules."
      },
      "advanced": {
        "level": "IB DP / Cambridge A Level",
        "title": "Algorithmic Problem Decomposition Journal",
        "activity": "Students decompose a complex dynamic programming problem into base cases, recurrence relations, and memoization arrays."
      }
    },
    "courseworkProjectIdea": "Build an automated spaced-repetition study deck for Cambridge 9618 Paper 3 advanced data structures (Binary Trees, Stacks, Queues).",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge AS/A Level CS",
        "code": "9618",
        "topic": "Section 4.2: Data Structures & Algorithmic Design"
      },
      {
        "curriculum": "IB DP Computer Science",
        "code": "Topic 5",
        "topic": "Abstract Data Structures & Recursive Thinking"
      }
    ],
    "alternatives": [
      "Obsidian",
      "Joplin",
      "Anki"
    ],
    "period": 4,
    "group": 4
  },
  {
    "id": "SM-03",
    "atomicNumber": 23,
    "symbol": "Jp",
    "name": "Joplin",
    "officialUrl": "https://joplinapp.org",
    "primaryATL": "Self-Management",
    "secondaryATL": [
      "Research"
    ],
    "skillClusters": [
      "End-to-End Encrypted Notes",
      "Classroom Task Checklists",
      "Cross-Device Study Vault"
    ],
    "toolTypes": [
      "Note Taking",
      "Task Manager",
      "Open Source"
    ],
    "subjects": [
      "Computing",
      "ICT",
      "Computer Science"
    ],
    "ibProgrammes": [
      "MYP",
      "DP"
    ],
    "cambridgeLevels": [
      "Lower Sec",
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "12\u201319",
    "difficulty": "Intermediate",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free and open-source software (AGPLv3). Zero subscription fees; syncs via Nextcloud, Dropbox, OneDrive, or local directory.",
    "browserBased": false,
    "installationRequired": true,
    "offlineSuitable": true,
    "collaborationFeatures": "Export notes to PDF, HTML, or raw JEX archives; share notebooks via local folder sync.",
    "privacySafeguarding": "Military-grade end-to-end encryption (E2EE). Notes cannot be read by third-party storage providers or network observers.",
    "oneLinePurpose": "Open-source, encrypted note-taking and todo application for managing independent study schedules, revision checklists, and code snippets.",
    "description": "An open-source alternative to Evernote supporting full Markdown formatting, web clipper integration, file attachments, and end-to-end encrypted synchronization.",
    "atlJustification": "Cultivates disciplined digital note-taking habits, self-directed homework tracking, and data security awareness.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1\u20132",
        "title": "Daily Lab Reflection & Bug Journal",
        "activity": "Students keep a timestamped journal logging what went well in class, bugs encountered, and goals for the next session."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3\u20134",
        "title": "Cambridge ICT Revision Checklist Notebook",
        "activity": "Students configure nested notebooks for Theory, Practical Spreadsheets, and Database SQL with interactive completion checkboxes."
      },
      "advanced": {
        "level": "IB DP / Cambridge A Level",
        "title": "Encrypted Software Engineering Record of Tasks",
        "activity": "Students maintain an authenticated, dated chronological log of developer decisions satisfying IB DP Criterion B record-of-tasks mandates."
      }
    },
    "courseworkProjectIdea": "Maintain a 2-year verified learning log tracking personal growth across all 5 IB ATL skill domains.",
    "syllabusConnections": [
      {
        "curriculum": "IB DP Computer Science",
        "code": "Criterion B",
        "topic": "Record of Tasks & Chronological Development Log"
      },
      {
        "curriculum": "Cambridge AS/A Level CS",
        "code": "9618",
        "topic": "Section 4.1: Documentation & Project Planning"
      }
    ],
    "alternatives": [
      "Obsidian",
      "Logseq",
      "Todoist Free"
    ],
    "period": 4,
    "group": 5
  },
  {
    "id": "SM-04",
    "atomicNumber": 24,
    "symbol": "Nt",
    "name": "Notion for Education",
    "officialUrl": "https://www.notion.so/product/notion-for-education",
    "primaryATL": "Self-Management",
    "secondaryATL": [
      "Communication",
      "Research"
    ],
    "skillClusters": [
      "Relational Database Workspaces",
      "Coursework Hubs",
      "Sprint Backlog Management"
    ],
    "toolTypes": [
      "Workspace",
      "Relational Wiki",
      "Cloud Platform"
    ],
    "subjects": [
      "Computing",
      "ICT",
      "IT",
      "Computer Science",
      "Design Technology"
    ],
    "ibProgrammes": [
      "MYP",
      "DP",
      "CP"
    ],
    "cambridgeLevels": [
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "13\u201319",
    "difficulty": "Intermediate",
    "accessModel": "EDU",
    "freeTierLimitations": "Free Plus Plan for students and educators with school email address. Unlimited blocks, unlimited page uploads, and page version history.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": false,
    "collaborationFeatures": "Shared team databases, page comments, granular permissions, board views, calendar timeline views, and table rollups.",
    "privacySafeguarding": "SOC 2 Type II certified; FERPA and GDPR compliant under student accounts with strict access management.",
    "oneLinePurpose": "Modular relational workspace combining personal wikis, coursework binders, revision trackboards, and relational databases.",
    "description": "An all-in-one document and database canvas where students organize notes, syllabus checklists, project roadmaps, and code snippets in unified relational pages.",
    "atlJustification": "Teaches data-driven personal organization: students build relational databases connecting assignments, due dates, course criteria, and reflections.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1\u20132",
        "title": "Personal School Subject Digital Binder",
        "activity": "Students build a master dashboard with linked sub-pages for each school subject, organizing timetables and class bookmarks."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3\u20134",
        "title": "Cambridge ICT Relational Syllabus Revision Board",
        "activity": "Students create a Notion database of all 21 ICT syllabus units, tagging each with confidence levels (Red/Amber/Green) and exam dates."
      },
      "advanced": {
        "level": "IB DP / Cambridge A Level",
        "title": "Full IB DP Design Technology Coursework Hub",
        "activity": "Students maintain an integrated portfolio database linking client interview transcripts, design criteria, Gantt schedules, and evaluation logs."
      }
    },
    "courseworkProjectIdea": "Build a comprehensive digital coursework hub managing all 4 criteria of an IB DP Computer Science Internal Assessment.",
    "syllabusConnections": [
      {
        "curriculum": "IB DP Computer Science",
        "code": "Criterion A\u2013E",
        "topic": "End-to-End Coursework Organization & Portfolio Management"
      },
      {
        "curriculum": "Cambridge AS/A Level IT",
        "code": "9626",
        "topic": "Section 10: Relational Database Concepts & Data Normalisation"
      }
    ],
    "alternatives": [
      "Obsidian",
      "Joplin",
      "GitHub Projects"
    ],
    "period": 4,
    "group": 6
  },
  {
    "id": "SM-05",
    "atomicNumber": 25,
    "symbol": "Td",
    "name": "Todoist Free",
    "officialUrl": "https://todoist.com",
    "primaryATL": "Self-Management",
    "secondaryATL": [
      "Communication"
    ],
    "skillClusters": [
      "Natural Language Task Scheduling",
      "Priority Matrix (P1\u2013P4)",
      "Habit Routines"
    ],
    "toolTypes": [
      "Task Manager",
      "Productivity App",
      "Cross-Platform"
    ],
    "subjects": [
      "Computing",
      "ICT",
      "IT",
      "Computer Science"
    ],
    "ibProgrammes": [
      "MYP",
      "DP",
      "CP"
    ],
    "cambridgeLevels": [
      "Lower Sec",
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "11\u201319",
    "difficulty": "Introductory",
    "accessModel": "FREEMIUM",
    "freeTierLimitations": "Free tier allows up to 5 active personal projects, 3 filter views, activity history for 1 week, and natural language date parsing.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": true,
    "collaborationFeatures": "Project sharing with up to 5 collaborators per project on the free tier, with task assignments and comment threads.",
    "privacySafeguarding": "GDPR compliant; personal student task databases are private and password-protected.",
    "oneLinePurpose": "Clean, rapid personal task scheduler with natural-language date parsing and Eisenhower priority flags for daily study regulation.",
    "description": "A polished task management application that parses phrases like \"Review Cambridge Python trace tables every Friday at 4pm\" into scheduled recurring tasks.",
    "atlJustification": "Cultivates proactive self-regulation and time management: teaching learners to prioritize urgent vs important academic commitments.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1\u20132",
        "title": "Setting Up a Daily Coding Habit Routine",
        "activity": "Students schedule a recurring 20-minute daily task: \"Complete 1 Scratch puzzle every weekday at 5pm #CodingHabit\"."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3\u20134",
        "title": "Eisenhower Priority Matrix Task Sorting",
        "activity": "Students tag upcoming exam deliverables with P1 (Red - Urgent & Important) down to P4 (Gray - Someday/Maybe)."
      },
      "advanced": {
        "level": "IB DP / Cambridge A Level",
        "title": "Coursework Sub-Task Breakdown Challenge",
        "activity": "Students take a vague assignment (\"Complete CS Internal Assessment\") and break it into 15 concrete, dated sub-tasks."
      }
    },
    "courseworkProjectIdea": "Maintain an audit trail of daily self-regulation goals during a 4-week intensive past-paper revision sprint.",
    "syllabusConnections": [
      {
        "curriculum": "IB DP Core: Approaches to Learning",
        "code": "ATL Skills",
        "topic": "Self-Management: Organization & Time Management"
      },
      {
        "curriculum": "Cambridge Lower Sec Computing",
        "code": "0860",
        "topic": "Independent Study & Project Execution"
      }
    ],
    "alternatives": [
      "Trello Free",
      "Google Calendar",
      "Obsidian"
    ],
    "period": 4,
    "group": 7
  },
  {
    "atomicNumber": 26,
    "period": 4,
    "group": 8,
    "symbol": "Gk",
    "name": "Google Keep",
    "officialUrl": "https://keep.google.com/",
    "primaryATL": "Self-Management",
    "secondaryATL": [
      "Communication"
    ],
    "skillClusters": [
      "Rapid Capture",
      "Checklist Tracking",
      "Color-Coded Organization"
    ],
    "toolTypes": [
      "Micro-Notes",
      "Cloud Sticky Notes",
      "Audio Transcription"
    ],
    "subjects": [
      "Computing",
      "ICT"
    ],
    "ibProgrammes": [
      "MYP",
      "DP"
    ],
    "cambridgeLevels": [
      "Lower Sec",
      "IGCSE"
    ],
    "recommendedAgeRange": "10-18",
    "difficulty": "Introductory",
    "accessModel": "FREE",
    "freeTierLimitations": "100% Free with Google account; integrated into Google Workspace side panels.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": true,
    "collaborationFeatures": "Shared collaborator notes, real-time checklist synchronization.",
    "privacySafeguarding": "FERPA/COPPA compliant within school Google Workspace domain.",
    "oneLinePurpose": "Fast friction-free micro-note capture, lab step checklists, and multimedia scratchpads.",
    "description": "A minimalist digital sticky note board enabling voice memos, image OCR text extraction, color categorization, and time-based alerts.",
    "atlJustification": "Scaffolds immediate task decomposition and working memory offloading during fast-paced software development sprints.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1-2",
        "title": "Daily Lab Routine Checklist",
        "activity": "Students maintain a persistent checklist for git commit routines, desk sanitization, and equipment checkout."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3-4",
        "title": "Coding Bug Scratchpad",
        "activity": "Students snap screenshots of compile error messages and record voice hypotheses before teacher intervention."
      },
      "advanced": {
        "level": "IB DP / Cambridge A Level",
        "title": "Sprint Backlog Kanban Board",
        "activity": "Pairs categorize features with color tags (Red: Critical, Yellow: UI, Green: Done) during rapid coursework prototyping."
      }
    },
    "courseworkProjectIdea": "Organize coursework interview notes, user test photos, and quick feedback loops for MYP Criterion A inquiry.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge Lower Sec",
        "code": "0860",
        "topic": "Digital Information Management"
      },
      {
        "curriculum": "IB MYP Personal Project",
        "code": "Criterion A",
        "topic": "Planning & Self-Management"
      }
    ],
    "alternatives": [
      "Todoist Free",
      "Joplin",
      "Apple Notes"
    ],
    "id": "SM-06"
  },
  {
    "atomicNumber": 27,
    "period": 4,
    "group": 9,
    "symbol": "Fm",
    "name": "Foam PKM",
    "officialUrl": "https://foambubble.github.io/foam/",
    "primaryATL": "Self-Management",
    "secondaryATL": [
      "Research",
      "Thinking"
    ],
    "skillClusters": [
      "Markdown Interlinking",
      "VS Code Workflow",
      "Zettelkasten Method"
    ],
    "toolTypes": [
      "PKM Extension",
      "Open Source",
      "Graph Note Studio"
    ],
    "subjects": [
      "Computer Science",
      "Computing"
    ],
    "ibProgrammes": [
      "DP",
      "CP"
    ],
    "cambridgeLevels": [
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "14-19",
    "difficulty": "Intermediate",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free and open source extension ecosystem built atop VS Code / VSCodium.",
    "browserBased": false,
    "installationRequired": true,
    "offlineSuitable": true,
    "collaborationFeatures": "Git-backed markdown vaults enabling forkable peer knowledge repositories.",
    "privacySafeguarding": "Local file system storage; complete data sovereignty and zero telemetry.",
    "oneLinePurpose": "Personal knowledge management system for developers inside VS Code using interlinked Markdown.",
    "description": "Inspired by Roam Research and Obsidian, Foam turns a standard VS Code workspace into a hyperlinked second brain with interactive force-directed graph views.",
    "atlJustification": "Bridges coding tools with learning journals, teaching students to treat their conceptual learning like an interconnected codebase.",
    "classroomActivities": {
      "beginner": {
        "level": "MYP 4-5",
        "title": "Computer Architecture Concept Wiki",
        "activity": "Students create linked markdown pages linking CPU registers, ALU operations, and memory buses using double-bracket links."
      },
      "intermediate": {
        "level": "Cambridge 9618",
        "title": "Algorithms and Data Structures Graph Vault",
        "activity": "Students cross-reference sorting algorithms with time complexity pages and dry-run trace examples."
      },
      "advanced": {
        "level": "IB DP Computer Science",
        "title": "Criterion A-E Project Development Log",
        "activity": "Students maintain their client consultation logs and technical bibliography linked directly to repository commits."
      }
    },
    "courseworkProjectIdea": "Publish a Git-backed open-source study guide covering the entire Cambridge 9618 syllabus with interactive graph links.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge AS/A Level CS",
        "code": "9618",
        "topic": "Section 1: Information Representation & Architecture"
      },
      {
        "curriculum": "IB DP Computer Science",
        "code": "Core Topic 1",
        "topic": "System Design Basics & Documentation"
      }
    ],
    "alternatives": [
      "Obsidian",
      "Logseq",
      "Dendron"
    ],
    "id": "SM-07"
  },
  {
    "id": "SM-08",
    "atomicNumber": 28,
    "symbol": "Pf",
    "name": "Pomofocus",
    "officialUrl": "https://pomofocus.io",
    "primaryATL": "Self-Management",
    "secondaryATL": [
      "Thinking"
    ],
    "skillClusters": [
      "Pomodoro Technique",
      "Lab Focus Conditioning",
      "Cognitive Fatigue Prevention"
    ],
    "toolTypes": [
      "Focus Timer",
      "Browser Tool",
      "Zero Install"
    ],
    "subjects": [
      "Computing",
      "ICT",
      "Computer Science"
    ],
    "ibProgrammes": [
      "MYP",
      "DP",
      "CP"
    ],
    "cambridgeLevels": [
      "Lower Sec",
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "10\u201319",
    "difficulty": "Introductory",
    "accessModel": "FREE",
    "freeTierLimitations": "100% Free browser tool. Zero account required; customizable interval lengths, audio chimes, and local storage stats.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": true,
    "collaborationFeatures": "Shared cohort timer synchronization when projected on the classroom master display.",
    "privacySafeguarding": "Zero account required, zero tracking of student personal information; settings persist strictly in browser localStorage.",
    "oneLinePurpose": "Minimalist browser Pomodoro timer structuring uninterrupted 25-minute deep coding sprints followed by deliberate mental breaks.",
    "description": "A customizable timer implementing Francesco Cirillo's Pomodoro Technique, helping students alternate between intense focus and cognitive recovery.",
    "atlJustification": "Conditions emotional stamina and prevents cognitive burnout: students learn to work with undivided focus without browser tab hopping.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1\u20132",
        "title": "Single-Pomodoro Focused Code Challenge",
        "activity": "Students close all browser tabs and focus on a single algorithmic problem for one uninterrupted 25-minute Pomodoro."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3\u20134",
        "title": "Cambridge ICT Practical Exam Endurance Conditioning",
        "activity": "Students string together three 25-minute Pomodoros with 5-minute stretch breaks to simulate the stamina required for 2.5-hour exams."
      },
      "advanced": {
        "level": "IB DP / Cambridge A Level",
        "title": "Metacognitive Reflection During Pomodoro Breaks",
        "activity": "During the 5-minute break, students stand up from the screen and write down one sentence summarizing their current blocker on paper."
      }
    },
    "courseworkProjectIdea": "Implement a classroom-wide Pomodoro protocol during an intensive hackathon and evaluate the impact on bug reduction.",
    "syllabusConnections": [
      {
        "curriculum": "IB Core: Approaches to Learning",
        "code": "Affective Skills",
        "topic": "Managing State of Mind: Focus, Stamina & Mindfulness"
      },
      {
        "curriculum": "Cambridge Exam Preparation",
        "code": "All Papers",
        "topic": "Time Management Under Examination Conditions"
      }
    ],
    "alternatives": [
      "Clockify Free",
      "Todoist Free"
    ],
    "period": 4,
    "group": 10
  },
  {
    "id": "SO-07",
    "atomicNumber": 29,
    "symbol": "Gp",
    "name": "GitHub Projects",
    "officialUrl": "https://github.com/features/issues",
    "primaryATL": "Social",
    "secondaryATL": [
      "Social",
      "Thinking"
    ],
    "skillClusters": [
      "Agile Kanban Boards",
      "Sprint Milestone Planning",
      "Issue Prioritization"
    ],
    "toolTypes": [
      "Project Management",
      "Kanban Board",
      "Developer Suite"
    ],
    "subjects": [
      "Computer Science",
      "Design Technology"
    ],
    "ibProgrammes": [
      "MYP",
      "DP",
      "CP"
    ],
    "cambridgeLevels": [
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "13\u201319",
    "difficulty": "Intermediate",
    "accessModel": "FREE",
    "freeTierLimitations": "100% Free with standard GitHub account. Unlimited project boards, custom fields, automation workflows, and roadmaps.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": false,
    "collaborationFeatures": "Assign issues to team members, link pull requests directly to project cards, track sprint velocity on interactive tables.",
    "privacySafeguarding": "Private boards in school organizations protect student issue descriptions and personal planning notes from public view.",
    "oneLinePurpose": "Industrial-strength agile task and roadmap boards linked directly to student code repositories and pull requests.",
    "description": "A customizable spreadsheet and Kanban board engine integrated with GitHub Issues, offering milestone Gantt roadmaps, custom fields, and automated workflows.",
    "atlJustification": "Teaches professional software engineering project governance: estimating issue difficulty, tracking sprint velocity, and meeting milestone deadlines.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1\u20132",
        "title": "Personal Coding Sprint Board",
        "activity": "Students create a 3-column board (To Do, In Progress, Complete) to organize their weekly Scratch game assets."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3\u20134",
        "title": "Cambridge 0478 Scenario Task Breakdown",
        "activity": "Students convert a 5-page programming scenario into 12 discrete GitHub Issues with labels (`bug`, `enhancement`, `documentation`)."
      },
      "advanced": {
        "level": "IB DP / Cambridge A Level",
        "title": "Full Software Development Life Cycle (SDLC) Roadmap",
        "activity": "Students build a Gantt roadmap tracking Criterion A (Analysis), B (Design), C (Development), and D (Testing) milestones across 16 weeks."
      }
    },
    "courseworkProjectIdea": "Govern the complete development sprint cycle for an IB DP Computer Science Criterion C project using automated issue workflows.",
    "syllabusConnections": [
      {
        "curriculum": "IB DP Computer Science",
        "code": "Criterion B",
        "topic": "Planning, Gantt Charting & Milestone Decomposition"
      },
      {
        "curriculum": "Cambridge AS/A Level CS",
        "code": "9618",
        "topic": "Section 4.1: Software Life Cycle & Project Management"
      }
    ],
    "alternatives": [
      "Trello Free",
      "Todoist Free",
      "Codecks"
    ],
    "period": 4,
    "group": 11
  },
  {
    "id": "SO-08",
    "atomicNumber": 30,
    "symbol": "Tr",
    "name": "Trello Free",
    "officialUrl": "https://trello.com",
    "primaryATL": "Social",
    "secondaryATL": [
      "Social"
    ],
    "skillClusters": [
      "Visual Kanban Organization",
      "Due Date Reminders",
      "Checklist Sprint Tracking"
    ],
    "toolTypes": [
      "Kanban Board",
      "Task Manager",
      "Cloud App"
    ],
    "subjects": [
      "Computing",
      "ICT",
      "IT",
      "Design Technology"
    ],
    "ibProgrammes": [
      "MYP",
      "DP",
      "CP"
    ],
    "cambridgeLevels": [
      "Lower Sec",
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "10\u201319",
    "difficulty": "Introductory",
    "accessModel": "FREEMIUM",
    "freeTierLimitations": "Free tier includes up to 10 workspace boards with unlimited cards, unlimited members, and 250 workspace command runs per month.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": true,
    "collaborationFeatures": "Card member assignment, due date alerts, shared card checklists, file attachments, and activity audit trails.",
    "privacySafeguarding": "Boards can be set to Private, accessible only to invited students; compliant with standard school data practices.",
    "oneLinePurpose": "Visual card-based task management implementing the Toyota Kanban methodology for personal and team project organization.",
    "description": "A friendly, highly visual board-and-card manager allowing students to organize project stages, drag tasks between columns, and track sub-task checklists.",
    "atlJustification": "Helps students externalize cognitive load: visualizing work-in-progress limits, preventing multitasking, and experiencing satisfaction upon dragging cards to Done.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1\u20132",
        "title": "Personal Homework & Project Board",
        "activity": "Students create lists for Subjects, Doing This Week, Done, and Archive, attaching assignment rubrics to cards."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3\u20134",
        "title": "Cambridge ICT Practical Exam Practice Planner",
        "activity": "Students organize past papers by year and paper number, moving cards as they complete timed practice tests."
      },
      "advanced": {
        "level": "IB DP / Cambridge A Level",
        "title": "Design Technology Criterion C Manufacture Plan",
        "activity": "Students create cards for each fabrication step (3D printing, laser cutting, soldering, assembly), scheduling machine lab reservations."
      }
    },
    "courseworkProjectIdea": "Build an IB MYP Personal Project process journal tracking 6 months of weekly research, creation, and reflection milestones.",
    "syllabusConnections": [
      {
        "curriculum": "IB MYP Personal Project",
        "code": "Objective B",
        "topic": "Planning: Self-Management & Goal Setting"
      },
      {
        "curriculum": "Cambridge AS/A Level IT",
        "code": "9626",
        "topic": "Section 8: Project Management & Milestone Tracking"
      }
    ],
    "alternatives": [
      "GitHub Projects",
      "Todoist Free",
      "Obsidian"
    ],
    "period": 4,
    "group": 12
  },
  {
    "id": "SO-09",
    "atomicNumber": 31,
    "symbol": "Gl",
    "name": "GitLab Community Edition",
    "officialUrl": "https://about.gitlab.com",
    "primaryATL": "Social",
    "secondaryATL": [
      "Self-Management",
      "Thinking"
    ],
    "skillClusters": [
      "Open Source DevOps",
      "Issue Board Planning",
      "Merge Request Workflows"
    ],
    "toolTypes": [
      "Git Platform",
      "Self-Hosted Suite",
      "Open Source"
    ],
    "subjects": [
      "Computer Science"
    ],
    "ibProgrammes": [
      "DP",
      "CP"
    ],
    "cambridgeLevels": [
      "A Level"
    ],
    "recommendedAgeRange": "14\u201319",
    "difficulty": "Advanced",
    "accessModel": "OPEN",
    "freeTierLimitations": "GitLab Community Edition is 100% Free and open-source (MIT). Self-hostable on school servers without seat limits.",
    "browserBased": true,
    "installationRequired": true,
    "offlineSuitable": true,
    "collaborationFeatures": "Merge requests with threaded inline discussions, issue boards with Kanban swimlanes, and built-in wikis.",
    "privacySafeguarding": "Complete on-premise hosting guarantees 100% data sovereignty; zero student data leaves the school physical network.",
    "oneLinePurpose": "Self-hosted open-source Git platform and issue tracker for advanced software engineering cohorts requiring total data privacy.",
    "description": "An open-source DevSecOps platform providing complete source code management, issue tracking, continuous integration, and wiki documentation.",
    "atlJustification": "Instills deep understanding of decentralized team coordination, code governance, and ethical responsibility in shared codebases.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1\u20132",
        "title": "School Lab Issue Tracker Triage",
        "activity": "Students file reproducible bug reports with screenshots and priority tags on a shared lab hardware tracker."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3\u20134",
        "title": "Merge Request Code Review & Conflict Resolution",
        "activity": "Two students intentionally edit the same line of code and negotiate a resolution through the GitLab merge conflict editor."
      },
      "advanced": {
        "level": "IB DP / Cambridge A Level",
        "title": "GitLab CI Automated Python Linter Pipeline",
        "activity": "Students configure a `.gitlab-ci.yml` pipeline that runs flake8 and black linters to enforce clean code conventions across the team."
      }
    },
    "courseworkProjectIdea": "Deploy a self-hosted school software forge where high school CS students publish open-source utilities for the campus.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge AS/A Level CS",
        "code": "9618",
        "topic": "Section 4.1.3: Testing, Maintenance & Version Control"
      },
      {
        "curriculum": "Cambridge AS/A Level IT",
        "code": "9626",
        "topic": "Section 1.2: Open Source vs Proprietary Systems"
      }
    ],
    "alternatives": [
      "GitHub Classroom",
      "CryptPad",
      "Etherpad"
    ],
    "period": 4,
    "group": 13
  },
  {
    "id": "SO-10",
    "atomicNumber": 32,
    "symbol": "Mr",
    "name": "Miro for Education",
    "officialUrl": "https://miro.com/education/",
    "primaryATL": "Social",
    "secondaryATL": [
      "Thinking",
      "Communication"
    ],
    "skillClusters": [
      "Team Design Sprints",
      "Affinity Clustering",
      "Dot-Voting Prioritization"
    ],
    "toolTypes": [
      "Infinite Canvas",
      "Design Thinking Board",
      "Visual Collaboration"
    ],
    "subjects": [
      "Computing",
      "ICT",
      "Design Technology"
    ],
    "ibProgrammes": [
      "MYP",
      "DP",
      "CP"
    ],
    "cambridgeLevels": [
      "Lower Sec",
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "12\u201319",
    "difficulty": "Intermediate",
    "accessModel": "EDU",
    "freeTierLimitations": "Free Education License provides 100 members and unlimited editable boards for verified teachers and students.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": false,
    "collaborationFeatures": "Real-time multi-user cursor tracking, built-in voting sessions, countdown timers, video chat, and Kanban frameworks.",
    "privacySafeguarding": "GDPR/FERPA compliant under education workspaces; boards can be locked to team members without public exposure.",
    "oneLinePurpose": "Infinite collaborative canvas for large-scale team ideation, affinity mapping, and structured design thinking methodologies.",
    "description": "An enterprise-scale digital whiteboard designed for collaborative workshops, user persona mapping, system architecture diagrams, and agile rituals.",
    "atlJustification": "Scaffolds high-energy team synergy, democratic decision-making via dot-voting, and spatial organization of chaotic project ideas.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1\u20132",
        "title": "Team Brainstorm on Smart Home Innovations",
        "activity": "Student teams generate 50 IoT product concepts on sticky notes, then cluster them into feasible vs moonshot categories."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3\u20134",
        "title": "Design Sprint Crazy Eights & Dot-Voting",
        "activity": "Students sketch 8 rapid UI solutions for an accessibility challenge in 8 minutes, followed by an anonymous dot-voting round."
      },
      "advanced": {
        "level": "IB DP / Cambridge A Level",
        "title": "Enterprise Systems Life Cycle (SLC) Flowboard",
        "activity": "Teams map the 5 phases of the Cambridge 9626 IT systems life cycle, detailing stakeholder interviews, DFDs, and testing matrices."
      }
    },
    "courseworkProjectIdea": "Conduct a collaborative 3-day hackathon planning sprint with team boards, backlog swimlanes, and daily standup check-ins.",
    "syllabusConnections": [
      {
        "curriculum": "IB MYP Design",
        "code": "Criterion A & B",
        "topic": "Collaborative Problem Analysis & Solution Generation"
      },
      {
        "curriculum": "Cambridge AS/A Level IT",
        "code": "9626",
        "topic": "Section 8: Systems Life Cycle & Project Management"
      }
    ],
    "alternatives": [
      "FigJam",
      "Excalidraw",
      "CryptPad"
    ],
    "period": 4,
    "group": 14
  },
  {
    "id": "SO-11",
    "atomicNumber": 33,
    "symbol": "Gd",
    "name": "Google Docs",
    "officialUrl": "https://docs.google.com",
    "primaryATL": "Social",
    "secondaryATL": [
      "Communication",
      "Self-Management"
    ],
    "skillClusters": [
      "Concurrent Co-Authoring",
      "Threaded Peer Review",
      "Suggestion Mode Editing"
    ],
    "toolTypes": [
      "Cloud Word Processor",
      "Collaborative Suite",
      "Office App"
    ],
    "subjects": [
      "Computing",
      "ICT",
      "IT",
      "Computer Science"
    ],
    "ibProgrammes": [
      "MYP",
      "DP",
      "CP"
    ],
    "cambridgeLevels": [
      "Lower Sec",
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "8\u201319",
    "difficulty": "Introductory",
    "accessModel": "FREE",
    "freeTierLimitations": "100% Free with Google account. 15GB shared cloud storage. Unlimited collaborators on a document.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": true,
    "collaborationFeatures": "Simultaneous co-authoring, Suggestion Mode (Track Changes), threaded comment discussions, and version audit history.",
    "privacySafeguarding": "FERPA/GDPR compliant under Google Workspace for Education. Granular domain-level permissions prevent unauthorized external sharing.",
    "oneLinePurpose": "Ubiquitous real-time collaborative document editor for group technical reports, peer review sprints, and tracked revisions.",
    "description": "The foundation of cloud collaborative writing, featuring live cursor positions, granular suggestion modes, revision history, and citation plugins.",
    "atlJustification": "Cultivates respectful peer critique, constructive negotiation of language, and shared ownership of research deliverables.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1\u20132",
        "title": "Group Tech Vocabulary Jigsaw",
        "activity": "Students work on assigned sections of a shared document defining computer components, reviewing each other's definitions."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3\u20134",
        "title": "Cambridge ICT Scenario Analysis in Suggestion Mode",
        "activity": "Students review a peer's written analysis of cloud computing vs local storage using Suggestion Mode to recommend technical improvements."
      },
      "advanced": {
        "level": "IB DP / Cambridge A Level",
        "title": "Collaborative Group 4 Science Project Report",
        "activity": "An interdisciplinary team of CS, Physics, and Biology students co-authors a 10-page investigative report with integrated data tables."
      }
    },
    "courseworkProjectIdea": "Facilitate a structured peer-audit round on IB DP Computer Science Criterion A problem statements using comment threads.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge IGCSE ICT",
        "code": "0417",
        "topic": "Section 17: Document Production & Review Techniques"
      },
      {
        "curriculum": "IB DP Group 4 Project",
        "code": "Collaborative Science",
        "topic": "Interdisciplinary Synthesis & Peer Evaluation"
      }
    ],
    "alternatives": [
      "CryptPad",
      "Etherpad",
      "HedgeDoc"
    ],
    "period": 4,
    "group": 15
  },
  {
    "atomicNumber": 34,
    "period": 4,
    "group": 16,
    "symbol": "Fl",
    "name": "Flourish",
    "officialUrl": "https://flourish.studio/",
    "primaryATL": "Research",
    "secondaryATL": [
      "Communication"
    ],
    "skillClusters": [
      "Animated Chart Races",
      "Interactive Storytelling",
      "Scrollytelling"
    ],
    "toolTypes": [
      "Data Storytelling",
      "Interactive Graphics",
      "Cloud Studio"
    ],
    "subjects": [
      "ICT",
      "IT"
    ],
    "ibProgrammes": [
      "MYP",
      "DP"
    ],
    "cambridgeLevels": [
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "12-19",
    "difficulty": "Introductory",
    "accessModel": "FREEMIUM",
    "freeTierLimitations": "Free tier allows unlimited public projects with full access to visualization templates.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": false,
    "collaborationFeatures": "Public web embeds, interactive presentation slide mode, shareable project URLs.",
    "privacySafeguarding": "Public by default on free tier; students should anonymize sensitive datasets before importing.",
    "oneLinePurpose": "Dynamic data storytelling tool for creating animated chart races, hierarchy treemaps, and scrollytelling narratives.",
    "description": "A data visualization platform designed for non-coders to produce animated data stories, interactive scatter plots, and network diagrams.",
    "atlJustification": "Helps students understand longitudinal trends and temporal dynamics in data through animation.",
    "classroomActivities": {
      "beginner": {
        "level": "MYP 1-2",
        "title": "Historical Programming Language Popularity Race",
        "activity": "Students create an animated bar chart race tracing language popularity from Fortran to Python over decades."
      },
      "intermediate": {
        "level": "Cambridge 0417",
        "title": "Global E-Waste Generation Treemap",
        "activity": "Students import national e-waste statistics and configure nested hierarchical treemaps highlighting regional disparities."
      },
      "advanced": {
        "level": "IB DP Digital Society",
        "title": "Surveillance Technology Deployment Timeline",
        "activity": "Students build an interactive scrollytelling timeline analyzing the global proliferation of facial recognition systems."
      }
    },
    "courseworkProjectIdea": "Create an interactive multimedia case study analyzing the digital divide across developing nations.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge IGCSE ICT",
        "code": "0417",
        "topic": "Section 20: Data Analysis"
      },
      {
        "curriculum": "IB DP Digital Society",
        "code": "Strand 3",
        "topic": "Global Issues & Digital Trends"
      }
    ],
    "alternatives": [
      "Datawrapper",
      "RAWGraphs",
      "Tableau Public"
    ],
    "id": "RE-03"
  },
  {
    "id": "TH-06",
    "atomicNumber": 35,
    "symbol": "Tk",
    "name": "Tinkercad Circuits & 3D",
    "officialUrl": "https://www.tinkercad.com",
    "primaryATL": "Thinking",
    "secondaryATL": [
      "Communication",
      "Social"
    ],
    "skillClusters": [
      "Virtual Breadboard Prototyping",
      "Arduino C++ Simulation",
      "3D Parametric CAD"
    ],
    "toolTypes": [
      "Electronics Simulator",
      "3D CAD Studio",
      "Cloud App"
    ],
    "subjects": [
      "Computing",
      "Computer Science",
      "Design Technology"
    ],
    "ibProgrammes": [
      "MYP",
      "DP",
      "CP"
    ],
    "cambridgeLevels": [
      "Lower Sec",
      "IGCSE"
    ],
    "recommendedAgeRange": "10\u201317",
    "difficulty": "Introductory",
    "accessModel": "FREE",
    "freeTierLimitations": "100% Free educational tool by Autodesk. Unlimited 3D designs and circuit simulations; classroom moderation dashboard for teachers.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": false,
    "collaborationFeatures": "Autodesk Classrooms allows teachers to view student designs in real time; students can co-design 3D models and share circuit schematics.",
    "privacySafeguarding": "COPPA & FERPA certified. Teachers can create student nickname accounts that require zero student email addresses or personal data.",
    "oneLinePurpose": "Virtual breadboard, Arduino simulator, and 3D solid modeler for risk-free physical computing and design technology prototyping.",
    "description": "An accessible browser CAD and electronics simulator where students wire breadboards with virtual LEDs, sensors, and microcontrollers, testing Arduino code live.",
    "atlJustification": "Enables safe, rapid prototyping: students make wiring mistakes, blow virtual fuses, and debug Arduino code without destroying physical hardware.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1\u20132",
        "title": "Virtual LED Traffic Light with Arduino C++",
        "activity": "Students wire red, yellow, and green LEDs with 220Omega resistors on a breadboard, writing C++ `digitalWrite()` loops."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3\u20134",
        "title": "Ultrasonic Distance Sensor with Piezo Buzzer",
        "activity": "Students simulate a reversing car proximity sensor: reading pulses from an HC-SR04 sensor and calculating distance in centimeters."
      },
      "advanced": {
        "level": "IB DP / Cambridge A Level",
        "title": "3D Ergonomic Handle Design for Rapid 3D Printing",
        "activity": "Students model a custom parametric hand grip in Tinkercad 3D, calculating volume and exporting `.stl` files for lab slicing."
      }
    },
    "courseworkProjectIdea": "Prototype a functional smart security system combining PIR motion sensors, keypad authentication, and LCD displays.",
    "syllabusConnections": [
      {
        "curriculum": "IB MYP Design",
        "code": "Criterion B & C",
        "topic": "Developing Models & Prototyping Functional Solutions"
      },
      {
        "curriculum": "Cambridge IGCSE CS",
        "code": "0478",
        "topic": "Section 1.3.4: Automated Control Systems & Actuators"
      }
    ],
    "alternatives": [
      "CircuitVerse",
      "FreeCAD",
      "MakeCode"
    ],
    "period": 4,
    "group": 17
  },
  {
    "id": "TH-07",
    "atomicNumber": 36,
    "symbol": "Fc",
    "name": "FreeCAD",
    "officialUrl": "https://www.freecad.org",
    "primaryATL": "Thinking",
    "secondaryATL": [
      "Self-Management"
    ],
    "skillClusters": [
      "Parametric CAD Modeling",
      "Constraint-Based Sketching",
      "CAM CNC Toolpaths"
    ],
    "toolTypes": [
      "Parametric CAD",
      "Engineering Modeler",
      "Open Source"
    ],
    "subjects": [
      "Design Technology"
    ],
    "ibProgrammes": [
      "MYP",
      "DP",
      "CP"
    ],
    "cambridgeLevels": [
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "14\u201319",
    "difficulty": "Advanced",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free and open-source software (LGPL-2.1+). Zero fees, zero licensing limits, fully offline parametric CAD suite.",
    "browserBased": false,
    "installationRequired": true,
    "offlineSuitable": true,
    "collaborationFeatures": "STEP/IGES open standard engineering file export; modular Python architecture with scriptable feature trees.",
    "privacySafeguarding": "Zero network telemetry. All engineering designs and mechanical drawings remain securely on student computer storage.",
    "oneLinePurpose": "Open-source parametric 3D CAD modeler for engineering mechanical assemblies, constraint-based sketching, and CNC toolpath generation.",
    "description": "A general-purpose parametric 3D modeler where students define mechanical parts by specifying exact dimensional constraints and extrusion parameters.",
    "atlJustification": "Instills engineering precision: students transition from artistic shapes to mathematical constraints (tangency, perpendicularity, tolerances).",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1\u20132",
        "title": "Constraint-Based 2D Sketching Exercise",
        "activity": "Students sketch a mounting bracket, applying horizontal, vertical, and radius constraints until the sketch is fully constrained (green)."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3\u20134",
        "title": "Parametric Enclosure for Arduino Microcontroller",
        "activity": "Students design an electronics case with parametric wall thickness and screw bosses that automatically update if board dimensions change."
      },
      "advanced": {
        "level": "IB DP / Cambridge A Level",
        "title": "Multi-Part Mechanical Assembly & Tolerances",
        "activity": "Students model a spur gear train in FreeCAD's Assembly workbench, verifying gear meshing ratios and 3D printing clearances."
      }
    },
    "courseworkProjectIdea": "Engineer a custom parametric assistive prosthetic gripper meeting strict anthropometric constraints for an IB DP Design project.",
    "syllabusConnections": [
      {
        "curriculum": "IB DP Design Technology",
        "code": "Topic 3 & 4",
        "topic": "CAD Modeling, Raw Materials & Mechanical Manufacturing"
      },
      {
        "curriculum": "IB MYP Design",
        "code": "Criterion C",
        "topic": "Technical Drawing & Dimensional Manufacturing Plans"
      }
    ],
    "alternatives": [
      "Tinkercad Circuits",
      "Blender 3D"
    ],
    "period": 4,
    "group": 18
  },
  {
    "id": "CO-08",
    "atomicNumber": 37,
    "symbol": "Rv",
    "name": "Reveal.js",
    "officialUrl": "https://revealjs.com",
    "primaryATL": "Communication",
    "secondaryATL": [
      "Thinking"
    ],
    "skillClusters": [
      "HTML/CSS Presentation",
      "Interactive Code Embedding",
      "Web-Based Storytelling"
    ],
    "toolTypes": [
      "Presentation Framework",
      "Web Engine",
      "Open Source"
    ],
    "subjects": [
      "Computing",
      "Computer Science"
    ],
    "ibProgrammes": [
      "MYP",
      "DP"
    ],
    "cambridgeLevels": [
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "14\u201319",
    "difficulty": "Advanced",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free and open-source (MIT). Zero costs, hostable on any static web server or local filesystem.",
    "browserBased": true,
    "installationRequired": true,
    "offlineSuitable": true,
    "collaborationFeatures": "Tracked via Git repository; students co-author HTML/CSS/JS slide files and review pull requests.",
    "privacySafeguarding": "Zero third-party tracking; runs completely locally in the browser or on student GitHub Pages repositories.",
    "oneLinePurpose": "Open-source HTML presentation framework featuring 3D transitions, syntax highlighting, and executable JavaScript demos.",
    "description": "A developer-centric framework turning web standards (HTML, CSS, Markdown) into presentation decks with nested 2D slide grids and speaker notes.",
    "atlJustification": "Transforms presentations into an authentic coding exercise; students demonstrate mastery of HTML semantics, CSS cascades, and code embedding.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1\u20132",
        "title": "HTML/CSS Mini Slide Deck",
        "activity": "Students customize an HTML slide file with custom CSS background colors and styled headings explaining Boolean operators."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3\u20134",
        "title": "Cambridge CS Data Representation Slide Deck",
        "activity": "Students author slides containing live two's complement binary conversion examples with interactive reveal fragments."
      },
      "advanced": {
        "level": "IB DP / Cambridge A Level",
        "title": "Interactive Algorithm Visualizer Presentation",
        "activity": "Students embed an interactive JavaScript Canvas simulation of Dijkstra's algorithm directly inside their presentation slide deck."
      }
    },
    "courseworkProjectIdea": "Create an interactive web-based revision portal for Cambridge 9618 Computer Science Paper 3 advanced theory topics.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge AS/A Level CS",
        "code": "9618",
        "topic": "Section 3.1: Data Representation & User Interfaces"
      },
      {
        "curriculum": "IB DP Computer Science",
        "code": "Topic 2",
        "topic": "Computer Organisation & Software Presentation"
      }
    ],
    "alternatives": [
      "Marp",
      "Google Slides",
      "Canva for Education"
    ],
    "period": 5,
    "group": 1
  },
  {
    "id": "CO-09",
    "atomicNumber": 38,
    "symbol": "Mp",
    "name": "Marp (Markdown Presentation)",
    "officialUrl": "https://marp.app",
    "primaryATL": "Communication",
    "secondaryATL": [
      "Thinking",
      "Self-Management"
    ],
    "skillClusters": [
      "Code-to-Slide Publishing",
      "Reproducible Typography",
      "Technical Slide Decks"
    ],
    "toolTypes": [
      "CLI Tool",
      "VS Code Extension",
      "Open Source"
    ],
    "subjects": [
      "Computing",
      "Computer Science"
    ],
    "ibProgrammes": [
      "MYP",
      "DP"
    ],
    "cambridgeLevels": [
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "13\u201319",
    "difficulty": "Intermediate",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free and open-source software (MIT). Unlimited slide decks, exports directly to HTML, PDF, PPTX, and PNG.",
    "browserBased": false,
    "installationRequired": true,
    "offlineSuitable": true,
    "collaborationFeatures": "Slides are plain text `.md` files version-controlled seamlessly via Git and GitHub pull requests.",
    "privacySafeguarding": "Zero network tracking; operates entirely within the local editor (e.g. VS Code extension) with zero cloud dependencies.",
    "oneLinePurpose": "Compile lightweight Markdown documents into elegant developer slide decks with zero UI clutter and perfect code syntax highlighting.",
    "description": "An open-source ecosystem that transforms plain Markdown text into styled presentation slides using clean CSS themes and instant live previews.",
    "atlJustification": "Separates content authoring from visual styling; teaches computer science students how to communicate technical code snippets cleanly without layout fiddling.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1\u20132",
        "title": "Markdown Slide Deck on Computer Peripherals",
        "activity": "Students write a 5-slide presentation in plain Markdown featuring headers, bullet lists, bold emphasis, and image links."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3\u20134",
        "title": "Python Sorting Algorithm Slide Walkthrough",
        "activity": "Students author slides containing formatted Python code blocks for Bubble Sort and Insertion Sort with formatted complexity tables."
      },
      "advanced": {
        "level": "IB DP / Cambridge A Level",
        "title": "Automated CI/CD Slide Deck Deployment",
        "activity": "Students write a presentation in Markdown that automatically builds into a PDF and publishes to GitHub Pages via a GitHub Actions workflow."
      }
    },
    "courseworkProjectIdea": "Build a reusable Markdown template repository for all IB Computer Science student presentations across the academic year.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge AS/A Level CS",
        "code": "9618",
        "topic": "Section 4.1: Software Development & Documentation"
      },
      {
        "curriculum": "IB DP Computer Science",
        "code": "Criterion A & B",
        "topic": "Planning & Documentation Standards"
      }
    ],
    "alternatives": [
      "Reveal.js",
      "Google Slides",
      "Canva for Education"
    ],
    "period": 5,
    "group": 2
  },
  {
    "id": "SM-09",
    "atomicNumber": 39,
    "symbol": "Gc",
    "name": "Google Calendar",
    "officialUrl": "https://calendar.google.com",
    "primaryATL": "Self-Management",
    "secondaryATL": [
      "Social"
    ],
    "skillClusters": [
      "Time-Blocking",
      "Milestone Scheduling",
      "Deep Work Lab Preservation"
    ],
    "toolTypes": [
      "Calendar",
      "Time Planner",
      "Cloud Suite"
    ],
    "subjects": [
      "Computing",
      "ICT",
      "IT",
      "Computer Science"
    ],
    "ibProgrammes": [
      "MYP",
      "DP",
      "CP"
    ],
    "cambridgeLevels": [
      "Lower Sec",
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "11\u201319",
    "difficulty": "Introductory",
    "accessModel": "FREE",
    "freeTierLimitations": "100% Free with Google account. Unlimited calendars, appointment scheduling, event notifications, and sharing.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": true,
    "collaborationFeatures": "Shared group calendars for project deadlines, peer meeting invitations, and automated reminder alerts.",
    "privacySafeguarding": "FERPA/GDPR compliant under school Google Workspace domain; students can maintain strictly private personal calendars.",
    "oneLinePurpose": "Time-blocking and deadline scheduling to carve out protected deep-work sessions for programming and portfolio drafting.",
    "description": "The standard cloud calendar suite enabling color-coded time-blocking, notification alerts, meeting scheduling, and shared cohort revision timetables.",
    "atlJustification": "Transforms passive deadline awareness into active time-blocking: students budget hours realistically rather than cramming at the last minute.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1\u20132",
        "title": "Creating a Balanced Weekly Study Timetable",
        "activity": "Students color-code blocks for School (blue), Sports/Rest (green), Coding Studio (purple), and Homework (yellow)."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3\u20134",
        "title": "Cambridge Exam Countdown & Revision Blocking",
        "activity": "Students map the 6-week Cambridge exam window, scheduling 45-minute revision blocks 3 times per week."
      },
      "advanced": {
        "level": "IB DP / Cambridge A Level",
        "title": "Time-Audit vs Predicted Schedule Experiment",
        "activity": "Students compare their planned time-blocks against an empirical Clockify audit, calculating their estimation error margin."
      }
    },
    "courseworkProjectIdea": "Build and manage a shared community calendar for the school computer science club hackathons and guest lecture series.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge AS/A Level IT",
        "code": "9626",
        "topic": "Section 8: Critical Path Analysis & Project Milestones"
      },
      {
        "curriculum": "IB DP Core: Extended Essay",
        "code": "EE Timeline",
        "topic": "Independent Research Scheduling & Viva Appointments"
      }
    ],
    "alternatives": [
      "Clockify Free",
      "Trello Free",
      "Todoist Free"
    ],
    "period": 5,
    "group": 3
  },
  {
    "id": "SM-10",
    "atomicNumber": 40,
    "symbol": "Ck",
    "name": "Clockify Free",
    "officialUrl": "https://clockify.me",
    "primaryATL": "Self-Management",
    "secondaryATL": [
      "Research"
    ],
    "skillClusters": [
      "Time Tracking Telemetry",
      "Productivity Auditing",
      "Phase Expenditure Analysis"
    ],
    "toolTypes": [
      "Time Tracker",
      "Productivity Logger",
      "Cloud & Desktop"
    ],
    "subjects": [
      "Computing",
      "Computer Science",
      "Design Technology"
    ],
    "ibProgrammes": [
      "MYP",
      "DP",
      "CP"
    ],
    "cambridgeLevels": [
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "13\u201319",
    "difficulty": "Introductory",
    "accessModel": "FREE",
    "freeTierLimitations": "Free tier has unlimited tracking, unlimited projects, unlimited users, and comprehensive exportable CSV/PDF summary reports.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": true,
    "collaborationFeatures": "Team workspaces allow teachers to observe aggregate project hours across design, coding, testing, and debugging phases.",
    "privacySafeguarding": "GDPR compliant; students track time voluntarily without invasive automated desktop surveillance or keystroke logging.",
    "oneLinePurpose": "Empirical time tracking logger to measure hours invested across design, coding, testing, and debugging phases.",
    "description": "A clean time-tracking platform with a stopwatch timer, project tagging, and visual reports that reveal exactly where student effort is expended.",
    "atlJustification": "Builds metacognitive self-awareness: students discover how long debugging actually takes compared to writing initial syntax, curing optimism bias.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1\u20132",
        "title": "Scratch Studio Time Logger",
        "activity": "Students track minutes spent Drawing Sprites vs Writing Code Blocks, calculating their effort distribution ratio."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3\u20134",
        "title": "Debugging vs Coding Time Telemetry",
        "activity": "During a 3-week programming unit, students tag timer entries with `#WritingCode` vs `#DebuggingBugs` and plot the ratio."
      },
      "advanced": {
        "level": "IB DP / Cambridge A Level",
        "title": "IB DP Criterion B Development Time Audit",
        "activity": "Students log every hour of their software development lifecycle, exporting a formal audit report validating their Criterion B Record of Tasks."
      }
    },
    "courseworkProjectIdea": "Publish a data-driven personal reflection analyzing how algorithmic complexity directly correlates with debugging time expenditure.",
    "syllabusConnections": [
      {
        "curriculum": "IB DP Computer Science",
        "code": "Criterion B",
        "topic": "Detailed Record of Tasks & Development Time Log"
      },
      {
        "curriculum": "Cambridge AS/A Level CS",
        "code": "9618",
        "topic": "Section 4.1: Software Estimation & Effort Tracking"
      }
    ],
    "alternatives": [
      "Pomofocus",
      "Google Calendar",
      "Trello Free"
    ],
    "period": 5,
    "group": 4
  },
  {
    "id": "SM-11",
    "atomicNumber": 41,
    "symbol": "Ak",
    "name": "Anki Spaced Repetition",
    "officialUrl": "https://apps.ankiweb.net",
    "primaryATL": "Self-Management",
    "secondaryATL": [
      "Thinking"
    ],
    "skillClusters": [
      "Spaced Repetition Recall",
      "Active Recall Flashcards",
      "Syntax Invariant Memorisation"
    ],
    "toolTypes": [
      "Spaced Repetition Engine",
      "Desktop & Mobile App",
      "Open Source"
    ],
    "subjects": [
      "Computing",
      "ICT",
      "IT",
      "Computer Science"
    ],
    "ibProgrammes": [
      "MYP",
      "DP"
    ],
    "cambridgeLevels": [
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "13\u201319",
    "difficulty": "Intermediate",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free and open-source (AGPLv3) on desktop and Android. Free cloud synchronization via AnkiWeb.",
    "browserBased": false,
    "installationRequired": true,
    "offlineSuitable": true,
    "collaborationFeatures": "Export and share curated `.apkg` flashcard decks among peers and study groups.",
    "privacySafeguarding": "Zero tracking; decks reside on local disk, with optional open-source synchronization server support.",
    "oneLinePurpose": "Intelligent flashcard software using the SM-2 algorithm to optimize long-term memory consolidation of syntax, logic, and theory.",
    "description": "A scientifically validated spaced repetition flashcard platform that schedules card reviews at the precise moment neural forgetting begins.",
    "atlJustification": "Transforms cramming into sustainable long-term semantic consolidation: students retain exact Cambridge definitions and syntax invariants effortlessly.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1\u20132",
        "title": "Computer Science Acronym Recall Deck",
        "activity": "Students build a 20-card deck testing definitions of RAM, ROM, CPU, ALU, SSD, LAN, WAN, and URL."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3\u20134",
        "title": "Cambridge 0478 Logic Gate Truth Tables & Invariants",
        "activity": "Students create cloze-deletion cards testing XOR, NAND, and NOR truth table outputs under all input combinations."
      },
      "advanced": {
        "level": "IB DP / Cambridge A Level",
        "title": "Assembly Language Opcode & Addressing Mode Mastery",
        "activity": "Students master Cambridge 9618 assembly mnemonics (LDI, LDD, STO, CMP, JPE, JPN) with daily 5-minute Anki review streaks."
      }
    },
    "courseworkProjectIdea": "Author a master Cambridge 9618 Computer Science Anki deck with 300 cards covering all Paper 1 and Paper 3 syllabus objectives.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge AS/A Level CS",
        "code": "9618",
        "topic": "Section 1.3: Hardware & Assembly Language Opcodes"
      },
      {
        "curriculum": "Cambridge IGCSE CS",
        "code": "0478",
        "topic": "Section 1.3: Logic Gates & Truth Tables"
      }
    ],
    "alternatives": [
      "Obsidian",
      "Logseq"
    ],
    "period": 5,
    "group": 5
  },
  {
    "id": "SM-12",
    "atomicNumber": 42,
    "symbol": "Tg",
    "name": "Focusmate Body-Doubling",
    "officialUrl": "https://www.focusmate.com",
    "primaryATL": "Self-Management",
    "secondaryATL": [
      "Social"
    ],
    "skillClusters": [
      "Virtual Body-Doubling",
      "Mutual Accountability",
      "Procrastination Elimination"
    ],
    "toolTypes": [
      "Accountability Platform",
      "Video Session",
      "Web Service"
    ],
    "subjects": [
      "Computing",
      "Computer Science"
    ],
    "ibProgrammes": [
      "DP",
      "CP"
    ],
    "cambridgeLevels": [
      "A Level"
    ],
    "recommendedAgeRange": "16\u201319",
    "difficulty": "Introductory",
    "accessModel": "FREEMIUM",
    "freeTierLimitations": "Free tier allows 3 sessions per week of 25, 50, or 75 minutes each with a matched accountability partner.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": false,
    "collaborationFeatures": "1-on-1 scheduled video co-working sessions where partners state their intentions and work in silent mutual presence.",
    "privacySafeguarding": "Requires verified account; best used for senior students (16+) or mirrored inside school peer-buddy programs.",
    "oneLinePurpose": "Structured 1-on-1 virtual body-doubling sessions where learners state clear goals and work silently alongside an accountability partner.",
    "description": "An accountability service connecting students for focused 50-minute study appointments: you state your goal at the start, work on mute, and debrief at the end.",
    "atlJustification": "Leverages social psychology (Hawthorne effect and body doubling) to overcome executive dysfunction, initiation friction, and procrastination.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1\u20132",
        "title": "In-Class \"Pair Study Buddy\" Protocol",
        "activity": "Students sit in pairs, state their specific 20-minute programming goal aloud, work in silence, and check each other's progress."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3\u20134",
        "title": "Timed Past-Paper Accountability Sprint",
        "activity": "Senior students pair up for an after-school 50-minute session to complete and mark a Cambridge 0478 Paper 2 past exam paper."
      },
      "advanced": {
        "level": "IB DP / Cambridge A Level",
        "title": "Independent Extended Essay Writing Block",
        "activity": "Senior students book Saturday morning focus sessions to draft sections of their Computer Science Extended Essay without digital distraction."
      }
    },
    "courseworkProjectIdea": "Establish an after-school peer-mentorship body-doubling schedule between senior IB DP coders and junior MYP robotics students.",
    "syllabusConnections": [
      {
        "curriculum": "IB Core: Approaches to Learning",
        "code": "Affective Skills",
        "topic": "Overcoming Procrastination & Maintaining Motivation"
      },
      {
        "curriculum": "Cambridge A Level Preparation",
        "code": "Independent Study",
        "topic": "Self-Regulated Learning & Extended Project Delivery"
      }
    ],
    "alternatives": [
      "Pomofocus",
      "Clockify Free"
    ],
    "period": 5,
    "group": 6
  },
  {
    "atomicNumber": 43,
    "period": 5,
    "group": 7,
    "symbol": "Zt",
    "name": "Zettlr",
    "officialUrl": "https://www.zettlr.com/",
    "primaryATL": "Self-Management",
    "secondaryATL": [
      "Research",
      "Communication"
    ],
    "skillClusters": [
      "Academic Markdown",
      "Zettelkasten Method",
      "Citation Integration"
    ],
    "toolTypes": [
      "Markdown Editor",
      "Open Source",
      "Desktop Suite"
    ],
    "subjects": [
      "ICT",
      "Computing"
    ],
    "ibProgrammes": [
      "DP",
      "CP"
    ],
    "cambridgeLevels": [
      "A Level"
    ],
    "recommendedAgeRange": "15-19",
    "difficulty": "Intermediate",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free and open source (GPLv3). Zero accounts, completely local desktop software.",
    "browserBased": false,
    "installationRequired": true,
    "offlineSuitable": true,
    "collaborationFeatures": "Local git repository support, PDF/LaTeX export via Pandoc.",
    "privacySafeguarding": "Complete data sovereignty. All notes stored as plain UTF-8 text on student machine.",
    "oneLinePurpose": "Academic Markdown editor designed for rigorous literature review and citation-linked research notes.",
    "description": "A desktop markdown editor tailored for researchers and students, integrating live Zotero bibliographies, statistics, and focus modes.",
    "atlJustification": "Cultivates disciplined academic writing habits and seamless citation management during extended inquiries.",
    "classroomActivities": {
      "beginner": {
        "level": "MYP 4-5",
        "title": "Citation-Linked Essay Outline",
        "activity": "Students configure a citation key linking their notes to a Zotero bibliography file (.bib)."
      },
      "intermediate": {
        "level": "Cambridge 9626",
        "title": "Structured Literature Review",
        "activity": "Students tag notes with YAML frontmatter to track research questions across multiple sources."
      },
      "advanced": {
        "level": "IB DP Extended Essay",
        "title": "Automated Pandoc PDF Compilation",
        "activity": "Students compile a 4,000-word academic paper with footnotes, mathematical formulae, and bibliography directly to PDF."
      }
    },
    "courseworkProjectIdea": "Author and format an IB Extended Essay or Cambridge IPQ research paper adhering strictly to APA standards.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge AS/A Level IT",
        "code": "9626",
        "topic": "Section 18: Document Production"
      },
      {
        "curriculum": "IB DP Core",
        "code": "EE",
        "topic": "Extended Essay Academic Research & Citations"
      }
    ],
    "alternatives": [
      "Obsidian",
      "Joplin",
      "Logseq"
    ],
    "id": "SM-13"
  },
  {
    "atomicNumber": 44,
    "period": 5,
    "group": 8,
    "symbol": "Dn",
    "name": "Dendron",
    "officialUrl": "https://www.dendron.so/",
    "primaryATL": "Self-Management",
    "secondaryATL": [
      "Thinking"
    ],
    "skillClusters": [
      "Hierarchical Note Organization",
      "Schema Enforced Notes",
      "Knowledge Refactoring"
    ],
    "toolTypes": [
      "Hierarchical PKM",
      "VS Code Extension",
      "Open Source"
    ],
    "subjects": [
      "Computer Science",
      "Computing"
    ],
    "ibProgrammes": [
      "DP"
    ],
    "cambridgeLevels": [
      "A Level"
    ],
    "recommendedAgeRange": "14-19",
    "difficulty": "Advanced",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free open-source VS Code extension.",
    "browserBased": false,
    "installationRequired": true,
    "offlineSuitable": true,
    "collaborationFeatures": "Git synchronization, multi-vault workspaces, static website publishing.",
    "privacySafeguarding": "Completely offline files stored in standard local directories.",
    "oneLinePurpose": "Hierarchical, schema-driven note-taking tool that scales with large computer science knowledge bases.",
    "description": "A note-taking tool for developers that uses dot-delimited hierarchies (e.g. comp.hardware.cpu) to maintain structure without rigid folders.",
    "atlJustification": "Forces students to classify knowledge systematically, practicing hierarchical taxonomy and mental models.",
    "classroomActivities": {
      "beginner": {
        "level": "MYP 4-5",
        "title": "Hierarchical Hardware Notes",
        "activity": "Students create dot-notated notes structuring input, output, storage, and processing devices."
      },
      "intermediate": {
        "level": "Cambridge 9618",
        "title": "Algorithm Schema Definition",
        "activity": "Students apply note schemas requiring fields for Time Complexity, Space Complexity, and Pseudocode."
      },
      "advanced": {
        "level": "IB DP Computer Science",
        "title": "Syllabus Mastery Map",
        "activity": "Students map all 7 DP CS topics into a published static knowledge base with automated backlinks."
      }
    },
    "courseworkProjectIdea": "Build an open-source technical handbook covering all Cambridge 9618 programming concepts.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge AS/A Level CS",
        "code": "9618",
        "topic": "Section 1: Theory Fundamentals"
      },
      {
        "curriculum": "IB DP Computer Science",
        "code": "Core Topic 1",
        "topic": "System Fundamentals"
      }
    ],
    "alternatives": [
      "Foam PKM",
      "Obsidian",
      "Logseq"
    ],
    "id": "SM-14"
  },
  {
    "atomicNumber": 45,
    "period": 5,
    "group": 9,
    "symbol": "Rn",
    "name": "RemNote",
    "officialUrl": "https://www.remnote.com/",
    "primaryATL": "Self-Management",
    "secondaryATL": [
      "Thinking"
    ],
    "skillClusters": [
      "Spaced Repetition Flashcards",
      "Concept Linking",
      "Active Recall"
    ],
    "toolTypes": [
      "Flashcard PKM",
      "Learning Journal",
      "Web & Desktop"
    ],
    "subjects": [
      "Computing",
      "Computer Science"
    ],
    "ibProgrammes": [
      "MYP",
      "DP"
    ],
    "cambridgeLevels": [
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "12-19",
    "difficulty": "Introductory",
    "accessModel": "FREEMIUM",
    "freeTierLimitations": "Generous free plan with unlimited notes and flashcards on web and mobile.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": true,
    "collaborationFeatures": "Shareable flashcard decks, exportable document outlines.",
    "privacySafeguarding": "End-to-end local knowledge base option available on desktop.",
    "oneLinePurpose": "All-in-one note-taking tool that automatically generates spaced-repetition flashcards from lecture notes.",
    "description": "Seamlessly integrates active recall flashcards into bulleted notes, helping students retain complex computer science terminology.",
    "atlJustification": "Scaffolds metacognitive revision habits: turns passive reading into active testing cycles aligned with cognitive science.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1-2",
        "title": "Binary Prefixes Deck",
        "activity": "Students type notes defining Kibi, Mebi, Gibi, and practice the generated flashcards daily."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3-4",
        "title": "Networking Protocols Concept Cards",
        "activity": "Students author bidirectional flashcards for HTTP, FTP, POP3, and SMTP ports and security properties."
      },
      "advanced": {
        "level": "IB DP / Cambridge A Level",
        "title": "Data Structures Complexity Matrix",
        "activity": "Students create cloze-deletion flashcards testing worst-case Big-O notation for tree traversal algorithms."
      }
    },
    "courseworkProjectIdea": "Construct a collaborative revision deck for the entire Cambridge 0478 syllabus and track peer mastery scores.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge IGCSE Computer Science",
        "code": "0478",
        "topic": "Section 1: Computer Systems Fundamentals"
      },
      {
        "curriculum": "IB DP Computer Science",
        "code": "Paper 1",
        "topic": "Theory Concepts & Terminology"
      }
    ],
    "alternatives": [
      "Anki",
      "Quizlet",
      "Obsidian Spaced Repetition"
    ],
    "id": "SM-15"
  },
  {
    "atomicNumber": 46,
    "period": 5,
    "group": 10,
    "symbol": "Fp",
    "name": "Freeplane",
    "officialUrl": "https://www.freeplane.org/",
    "primaryATL": "Self-Management",
    "secondaryATL": [
      "Thinking"
    ],
    "skillClusters": [
      "Mind Mapping",
      "Concept Decomposition",
      "Visual Knowledge Structuring"
    ],
    "toolTypes": [
      "Mind Mapper",
      "Open Source",
      "Desktop App"
    ],
    "subjects": [
      "Computing",
      "IT",
      "Design Technology"
    ],
    "ibProgrammes": [
      "MYP",
      "DP"
    ],
    "cambridgeLevels": [
      "Lower Sec",
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "11-19",
    "difficulty": "Introductory",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free and open source (GPLv2). Unlimited mind maps, completely offline.",
    "browserBased": false,
    "installationRequired": true,
    "offlineSuitable": true,
    "collaborationFeatures": "Export to HTML, XML, SVG, PDF, and image formats.",
    "privacySafeguarding": "100% Offline application with zero cloud storage or student tracking.",
    "oneLinePurpose": "Powerful open-source mind mapping application for organizing complex syllabi, projects, and brainstorms.",
    "description": "A desktop mind mapping software enabling visual brainstorming, task breakdown, note hyperlinking, and structural outline navigation.",
    "atlJustification": "Enhances non-linear divergent thinking and structured hierarchical decomposition of software requirements.",
    "classroomActivities": {
      "beginner": {
        "level": "MYP 1-2",
        "title": "Cyber Hygiene Threat Tree",
        "activity": "Students brainstorm malware categories, phishing types, and hardware vulnerabilities into a branch tree."
      },
      "intermediate": {
        "level": "Cambridge 0417",
        "title": "Systems Life Cycle (SLC) Breakdown",
        "activity": "Students map the 6 stages of SLC with required deliverables and testing milestones at each node."
      },
      "advanced": {
        "level": "IB DP Design Technology",
        "title": "User Centered Design Problem Space",
        "activity": "Students deconstruct a client brief into constraints, anthropometric factors, and material selections."
      }
    },
    "courseworkProjectIdea": "Develop an architectural mind map detailing every class, method, and variable for an IB DP Criterion C programming project.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge IGCSE ICT",
        "code": "0417",
        "topic": "Section 7: Systems Life Cycle"
      },
      {
        "curriculum": "IB MYP Design",
        "code": "Criterion A",
        "topic": "Inquiring and Analyzing"
      }
    ],
    "alternatives": [
      "XMind",
      "MindMup",
      "Draw.io"
    ],
    "id": "SM-16"
  },
  {
    "atomicNumber": 47,
    "period": 5,
    "group": 11,
    "symbol": "Ta",
    "name": "Taiga Agile",
    "officialUrl": "https://taiga.io/",
    "primaryATL": "Social",
    "secondaryATL": [
      "Self-Management"
    ],
    "skillClusters": [
      "Scrum & Kanban Sprints",
      "User Story Estimation",
      "Burndown Charts"
    ],
    "toolTypes": [
      "Agile Project Manager",
      "Open Source",
      "Web App"
    ],
    "subjects": [
      "Computing",
      "Computer Science"
    ],
    "ibProgrammes": [
      "MYP",
      "DP",
      "CP"
    ],
    "cambridgeLevels": [
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "13-19",
    "difficulty": "Intermediate",
    "accessModel": "FREEMIUM",
    "freeTierLimitations": "Free tier includes public projects with full Scrum and Kanban capabilities; open-source self-hostable.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": false,
    "collaborationFeatures": "Sprint planning, point poker estimation, team role management, burndown velocity charts.",
    "privacySafeguarding": "European data hosting; GDPR compliant; strict team role permissions.",
    "oneLinePurpose": "Open-source agile project management tool teaching students Scrum ceremonies, user stories, and sprint tracking.",
    "description": "A specialized project tracker built for cross-functional teams, offering Scrum sprint boards, story point poker, and visual epics.",
    "atlJustification": "Teaches authentic software engineering teamwork: shared accountability, incremental delivery, and retrospective reflection.",
    "classroomActivities": {
      "beginner": {
        "level": "MYP 3-4",
        "title": "Game Development Sprint 1",
        "activity": "Student pairs draft User Stories ('As a player, I want...') and assign story points using Fibonacci numbers."
      },
      "intermediate": {
        "level": "Cambridge 9618",
        "title": "Coursework Milestone Tracking",
        "activity": "Teams manage sprint backlog items and track daily velocity on a real-time burndown chart."
      },
      "advanced": {
        "level": "IB DP Computer Science",
        "title": "Client Feature Prioritization",
        "activity": "Students organize user requirements into Epics and conduct sprint review demos for external stakeholders."
      }
    },
    "courseworkProjectIdea": "Coordinate a 4-week team software engineering hackathon managing all deliverables through Taiga sprints.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge AS/A Level CS",
        "code": "9618",
        "topic": "Section 2.1: Software Development Life Cycle"
      },
      {
        "curriculum": "IB DP Computer Science",
        "code": "Criterion B",
        "topic": "Solution Overview & Record of Tasks"
      }
    ],
    "alternatives": [
      "GitHub Projects",
      "Trello",
      "Jira"
    ],
    "id": "SO-12"
  },
  {
    "id": "SO-13",
    "atomicNumber": 48,
    "symbol": "Ln",
    "name": "Codecks",
    "officialUrl": "https://www.codecks.io",
    "primaryATL": "Social",
    "secondaryATL": [
      "Self-Management",
      "Thinking"
    ],
    "skillClusters": [
      "Card-Based Agile Planning",
      "Game Dev Team Roles",
      "Playful Milestone Tracking"
    ],
    "toolTypes": [
      "Agile Project Tracker",
      "Kanban Board",
      "Student Game Studio"
    ],
    "subjects": [
      "Computing",
      "Computer Science",
      "Design Technology"
    ],
    "ibProgrammes": [
      "MYP",
      "DP",
      "CP"
    ],
    "cambridgeLevels": [
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "12\u201319",
    "difficulty": "Intermediate",
    "accessModel": "FREEMIUM",
    "freeTierLimitations": "Free tier supports small teams with unlimited cards, decks, and basic milestone tracking. Ideal for classroom project groups.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": false,
    "collaborationFeatures": "Card decks for game art, code, and design; hand assignment, sprint journeys, and playful milestone badges.",
    "privacySafeguarding": "GDPR compliant; team projects are private and invitation-only, keeping student development logs secure.",
    "oneLinePurpose": "Playful card-based project management tool specifically tailored for student game development and multidisciplinary tech teams.",
    "description": "An agile project tracker styled like a collectible card game, where tasks are dealt as cards, assigned to team roles, and played into milestone decks.",
    "atlJustification": "Transforms dry project management into an engaging, empathetic team ritual: students clarify roles, negotiate workloads, and celebrate peer contributions.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1\u20132",
        "title": "Scratch Studio Task Card Relay",
        "activity": "Student pairs divide game development into Artist and Programmer cards, tracking progress on a shared deck."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3\u20134",
        "title": "Team Pygame Project Backlog Management",
        "activity": "Teams break down a 2D arcade game into Hero Movement, Enemy AI, and Sound FX cards, prioritizing tasks by sprint difficulty."
      },
      "advanced": {
        "level": "IB DP / Cambridge A Level",
        "title": "Godot Engine Multi-Role Sprint Coordination",
        "activity": "Students manage a 4-person team (Lead Dev, Physics Programmer, Level Designer, QA Tester) using hero journeys and milestone decks."
      }
    },
    "courseworkProjectIdea": "Coordinate an interdisciplinary game jam where students build educational games teaching Cambridge 0478 logic gates.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge AS/A Level CS",
        "code": "9618",
        "topic": "Section 4.1: Software Development Teams & Sprint Iteration"
      },
      {
        "curriculum": "IB MYP Design",
        "code": "Criterion B",
        "topic": "Planning for Solution Creation & Task Division"
      }
    ],
    "alternatives": [
      "Trello",
      "GitHub Projects",
      "Miro for Education"
    ],
    "period": 5,
    "group": 12
  },
  {
    "atomicNumber": 49,
    "period": 5,
    "group": 13,
    "symbol": "Ct",
    "name": "CodeTogether",
    "officialUrl": "https://www.codetogether.com/",
    "primaryATL": "Social",
    "secondaryATL": [
      "Thinking"
    ],
    "skillClusters": [
      "Cross-IDE Live Coding",
      "Driver-Navigator Rotations",
      "Secure Peer Debugging"
    ],
    "toolTypes": [
      "Live Coding Extension",
      "Pair Programming",
      "End-to-End Encrypted"
    ],
    "subjects": [
      "Computer Science",
      "Computing"
    ],
    "ibProgrammes": [
      "MYP",
      "DP"
    ],
    "cambridgeLevels": [
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "12-19",
    "difficulty": "Introductory",
    "accessModel": "FREEMIUM",
    "freeTierLimitations": "Free plan supports multi-user collaborative sessions up to 1 hour with full cursor sync.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": false,
    "collaborationFeatures": "Simultaneous live coding across VS Code, IntelliJ, and Eclipse; student join via browser without software install.",
    "privacySafeguarding": "End-to-end encrypted; source code never touches third-party cloud servers.",
    "oneLinePurpose": "Cross-IDE real-time collaborative coding enabling seamless peer pair programming and teacher live code interventions.",
    "description": "Enables instant live coding sessions where peers or teachers join the host's editor from any web browser without cloning repositories.",
    "atlJustification": "Facilitates real-time pair programming, allowing students to alternate Driver and Navigator roles fluidly.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1-2",
        "title": "Driver-Navigator Debug Challenge",
        "activity": "Student pairs swap keyboard control every 5 minutes while resolving syntax and logic bugs in a Python script."
      },
      "intermediate": {
        "level": "Cambridge 0478",
        "title": "Live Trace Table Construction",
        "activity": "One student steps through a sorting loop while the partner records variable state changes in an adjacent scratchpad."
      },
      "advanced": {
        "level": "IB DP Computer Science",
        "title": "Live Code Review & Refactoring",
        "activity": "Students annotate peer code in real-time, refactoring procedural loops into modular object-oriented methods."
      }
    },
    "courseworkProjectIdea": "Conduct collaborative live coding labs where pairs construct complex recursive algorithms under peer review.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge IGCSE CS",
        "code": "0478",
        "topic": "Section 8: Programming Concepts"
      },
      {
        "curriculum": "IB DP Computer Science",
        "code": "Option D: OOP",
        "topic": "Collaborative Development & Code Review"
      }
    ],
    "alternatives": [
      "VS Code Live Share",
      "Replit",
      "Live Share Web"
    ],
    "id": "SO-14"
  },
  {
    "atomicNumber": 50,
    "period": 5,
    "group": 14,
    "symbol": "Vl",
    "name": "VS Code Live Share",
    "officialUrl": "https://visualstudio.com/services/live-share/",
    "primaryATL": "Social",
    "secondaryATL": [
      "Thinking",
      "Communication"
    ],
    "skillClusters": [
      "Shared Terminal Sessions",
      "Collaborative Debugging",
      "Port Forwarding"
    ],
    "toolTypes": [
      "Live Coding Extension",
      "Collaborative IDE",
      "Remote Development"
    ],
    "subjects": [
      "Computer Science",
      "Computing"
    ],
    "ibProgrammes": [
      "DP",
      "CP"
    ],
    "cambridgeLevels": [
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "13-19",
    "difficulty": "Intermediate",
    "accessModel": "FREE",
    "freeTierLimitations": "100% Free with Microsoft or GitHub account; supports up to 30 concurrent collaborators.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": false,
    "collaborationFeatures": "Synchronized cursor navigation, shared local servers, shared read/write terminals, joint debugging breakpoints.",
    "privacySafeguarding": "Read-only access modes available; host retains complete permission control over files and terminal executions.",
    "oneLinePurpose": "Real-time collaborative editing, debugging, and terminal sharing inside Visual Studio Code.",
    "description": "Microsoft's flagship pair programming extension allowing developers to share code contexts, debuggers, audio, and local web servers.",
    "atlJustification": "Cultivates communication and joint problem-solving: students articulate their debugging hypotheses while stepping through shared breakpoints.",
    "classroomActivities": {
      "beginner": {
        "level": "MYP 3-4",
        "title": "Guided Variable Debug Session",
        "activity": "Teacher hosts a session and guides struggling students through variable inspection using shared watch windows."
      },
      "intermediate": {
        "level": "Cambridge 9618",
        "title": "Shared Terminal Web Server Test",
        "activity": "Pairs run a local Flask web server and test API responses through port forwarding without configuring routers."
      },
      "advanced": {
        "level": "IB DP Computer Science",
        "title": "Concurrent Breakpoint Stepping",
        "activity": "Students set joint conditional breakpoints to diagnose race conditions and stack overflows in a multi-threaded program."
      }
    },
    "courseworkProjectIdea": "Collaborate remotely on an authentic full-stack web application with shared database terminals for coursework.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge AS/A Level CS",
        "code": "9618",
        "topic": "Section 2.2: Program Testing & Debugging"
      },
      {
        "curriculum": "IB DP Computer Science",
        "code": "Topic 4",
        "topic": "Resource Management & Concurrency"
      }
    ],
    "alternatives": [
      "CodeTogether",
      "Replit",
      "GitLab Web IDE"
    ],
    "id": "SO-15"
  },
  {
    "atomicNumber": 51,
    "period": 5,
    "group": 15,
    "symbol": "Mx",
    "name": "Matrix / Element",
    "officialUrl": "https://element.io/",
    "primaryATL": "Social",
    "secondaryATL": [
      "Self-Management"
    ],
    "skillClusters": [
      "Decentralized Communication",
      "End-to-End Encryption",
      "Federated Chat Rooms"
    ],
    "toolTypes": [
      "Decentralized Messaging",
      "Open Source",
      "Encrypted Forum"
    ],
    "subjects": [
      "Computing",
      "Computer Science"
    ],
    "ibProgrammes": [
      "DP",
      "CP"
    ],
    "cambridgeLevels": [
      "A Level"
    ],
    "recommendedAgeRange": "14-19",
    "difficulty": "Intermediate",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free and open source (Apache 2.0). Free accounts on public homeservers (matrix.org).",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": false,
    "collaborationFeatures": "Federated topic rooms, threaded discussions, file sharing, end-to-end encrypted group channels.",
    "privacySafeguarding": "Decentralized architecture with zero corporate vendor lock-in; schools can self-host internal homeservers.",
    "oneLinePurpose": "Decentralized, open-standard encrypted communication network for student tech cohorts and project discussion.",
    "description": "An open standard for secure, decentralized, real-time communication, providing chat rooms, video calls, and bots without relying on proprietary silos.",
    "atlJustification": "Teaches data ethics and digital rights: students understand protocol federation versus corporate platform monopolies.",
    "classroomActivities": {
      "beginner": {
        "level": "MYP 4-5",
        "title": "Project Room Etiquette & Norms",
        "activity": "Students set up a project channel with threaded communication norms and asynchronous status updates."
      },
      "intermediate": {
        "level": "Cambridge 9618",
        "title": "Understanding Network Federation",
        "activity": "Students investigate how messages route between federated homeservers, modeling distributed mail transfer protocols."
      },
      "advanced": {
        "level": "IB DP Computer Science",
        "title": "Automated Matrix Webhook Bot",
        "activity": "Students program a Python bot that posts GitHub commit notifications into their project's Matrix channel."
      }
    },
    "courseworkProjectIdea": "Deploy an automated project alert bot bridging GitHub repository activities with a secure student team room.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge AS/A Level CS",
        "code": "9618",
        "topic": "Section 1.3: Networks & Internet Protocols"
      },
      {
        "curriculum": "IB DP Computer Science",
        "code": "Topic 3",
        "topic": "Networks & Secure Communication"
      }
    ],
    "alternatives": [
      "Discourse",
      "Discord",
      "Mattermost"
    ],
    "id": "SO-16"
  },
  {
    "atomicNumber": 52,
    "period": 5,
    "group": 16,
    "symbol": "Gm",
    "name": "Gapminder",
    "officialUrl": "https://www.gapminder.org/tools/",
    "primaryATL": "Research",
    "secondaryATL": [
      "Thinking"
    ],
    "skillClusters": [
      "Global Fact-Based Worldview",
      "Multivariate Trend Exploration",
      "Misconception Debunking"
    ],
    "toolTypes": [
      "Statistical Visualizer",
      "Global Data Portal",
      "Non-Profit Educational"
    ],
    "subjects": [
      "ICT",
      "Computing",
      "IT"
    ],
    "ibProgrammes": [
      "MYP",
      "DP"
    ],
    "cambridgeLevels": [
      "Lower Sec",
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "11-19",
    "difficulty": "Introductory",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free and open educational resource created by the Gapminder Foundation. Offline desktop app available.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": true,
    "collaborationFeatures": "Sharable interactive chart states, CSV data downloads, classroom quiz tools.",
    "privacySafeguarding": "Non-profit foundation; zero tracking of student accounts; no sign-in required.",
    "oneLinePurpose": "Fact-based global data explorer visualizing two centuries of human progress and challenging statistical misconceptions.",
    "description": "Pioneered by Hans Rosling, Gapminder animates multi-variable bubble charts (income vs life expectancy vs population) across 200 countries.",
    "atlJustification": "Teaches empirical critical thinking: students challenge dramatic media biases with verified global statistical data.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1-2",
        "title": "Debunking Developing World Stereotypes",
        "activity": "Students plot child mortality vs GDP per capita across decades, observing massive global convergence."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3-4",
        "title": "Analyzing Correlation vs Causation",
        "activity": "Students examine the relationship between female secondary education rates and fertility across continents."
      },
      "advanced": {
        "level": "IB DP Digital Society",
        "title": "Evaluating Algorithmic Bias in Global Indices",
        "activity": "Students critique the data collection methodologies and missing indicators in historical country datasets."
      }
    },
    "courseworkProjectIdea": "Author a data-driven investigative paper examining how access to internet infrastructure impacts national economic indicators.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge IGCSE ICT",
        "code": "0417",
        "topic": "Section 20: Data Analysis & Interpretation"
      },
      {
        "curriculum": "IB DP Digital Society",
        "code": "Strand 2",
        "topic": "Data Systems, Access & Equity"
      }
    ],
    "alternatives": [
      "Our World in Data",
      "World Bank Open Data",
      "Datawrapper"
    ],
    "id": "RE-04"
  },
  {
    "id": "TH-08",
    "atomicNumber": 53,
    "symbol": "Bl",
    "name": "Blender 3D",
    "officialUrl": "https://www.blender.org",
    "primaryATL": "Thinking",
    "secondaryATL": [
      "Communication",
      "Self-Management"
    ],
    "skillClusters": [
      "Spatial Geometry Modeling",
      "Physics Simulation",
      "Parametric Python Scripting"
    ],
    "toolTypes": [
      "3D Creation Suite",
      "VFX Engine",
      "Open Source"
    ],
    "subjects": [
      "Computing",
      "Design Technology"
    ],
    "ibProgrammes": [
      "MYP",
      "DP",
      "CP"
    ],
    "cambridgeLevels": [
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "13\u201319",
    "difficulty": "Advanced",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free and open-source (GPLv2+). Unlimited commercial/educational use, zero subscriptions, complete rendering engine included.",
    "browserBased": false,
    "installationRequired": true,
    "offlineSuitable": true,
    "collaborationFeatures": "Asset libraries, shared `.blend` scene files, open Alembic/USD interchange, and Python API scripting automation.",
    "privacySafeguarding": "Zero corporate telemetry, non-profit Blender Foundation; runs 100% locally on student workstations with complete privacy.",
    "oneLinePurpose": "Industrial-grade open-source 3D modeling, animation, physics simulation, and python-scriptable rendering suite for Design Technology.",
    "description": "The world's most capable open-source 3D creative suite, supporting polygonal modeling, UV unwrapping, rigid body physics simulation, and procedural shaders.",
    "atlJustification": "Cultivates sophisticated spatial reasoning, vector mathematics, lighting physics, and algorithmic generation via Blender's Python API.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1\u20132",
        "title": "Low-Poly Isometric Game Asset Design",
        "activity": "Students use box modeling (extrude, inset, bevel) to create a low-poly medieval house with materials and camera framing."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3\u20134",
        "title": "Rigid Body Physics Simulation Lab",
        "activity": "Students simulate dominoes falling under Newtonian gravity, experimenting with friction, restitution, and mass parameters."
      },
      "advanced": {
        "level": "IB DP / Cambridge A Level",
        "title": "Procedural 3D Generation via Python Scripting",
        "activity": "Students write a Python script inside Blender's scripting tab that mathematically generates a spiral staircase using matrix transformations."
      }
    },
    "courseworkProjectIdea": "Model and render an authentic ergonomic consumer product prototype with photorealistic material shaders for an IB DP Design portfolio.",
    "syllabusConnections": [
      {
        "curriculum": "IB DP Design Technology",
        "code": "Topic 3",
        "topic": "Modeling Strategies: Conceptual, Physical & CAD Modeling"
      },
      {
        "curriculum": "Cambridge AS/A Level CS",
        "code": "9618",
        "topic": "Section 4.3: Mathematical Modeling & 3D Vector Geometry"
      }
    ],
    "alternatives": [
      "FreeCAD",
      "Tinkercad Circuits",
      "Godot Engine"
    ],
    "period": 5,
    "group": 17
  },
  {
    "id": "TH-09",
    "atomicNumber": 54,
    "symbol": "Pp",
    "name": "Penpot Presentation",
    "officialUrl": "https://penpot.app",
    "primaryATL": "Thinking",
    "secondaryATL": [
      "Thinking",
      "Social"
    ],
    "skillClusters": [
      "Open Standards UI Prototyping",
      "Interactive Slide Decks",
      "Design Systems"
    ],
    "toolTypes": [
      "Vector Design",
      "Prototype Suite",
      "Open Source"
    ],
    "subjects": [
      "Computing",
      "ICT",
      "Design Technology"
    ],
    "ibProgrammes": [
      "MYP",
      "DP"
    ],
    "cambridgeLevels": [
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "13\u201319",
    "difficulty": "Intermediate",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free and open-source (MPL 2.0). Self-hostable via Docker or free managed cloud tier with unlimited projects.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": false,
    "collaborationFeatures": "Real-time multi-user canvas collaboration, component sharing, presentation mode with interactive hot-spots.",
    "privacySafeguarding": "Open standards (SVG native), GDPR compliant, self-hostable in school infrastructure for complete student data isolation.",
    "oneLinePurpose": "Open-source web-native prototyping and presentation engine powered by real CSS Flexbox and Grid layouts.",
    "description": "The premier open-source design tool bridging UI wireframing and interactive presentations, using native web standards rather than proprietary vectors.",
    "atlJustification": "Connects visual communication directly to web layout realities; students design with flexbox thinking rather than arbitrary coordinates.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1\u20132",
        "title": "Mobile App Wireframe & User Walkthrough",
        "activity": "Students design 4 mobile screens for a school cafeteria ordering app and link screens into an interactive presentation."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3\u20134",
        "title": "Design Technology Responsive Web Interface",
        "activity": "Students use Penpot Flexbox containers to design a desktop and mobile responsive layout for an environmental charity."
      },
      "advanced": {
        "level": "IB DP / Cambridge A Level",
        "title": "Comprehensive Design System & Client Showcase",
        "activity": "Students build a reusable component library (buttons, cards, navbars) and present the interactive prototype to an authentic client."
      }
    },
    "courseworkProjectIdea": "Build an open design system token set for an IB MYP Criterion C digital product and export standards-compliant SVG assets.",
    "syllabusConnections": [
      {
        "curriculum": "IB MYP Design",
        "code": "Criterion B",
        "topic": "Developing Feasible Ideas & Prototype Models"
      },
      {
        "curriculum": "Cambridge IGCSE ICT",
        "code": "0417",
        "topic": "Section 21: Web Page Structure & Styling"
      }
    ],
    "alternatives": [
      "Canva for Education",
      "Excalidraw",
      "Draw.io"
    ],
    "period": 5,
    "group": 18
  },
  {
    "atomicNumber": 55,
    "period": 6,
    "group": 1,
    "symbol": "Ty",
    "name": "Typora",
    "officialUrl": "https://typora.io/",
    "primaryATL": "Communication",
    "secondaryATL": [
      "Self-Management"
    ],
    "skillClusters": [
      "Distraction-Free Technical Writing",
      "Live Markdown Preview",
      "LaTeX Equation Authoring"
    ],
    "toolTypes": [
      "Markdown Editor",
      "Document Publisher",
      "Desktop Suite"
    ],
    "subjects": [
      "Computing",
      "Computer Science"
    ],
    "ibProgrammes": [
      "MYP",
      "DP"
    ],
    "cambridgeLevels": [
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "12-19",
    "difficulty": "Introductory",
    "accessModel": "FREEMIUM",
    "freeTierLimitations": "Generous evaluation period on desktop platforms with full formatting features.",
    "browserBased": false,
    "installationRequired": true,
    "offlineSuitable": true,
    "collaborationFeatures": "Seamless export to PDF, HTML, Word, and EPUB via Pandoc integration.",
    "privacySafeguarding": "100% Local file storage; no cloud storage or telemetry tracking.",
    "oneLinePurpose": "Seamless WYSIWYG Markdown editor eliminating the barrier between code syntax and formatted prose.",
    "description": "A fluid Markdown writing tool that renders headings, tables, code blocks, and math equations instantly inline as you type.",
    "atlJustification": "Removes visual distraction while teaching students clean Markdown syntax and typographic structure.",
    "classroomActivities": {
      "beginner": {
        "level": "MYP 2-3",
        "title": "Formatted Markdown Lab Notes",
        "activity": "Students format code snippets, bold tags, and blockquotes into clean technical documentation."
      },
      "intermediate": {
        "level": "Cambridge 0478",
        "title": "Algorithm Trace Table Authoring",
        "activity": "Students construct clean markdown tables documenting step-by-step dry-run variable assignments."
      },
      "advanced": {
        "level": "IB DP Computer Science",
        "title": "Mathematical Proof & Big-O Notation",
        "activity": "Students typeset algorithmic summations and Big-O proofs using LaTeX math blocks ($$...$$)."
      }
    },
    "courseworkProjectIdea": "Author an entire Criterion B software requirements specification with embedded system diagrams and formatted tables.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge IGCSE ICT",
        "code": "0417",
        "topic": "Section 17: Document Production"
      },
      {
        "curriculum": "IB DP Computer Science",
        "code": "Criterion B",
        "topic": "System Design & Detailed Specification"
      }
    ],
    "alternatives": [
      "Zettlr",
      "Obsidian",
      "MarkText"
    ],
    "id": "CO-10"
  },
  {
    "atomicNumber": 56,
    "period": 6,
    "group": 2,
    "symbol": "Bc",
    "name": "Book Creator",
    "officialUrl": "https://bookcreator.com/",
    "primaryATL": "Communication",
    "secondaryATL": [
      "Social"
    ],
    "skillClusters": [
      "Multimodal Publishing",
      "Interactive Audio-Visual Books",
      "Inclusive Accessibility"
    ],
    "toolTypes": [
      "Digital Publishing",
      "E-Book Authoring",
      "Accessible Learning"
    ],
    "subjects": [
      "Computing",
      "ICT"
    ],
    "ibProgrammes": [
      "MYP"
    ],
    "cambridgeLevels": [
      "Lower Sec"
    ],
    "recommendedAgeRange": "9-16",
    "difficulty": "Introductory",
    "accessModel": "FREEMIUM",
    "freeTierLimitations": "Free teacher account includes 1 classroom library with up to 40 student books.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": false,
    "collaborationFeatures": "Real-time collaborative book editing, teacher library management, audio voice recordings.",
    "privacySafeguarding": "FERPA, COPPA, and GDPR certified; student accounts operate inside teacher-managed closed libraries.",
    "oneLinePurpose": "Multimodal digital book authoring platform combining text, audio recordings, video, and code embeds.",
    "description": "An open-ended digital storytelling tool allowing students to publish interactive electronic books with narration, accessibility captions, and embedded media.",
    "atlJustification": "Scaffolds universal design for learning: allows students with diverse linguistic backgrounds to express technical ideas through voice, visuals, and text.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1-2",
        "title": "Illustrated Computing History E-Book",
        "activity": "Students create a 6-page interactive book detailing the contributions of Ada Lovelace and Alan Turing with recorded voice narrations."
      },
      "intermediate": {
        "level": "MYP 3-4",
        "title": "Interactive How-To Coding Manual",
        "activity": "Students embed Scratch project iframes alongside annotated step-by-step tutorial pages for younger primary peers."
      },
      "advanced": {
        "level": "Cambridge Lower Sec",
        "title": "Community Digital Safety Handbook",
        "activity": "Students publish a multi-lingual e-book with translated audio tracks explaining password security to senior citizens."
      }
    },
    "courseworkProjectIdea": "Publish an interactive digital textbook introducing computational thinking concepts to primary school students.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge Lower Sec Computing",
        "code": "0860",
        "topic": "Digital Literacy & Content Creation"
      },
      {
        "curriculum": "IB MYP Design",
        "code": "Criterion D",
        "topic": "Evaluating Impact & Communication"
      }
    ],
    "alternatives": [
      "Canva for Education",
      "Google Slides",
      "Marp"
    ],
    "id": "CO-11"
  },
  {
    "id": "RE-05",
    "atomicNumber": 57,
    "symbol": "Gf",
    "name": "Google Forms",
    "officialUrl": "https://forms.google.com",
    "primaryATL": "Research",
    "secondaryATL": [
      "Social",
      "Communication"
    ],
    "skillClusters": [
      "Quantitative User Surveys",
      "Requirements Gathering",
      "Design Evaluation Rubrics"
    ],
    "toolTypes": [
      "Survey Engine",
      "Form Builder",
      "Cloud Suite"
    ],
    "subjects": [
      "Computing",
      "ICT",
      "IT",
      "Design Technology"
    ],
    "ibProgrammes": [
      "MYP",
      "DP",
      "CP"
    ],
    "cambridgeLevels": [
      "Lower Sec",
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "10\u201319",
    "difficulty": "Introductory",
    "accessModel": "FREE",
    "freeTierLimitations": "100% Free with Google account. Unlimited forms, unlimited responses, instant export to Google Sheets.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": false,
    "collaborationFeatures": "Shared form co-authoring, real-time response charts, and collaborative response spreadsheet analysis.",
    "privacySafeguarding": "FERPA/GDPR compliant. Forms can be restricted to internal school domain or set to anonymous submission without recording email addresses.",
    "oneLinePurpose": "Lightweight survey creation tool for authentic user research, client requirements gathering, and quantitative design feedback.",
    "description": "The standard cloud survey builder supporting multiple question types, linear scales, branching logic, and real-time response aggregation.",
    "atlJustification": "Develops disciplined empirical inquiry: formulating unbiased survey questions, sampling target audiences, and analyzing quantitative user feedback.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1\u20132",
        "title": "Classroom Tech Usage Survey",
        "activity": "Students author a 5-question survey investigating peers' preferred operating systems and backup habits, analyzing the pie charts."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3\u20134",
        "title": "Cambridge ICT / IT Client Requirements Questionnaire",
        "activity": "Students design an interview questionnaire for a local business client, adhering to Cambridge 9626 systems analysis methodology."
      },
      "advanced": {
        "level": "IB DP / Cambridge A Level",
        "title": "IB DP Criterion E User Evaluation Survey",
        "activity": "Students construct a Likert-scale user acceptance testing (UAT) survey evaluating software usability against Criterion A requirements."
      }
    },
    "courseworkProjectIdea": "Conduct a quantitative user needs analysis with 50 respondents to validate the core problem for an IB MYP Design portfolio.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge AS/A Level IT",
        "code": "9626",
        "topic": "Section 8: Systems Analysis & Fact-Finding Techniques"
      },
      {
        "curriculum": "IB DP Computer Science",
        "code": "Criterion A & E",
        "topic": "Planning & User Acceptance Evaluation"
      }
    ],
    "alternatives": [
      "Mentimeter",
      "CryptPad",
      "CODAP"
    ],
    "period": 8,
    "group": 3
  },
  {
    "id": "RE-06",
    "atomicNumber": 58,
    "symbol": "Ca",
    "name": "LibreOffice Calc",
    "officialUrl": "https://www.libreoffice.org",
    "primaryATL": "Research",
    "secondaryATL": [
      "Thinking"
    ],
    "skillClusters": [
      "Spreadsheet Data Modeling",
      "Statistical Regression",
      "Offline Cambridge Exam Preparation"
    ],
    "toolTypes": [
      "Spreadsheet",
      "Office Suite",
      "Open Source"
    ],
    "subjects": [
      "Computing",
      "ICT",
      "IT"
    ],
    "ibProgrammes": [
      "MYP",
      "DP",
      "CP"
    ],
    "cambridgeLevels": [
      "Lower Sec",
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "11\u201319",
    "difficulty": "Intermediate",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free and open-source (LGPLv3). Zero paywalls, zero subscriptions, works completely offline.",
    "browserBased": false,
    "installationRequired": true,
    "offlineSuitable": true,
    "collaborationFeatures": "Local file-based saving (.ods, .xlsx, .csv) with cell comments and revision tracking.",
    "privacySafeguarding": "Zero cloud telemetry; student datasets and formulas remain strictly on local computer disk.",
    "oneLinePurpose": "Open-source spreadsheet powerhouse meeting 100% of Cambridge 0417 ICT and 9626 IT practical data manipulation requirements.",
    "description": "A comprehensive offline spreadsheet supporting advanced formulas (VLOOKUP, XLOOKUP, INDEX/MATCH, SUMIFS), pivot tables, and statistical regression.",
    "atlJustification": "Builds foundational data literacy: understanding cell referencing models (relative vs absolute), lookup structures, and relational data modeling.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1\u20132",
        "title": "School Tuck Shop Profit & Loss Model",
        "activity": "Students build a spreadsheet with SUM, AVERAGE, and basic formulas, calculating profit margins and conditional formatting alerts."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3\u20134",
        "title": "Cambridge ICT Practical Exam Spreadsheet Challenge",
        "activity": "Students implement complex nested IF, VLOOKUP across external sheets, and count functions matching past Cambridge 0417 mark schemes."
      },
      "advanced": {
        "level": "IB DP / Cambridge A Level",
        "title": "Monte Carlo Financial Simulation Model",
        "activity": "Students construct a stochastic financial forecasting model using random variables and data tables to analyze business risk."
      }
    },
    "courseworkProjectIdea": "Build an automated Cambridge IGCSE grade boundary calculator incorporating weighted component percentages and statistical percentiles.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge IGCSE ICT",
        "code": "0417",
        "topic": "Section 16: Spreadsheets, Functions & Formatting"
      },
      {
        "curriculum": "Cambridge AS/A Level IT",
        "code": "9626",
        "topic": "Section 11: Complex Spreadsheets, Modeling & Validation"
      }
    ],
    "alternatives": [
      "CODAP",
      "Google Forms",
      "OpenRefine"
    ],
    "period": 8,
    "group": 4
  },
  {
    "id": "RE-07",
    "atomicNumber": 59,
    "symbol": "Dt",
    "name": "Browser Developer Tools (DevTools)",
    "officialUrl": "https://developer.chrome.com/docs/devtools/",
    "primaryATL": "Research",
    "secondaryATL": [
      "Thinking"
    ],
    "skillClusters": [
      "DOM Inspection",
      "Network Payload Analysis",
      "Security & Accessibility Auditing"
    ],
    "toolTypes": [
      "Browser Native",
      "Web Inspector",
      "Developer Tool"
    ],
    "subjects": [
      "Computing",
      "ICT",
      "IT",
      "Computer Science"
    ],
    "ibProgrammes": [
      "MYP",
      "DP",
      "CP"
    ],
    "cambridgeLevels": [
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "12\u201319",
    "difficulty": "Intermediate",
    "accessModel": "OPEN",
    "freeTierLimitations": "Built into every modern web browser (Chromium, Firefox, Safari). 100% free, zero installation, zero account.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": true,
    "collaborationFeatures": "Export HAR network logs, accessibility audit reports (Lighthouse), and console logs to share with peers.",
    "privacySafeguarding": "Runs locally inside the user's client browser session. Audits real web traffic without transmitting telemetry to third parties.",
    "oneLinePurpose": "Built-in browser inspector for auditing DOM hierarchy, network payloads, CSS box models, JavaScript errors, and accessibility scores.",
    "description": "The premier instrument for inspecting the live web: examine HTML elements, trace HTTP network requests, debug JavaScript breakpoints, and audit security headers.",
    "atlJustification": "Teaches students to look beneath visual UI surfaces: conducting digital forensics, understanding web protocols, and verifying how data travels.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1\u20132",
        "title": "Live HTML/CSS \"Inspect Element\" Experiment",
        "activity": "Students open DevTools on a news site, inspect heading elements, edit CSS colors live, and understand client vs server reality."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3\u20134",
        "title": "Cambridge ICT Network Payloads & HTTP Status Codes",
        "activity": "Students open the Network tab, reload a page, and audit GET requests, response headers, 200/404 status codes, and cached asset sizes."
      },
      "advanced": {
        "level": "IB DP / Cambridge A Level",
        "title": "Full Lighthouse Accessibility (a11y) & CWV Audit",
        "activity": "Students run an automated Lighthouse audit on their student portfolio site, diagnosing ARIA label deficiencies and LCP bottlenecks."
      }
    },
    "courseworkProjectIdea": "Conduct a comprehensive cybersecurity and accessibility audit of 5 public municipal websites, publishing an empirical scorecard.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge IGCSE ICT",
        "code": "0417",
        "topic": "Section 21: Web Authoring, CSS & Client-Server Protocols"
      },
      {
        "curriculum": "Cambridge AS/A Level CS",
        "code": "9618",
        "topic": "Section 1.2: Client-Server Architecture, HTTP & DNS Resolution"
      }
    ],
    "alternatives": [
      "JupyterLite",
      "W3Schools"
    ],
    "period": 8,
    "group": 5
  },
  {
    "id": "RE-08",
    "atomicNumber": 60,
    "symbol": "Oa",
    "name": "OpenAlex",
    "officialUrl": "https://openalex.org",
    "primaryATL": "Research",
    "secondaryATL": [
      "Thinking"
    ],
    "skillClusters": [
      "Open Bibliometrics",
      "Scholarly Knowledge Graph",
      "Open Access Literature"
    ],
    "toolTypes": [
      "Bibliographic Database",
      "Open API",
      "Open Science"
    ],
    "subjects": [
      "Computing",
      "Computer Science"
    ],
    "ibProgrammes": [
      "DP",
      "CP"
    ],
    "cambridgeLevels": [
      "A Level"
    ],
    "recommendedAgeRange": "15\u201319",
    "difficulty": "Advanced",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free and fully open catalog (CC0 data). Free web interface and open REST API with 100,000 daily requests.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": false,
    "collaborationFeatures": "Export search results to CSV, JSON, or reference managers; share persistent query URLs with study groups.",
    "privacySafeguarding": "Zero commercial tracking, funded by non-profit OurResearch; completely open science infrastructure without student paywalls.",
    "oneLinePurpose": "Fully open catalog of global scientific literature, tracking 250M+ scholarly works, authors, institutions, and citation networks.",
    "description": "An open-science successor to Microsoft Academic Graph, cataloging global research papers, citation connections, and institutional affiliations.",
    "atlJustification": "Connects secondary students to open science: teaching how academic knowledge is networked, discovered, and attributed without commercial paywalls.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1\u20132",
        "title": "Searching for Global AI Research Trends",
        "activity": "Students search OpenAlex for \"educational robotics\", noting the top countries and institutions publishing research."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3\u20134",
        "title": "Comparing Open Access vs Paywalled Research",
        "activity": "Students filter results for gold open access papers, examining why open-access publishing accelerates global research equity."
      },
      "advanced": {
        "level": "IB DP / Cambridge A Level",
        "title": "Querying OpenAlex API with Python",
        "activity": "Students write a Python script that queries the OpenAlex REST API to fetch citation counts for top quantum computing papers."
      }
    },
    "courseworkProjectIdea": "Construct an empirical bibliometric network graph mapping the evolution of machine learning bias papers over the past decade.",
    "syllabusConnections": [
      {
        "curriculum": "IB DP Core: Extended Essay",
        "code": "EE in Computer Science",
        "topic": "Investigating Scholarly Research Provenance"
      },
      {
        "curriculum": "Cambridge AS/A Level CS",
        "code": "9618",
        "topic": "Section 3.5: Emerging Technologies & Scientific Research"
      }
    ],
    "alternatives": [
      "Google Scholar",
      "Zotero",
      "Perplexity AI"
    ],
    "period": 8,
    "group": 6
  },
  {
    "atomicNumber": 61,
    "period": 8,
    "group": 7,
    "symbol": "Ia",
    "name": "Internet Archive",
    "officialUrl": "https://archive.org/",
    "primaryATL": "Research",
    "secondaryATL": [
      "Thinking"
    ],
    "skillClusters": [
      "Digital Forensics",
      "Historical Source Verification",
      "Web Evolution Analysis"
    ],
    "toolTypes": [
      "Digital Library",
      "Web Archive",
      "Non-Profit Research"
    ],
    "subjects": [
      "ICT",
      "Computing",
      "IT"
    ],
    "ibProgrammes": [
      "MYP",
      "DP"
    ],
    "cambridgeLevels": [
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "12-19",
    "difficulty": "Introductory",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free non-profit digital library. Free API access, unlimited historical URL lookup.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": false,
    "collaborationFeatures": "Permanent snapshot permalinks, citation citation keys, public collections.",
    "privacySafeguarding": "Non-profit research library; no tracking of student search inquiries; public digital heritage preservation.",
    "oneLinePurpose": "Digital heritage library and Wayback Machine for investigating the historical evolution of web systems.",
    "description": "Preserves billions of archived web pages, software artifacts, books, and public domain media dating back to 1996.",
    "atlJustification": "Teaches critical digital forensics: students uncover broken links, retracted claims, and design shifts across time.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1-2",
        "title": "Evolution of BBC News Website",
        "activity": "Students inspect snapshots of major news sites from 1998, 2008, and 2018, analyzing shifts in HTML layout and bandwidth constraints."
      },
      "intermediate": {
        "level": "Cambridge 0417",
        "title": "Investigating Terms of Service Changes",
        "activity": "Students compare historical snapshots of social media privacy policies to observe the erosion of user data sovereignty."
      },
      "advanced": {
        "level": "IB DP Digital Society",
        "title": "Digital Preservation & Censorship Audit",
        "activity": "Students verify the permanent availability of public health advisories across state administrative transitions."
      }
    },
    "courseworkProjectIdea": "Author a digital archaeology report investigating how e-commerce interfaces evolved over 25 years.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge IGCSE ICT",
        "code": "0417",
        "topic": "Section 8: The Effects of Using ICT"
      },
      {
        "curriculum": "IB DP Digital Society",
        "code": "Strand 1",
        "topic": "Digital Systems & Historical Context"
      }
    ],
    "alternatives": [
      "Archive.today",
      "Library of Congress",
      "Google Cache"
    ],
    "id": "RE-09"
  },
  {
    "atomicNumber": 62,
    "period": 8,
    "group": 8,
    "symbol": "Pm",
    "name": "Postman",
    "officialUrl": "https://www.postman.com/student-program/",
    "primaryATL": "Research",
    "secondaryATL": [
      "Thinking"
    ],
    "skillClusters": [
      "REST API Interrogation",
      "HTTP Header Inspection",
      "JSON Payload Testing"
    ],
    "toolTypes": [
      "API Platform",
      "Developer Tool",
      "Academic Tier"
    ],
    "subjects": [
      "Computer Science",
      "IT"
    ],
    "ibProgrammes": [
      "DP",
      "CP"
    ],
    "cambridgeLevels": [
      "A Level"
    ],
    "recommendedAgeRange": "14-19",
    "difficulty": "Intermediate",
    "accessModel": "EDU",
    "freeTierLimitations": "Postman Student Program provides free premium workspace access, student certifications, and team collections.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": false,
    "collaborationFeatures": "Shared API collections, shared mock environments, team test scripts.",
    "privacySafeguarding": "SOC 2 compliant; student workspaces can be scoped to private classroom teams.",
    "oneLinePurpose": "Industry-standard API platform for sending HTTP requests, inspecting JSON responses, and automating API tests.",
    "description": "Allows students to explore public web APIs (NASA, Weather, OpenData) by sending GET, POST, PUT, DELETE requests and inspecting raw headers.",
    "atlJustification": "Demystifies the modern web: students discover that web apps are networks of JSON-exchanging endpoints rather than magical black boxes.",
    "classroomActivities": {
      "beginner": {
        "level": "MYP 4-5",
        "title": "Fetching Live ISS Coordinates",
        "activity": "Students query the Open-Notify API and inspect JSON longitude/latitude payloads."
      },
      "intermediate": {
        "level": "Cambridge 9618",
        "title": "HTTP Status Code Investigation",
        "activity": "Students deliberately trigger 200, 301, 400, 401, 404, and 500 status codes, examining server header responses."
      },
      "advanced": {
        "level": "IB DP Computer Science",
        "title": "Automated REST API Test Suite",
        "activity": "Students write JavaScript test scripts verifying response schema validity and round-trip response times under 200ms."
      }
    },
    "courseworkProjectIdea": "Construct a comprehensive automated test harness for an IB DP Criterion C web service backend.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge AS/A Level CS",
        "code": "9618",
        "topic": "Section 1.3: Client-Server Architecture & Protocols"
      },
      {
        "curriculum": "IB DP Computer Science",
        "code": "Case Study",
        "topic": "Web Services & Distributed Systems"
      }
    ],
    "alternatives": [
      "Hoppscotch",
      "cURL",
      "Insomnia"
    ],
    "id": "RE-10"
  },
  {
    "atomicNumber": 63,
    "period": 8,
    "group": 9,
    "symbol": "Hs",
    "name": "Hoppscotch",
    "officialUrl": "https://hoppscotch.io/",
    "primaryATL": "Research",
    "secondaryATL": [
      "Thinking"
    ],
    "skillClusters": [
      "Lightweight API Testing",
      "WebSocket Interrogation",
      "Zero-Login HTTP Requests"
    ],
    "toolTypes": [
      "Open Source API Client",
      "PWA",
      "Client-Side Tool"
    ],
    "subjects": [
      "Computer Science",
      "IT"
    ],
    "ibProgrammes": [
      "DP"
    ],
    "cambridgeLevels": [
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "13-19",
    "difficulty": "Introductory",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free and open source (MIT). Zero installation required, works entirely in browser tab.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": true,
    "collaborationFeatures": "Export collections to JSON, shareable request URLs, PWA offline caching.",
    "privacySafeguarding": "100% Privacy respecting; zero telemetry; requests execute directly from user browser or lightweight proxy.",
    "oneLinePurpose": "Fast, open-source web-based API testing client for inspecting REST, GraphQL, and WebSocket endpoints.",
    "description": "A minimalist, privacy-first alternative to Postman that runs instantly in any browser without account creation or heavy desktop installs.",
    "atlJustification": "Removes account friction: allows immediate hands-on exploration of network protocols in school computer labs.",
    "classroomActivities": {
      "beginner": {
        "level": "MYP 3-4",
        "title": "Real-Time WebSocket Echo Test",
        "activity": "Students connect to an echo WebSocket server and observe bidirectional message streams."
      },
      "intermediate": {
        "level": "Cambridge 0478",
        "title": "Inspecting User-Agent Request Headers",
        "activity": "Students craft custom request headers to explore how web servers identify browser clients."
      },
      "advanced": {
        "level": "Cambridge 9618",
        "title": "GraphQL Query vs REST Comparison",
        "activity": "Students compare over-fetching in standard REST endpoints against targeted GraphQL queries for the same dataset."
      }
    },
    "courseworkProjectIdea": "Test and validate school library catalog API endpoints with automated assertions for a coursework client.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge AS/A Level CS",
        "code": "9618",
        "topic": "Section 1.3: Networking Protocols & Data Formats"
      },
      {
        "curriculum": "IB DP Computer Science",
        "code": "Topic 3",
        "topic": "Client-Server Data Exchange"
      }
    ],
    "alternatives": [
      "Postman",
      "Thunder Client",
      "HTTPie"
    ],
    "id": "RE-11"
  },
  {
    "atomicNumber": 64,
    "period": 8,
    "group": 10,
    "symbol": "Sq",
    "name": "DB Browser for SQLite",
    "officialUrl": "https://sqlitebrowser.org/",
    "primaryATL": "Research",
    "secondaryATL": [
      "Thinking"
    ],
    "skillClusters": [
      "SQL Query Execution",
      "Database Schema Design",
      "Relational Table Inspection"
    ],
    "toolTypes": [
      "Database Visualizer",
      "Open Source",
      "Desktop Suite"
    ],
    "subjects": [
      "Computer Science",
      "IT"
    ],
    "ibProgrammes": [
      "MYP",
      "DP",
      "CP"
    ],
    "cambridgeLevels": [
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "12-19",
    "difficulty": "Introductory",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free and open source (MPLv2 & GPLv3). Zero fees, runs completely offline.",
    "browserBased": false,
    "installationRequired": true,
    "offlineSuitable": true,
    "collaborationFeatures": "Export SQL schemas, CSV import/export, portable single-file databases.",
    "privacySafeguarding": "Completely offline desktop tool. SQLite databases reside 100% on local computer disk.",
    "oneLinePurpose": "Visual desktop tool for creating, browsing, and querying relational SQLite database files.",
    "description": "A visual database manager that lets students inspect tables, define primary/foreign keys, and execute raw SQL SELECT queries without setting up a server.",
    "atlJustification": "Grounds abstract relational database theory in tactile visual tables: students see exactly how foreign keys link records.",
    "classroomActivities": {
      "beginner": {
        "level": "MYP 3-4",
        "title": "School Sports Day Table Query",
        "activity": "Students write SQL queries with WHERE and ORDER BY clauses to identify medal winners in an athletes database."
      },
      "intermediate": {
        "level": "Cambridge 0478",
        "title": "Relational Integrity & Foreign Keys",
        "activity": "Students attempt to insert an order record with a non-existent CustomerID, observing referential integrity errors."
      },
      "advanced": {
        "level": "Cambridge 9626 / IB DP",
        "title": "Third Normal Form (3NF) Normalisation",
        "activity": "Students decompose a flat unnormalised CSV of hospital appointments into 3NF tables with junction entities."
      }
    },
    "courseworkProjectIdea": "Design, normalise, and populate a complete relational database for a local community sports league.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge IGCSE CS",
        "code": "0478",
        "topic": "Section 10: Relational Databases & SQL"
      },
      {
        "curriculum": "Cambridge AS/A Level IT",
        "code": "9626",
        "topic": "Section 11: Normalisation & Relational Database Design"
      },
      {
        "curriculum": "IB DP Computer Science",
        "code": "Option A: Databases",
        "topic": "Relational Modeling & Normalisation"
      }
    ],
    "alternatives": [
      "SQLPad",
      "DBeaver",
      "phpMyAdmin"
    ],
    "id": "RE-12"
  },
  {
    "atomicNumber": 65,
    "period": 8,
    "group": 11,
    "symbol": "Sd",
    "name": "SQLPad",
    "officialUrl": "https://getsqlpad.com/",
    "primaryATL": "Research",
    "secondaryATL": [
      "Thinking"
    ],
    "skillClusters": [
      "Browser-Based SQL",
      "Live Query Execution",
      "Query Result Charting"
    ],
    "toolTypes": [
      "Web SQL Editor",
      "Open Source",
      "Self-Hostable"
    ],
    "subjects": [
      "Computer Science",
      "IT"
    ],
    "ibProgrammes": [
      "DP"
    ],
    "cambridgeLevels": [
      "A Level"
    ],
    "recommendedAgeRange": "14-19",
    "difficulty": "Intermediate",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free and open source (MIT). Docker self-hostable in school computer labs.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": true,
    "collaborationFeatures": "Shareable query URLs, saved query banks, embedded result bar and line charts.",
    "privacySafeguarding": "Can be self-hosted on a local school subnet with zero internet access required.",
    "oneLinePurpose": "Web-based SQL editor for running interactive queries across databases with instant inline visualization.",
    "description": "An interactive web workbench for running SQL queries against SQLite, PostgreSQL, and MySQL databases with integrated charting.",
    "atlJustification": "Accelerates iterative SQL learning: students see query results and chart visualizations side-by-side in real time.",
    "classroomActivities": {
      "beginner": {
        "level": "Cambridge 9626",
        "title": "Aggregating Sales with GROUP BY",
        "activity": "Students write SQL queries calculating total revenue per product category and generate an instant pie chart."
      },
      "intermediate": {
        "level": "IB DP Databases",
        "title": "Evaluating INNER vs LEFT JOIN",
        "activity": "Students run query variations joining customers and orders, observing how NULL rows appear in outer joins."
      },
      "advanced": {
        "level": "Cambridge 9618",
        "title": "Subquery Optimization Analysis",
        "activity": "Students compare query execution plans between correlated subqueries and indexed table joins."
      }
    },
    "courseworkProjectIdea": "Deploy a classroom SQL query sandbox with sample business databases for peer data analysis challenges.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge AS/A Level IT",
        "code": "9626",
        "topic": "Section 11: SQL Query Formulation"
      },
      {
        "curriculum": "IB DP Computer Science",
        "code": "Option A",
        "topic": "Complex SQL Queries & Joins"
      }
    ],
    "alternatives": [
      "DB Browser for SQLite",
      "Metabase",
      "Datasette"
    ],
    "id": "RE-13"
  },
  {
    "atomicNumber": 66,
    "period": 8,
    "group": 12,
    "symbol": "Da",
    "name": "Datasette",
    "officialUrl": "https://datasette.io/",
    "primaryATL": "Research",
    "secondaryATL": [
      "Thinking",
      "Communication"
    ],
    "skillClusters": [
      "Instant Data Exploration",
      "Automated JSON APIs",
      "Faceted Data Filtering"
    ],
    "toolTypes": [
      "Data Exploration Tool",
      "Open Source",
      "API Engine"
    ],
    "subjects": [
      "Computer Science",
      "Computing"
    ],
    "ibProgrammes": [
      "DP",
      "CP"
    ],
    "cambridgeLevels": [
      "A Level"
    ],
    "recommendedAgeRange": "14-19",
    "difficulty": "Intermediate",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free and open source (Apache 2.0). Lightweight Python CLI with browser frontend.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": true,
    "collaborationFeatures": "Instant JSON and CSV export for every query URL; plugin ecosystem for cluster maps.",
    "privacySafeguarding": "Read-only architecture prevents accidental data deletion; runs locally or on secure educational domains.",
    "oneLinePurpose": "Open-source tool for exploring and publishing SQLite databases as interactive web interfaces and JSON APIs.",
    "description": "Turns any SQLite database file into a rich web explorer with automatic faceted search, custom SQL editors, and instant REST APIs.",
    "atlJustification": "Connects databases to web architecture: students learn that every SQL query view is simultaneously a JSON web service.",
    "classroomActivities": {
      "beginner": {
        "level": "MYP 4-5",
        "title": "Faceted Filtering of Civic Datasets",
        "activity": "Students explore an open city tree census, filtering by species and diameter using faceted checkboxes."
      },
      "intermediate": {
        "level": "Cambridge 9618",
        "title": "Fetching Database Rows via JSON URL",
        "activity": "Students append .json to a Datasette table URL and fetch live records inside a Python script."
      },
      "advanced": {
        "level": "IB DP Computer Science",
        "title": "Building a Public Data Micro-Service",
        "activity": "Students publish a verified civic transport dataset with custom SQL views and spatial mapping plugins."
      }
    },
    "courseworkProjectIdea": "Publish an interactive searchable archive of school club records with automated JSON endpoints for student apps.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge AS/A Level CS",
        "code": "9618",
        "topic": "Section 1.3: Databases & Web Integration"
      },
      {
        "curriculum": "IB DP Computer Science",
        "code": "Case Study",
        "topic": "Open Data & RESTful APIs"
      }
    ],
    "alternatives": [
      "SQLPad",
      "OpenRefine",
      "Observable HQ"
    ],
    "id": "RE-14"
  },
  {
    "atomicNumber": 67,
    "period": 8,
    "group": 13,
    "symbol": "Ot",
    "name": "Overpass Turbo",
    "officialUrl": "https://overpass-turbo.eu/",
    "primaryATL": "Research",
    "secondaryATL": [
      "Thinking"
    ],
    "skillClusters": [
      "Spatial Data Mining",
      "OpenStreetMap QL",
      "Geospatial JSON Extraction"
    ],
    "toolTypes": [
      "Geospatial Query Tool",
      "Open Source",
      "Web App"
    ],
    "subjects": [
      "Computing",
      "IT"
    ],
    "ibProgrammes": [
      "MYP",
      "DP"
    ],
    "cambridgeLevels": [
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "13-19",
    "difficulty": "Intermediate",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free community-funded web query tool for OpenStreetMap data. Zero registration required.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": false,
    "collaborationFeatures": "Shareable query links, GeoJSON and GPX exports, interactive map rendering.",
    "privacySafeguarding": "Public spatial database; no personal data required; encourages open-access geographical contribution.",
    "oneLinePurpose": "Web-based data mining tool for querying and extracting geospatial vectors from OpenStreetMap.",
    "description": "A query runner for the Overpass API that allows students to write Overpass QL scripts to extract geographical points (amenities, roads, buildings) and export GeoJSON.",
    "atlJustification": "Bridges algorithmic queries with real-world spatial environments: students query the physical geography around their school.",
    "classroomActivities": {
      "beginner": {
        "level": "MYP 3-4",
        "title": "Mapping Neighborhood Bicycle Racks",
        "activity": "Students write a query extracting amenity=bicycle_parking within a 2km bounding box and visualize points on a map."
      },
      "intermediate": {
        "level": "Cambridge 0417",
        "title": "Extracting Civic Healthcare Facilities",
        "activity": "Students formulate queries combining hospitals and pharmacies and export GeoJSON into a spreadsheet."
      },
      "advanced": {
        "level": "IB DP Digital Society",
        "title": "Auditing Spatial Data Equity",
        "activity": "Students compare OpenStreetMap feature completeness between affluent and marginalized municipal sectors."
      }
    },
    "courseworkProjectIdea": "Extract regional solar panel installation data from OpenStreetMap to model municipal renewable energy adoption.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge IGCSE ICT",
        "code": "0417",
        "topic": "Section 20: Data Extraction & Analysis"
      },
      {
        "curriculum": "IB DP Digital Society",
        "code": "Strand 2",
        "topic": "Geographic Information Systems (GIS)"
      }
    ],
    "alternatives": [
      "OpenStreetMap",
      "QGIS",
      "Google Earth"
    ],
    "id": "RE-15"
  },
  {
    "atomicNumber": 68,
    "period": 8,
    "group": 14,
    "symbol": "Om",
    "name": "OpenStreetMap",
    "officialUrl": "https://www.openstreetmap.org/",
    "primaryATL": "Research",
    "secondaryATL": [
      "Social"
    ],
    "skillClusters": [
      "Crowdsourced Geographic Data",
      "Topological Tagging",
      "Open Geo-Sovereignty"
    ],
    "toolTypes": [
      "Open Geo-Database",
      "Crowdsourced Map",
      "Open Data Portal"
    ],
    "subjects": [
      "Computing",
      "ICT",
      "IT"
    ],
    "ibProgrammes": [
      "MYP",
      "DP"
    ],
    "cambridgeLevels": [
      "Lower Sec",
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "11-19",
    "difficulty": "Introductory",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free open-data map licensed under Open Database License (ODbL).",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": false,
    "collaborationFeatures": "Global crowdsourced editing via iD editor, map notes, community changeset tracking.",
    "privacySafeguarding": "Non-profit OpenStreetMap Foundation; open-source alternative to proprietary surveillance ad-tech maps.",
    "oneLinePurpose": "The Wikipedia of geographic data, providing community-curated, license-free global spatial information.",
    "description": "A collaborative mapping initiative creating a free, editable geographic database of the world, teaching students open licensing and community cartography.",
    "atlJustification": "Instills an understanding of open data commons: shows how millions of volunteer edits build vital global infrastructure.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1-2",
        "title": "Mapping School Campus Accessibility",
        "activity": "Students survey campus wheelchair ramps and tactile paving, adding wheelchair=yes tags using the iD editor."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3-4",
        "title": "Humanitarian OpenStreetMap (HOT) Mapping",
        "activity": "Students trace building footprints in disaster-prone regions to assist humanitarian aid logistics."
      },
      "advanced": {
        "level": "IB DP Digital Society",
        "title": "Cartographic Bias & Sovereignty",
        "activity": "Students analyze disputed international boundaries on OSM versus Google Maps, evaluating political cartography."
      }
    },
    "courseworkProjectIdea": "Coordinate a school-wide Mapathon contributing verified building outlines to the Humanitarian OpenStreetMap Team.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge Lower Sec",
        "code": "0860",
        "topic": "Collaborative Digital Data Contribution"
      },
      {
        "curriculum": "IB MYP Community Project",
        "code": "Service as Action",
        "topic": "Civic Mapping & Humanitarian Aid"
      }
    ],
    "alternatives": [
      "Overpass Turbo",
      "QGIS",
      "Google Earth"
    ],
    "id": "RE-16"
  },
  {
    "atomicNumber": 69,
    "period": 8,
    "group": 15,
    "symbol": "Wc",
    "name": "Wikimedia Commons",
    "officialUrl": "https://commons.wikimedia.org/",
    "primaryATL": "Research",
    "secondaryATL": [
      "Communication"
    ],
    "skillClusters": [
      "Creative Commons Attribution",
      "Public Domain Asset Verification",
      "Open Licensing Ethics"
    ],
    "toolTypes": [
      "Open Media Archive",
      "Public Domain Library",
      "Wikimedia Project"
    ],
    "subjects": [
      "ICT",
      "Computing",
      "Design Technology"
    ],
    "ibProgrammes": [
      "MYP",
      "DP",
      "CP"
    ],
    "cambridgeLevels": [
      "Lower Sec",
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "10-19",
    "difficulty": "Introductory",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free repository of 100+ million freely usable media files. No subscriptions, zero fees.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": false,
    "collaborationFeatures": "Structured metadata, multilingual category trees, contributor attribution tools.",
    "privacySafeguarding": "Wikimedia Foundation non-profit; no tracking algorithms; strict adherence to ethical open knowledge.",
    "oneLinePurpose": "Universal public-domain and Creative Commons media database for ethical academic asset sourcing.",
    "description": "A repository of freely usable educational images, diagrams, audio, and video files with transparent copyright attribution tools.",
    "atlJustification": "Instills academic integrity and copyright literacy: students distinguish CC-BY, CC-BY-SA, and Public Domain licenses.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1-2",
        "title": "Proper CC Attribution Scavenger Hunt",
        "activity": "Students find historical computing photos and formulate correct TASL (Title, Author, Source, License) attribution citations."
      },
      "intermediate": {
        "level": "Cambridge 0417",
        "title": "Copyright Infringement Audit",
        "activity": "Students evaluate a mock student portfolio, replacing copyrighted stock images with legally verified open-access alternatives."
      },
      "advanced": {
        "level": "IB DP Design Technology",
        "title": "Contributing Vector SVG Diagrams",
        "activity": "Students design original vector flowcharts of logic gates and upload them under CC-BY-SA to Commons."
      }
    },
    "courseworkProjectIdea": "Create a legally bulletproof digital assets library adhering strictly to Cambridge copyright compliance rules.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge IGCSE ICT",
        "code": "0417",
        "topic": "Section 9: Copyright & Plagiarism Ethics"
      },
      {
        "curriculum": "IB DP Core",
        "code": "Academic Integrity",
        "topic": "Intellectual Property & Fair Use"
      }
    ],
    "alternatives": [
      "Internet Archive",
      "Unsplash Education",
      "Flickr Commons"
    ],
    "id": "RE-17"
  },
  {
    "atomicNumber": 70,
    "period": 8,
    "group": 16,
    "symbol": "Ss",
    "name": "Semantic Scholar",
    "officialUrl": "https://www.semanticscholar.org/",
    "primaryATL": "Research",
    "secondaryATL": [
      "Thinking"
    ],
    "skillClusters": [
      "AI-Assisted Citation Graphing",
      "Highly Influential Citations",
      "TLDR Literature Summaries"
    ],
    "toolTypes": [
      "Academic Search Engine",
      "AI Research Tool",
      "Non-Profit Index"
    ],
    "subjects": [
      "Computer Science",
      "Computing"
    ],
    "ibProgrammes": [
      "DP"
    ],
    "cambridgeLevels": [
      "A Level"
    ],
    "recommendedAgeRange": "15-19",
    "difficulty": "Intermediate",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free AI-powered research tool from the non-profit Allen Institute for AI. Free API access.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": false,
    "collaborationFeatures": "Saved research feeds, BibTeX citations, shareable reading lists.",
    "privacySafeguarding": "Non-profit research foundation; non-commercial data stewardship; no ad profiling.",
    "oneLinePurpose": "AI-powered scientific literature index that highlights key findings and tracks highly influential citations.",
    "description": "Developed by the Allen Institute for AI, Semantic Scholar extracts automated one-sentence summaries (TLDRs) and identifies which citations fundamentally influenced a paper.",
    "atlJustification": "Teaches critical literature evaluation: students distinguish superficial bibliography filler from genuinely influential foundational studies.",
    "classroomActivities": {
      "beginner": {
        "level": "MYP 5 / IGCSE",
        "title": "Evaluating Academic Abstract TLDRs",
        "activity": "Students compare automated one-sentence TLDR summaries against full author abstracts, assessing information density."
      },
      "intermediate": {
        "level": "Cambridge 9618",
        "title": "Tracing Dijkstra's Algorithm Influence",
        "activity": "Students trace Dijkstra's 1959 paper forward through time, identifying the 50 most influential citation descendants."
      },
      "advanced": {
        "level": "IB DP Extended Essay",
        "title": "Systematic Computer Science Literature Review",
        "activity": "Students construct a citation graph of neural network interpretability literature for their EE bibliography."
      }
    },
    "courseworkProjectIdea": "Author a comprehensive literature review exploring ethical algorithmic fairness in secondary school admissions.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge AS/A Level CS",
        "code": "9618",
        "topic": "Section 3: System Software & Emerging Tech"
      },
      {
        "curriculum": "IB DP Extended Essay",
        "code": "EE",
        "topic": "Scientific Research Methodology & Source Evaluation"
      }
    ],
    "alternatives": [
      "Google Scholar",
      "OpenAlex",
      "Zotero"
    ],
    "id": "RE-18"
  },
  {
    "atomicNumber": 71,
    "period": 8,
    "group": 17,
    "symbol": "Wb",
    "name": "World Bank Open Data",
    "officialUrl": "https://data.worldbank.org/",
    "primaryATL": "Research",
    "secondaryATL": [
      "Communication"
    ],
    "skillClusters": [
      "Macroeconomic Datasets",
      "Global Health & Tech Indicators",
      "CSV & API Extraction"
    ],
    "toolTypes": [
      "Open Data Portal",
      "Global Indicator Archive",
      "Statistical API"
    ],
    "subjects": [
      "IT",
      "Computing",
      "ICT"
    ],
    "ibProgrammes": [
      "MYP",
      "DP"
    ],
    "cambridgeLevels": [
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "13-19",
    "difficulty": "Introductory",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free, open, and accessible global development data under CC-BY-4.0 license.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": false,
    "collaborationFeatures": "CSV, XML, and Excel downloads; REST API query endpoints; embeddable interactive graphs.",
    "privacySafeguarding": "United Nations international organization; gold-standard authoritative telemetry without tracking.",
    "oneLinePurpose": "Authoritative global development repository offering thousands of economic, technological, and social indicators.",
    "description": "A comprehensive open-data portal providing national time-series statistics across 200+ countries, covering electricity access, internet adoption, and education spending.",
    "atlJustification": "Connects computing and data science to real-world global challenges: teaches students to interrogate macro-level developmental metrics.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1-2",
        "title": "Mobile Cellular Subscriptions Across Continents",
        "activity": "Students download time-series CSVs of mobile phone penetration and calculate regional adoption growth rates."
      },
      "intermediate": {
        "level": "Cambridge 0417",
        "title": "Spreadsheet Modeling of Renewable Energy",
        "activity": "Students model the correlation between GDP per capita and renewable electricity output using spreadsheet formulas."
      },
      "advanced": {
        "level": "IB DP Digital Society",
        "title": "Algorithmic Analysis of Digital Inequality",
        "activity": "Students program a Python script fetching live World Bank API data to calculate the Gini coefficient of broadband access."
      }
    },
    "courseworkProjectIdea": "Perform an empirical data investigation examining how rural broadband expansion influences youth employment rates.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge IGCSE ICT",
        "code": "0417",
        "topic": "Section 20: Spreadsheet Data Modeling"
      },
      {
        "curriculum": "IB DP Digital Society",
        "code": "Strand 2",
        "topic": "Data in Society & Economic Equity"
      }
    ],
    "alternatives": [
      "Gapminder",
      "Our World in Data",
      "Kaggle Datasets"
    ],
    "id": "RE-19"
  },
  {
    "id": "RE-20",
    "atomicNumber": 72,
    "symbol": "Sh",
    "name": "Google Scholar",
    "officialUrl": "https://scholar.google.com",
    "primaryATL": "Research",
    "secondaryATL": [
      "Thinking"
    ],
    "skillClusters": [
      "Academic Literature Search",
      "Citation Indexing",
      "Primary Source Evaluation"
    ],
    "toolTypes": [
      "Academic Search Engine",
      "Citation Tracker",
      "Web Tool"
    ],
    "subjects": [
      "Computing",
      "Computer Science"
    ],
    "ibProgrammes": [
      "DP",
      "CP"
    ],
    "cambridgeLevels": [
      "A Level"
    ],
    "recommendedAgeRange": "15\u201319",
    "difficulty": "Intermediate",
    "accessModel": "FREE",
    "freeTierLimitations": "100% Free search index. Full text access depends on open-access repository availability; abstracts and citations are free.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": false,
    "collaborationFeatures": "Personal library export to BibTeX, EndNote, and RefMan; link with institutional libraries for PDF resolver.",
    "privacySafeguarding": "Standard Google search privacy; can be queried anonymously without requiring an authenticated student account.",
    "oneLinePurpose": "Freely accessible web search engine indexing peer-reviewed academic literature across all fields of computer science and technology.",
    "description": "The global standard for discovering academic papers, conference proceedings, dissertations, and technical reports with citation metrics.",
    "atlJustification": "Moves students beyond casual search blogs: teaching academic rigor, evaluating peer-reviewed credibility, and tracking citation lineages.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1\u20132",
        "title": "Finding the Original Computer Science Pioneers",
        "activity": "Students search for Alan Turing's seminal 1950 paper \"Computing Machinery and Intelligence\", reading the opening hypothesis."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3\u20134",
        "title": "Tracing Citations of Dijkstra's Algorithm",
        "activity": "Students search for Edsger Dijkstra's 1959 paper on shortest paths, documenting how many modern papers cite it."
      },
      "advanced": {
        "level": "IB DP / Cambridge A Level",
        "title": "Extended Essay Literature Review Matrix",
        "activity": "Students curate 10 peer-reviewed papers on neural network pruning, comparing methodologies, datasets, and benchmark results in a synthesis table."
      }
    },
    "courseworkProjectIdea": "Conduct a formal literature review analyzing algorithmic approaches to pathfinding for an IB DP Computer Science Extended Essay.",
    "syllabusConnections": [
      {
        "curriculum": "IB DP Core: Extended Essay",
        "code": "EE in Computer Science",
        "topic": "Academic Literature Review & Source Attribution"
      },
      {
        "curriculum": "Cambridge AS/A Level CS",
        "code": "9618",
        "topic": "Section 3.5: Emerging Technologies & Academic Research"
      }
    ],
    "alternatives": [
      "OpenAlex",
      "Zotero",
      "Perplexity AI"
    ],
    "period": 6,
    "group": 4
  },
  {
    "id": "RE-21",
    "atomicNumber": 73,
    "symbol": "Zz",
    "name": "Zotero",
    "officialUrl": "https://www.zotero.org",
    "primaryATL": "Research",
    "secondaryATL": [
      "Self-Management",
      "Communication"
    ],
    "skillClusters": [
      "Citation Management",
      "Metadata Harvesting",
      "Academic Integrity & BibTeX"
    ],
    "toolTypes": [
      "Reference Manager",
      "PDF Annotator",
      "Open Source"
    ],
    "subjects": [
      "Computing",
      "ICT",
      "IT",
      "Computer Science"
    ],
    "ibProgrammes": [
      "MYP",
      "DP",
      "CP"
    ],
    "cambridgeLevels": [
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "13\u201319",
    "difficulty": "Intermediate",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free and open-source software (AGPLv3). 300MB free cloud storage for attachments; unlimited local storage.",
    "browserBased": false,
    "installationRequired": true,
    "offlineSuitable": true,
    "collaborationFeatures": "Shared group research libraries for team projects with collaborative PDF highlighting and citation generation.",
    "privacySafeguarding": "Zero corporate telemetry, non-profit development by Corporation for Digital Scholarship. Works completely locally.",
    "oneLinePurpose": "Open-source reference manager that collects, organizes, annotates, and cites research sources with 10,000+ citation styles.",
    "description": "An open-source desktop reference manager with browser connector that extracts metadata from websites, PDFs, and papers in a single click.",
    "atlJustification": "Eliminates unintentional plagiarism, reinforces ethical academic attribution, and models professional citation workflows (APA, IEEE, Harvard, BibTeX).",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1\u20132",
        "title": "One-Click Source Capture & Ethical Attribution",
        "activity": "Students use the Zotero browser connector to capture 3 credible websites on cybersecurity, generating correct APA citations."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3\u20134",
        "title": "Cambridge ICT Reliable vs Unreliable Source Audit",
        "activity": "Students evaluate 5 digital sources using the CRAAP test (Currency, Relevance, Authority, Accuracy, Purpose), tagging notes in Zotero."
      },
      "advanced": {
        "level": "IB DP / Cambridge A Level",
        "title": "BibTeX Citation Integration with LaTeX / Markdown",
        "activity": "Students export a `.bib` file from Zotero and compile an IEEE-compliant bibliography in their Computer Science research paper."
      }
    },
    "courseworkProjectIdea": "Build a shared class reference library of open-source algorithmic papers, standard specifications, and RFC documents.",
    "syllabusConnections": [
      {
        "curriculum": "IB DP Core: Academic Integrity",
        "code": "Academic Honesty",
        "topic": "Proper Citation, Bibliography & Avoiding Plagiarism"
      },
      {
        "curriculum": "Cambridge AS/A Level CS",
        "code": "9618",
        "topic": "Section 4.1: Documentation Standards & Referencing"
      }
    ],
    "alternatives": [
      "Google Scholar",
      "OpenAlex",
      "Obsidian"
    ],
    "period": 6,
    "group": 5
  },
  {
    "id": "RE-22",
    "atomicNumber": 74,
    "symbol": "Or",
    "name": "OpenRefine",
    "officialUrl": "https://openrefine.org",
    "primaryATL": "Research",
    "secondaryATL": [
      "Thinking"
    ],
    "skillClusters": [
      "Data Cleaning & Scrubbing",
      "Faceting & Filtering",
      "Clustering & Normalisation"
    ],
    "toolTypes": [
      "Data Wrangler",
      "Desktop Server",
      "Open Source"
    ],
    "subjects": [
      "Computing",
      "ICT",
      "IT",
      "Computer Science"
    ],
    "ibProgrammes": [
      "MYP",
      "DP"
    ],
    "cambridgeLevels": [
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "14\u201319",
    "difficulty": "Advanced",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free and open-source software (BSD-3-Clause). Runs locally on student computer; zero row limits, zero subscriptions.",
    "browserBased": true,
    "installationRequired": true,
    "offlineSuitable": true,
    "collaborationFeatures": "Exports repeatable JSON transformation recipes that can be shared with peers to reproduce data cleaning workflows.",
    "privacySafeguarding": "Runs as a local web server on `localhost:3333`. No data is ever transmitted across the internet; 100% private.",
    "oneLinePurpose": "Powerful open-source tool for working with messy data: cleaning, transforming, faceting, clustering, and reconciling formats.",
    "description": "The premier data-wrangling tool for exploring large tabular datasets, cleaning inconsistent spelling via clustering algorithms, and transforming schemas.",
    "atlJustification": "Exposes the messy reality of empirical data: students learn that real research requires disciplined cleaning and verification before any analysis.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1\u20132",
        "title": "Cleaning Inconsistent School Survey Data",
        "activity": "Students load a messy CSV of favorite programming languages, using text faceting to merge \"python\", \"Python\", and \"PYTHON\"."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3\u20134",
        "title": "Cambridge ICT / IT Data Normalisation Lab",
        "activity": "Students clean a 5,000-row global weather dataset: splitting dates, stripping currency symbols, and transforming null records."
      },
      "advanced": {
        "level": "IB DP / Cambridge A Level",
        "title": "Fingerprint & Metaphone Clustering Algorithms",
        "activity": "Students apply nearest-neighbor and phonetic clustering algorithms to reconcile typographical errors in historic census records."
      }
    },
    "courseworkProjectIdea": "Clean and standardize an open government dataset of city traffic emissions to prepare it for predictive machine learning analysis.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge AS/A Level IT",
        "code": "9626",
        "topic": "Section 10: Data Normalisation, Cleaning & Integrity"
      },
      {
        "curriculum": "Cambridge AS/A Level CS",
        "code": "9618",
        "topic": "Section 2.1: Data Structures & File Processing"
      }
    ],
    "alternatives": [
      "CODAP",
      "LibreOffice Calc",
      "JupyterLite"
    ],
    "period": 6,
    "group": 6
  },
  {
    "id": "RE-23",
    "atomicNumber": 75,
    "symbol": "Cd",
    "name": "CODAP (Data Analysis Platform)",
    "officialUrl": "https://codap.concord.org",
    "primaryATL": "Research",
    "secondaryATL": [
      "Thinking",
      "Communication"
    ],
    "skillClusters": [
      "Exploratory Data Analysis",
      "Dynamic Graph Drag-and-Drop",
      "Statistical Modeling"
    ],
    "toolTypes": [
      "Data Analysis Studio",
      "Educational App",
      "Open Source"
    ],
    "subjects": [
      "Computing",
      "ICT"
    ],
    "ibProgrammes": [
      "MYP",
      "DP"
    ],
    "cambridgeLevels": [
      "Lower Sec",
      "IGCSE"
    ],
    "recommendedAgeRange": "10\u201317",
    "difficulty": "Introductory",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free educational web tool by Concord Consortium. Zero accounts required, zero ads, zero paywalls.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": true,
    "collaborationFeatures": "Save projects as lightweight `.codap` JSON files or export interactive charts as PNG/SVG for student reports.",
    "privacySafeguarding": "Zero user tracking; Concord Consortium operates as an educational research non-profit adhering to strict student privacy.",
    "oneLinePurpose": "Interactive, web-based data science platform where students drag attributes to axes to generate dynamic exploratory visualizations.",
    "description": "An educational data exploration environment designed to make statistical reasoning intuitive: drag column headers onto graph axes to see scatterplots and boxplots.",
    "atlJustification": "Demystifies data science: enables junior learners to formulate research hypotheses, isolate variables, and discover trends without writing complex formulas.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1\u20132",
        "title": "Investigating Screen Time vs Sleep Duration",
        "activity": "Students survey class habits, import the CSV into CODAP, drag \"Sleep\" to the Y-axis and \"Screen Time\" to the X-axis, and fit a trend line."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3\u20134",
        "title": "Cambridge ICT Bivariate Analysis & Correlation",
        "activity": "Students analyze global internet bandwidth vs GDP per capita, exploring outliers and documenting correlation vs causation."
      },
      "advanced": {
        "level": "IB DP / Cambridge A Level",
        "title": "Simulating Sampling Bias & Central Limit Theorem",
        "activity": "Students generate random normal distributions with varying sample sizes, observing sampling variability dynamically."
      }
    },
    "courseworkProjectIdea": "Analyze an environmental sensor dataset (temperature, humidity, CO2) recorded in the computer lab across a semester.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge IGCSE ICT",
        "code": "0417",
        "topic": "Section 16: Spreadsheets, Graphs & Data Interpretation"
      },
      {
        "curriculum": "IB MYP Sciences & Design",
        "code": "Criterion C",
        "topic": "Processing Data & Evaluating Empirical Patterns"
      }
    ],
    "alternatives": [
      "OpenRefine",
      "LibreOffice Calc",
      "JupyterLite"
    ],
    "period": 6,
    "group": 7
  },
  {
    "id": "RE-24",
    "atomicNumber": 76,
    "symbol": "Jl",
    "name": "JupyterLite",
    "officialUrl": "https://jupyterlite.readthedocs.io",
    "primaryATL": "Research",
    "secondaryATL": [
      "Thinking",
      "Communication"
    ],
    "skillClusters": [
      "Client-Side Python Notebooks",
      "Reproducible Data Science",
      "Interactive Mathematical Proofs"
    ],
    "toolTypes": [
      "Jupyter Notebook",
      "WebAssembly Studio",
      "Open Source"
    ],
    "subjects": [
      "Computer Science"
    ],
    "ibProgrammes": [
      "MYP",
      "DP",
      "CP"
    ],
    "cambridgeLevels": [
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "12\u201319",
    "difficulty": "Intermediate",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free and open-source (BSD-3-Clause). Runs Pyodide entirely in client browser WebAssembly; zero server costs.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": true,
    "collaborationFeatures": "Notebook `.ipynb` files save to browser storage or download locally; fully compatible with Google Colab and JupyterLab.",
    "privacySafeguarding": "100% Client-side execution in WebAssembly sandbox. Zero code or data is ever sent to an external server; zero student login.",
    "oneLinePurpose": "Full Jupyter notebook environment running 100% in the browser via WebAssembly with zero server setup and complete offline privacy.",
    "description": "A revolutionary distribution of the Jupyter notebook that runs Python (via Pyodide/WebAssembly) directly inside browser tabs without a backend server.",
    "atlJustification": "Unifies computational code, narrative research prose, and data visualizations into a single reproducible scientific artifact.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1\u20132",
        "title": "Interactive Python Math Lab",
        "activity": "Students execute code cells calculating Fibonacci sequences and plot results using matplotlib in the browser tab."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3\u20134",
        "title": "Cambridge CS Big-O Empirical Benchmarking Notebook",
        "activity": "Students benchmark execution times of Linear Search vs Binary Search across array sizes of 10 to 1,000,000, plotting runtime curves."
      },
      "advanced": {
        "level": "IB DP / Cambridge A Level",
        "title": "Statistical Regression Analysis on Empirical Datasets",
        "activity": "Students clean a CSV with pandas, fit a multivariable regression model, and calculate R-squared metrics within their research notebook."
      }
    },
    "courseworkProjectIdea": "Author an interactive computational paper analyzing encryption key entropy for an IB DP Computer Science Extended Essay.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge AS/A Level CS",
        "code": "9618",
        "topic": "Section 4.2: Computational Thinking & Algorithmic Complexity"
      },
      {
        "curriculum": "IB DP Computer Science",
        "code": "Core Topic 4",
        "topic": "Algorithms, Data Structures & Performance Evaluation"
      }
    ],
    "alternatives": [
      "Observable HQ",
      "OpenRefine",
      "Python IDLE"
    ],
    "period": 6,
    "group": 8
  },
  {
    "id": "RE-25",
    "atomicNumber": 77,
    "symbol": "Oh",
    "name": "Observable HQ",
    "officialUrl": "https://observablehq.com",
    "primaryATL": "Research",
    "secondaryATL": [
      "Thinking",
      "Communication"
    ],
    "skillClusters": [
      "Reactive Data Notebooks",
      "Interactive D3.js Charts",
      "Exploratory Visual Analytics"
    ],
    "toolTypes": [
      "Reactive Notebook",
      "Data Visualization Studio",
      "Cloud App"
    ],
    "subjects": [
      "Computer Science",
      "Design Technology"
    ],
    "ibProgrammes": [
      "DP",
      "CP"
    ],
    "cambridgeLevels": [
      "A Level"
    ],
    "recommendedAgeRange": "15\u201319",
    "difficulty": "Advanced",
    "accessModel": "FREEMIUM",
    "freeTierLimitations": "Free tier allows unlimited public notebooks, collaborative publishing, and access to thousands of open community datasets.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": false,
    "collaborationFeatures": "Real-time multi-user reactive coding, interactive slider controls, forkable community notebooks, and team sharing.",
    "privacySafeguarding": "Public notebooks are open; students can maintain private drafts or publish educational analyses without disclosing PII.",
    "oneLinePurpose": "Reactive notebook canvas for building interactive, data-driven visualizations using modern JavaScript and D3.js.",
    "description": "A platform created by D3 creator Mike Bostock where code cells run reactively (like spreadsheet cells), updating interactive charts as inputs change.",
    "atlJustification": "Develops visual research literacy: students build interactive explanatory models that let users test hypotheses and manipulate parameters.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1\u20132",
        "title": "Manipulating Interactive Population Pyramids",
        "activity": "Students adjust slider controls on an interactive demographic chart, observing real-time dependency ratio calculations."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3\u20134",
        "title": "Cambridge ICT Interactive Network Routing Simulation",
        "activity": "Students interact with a D3 force-directed network graph, testing packet routing behavior when network nodes fail."
      },
      "advanced": {
        "level": "IB DP / Cambridge A Level",
        "title": "Custom Algorithmic Complexity Interactive Visualizer",
        "activity": "Students write reactive JavaScript code visualizing recursive call trees for the Tower of Hanoi algorithm with dynamic step controls."
      }
    },
    "courseworkProjectIdea": "Build an interactive web-based data dashboard visualizing renewable energy adoption metrics across G20 nations.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge AS/A Level CS",
        "code": "9618",
        "topic": "Section 4.3: Algorithms & Interactive Visualization"
      },
      {
        "curriculum": "IB DP Computer Science",
        "code": "Topic 1",
        "topic": "1.1 System Visualization & Dynamic Modeling"
      }
    ],
    "alternatives": [
      "JupyterLite",
      "CODAP",
      "PhET Interactive Simulations"
    ],
    "period": 6,
    "group": 9
  },
  {
    "id": "RE-26",
    "atomicNumber": 78,
    "symbol": "Ph",
    "name": "PhET Interactive Simulations",
    "officialUrl": "https://phet.colorado.edu",
    "primaryATL": "Research",
    "secondaryATL": [
      "Thinking"
    ],
    "skillClusters": [
      "Interactive Simulation Inquiry",
      "Virtual Lab Experimentation",
      "Variable Isolation"
    ],
    "toolTypes": [
      "Interactive Simulation",
      "Virtual Lab",
      "Open Educational Resource"
    ],
    "subjects": [
      "Computing",
      "Computer Science",
      "Design Technology"
    ],
    "ibProgrammes": [
      "MYP",
      "DP",
      "CP"
    ],
    "cambridgeLevels": [
      "Lower Sec",
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "9\u201319",
    "difficulty": "Introductory",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free Open Educational Resource (OER) by University of Colorado Boulder. Zero accounts required, CC-BY license.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": true,
    "collaborationFeatures": "Simulations can be embedded in HTML pages, student slides, and shared via direct URL parameters.",
    "privacySafeguarding": "Zero student personal data collected; HTML5 simulations run entirely client-side; offline packages available.",
    "oneLinePurpose": "Interactive research simulations for experimenting with circuit construction, Boolean logic, semiconductors, and wave physics.",
    "description": "An open-source library of HTML5 scientific and computational simulations enabling inquiry-based experimentation with unobservable physical phenomena.",
    "atlJustification": "Scaffolds the scientific method in digital systems: students formulate hypotheses, manipulate variables, and observe real-time simulated telemetry.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1\u20132",
        "title": "Virtual Circuit Construction: Ohm's Law Discovery",
        "activity": "Students construct virtual series and parallel circuits with batteries, resistors, and lightbulbs, measuring voltage drops with a multimeter."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3\u20134",
        "title": "Cambridge CS Binary Logic & Transistor Switching",
        "activity": "Students simulate how n-type and p-type semiconductor junctions switch current on and off to form fundamental NOT and AND logic gates."
      },
      "advanced": {
        "level": "IB DP / Cambridge A Level",
        "title": "Capacitor Discharge & Microcontroller Timing Simulation",
        "activity": "Students simulate RC circuits, calculating time constants (\tau = RC) and comparing simulated discharge curves to theoretical exponential decay."
      }
    },
    "courseworkProjectIdea": "Design a virtual laboratory inquiry investigation proving the relationship between wire resistivity, gauge, and signal degradation.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge IGCSE CS",
        "code": "0478",
        "topic": "Section 1.3: Hardware & Electronic Components"
      },
      {
        "curriculum": "Cambridge AS/A Level CS",
        "code": "9618",
        "topic": "Section 1.3.1: Logic Circuits & Semiconductor Gates"
      }
    ],
    "alternatives": [
      "CircuitVerse",
      "Tinkercad Circuits",
      "NetLogo"
    ],
    "period": 6,
    "group": 10
  },
  {
    "atomicNumber": 79,
    "period": 6,
    "group": 11,
    "symbol": "Wa",
    "name": "Wolfram Alpha",
    "officialUrl": "https://www.wolframalpha.com/",
    "primaryATL": "Research",
    "secondaryATL": [
      "Thinking"
    ],
    "skillClusters": [
      "Curated Knowledge Computation",
      "Algorithmic Fact Verification",
      "Symbolic Math Solving"
    ],
    "toolTypes": [
      "Computational Knowledge Engine",
      "Symbolic Solver",
      "Scientific Knowledge"
    ],
    "subjects": [
      "Computer Science",
      "Computing"
    ],
    "ibProgrammes": [
      "MYP",
      "DP"
    ],
    "cambridgeLevels": [
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "12-19",
    "difficulty": "Introductory",
    "accessModel": "FREEMIUM",
    "freeTierLimitations": "Free web version computes queries, generates step-by-step solutions, plots, and factual data comparisons.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": false,
    "collaborationFeatures": "Shareable calculation URLs, downloadable PDF reports, natural language query parsing.",
    "privacySafeguarding": "Educational usage complies with COPPA; compute queries are processed deterministically against curated facts.",
    "oneLinePurpose": "Computational intelligence engine computing answers across mathematics, algorithms, and curated science datasets.",
    "description": "Unlike statistical LLMs that guess text, Wolfram Alpha computes answers dynamically using symbolic algorithms and verified scientific datasets.",
    "atlJustification": "Teaches students the difference between generative statistical guessing and deterministic symbolic computation.",
    "classroomActivities": {
      "beginner": {
        "level": "MYP 3-4",
        "title": "Evaluating Boolean Logic Expressions",
        "activity": "Students input complex Boolean expressions ((A AND B) OR (NOT C)) to verify truth tables and minimized disjunctive normal forms."
      },
      "intermediate": {
        "level": "Cambridge 0478",
        "title": "Number System Conversions & Two's Complement",
        "activity": "Students inspect binary, hexadecimal, and two's complement representations with bit shift steps."
      },
      "advanced": {
        "level": "Cambridge 9618 / IB DP CS",
        "title": "Time Complexity Recurrence Relations",
        "activity": "Students solve Master Theorem recurrence relations (T(n) = 2T(n/2) + O(n)) to prove Big-O bounds for Merge Sort."
      }
    },
    "courseworkProjectIdea": "Verify the computational efficiency and mathematical correctness of algorithmic solutions for IB DP Criterion C.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge IGCSE CS",
        "code": "0478",
        "topic": "Section 1: Binary Systems & Hexadecimal"
      },
      {
        "curriculum": "Cambridge AS/A Level CS",
        "code": "9618",
        "topic": "Section 4.1: Computational Complexity & Big-O"
      },
      {
        "curriculum": "IB DP Computer Science",
        "code": "Core Topic 4",
        "topic": "Resource Allocation & Mathematical Foundations"
      }
    ],
    "alternatives": [
      "Desmos Graphing",
      "GeoGebra",
      "SymPy"
    ],
    "id": "RE-27"
  },
  {
    "atomicNumber": 80,
    "period": 6,
    "group": 12,
    "symbol": "Ow",
    "name": "Our World in Data",
    "officialUrl": "https://ourworldindata.org/",
    "primaryATL": "Research",
    "secondaryATL": [
      "Communication"
    ],
    "skillClusters": [
      "Empirical Global Research",
      "Interactive Chart Exploration",
      "Open Source Data Transparency"
    ],
    "toolTypes": [
      "Research Publication",
      "Open Data Explorer",
      "Non-Profit Portal"
    ],
    "subjects": [
      "ICT",
      "Computing",
      "IT"
    ],
    "ibProgrammes": [
      "MYP",
      "DP"
    ],
    "cambridgeLevels": [
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "12-19",
    "difficulty": "Introductory",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free and open access under CC-BY license. All charts, articles, and underlying datasets are public.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": false,
    "collaborationFeatures": "Embeddable interactive iframes, full raw CSV/JSON dataset downloads, GitHub data repositories.",
    "privacySafeguarding": "Oxford University research initiative; zero advertisements or commercial trackers; complete academic integrity.",
    "oneLinePurpose": "Gold-standard research publication tracking the world's largest challenges with open data and interactive charts.",
    "description": "An open-access scientific publication based at the University of Oxford, presenting verified global trends on climate, disease, poverty, and AI adoption.",
    "atlJustification": "Cultivates empirical rigor: students learn to substantiate arguments with verified historical datasets rather than hearsay.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1-2",
        "title": "Investigating Global Internet Access Trends",
        "activity": "Students explore the share of population using the internet across regions from 1990 to present, comparing growth trajectories."
      },
      "intermediate": {
        "level": "Cambridge 0417",
        "title": "Artificial Intelligence Investment Analysis",
        "activity": "Students examine private AI investment data, evaluating how capital flows across generative models and robotics."
      },
      "advanced": {
        "level": "IB DP Digital Society",
        "title": "Technological Leapfrogging Case Study",
        "activity": "Students analyze mobile money adoption in Sub-Saharan Africa to demonstrate technological leapfrogging."
      }
    },
    "courseworkProjectIdea": "Synthesize a comprehensive data-backed research paper evaluating how automated technologies affect workforce productivity.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge IGCSE ICT",
        "code": "0417",
        "topic": "Section 8: Socio-Economic Impacts of Computing"
      },
      {
        "curriculum": "IB DP Digital Society",
        "code": "Strand 3",
        "topic": "Global Challenges & Data Evidence"
      }
    ],
    "alternatives": [
      "Gapminder",
      "World Bank Open Data",
      "Datawrapper"
    ],
    "id": "RE-28"
  },
  {
    "id": "SO-17",
    "atomicNumber": 81,
    "symbol": "Mm",
    "name": "Mentimeter",
    "officialUrl": "https://www.mentimeter.com",
    "primaryATL": "Social",
    "secondaryATL": [
      "Communication",
      "Research"
    ],
    "skillClusters": [
      "Democratic Polling",
      "Anonymous Class Debate",
      "Collective Consensus Building"
    ],
    "toolTypes": [
      "Interactive Polling",
      "Live Audience Response",
      "Cloud App"
    ],
    "subjects": [
      "Computing",
      "ICT",
      "IT",
      "Computer Science"
    ],
    "ibProgrammes": [
      "MYP",
      "DP",
      "CP"
    ],
    "cambridgeLevels": [
      "Lower Sec",
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "10\u201319",
    "difficulty": "Introductory",
    "accessModel": "FREEMIUM",
    "freeTierLimitations": "Free tier allows up to 50 participants per month with basic question types (multiple choice, word clouds, open-ended).",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": false,
    "collaborationFeatures": "Instant smartphone/laptop participant join via 6-digit code without student logins; live animated visual results.",
    "privacySafeguarding": "Zero student personal information required to participate; responses can be completely anonymized to protect psychological safety.",
    "oneLinePurpose": "Real-time anonymous classroom polling, sentiment word clouds, and democratic ethical debates for whole-class engagement.",
    "description": "An interactive presentation system that transforms classrooms into real-time collaborative discussion arenas using live polls, scales, and word clouds.",
    "atlJustification": "Cultivates democratic classroom dialogue, surface diverse perspectives on socio-technical dilemmas, and validates every student's voice.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1\u20132",
        "title": "Class Digital Footprint Diagnostic Cloud",
        "activity": "Students anonymously submit the first 3 apps they open each morning; the class analyzes the resulting collective screen time word cloud."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3\u20134",
        "title": "Cambridge ICT Cyber Ethics 2x2 Matrix Poll",
        "activity": "Students vote on the ethical severity vs prevalence of pirated software and software cracking, debating the distribution."
      },
      "advanced": {
        "level": "IB DP / Cambridge A Level",
        "title": "Socratic AI Policy Deliberation & Likert Scales",
        "activity": "Students vote on Likert scales evaluating whether generative AI code should be permitted in high-stakes IB Internal Assessments."
      }
    },
    "courseworkProjectIdea": "Conduct an anonymous student climate survey on school digital citizenship and analyze the quantitative data for a leadership brief.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge IGCSE ICT",
        "code": "0417",
        "topic": "Section 8: The Effects of Using IT on Health & Society"
      },
      {
        "curriculum": "IB DP Computer Science",
        "code": "Topic 1",
        "topic": "1.2 The Psychological & Social Impact of Computers"
      }
    ],
    "alternatives": [
      "Google Forms",
      "CryptPad",
      "Padlet"
    ],
    "period": 6,
    "group": 13
  },
  {
    "atomicNumber": 82,
    "period": 6,
    "group": 14,
    "symbol": "Ga",
    "name": "Gather.town",
    "officialUrl": "https://www.gather.town/",
    "primaryATL": "Social",
    "secondaryATL": [
      "Communication"
    ],
    "skillClusters": [
      "Spatial Audio Proximity",
      "Virtual Maker Studio",
      "Gamified Team Collaboration"
    ],
    "toolTypes": [
      "Spatial Metaverse",
      "Virtual Classroom",
      "Team Hub"
    ],
    "subjects": [
      "Computing",
      "Design Technology"
    ],
    "ibProgrammes": [
      "MYP",
      "DP"
    ],
    "cambridgeLevels": [
      "Lower Sec",
      "IGCSE"
    ],
    "recommendedAgeRange": "12-19",
    "difficulty": "Introductory",
    "accessModel": "FREEMIUM",
    "freeTierLimitations": "Free tier supports spaces up to 10 concurrent users with custom interactive maps and whiteboard embeds.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": false,
    "collaborationFeatures": "Proximity video chat, shared interactive whiteboard objects, customizable 2D pixel avatars.",
    "privacySafeguarding": "Classroom spaces can be password-protected; spatial audio prevents mass broadcast eavesdropping.",
    "oneLinePurpose": "Proximity-based 2D virtual space for interactive student project showcases and collaborative hackathons.",
    "description": "A gamified 2D top-down virtual space where video and audio connect automatically when avatars walk near each other, mimicking physical lab desks.",
    "atlJustification": "Recreates organic classroom collaboration: students form spontaneous project breakout pairs without rigid video call breakout rooms.",
    "classroomActivities": {
      "beginner": {
        "level": "MYP 1-2",
        "title": "Virtual Computer Museum Tour",
        "activity": "Students build interactive exhibition booths detailing vintage microcomputers, presenting artifacts as avatars walk by."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3-4",
        "title": "Hackathon Pair Programming Tables",
        "activity": "Student pairs sit at virtual desks where audio is private, walking to the teacher's helpdesk when encountering bugs."
      },
      "advanced": {
        "level": "IB DP Computer Science",
        "title": "Internal Assessment Project Expo",
        "activity": "Senior students present live demonstrations of their software solutions to parents and junior peers across a virtual auditorium."
      }
    },
    "courseworkProjectIdea": "Design and host an interactive virtual showcase exhibition displaying student coding projects to the school community.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge Lower Sec",
        "code": "0860",
        "topic": "Digital Collaboration Environments"
      },
      {
        "curriculum": "IB MYP Design",
        "code": "Criterion D",
        "topic": "Presenting Solutions to Real Audiences"
      }
    ],
    "alternatives": [
      "Discord",
      "Miro",
      "Matrix / Element"
    ],
    "id": "SO-18"
  },
  {
    "atomicNumber": 83,
    "period": 6,
    "group": 15,
    "symbol": "Dc",
    "name": "Discourse",
    "officialUrl": "https://www.discourse.org/",
    "primaryATL": "Social",
    "secondaryATL": [
      "Communication",
      "Self-Management"
    ],
    "skillClusters": [
      "Asynchronous Debate",
      "Threaded Code Problem Solving",
      "Community Moderation"
    ],
    "toolTypes": [
      "Discussion Forum",
      "Open Source",
      "Knowledge Hub"
    ],
    "subjects": [
      "Computer Science",
      "Computing"
    ],
    "ibProgrammes": [
      "MYP",
      "DP",
      "CP"
    ],
    "cambridgeLevels": [
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "13-19",
    "difficulty": "Intermediate",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free and open source (GPLv2). Self-hostable on school servers; extensive community plugins.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": false,
    "collaborationFeatures": "Markdown code formatting, accepted solution marking, reputation trust levels, mobile notifications.",
    "privacySafeguarding": "Self-hosted deployment guarantees complete student data privacy and institutional sovereignty.",
    "oneLinePurpose": "Modern open-source discussion platform for cultivating asynchronous technical dialogue and peer debugging.",
    "description": "A discussion board engine featuring dynamic notifications, markdown syntax highlighting, trust-level gamification, and question-and-answer accepted answers.",
    "atlJustification": "Fosters thoughtful, asynchronous technical communication: students formulate structured problem descriptions with reproducible examples.",
    "classroomActivities": {
      "beginner": {
        "level": "MYP 3-4",
        "title": "Writing Reproducible Bug Reports",
        "activity": "Students post code errors following strict forum guidelines: expected behavior, actual behavior, and minimal code snippet."
      },
      "intermediate": {
        "level": "Cambridge 0478",
        "title": "Peer Review & Accepted Answers",
        "activity": "Students answer peers' algorithm queries, earning badges when their pseudocode explanation is marked as the Accepted Solution."
      },
      "advanced": {
        "level": "IB DP Computer Science",
        "title": "Asynchronous Ethical Debate",
        "activity": "Cohorts engage in a week-long structured debate on automated weapon systems, substantiating arguments with academic links."
      }
    },
    "courseworkProjectIdea": "Maintain a student-moderated technical community forum serving the entire secondary computing cohort.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge AS/A Level CS",
        "code": "9618",
        "topic": "Section 1.3: Digital Communication & Ethical Debate"
      },
      {
        "curriculum": "IB DP Computer Science",
        "code": "Core Topic 1",
        "topic": "Stakeholder Engagement & Peer Feedback"
      }
    ],
    "alternatives": [
      "GitHub Discussions",
      "Matrix / Element",
      "Piazza"
    ],
    "id": "SO-19"
  },
  {
    "atomicNumber": 84,
    "period": 6,
    "group": 16,
    "symbol": "Kg",
    "name": "Kaggle",
    "officialUrl": "https://www.kaggle.com/datasets",
    "primaryATL": "Research",
    "secondaryATL": [
      "Thinking"
    ],
    "skillClusters": [
      "Real-World Data Discovery",
      "Cloud GPU Notebooks",
      "Data Science Methodology"
    ],
    "toolTypes": [
      "Dataset Repository",
      "Cloud Notebooks",
      "Data Science Hub"
    ],
    "subjects": [
      "Computer Science",
      "Computing"
    ],
    "ibProgrammes": [
      "DP",
      "CP"
    ],
    "cambridgeLevels": [
      "A Level"
    ],
    "recommendedAgeRange": "14-19",
    "difficulty": "Intermediate",
    "accessModel": "FREE",
    "freeTierLimitations": "100% Free access to 100,000+ public datasets and 30 hours/week of free cloud GPU compute.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": false,
    "collaborationFeatures": "Forkable public Jupyter notebooks, community discussion forums, reproducible dataset versioning.",
    "privacySafeguarding": "Google Cloud security standards; public educational datasets require no sensitive student information.",
    "oneLinePurpose": "Premier data science community hosting real-world open datasets, cloud Jupyter notebooks, and competitions.",
    "description": "Provides access to massive authentic datasets (air quality, spotify tracks, lung scans) and zero-setup cloud Python environments.",
    "atlJustification": "Exposes students to messy, authentic real-world data: teaches exploratory data analysis beyond sanitised textbook examples.",
    "classroomActivities": {
      "beginner": {
        "level": "MYP 5 / IGCSE",
        "title": "Exploratory CSV Summary Analysis",
        "activity": "Students inspect column distributions, missing values, and data types in a video game sales dataset."
      },
      "intermediate": {
        "level": "Cambridge 9618",
        "title": "Cloud Python Data Cleaning",
        "activity": "Students clean corrupt dates and fill missing values using Pandas directly inside a free Kaggle Jupyter notebook."
      },
      "advanced": {
        "level": "IB DP Computer Science",
        "title": "Machine Learning Baseline Model",
        "activity": "Students train and evaluate a Decision Tree classifier predicting credit defaults, graphing the confusion matrix."
      }
    },
    "courseworkProjectIdea": "Conduct an empirical machine learning research investigation utilizing verified open datasets for coursework.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge AS/A Level CS",
        "code": "9618",
        "topic": "Section 1.5: Artificial Intelligence & Machine Learning"
      },
      {
        "curriculum": "IB DP Computer Science",
        "code": "Emerging Topics",
        "topic": "Data Science & Supervised Learning"
      }
    ],
    "alternatives": [
      "JupyterLite",
      "Google Colab",
      "OpenRefine"
    ],
    "id": "RE-29"
  },
  {
    "id": "TH-10",
    "atomicNumber": 85,
    "symbol": "Dr",
    "name": "Draw.io (diagrams.net)",
    "officialUrl": "https://app.diagrams.net",
    "primaryATL": "Thinking",
    "secondaryATL": [
      "Thinking",
      "Self-Management"
    ],
    "skillClusters": [
      "Entity-Relationship Diagrams",
      "Data Flow Diagrams",
      "UML Modeling"
    ],
    "toolTypes": [
      "Diagram Engine",
      "Vector Editor",
      "Open Source"
    ],
    "subjects": [
      "Computing",
      "ICT",
      "IT",
      "Computer Science"
    ],
    "ibProgrammes": [
      "MYP",
      "DP",
      "CP"
    ],
    "cambridgeLevels": [
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "12\u201319",
    "difficulty": "Intermediate",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free and open-source (Apache 2.0). Unlimited diagrams, zero ads, zero accounts required, offline desktop app available.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": true,
    "collaborationFeatures": "Direct cloud sync to Google Drive, GitHub, OneDrive, or local disk storage with XML embedding in SVG/PNG.",
    "privacySafeguarding": "Zero data storage on diagrams.net servers. Security mode allows complete air-gapped offline operation without telemetry.",
    "oneLinePurpose": "Industrial-grade diagramming for standardized system flowcharts, relational database ERDs, UML class diagrams, and DFDs.",
    "description": "A powerful, standards-compliant diagramming suite supporting ISO flowchart stencils, Crow's Foot ERD notation, UML, and network topology maps.",
    "atlJustification": "Forces students to communicate system logic using formal architectural conventions rather than arbitrary doodles, reinforcing systems thinking.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1\u20132",
        "title": "Traffic Light State Transition Diagram",
        "activity": "Students build a formal flowchart depicting state transitions and sensor inputs for a pedestrian crossing."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3\u20134",
        "title": "Cambridge 0417 / 9626 Relational Database ERD",
        "activity": "Students construct a 3-table normalized relational schema ERD showing primary keys, foreign keys, and 1:M relationships."
      },
      "advanced": {
        "level": "IB DP / Cambridge A Level",
        "title": "Object-Oriented UML Class Diagram & Inheritance",
        "activity": "Students model an IB DP CS OOP case study with abstract classes, subclasses, visibility modifiers (+/-/#), and aggregation links."
      }
    },
    "courseworkProjectIdea": "Design a full Level 0 and Level 1 Data Flow Diagram (DFD) set for an e-commerce platform meeting Cambridge 9626 Paper 1 standards.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge AS/A Level IT",
        "code": "9626",
        "topic": "Section 10: Relational Database Systems & ERD Modeling"
      },
      {
        "curriculum": "Cambridge AS/A Level CS",
        "code": "9618",
        "topic": "Section 4.3: Object-Oriented Programming (OOP) Class Hierarchies"
      },
      {
        "curriculum": "IB DP Computer Science",
        "code": "Option D: OOP",
        "topic": "D.1 Object-Oriented Design & UML"
      }
    ],
    "alternatives": [
      "Excalidraw",
      "Penpot",
      "FigJam"
    ],
    "period": 6,
    "group": 17
  },
  {
    "atomicNumber": 86,
    "period": 6,
    "group": 18,
    "symbol": "Lg",
    "name": "Logicly",
    "officialUrl": "https://logic.ly/demo/",
    "primaryATL": "Thinking",
    "secondaryATL": [
      "Research"
    ],
    "skillClusters": [
      "Boolean Logic Gates",
      "Digital Circuit Design",
      "Combinational Truth Tables"
    ],
    "toolTypes": [
      "Logic Simulator",
      "Circuit Designer",
      "Educational Web App"
    ],
    "subjects": [
      "Computing",
      "Computer Science"
    ],
    "ibProgrammes": [
      "MYP",
      "DP"
    ],
    "cambridgeLevels": [
      "Lower Sec",
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "11-19",
    "difficulty": "Introductory",
    "accessModel": "FREEMIUM",
    "freeTierLimitations": "Free online browser demo allows full simulation of basic and intermediate logic circuits.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": true,
    "collaborationFeatures": "Interactive exportable circuits, shareable schematic images, truth table validation.",
    "privacySafeguarding": "Browser demo requires zero student login or email; operates completely in client-side canvas.",
    "oneLinePurpose": "Visual logic circuit simulator for building, testing, and debugging digital logic circuits and adders.",
    "description": "An interactive digital sandbox where students drag logic gates (AND, OR, NOT, XOR, NAND, NOR), wire switches, and observe lightbulbs illuminate.",
    "atlJustification": "Makes abstract Boolean algebra visual and tactile: students immediately observe signal propagation and race conditions.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1-2",
        "title": "Burglar Alarm Circuit Challenge",
        "activity": "Students wire door switches and motion sensors through AND/OR gates to trigger a buzzer only when conditions are met."
      },
      "intermediate": {
        "level": "Cambridge 0478",
        "title": "Constructing a Half Adder & Full Adder",
        "activity": "Students build a 1-bit binary adder using XOR and AND gates, verifying the Sum and Carry outputs against binary math."
      },
      "advanced": {
        "level": "Cambridge 9618 / IB DP CS",
        "title": "SR Flip-Flop Memory Latch",
        "activity": "Students construct a cross-coupled NOR gate SR latch, demonstrating how computers store 1 bit of volatile memory."
      }
    },
    "courseworkProjectIdea": "Construct a full 4-bit Ripple Carry Adder circuit with complete truth table verification documentation.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge IGCSE CS",
        "code": "0478",
        "topic": "Section 3: Logic Gates & Boolean Circuits"
      },
      {
        "curriculum": "Cambridge AS/A Level CS",
        "code": "9618",
        "topic": "Section 1.2: Boolean Algebra, Flip-Flops & Adders"
      },
      {
        "curriculum": "IB DP Computer Science",
        "code": "Core Topic 2",
        "topic": "Logic Gates, Truth Tables & Circuit Design"
      }
    ],
    "alternatives": [
      "CircuitVerse",
      "Falstad Circuit Simulator",
      "Logisim-evolution"
    ],
    "id": "TH-11"
  },
  {
    "id": "CO-12",
    "atomicNumber": 87,
    "symbol": "St",
    "name": "Screenity",
    "officialUrl": "https://screenity.io",
    "primaryATL": "Communication",
    "secondaryATL": [
      "Social"
    ],
    "skillClusters": [
      "Browser Screen Recording",
      "Live On-Screen Annotation",
      "Asynchronous Feedback"
    ],
    "toolTypes": [
      "Browser Extension",
      "Screen Recorder",
      "Open Source"
    ],
    "subjects": [
      "Computing",
      "ICT",
      "Computer Science"
    ],
    "ibProgrammes": [
      "MYP",
      "DP",
      "CP"
    ],
    "cambridgeLevels": [
      "Lower Sec",
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "10\u201319",
    "difficulty": "Introductory",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free and open-source browser extension. Unlimited recording time, zero subscriptions, zero watermarks.",
    "browserBased": true,
    "installationRequired": true,
    "offlineSuitable": true,
    "collaborationFeatures": "Recordings download directly to Google Drive or local disk (WEBM/MP4/GIF) for peer review and teacher feedback.",
    "privacySafeguarding": "Zero analytics or user tracking. Audio and video are processed entirely in the local browser without cloud server transit.",
    "oneLinePurpose": "Free, privacy-first screen and camera recorder with live drawing tools for quick student code walkthroughs and teacher feedback.",
    "description": "An open-source browser extension enabling students to draw, highlight, annotate code, and record webcam commentary over any web application.",
    "atlJustification": "Enables instant verbal code explanation and formative assessment without requiring complex desktop studio configurations.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1\u20132",
        "title": "Scratch Bug Demonstration",
        "activity": "Students circle a logic bug in their Scratch blocks on screen and narrate what happens when the green flag is clicked."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3\u20134",
        "title": "Cambridge ICT Spreadsheet Formula Walkthrough",
        "activity": "Students highlight VLOOKUP and nested IF formulas on screen, recording a 2-minute explanation of absolute referencing."
      },
      "advanced": {
        "level": "IB DP / Cambridge A Level",
        "title": "Peer Code Review Screencast",
        "activity": "Students record a 3-minute video critiquing a partner's Python script, highlighting edge cases and suggesting list comprehensions."
      }
    },
    "courseworkProjectIdea": "Build an asynchronous student help desk where learners record 90-second solutions to common lab errors for incoming cohorts.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge IGCSE ICT",
        "code": "0417",
        "topic": "Section 16: Spreadsheets & Formula Explanation"
      },
      {
        "curriculum": "IB MYP Design",
        "code": "Criterion D",
        "topic": "Evaluating Solutions & Providing Constructive Critique"
      }
    ],
    "alternatives": [
      "OBS Studio",
      "Google Slides"
    ],
    "period": 7,
    "group": 1
  },
  {
    "atomicNumber": 88,
    "period": 7,
    "group": 2,
    "symbol": "Pn",
    "name": "Pandoc",
    "officialUrl": "https://pandoc.org/",
    "primaryATL": "Communication",
    "secondaryATL": [
      "Self-Management"
    ],
    "skillClusters": [
      "Universal Document Transformation",
      "CLI Publishing Pipelines",
      "LaTeX & Markdown Interchange"
    ],
    "toolTypes": [
      "CLI Converter",
      "Open Source",
      "Publishing Pipeline"
    ],
    "subjects": [
      "Computer Science",
      "Computing",
      "ICT"
    ],
    "ibProgrammes": [
      "DP",
      "CP"
    ],
    "cambridgeLevels": [
      "A Level"
    ],
    "recommendedAgeRange": "14-19",
    "difficulty": "Intermediate",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free and open source (GPLv2). Unlimited conversions, completely offline command-line binary.",
    "browserBased": false,
    "installationRequired": true,
    "offlineSuitable": true,
    "collaborationFeatures": "Integrates into automated Git CI/CD publishing pipelines; generates PDF, Word, HTML, EPUB, LaTeX.",
    "privacySafeguarding": "100% Local processing on the student's machine with zero telemetry or network transmission.",
    "oneLinePurpose": "The universal document converter: transforms markup from one format into another from the command line.",
    "description": "The Swiss-army knife of digital publishing: converts Markdown files into publication-grade academic PDFs, Word documents, HTML slides, and LaTeX.",
    "atlJustification": "Teaches document abstraction: students understand that content structure (prose) is decoupled from presentation formatting (templates).",
    "classroomActivities": {
      "beginner": {
        "level": "MYP 4-5",
        "title": "Markdown to HTML CLI Conversion",
        "activity": "Students run their first terminal command converting a readme.md file into a fully styled HTML web page."
      },
      "intermediate": {
        "level": "Cambridge 9618",
        "title": "Automated PDF Documentation Build",
        "activity": "Students author a custom shell script that compiles markdown code docstrings into a styled PDF user guide."
      },
      "advanced": {
        "level": "IB DP Computer Science",
        "title": "Academic EE Typesetting Pipeline",
        "activity": "Students configure a custom LaTeX template with Pandoc to automate table numbering and bibliography formatting."
      }
    },
    "courseworkProjectIdea": "Build an automated continuous documentation pipeline that compiles developer markdown into client-ready PDFs on git push.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge AS/A Level CS",
        "code": "9618",
        "topic": "Section 2.1: Documentation & Version Management"
      },
      {
        "curriculum": "IB DP Extended Essay",
        "code": "EE",
        "topic": "Technical Typesetting & Document Production"
      }
    ],
    "alternatives": [
      "Zettlr",
      "Typora",
      "LaTeX"
    ],
    "id": "CO-13"
  },
  {
    "atomicNumber": 89,
    "period": 9,
    "group": 3,
    "symbol": "Tm",
    "name": "Teachable Machine",
    "officialUrl": "https://teachablemachine.withgoogle.com/",
    "primaryATL": "Thinking",
    "secondaryATL": [
      "Research"
    ],
    "skillClusters": [
      "Supervised Machine Learning",
      "Computer Vision Classification",
      "Model Export & Inference"
    ],
    "toolTypes": [
      "AI Playground",
      "Machine Learning Studio",
      "Web App"
    ],
    "subjects": [
      "Computer Science",
      "Computing"
    ],
    "ibProgrammes": [
      "MYP",
      "DP"
    ],
    "cambridgeLevels": [
      "Lower Sec",
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "10-18",
    "difficulty": "Introductory",
    "accessModel": "FREE",
    "freeTierLimitations": "100% Free web app by Google Creative Lab. Runs in browser; export models to TensorFlow.js.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": true,
    "collaborationFeatures": "Export trained models to Google Drive, TensorFlow.js, Coral, and p5.js scripts.",
    "privacySafeguarding": "All image, sound, and pose training runs entirely in browser memory; webcam streams never leave the device.",
    "oneLinePurpose": "Fast, accessible web tool for training machine learning models for images, sounds, and poses without coding.",
    "description": "Demystifies supervised deep learning: students capture webcam training samples, train a lightweight neural network in seconds, and test live inference.",
    "atlJustification": "Builds intuitive mental models of machine learning: students discover overfitting, class balance, and training bias firsthand.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1-2",
        "title": "Rock-Paper-Scissors AI Arbiter",
        "activity": "Students capture 50 webcam images for each hand gesture, train a classifier, and test accuracy under varying lighting."
      },
      "intermediate": {
        "level": "Cambridge 0478",
        "title": "Auditing Training Bias & Edge Cases",
        "activity": "Students deliberately train a model with samples from only one gender, discovering false positives on diverse test subjects."
      },
      "advanced": {
        "level": "IB DP Computer Science",
        "title": "Exporting Model to Web Application",
        "activity": "Students export their trained TensorFlow.js model and embed it into a custom HTML/JS interface controlling game mechanics."
      }
    },
    "courseworkProjectIdea": "Train and embed a custom computer vision classifier for an assistive device prototype assisting visually impaired peers.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge AS/A Level CS",
        "code": "9618",
        "topic": "Section 1.5: Artificial Intelligence & Supervised Learning"
      },
      {
        "curriculum": "IB DP Computer Science",
        "code": "Emerging Topics",
        "topic": "Machine Learning & Ethical Training Sets"
      }
    ],
    "alternatives": [
      "Weka",
      "MediaPipe Studio",
      "Hugging Face Spaces"
    ],
    "id": "TH-12"
  },
  {
    "atomicNumber": 90,
    "period": 9,
    "group": 4,
    "symbol": "Ms",
    "name": "MediaPipe Studio",
    "officialUrl": "https://mediapipe-studio.webapps.google.com/",
    "primaryATL": "Thinking",
    "secondaryATL": [
      "Research"
    ],
    "skillClusters": [
      "On-Device Vision AI",
      "Hand Landmark Tracking",
      "Real-Time Face Mesh"
    ],
    "toolTypes": [
      "On-Device AI Sandbox",
      "Computer Vision Studio",
      "Web App"
    ],
    "subjects": [
      "Computer Science",
      "Computing"
    ],
    "ibProgrammes": [
      "DP",
      "CP"
    ],
    "cambridgeLevels": [
      "A Level"
    ],
    "recommendedAgeRange": "13-19",
    "difficulty": "Intermediate",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free open-source Google developer tool. Interactive web demos with ready-to-use models.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": false,
    "collaborationFeatures": "WebAssembly live demos, downloadable model files (.task), code snippets for Python and JS.",
    "privacySafeguarding": "Completely on-device edge AI inference; zero camera frames sent to external servers.",
    "oneLinePurpose": "Interactive sandbox for testing on-device multimodal AI models: hand tracking, pose detection, and face meshes.",
    "description": "Google's edge-AI framework providing live web visualizers for 21-point hand tracking, 468-point face meshes, and object detection.",
    "atlJustification": "Exposes real-time perception algorithms: students observe how 2D camera pixels convert into 3D landmark coordinates.",
    "classroomActivities": {
      "beginner": {
        "level": "MYP 3-4",
        "title": "Hand Gesture Coordinate Inspection",
        "activity": "Students observe live (x, y, z) coordinate output for the thumb tip and index finger, noting coordinate space conventions."
      },
      "intermediate": {
        "level": "Cambridge 9618",
        "title": "Facial Landmark Euclidean Distance",
        "activity": "Students write Python code calculating Euclidean distance between eye landmarks to detect simulated drowsiness."
      },
      "advanced": {
        "level": "IB DP Computer Science",
        "title": "Air-Drawing Gesture Interface",
        "activity": "Students map index finger tip coordinates to an HTML5 canvas, programming an air-drawing paint application."
      }
    },
    "courseworkProjectIdea": "Engineer a touchless interactive kiosk interface using hand landmark detection for an IB DP Criterion C solution.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge AS/A Level CS",
        "code": "9618",
        "topic": "Section 1.5: Artificial Intelligence & Pattern Recognition"
      },
      {
        "curriculum": "IB DP Computer Science",
        "code": "Option D: OOP",
        "topic": "Coordinate Geometry & Sensor Interfaces"
      }
    ],
    "alternatives": [
      "Teachable Machine",
      "OpenCV",
      "Hugging Face Spaces"
    ],
    "id": "TH-13"
  },
  {
    "atomicNumber": 91,
    "period": 9,
    "group": 5,
    "symbol": "Hf",
    "name": "Hugging Face",
    "officialUrl": "https://huggingface.co/spaces",
    "primaryATL": "Thinking",
    "secondaryATL": [
      "Research",
      "Social"
    ],
    "skillClusters": [
      "Open Source AI Models",
      "Gradio & Streamlit Demos",
      "Model Architecture Inspection"
    ],
    "toolTypes": [
      "AI Repository",
      "Interactive Demos",
      "Open Source ML"
    ],
    "subjects": [
      "Computer Science",
      "IT"
    ],
    "ibProgrammes": [
      "DP",
      "CP"
    ],
    "cambridgeLevels": [
      "A Level"
    ],
    "recommendedAgeRange": "14-19",
    "difficulty": "Intermediate",
    "accessModel": "FREE",
    "freeTierLimitations": "Free community account includes unlimited public spaces with 16GB RAM CPU compute.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": false,
    "collaborationFeatures": "Git repository backed, community discussions, forkable open model weights and datasets.",
    "privacySafeguarding": "Open science foundation; models and datasets display transparent Model Cards detailing ethical limitations.",
    "oneLinePurpose": "The open-source AI community platform for testing, evaluating, and deploying interactive machine learning web apps.",
    "description": "The epicenter of open-source artificial intelligence, hosting hundreds of thousands of models and interactive Gradio web applications.",
    "atlJustification": "Demystifies modern generative and predictive AI: students read Model Cards documenting training data provenance and biases.",
    "classroomActivities": {
      "beginner": {
        "level": "MYP 5 / IGCSE",
        "title": "Evaluating Model Cards for Bias",
        "activity": "Students read official Model Cards for leading vision and language models, summarizing known failure modes and carbon footprints."
      },
      "intermediate": {
        "level": "Cambridge 9618",
        "title": "Comparing Sentiment Analysis Models",
        "activity": "Students test edge-case sentences across 3 different open NLP models, documenting divergence in token classification."
      },
      "advanced": {
        "level": "IB DP Computer Science",
        "title": "Deploying a Gradio AI Micro-App",
        "activity": "Students build and deploy a Python Gradio interface on Spaces that wraps a local data classification algorithm."
      }
    },
    "courseworkProjectIdea": "Deploy an open-access interactive machine learning demonstrator illustrating algorithmic fairness for digital society coursework.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge AS/A Level CS",
        "code": "9618",
        "topic": "Section 1.5: Artificial Intelligence Ethics & Applications"
      },
      {
        "curriculum": "IB DP Digital Society",
        "code": "Strand 3",
        "topic": "AI Governance, Transparency & Model Ethics"
      }
    ],
    "alternatives": [
      "Kaggle",
      "Google Colab",
      "Teachable Machine"
    ],
    "id": "TH-14"
  },
  {
    "atomicNumber": 92,
    "period": 9,
    "group": 6,
    "symbol": "Ai",
    "name": "Arduino IDE",
    "officialUrl": "https://www.arduino.cc/en/software",
    "primaryATL": "Thinking",
    "secondaryATL": [
      "Self-Management"
    ],
    "skillClusters": [
      "Physical Computing",
      "Embedded C++ Programming",
      "Sensor Interfacing"
    ],
    "toolTypes": [
      "Embedded IDE",
      "Open Source",
      "Hardware Tool"
    ],
    "subjects": [
      "Computer Science",
      "Design Technology",
      "Computing"
    ],
    "ibProgrammes": [
      "MYP",
      "DP",
      "CP"
    ],
    "cambridgeLevels": [
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "12-19",
    "difficulty": "Intermediate",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free and open source software (GPL). Offline desktop installer and free Web Editor.",
    "browserBased": true,
    "installationRequired": true,
    "offlineSuitable": true,
    "collaborationFeatures": "Extensive open-source library manager, serial monitor debugging, board flashing.",
    "privacySafeguarding": "100% Offline desktop tool; zero student telemetry; direct USB hardware microcontroller compilation.",
    "oneLinePurpose": "Open-source development environment for writing C++ code and programming physical microcontrollers and sensors.",
    "description": "The worldwide standard for physical computing education, allowing students to write setup() and loop() routines that interact with LEDs, motors, and sensors.",
    "atlJustification": "Grounds computing in the physical universe: code directly produces heat, light, motion, and sensor readings.",
    "classroomActivities": {
      "beginner": {
        "level": "MYP 2-3",
        "title": "Morse Code LED Transmitter",
        "activity": "Students program timed delay() loops translating text strings into Morse code blinks on digital pin 13."
      },
      "intermediate": {
        "level": "Cambridge 0478",
        "title": "Ultrasonic Distance Sensor & Serial Telemetry",
        "activity": "Students calculate obstacle distances using pulseIn() timings and stream centimeters to the Serial Plotter."
      },
      "advanced": {
        "level": "IB DP Design Technology",
        "title": "Automated Plant Irrigation IoT Device",
        "activity": "Students interface soil moisture probes with relay switches, programming hysteretic threshold triggers."
      }
    },
    "courseworkProjectIdea": "Construct a fully functioning automated assistive hardware device for an IB DP Design Technology project.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge IGCSE CS",
        "code": "0478",
        "topic": "Section 4: Automated & Emerging Technologies"
      },
      {
        "curriculum": "IB MYP Design",
        "code": "Criteria B & C",
        "topic": "Developing Ideas & Creating the Solution"
      }
    ],
    "alternatives": [
      "Wokwi Simulator",
      "MakeCode",
      "MicroPython"
    ],
    "id": "TH-15"
  },
  {
    "atomicNumber": 93,
    "period": 9,
    "group": 7,
    "symbol": "Ww",
    "name": "Wokwi",
    "officialUrl": "https://wokwi.com/",
    "primaryATL": "Thinking",
    "secondaryATL": [
      "Research"
    ],
    "skillClusters": [
      "Zero-Hardware Circuit Sim",
      "ESP32 & Raspberry Pi Pico",
      "WiFi Protocol Simulation"
    ],
    "toolTypes": [
      "Embedded Simulator",
      "Online Circuit Lab",
      "Open Hardware Tool"
    ],
    "subjects": [
      "Computer Science",
      "Computing"
    ],
    "ibProgrammes": [
      "MYP",
      "DP"
    ],
    "cambridgeLevels": [
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "11-19",
    "difficulty": "Introductory",
    "accessModel": "FREEMIUM",
    "freeTierLimitations": "Free tier enables unlimited online simulations of Arduino, ESP32, and Raspberry Pi Pico circuits.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": false,
    "collaborationFeatures": "One-click shareable project URLs, real-time interactive push buttons, virtual logic analyzer.",
    "privacySafeguarding": "Runs in browser; anonymous simulation creation supported; zero hardware damage risk.",
    "oneLinePurpose": "Online microcontroller simulator for Arduino, ESP32, and Raspberry Pi Pico with virtual sensors and WiFi.",
    "description": "An interactive browser-based hardware simulator where students wire virtual OLED displays, servos, and sensors without burning components.",
    "atlJustification": "Removes hardware procurement barriers: lets every student experiment with physical computing and IoT networking anywhere.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1-2",
        "title": "Traffic Light Sequencer with Pedestrian Button",
        "activity": "Students wire red, yellow, and green LEDs with current-limiting resistors and code interrupt-driven state transitions."
      },
      "intermediate": {
        "level": "Cambridge 0478",
        "title": "Virtual OLED Display Graphics",
        "activity": "Students render custom 128x64 bitmap logos and sensor telemetry on an I2C SSD1306 virtual screen."
      },
      "advanced": {
        "level": "Cambridge 9618 / IB DP CS",
        "title": "Simulated ESP32 WiFi HTTP Client",
        "activity": "Students connect a virtual ESP32 to Wokwi's simulated WiFi gateway and fetch live JSON payloads."
      }
    },
    "courseworkProjectIdea": "Prototype an entire IoT smart-home sensor hub in simulation before soldering physical components.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge IGCSE CS",
        "code": "0478",
        "topic": "Section 4: Embedded Systems & Sensor Interfacing"
      },
      {
        "curriculum": "Cambridge AS/A Level CS",
        "code": "9618",
        "topic": "Section 1.2: Hardware & Embedded Controllers"
      }
    ],
    "alternatives": [
      "Tinkercad Circuits",
      "Arduino IDE",
      "CircuitVerse"
    ],
    "id": "TH-16"
  },
  {
    "atomicNumber": 94,
    "period": 9,
    "group": 8,
    "symbol": "Mi",
    "name": "MIT App Inventor",
    "officialUrl": "https://appinventor.mit.edu/",
    "primaryATL": "Thinking",
    "secondaryATL": [
      "Social",
      "Communication"
    ],
    "skillClusters": [
      "Mobile UI Event Architecture",
      "Block-Based Native Apps",
      "Smartphone Sensor Access"
    ],
    "toolTypes": [
      "Mobile App Builder",
      "Block Coding",
      "Academic Non-Profit"
    ],
    "subjects": [
      "Computing",
      "Computer Science",
      "ICT"
    ],
    "ibProgrammes": [
      "MYP",
      "DP"
    ],
    "cambridgeLevels": [
      "Lower Sec",
      "IGCSE"
    ],
    "recommendedAgeRange": "10-18",
    "difficulty": "Introductory",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free non-profit educational platform by MIT. Unlimited Android and iOS app creation and APK building.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": true,
    "collaborationFeatures": "Live testing via MIT AI2 Companion mobile app, project file (.aia) sharing, gallery showcases.",
    "privacySafeguarding": "COPPA compliant educational platform; Google or email-free code login available.",
    "oneLinePurpose": "Visual block-based programming environment for building functional native mobile apps for smartphones.",
    "description": "Empowers students to design mobile phone user interfaces and snap code blocks together to access GPS, accelerometers, cameras, and Bluetooth.",
    "atlJustification": "Connects programming to daily life: empowers students to create real apps installed on their personal smartphones.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1-2",
        "title": "Talking Translator App",
        "activity": "Students build an app using Text-to-Speech and Speech-to-Text components to create an audio phrasebook."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3-4",
        "title": "Accelerometer Step Counter",
        "activity": "Students read device shaking events and calibrate variable thresholds to count footsteps accurately."
      },
      "advanced": {
        "level": "IB DP Computer Science",
        "title": "Cloud-Connected Community Issue Reporter",
        "activity": "Students capture camera photos and GPS coordinates, transmitting records to a shared Firebase database."
      }
    },
    "courseworkProjectIdea": "Design, program, and publish a functional native mobile app addressing a United Nations Sustainable Development Goal.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge Lower Sec Computing",
        "code": "0860",
        "topic": "Visual Programming & User Interface Design"
      },
      {
        "curriculum": "IB MYP Design",
        "code": "Criteria A-D",
        "topic": "Digital Product Design & Mobile Solutions"
      }
    ],
    "alternatives": [
      "Thunkable",
      "Scratch 3.0",
      "Flutter"
    ],
    "id": "TH-17"
  },
  {
    "atomicNumber": 95,
    "period": 9,
    "group": 9,
    "symbol": "Sn",
    "name": "Snap!",
    "officialUrl": "https://snap.berkeley.edu/",
    "primaryATL": "Thinking",
    "secondaryATL": [
      "Research"
    ],
    "skillClusters": [
      "First-Class Functions",
      "Custom Reporter Blocks",
      "Functional Programming"
    ],
    "toolTypes": [
      "Advanced Block Language",
      "Computer Science Education",
      "Open Source"
    ],
    "subjects": [
      "Computer Science",
      "Computing"
    ],
    "ibProgrammes": [
      "MYP",
      "DP"
    ],
    "cambridgeLevels": [
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "11-19",
    "difficulty": "Intermediate",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free and open source (AGPLv3) developed by UC Berkeley. Runs in browser with zero fees.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": true,
    "collaborationFeatures": "Export project XML, shareable interactive links, Berkeley Beauty and Joy of Computing curriculum.",
    "privacySafeguarding": "UC Berkeley non-profit stewardship; zero advertisements; COPPA compliant anonymous classrooms.",
    "oneLinePurpose": "Advanced block-based visual language bringing university-level computer science concepts to visual programming.",
    "description": "An expansion of Scratch developed at UC Berkeley featuring first-class procedures, lists of lists, and custom reporter blocks.",
    "atlJustification": "Bridges the gap between block languages and senior computer science: teaches functional programming without syntax friction.",
    "classroomActivities": {
      "beginner": {
        "level": "MYP 2-3",
        "title": "Building Custom Mathematical Blocks",
        "activity": "Students create a custom reporter block (hypotenuse of A and B) encapsulating Pythagoras' theorem."
      },
      "intermediate": {
        "level": "Cambridge 0478",
        "title": "Recursive Fractal Tree Generator",
        "activity": "Students implement a recursive function that draws branching tree limbs with decreasing branch lengths."
      },
      "advanced": {
        "level": "Cambridge 9618 / IB DP CS",
        "title": "Higher-Order Functions: Map, Keep & Combine",
        "activity": "Students implement list transformations using higher-order lambda functions without imperative for-loops."
      }
    },
    "courseworkProjectIdea": "Program a high-order functional interpreter or cellular automaton simulator demonstrating recursion.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge AS/A Level CS",
        "code": "9618",
        "topic": "Section 4.1: Recursion & Abstract Data Structures"
      },
      {
        "curriculum": "IB DP Computer Science",
        "code": "Topic 5",
        "topic": "Abstract Data Types & Recursive Algorithms"
      }
    ],
    "alternatives": [
      "Scratch 3.0",
      "Pencil Code",
      "Python IDLE"
    ],
    "id": "TH-18"
  },
  {
    "atomicNumber": 96,
    "period": 9,
    "group": 10,
    "symbol": "Pc",
    "name": "Pencil Code",
    "officialUrl": "https://pencilcode.net/",
    "primaryATL": "Thinking",
    "secondaryATL": [
      "Communication"
    ],
    "skillClusters": [
      "Dual-Mode Block & Text",
      "CoffeeScript / JavaScript",
      "Turtle Geometry"
    ],
    "toolTypes": [
      "Dual-Mode Coding",
      "Creative Geometry",
      "Web App"
    ],
    "subjects": [
      "Computing",
      "Computer Science"
    ],
    "ibProgrammes": [
      "MYP"
    ],
    "cambridgeLevels": [
      "Lower Sec"
    ],
    "recommendedAgeRange": "9-15",
    "difficulty": "Introductory",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free and open source. Zero advertising, hosted for schools by the Pencil Code Foundation.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": true,
    "collaborationFeatures": "Public student directories, shareable code snippets, toggleable block/text views.",
    "privacySafeguarding": "Simple classroom accounts with zero personal data collection; COPPA compliant.",
    "oneLinePurpose": "Dual-mode programming environment bridging visual blocks and textual code with turtle geometry and music.",
    "description": "Allows students to flip fluidly between drag-and-drop visual blocks and real textual CoffeeScript/JavaScript code with a single click.",
    "atlJustification": "Scaffolds the transition from blocks to syntax: students demystify textual indentation and semicolon rules.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1-2",
        "title": "Flipping Blocks to Text Geometry",
        "activity": "Students snap blocks to draw regular polygons, then switch to text view to edit loop syntax directly."
      },
      "intermediate": {
        "level": "MYP 2-3",
        "title": "Algorithmic Musical Composition",
        "activity": "Students write concurrent play() functions coordinating musical melodies with dancing geometric sprites."
      },
      "advanced": {
        "level": "Cambridge Lower Sec",
        "title": "Interactive Adventure Maze",
        "activity": "Students program keyboard event handlers and coordinate collision detectors purely in textual code."
      }
    },
    "courseworkProjectIdea": "Construct an interactive geometric pattern generator exploring algorithmic symmetry and tessellation.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge Lower Sec Computing",
        "code": "0860",
        "topic": "Transition from Visual to Textual Languages"
      },
      {
        "curriculum": "IB MYP Design",
        "code": "Criterion C",
        "topic": "Constructing Digital Prototypes"
      }
    ],
    "alternatives": [
      "MakeCode",
      "Scratch 3.0",
      "Processing"
    ],
    "id": "TH-19"
  },
  {
    "atomicNumber": 97,
    "period": 9,
    "group": 11,
    "symbol": "Tu",
    "name": "Turing Machine Sim",
    "officialUrl": "https://turingmachinesimulator.com/",
    "primaryATL": "Thinking",
    "secondaryATL": [
      "Research"
    ],
    "skillClusters": [
      "Theoretical Automata",
      "State Transition Tables",
      "Decidability & Halting"
    ],
    "toolTypes": [
      "Theoretical CS Simulator",
      "Open Source",
      "Web App"
    ],
    "subjects": [
      "Computer Science"
    ],
    "ibProgrammes": [
      "DP"
    ],
    "cambridgeLevels": [
      "A Level"
    ],
    "recommendedAgeRange": "15-19",
    "difficulty": "Advanced",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free and open source client-side theoretical simulator. Zero login required.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": true,
    "collaborationFeatures": "Shareable permalink states, downloadable machine transition tables, tape step visualizer.",
    "privacySafeguarding": "Zero telemetry; runs completely in client-side JavaScript.",
    "oneLinePurpose": "Interactive simulator of Alan Turing's mathematical model of universal computation.",
    "description": "An interactive tape simulator where students write state transition rules, load initial tape symbols, and watch the read/write head move step-by-step.",
    "atlJustification": "Grounds the theoretical limits of computation: students discover what it fundamentally means for a problem to be computable.",
    "classroomActivities": {
      "beginner": {
        "level": "Cambridge 9618",
        "title": "Unary Addition on Tape",
        "activity": "Students program a state machine that concatenates two unary numbers (111 + 11 = 11111) and halts cleanly."
      },
      "intermediate": {
        "level": "IB DP Computer Science",
        "title": "Binary Increment Machine",
        "activity": "Students implement a Turing machine that scans to the least significant bit and adds 1 with carry propagation."
      },
      "advanced": {
        "level": "Cambridge A Level CS",
        "title": "Palindrome Detector Automaton",
        "activity": "Students construct a bidirectional tape machine that verifies whether an input binary string is a palindrome."
      }
    },
    "courseworkProjectIdea": "Design, test, and document a 5-state Turing machine that multiplies two unary integers on an infinite tape.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge AS/A Level CS",
        "code": "9618",
        "topic": "Section 4.1: Theoretical Automata & Finite State Machines"
      },
      {
        "curriculum": "IB DP Computer Science",
        "code": "Emerging Topics",
        "topic": "Models of Computation & Limits of Algorithms"
      }
    ],
    "alternatives": [
      "JFLAP",
      "Automata Simulator",
      "NetLogo"
    ],
    "id": "TH-20"
  },
  {
    "atomicNumber": 98,
    "period": 9,
    "group": 12,
    "symbol": "Co",
    "name": "CrypTool Online",
    "officialUrl": "https://www.cryptool.org/en/cto/",
    "primaryATL": "Thinking",
    "secondaryATL": [
      "Research"
    ],
    "skillClusters": [
      "Symmetric & Asymmetric Ciphers",
      "Frequency Analysis",
      "Hash Digest Verification"
    ],
    "toolTypes": [
      "Cryptography Sandbox",
      "Educational Security",
      "Open Source"
    ],
    "subjects": [
      "Computer Science",
      "ICT",
      "Computing"
    ],
    "ibProgrammes": [
      "MYP",
      "DP"
    ],
    "cambridgeLevels": [
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "12-19",
    "difficulty": "Intermediate",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free non-profit educational e-learning portal developed by European academic consortia.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": true,
    "collaborationFeatures": "Interactive cipher decoders, downloadable ciphertexts, visual step-by-step encryption flows.",
    "privacySafeguarding": "Academic non-profit foundation; no tracking or login required; safe sandbox for cryptographic experimentation.",
    "oneLinePurpose": "Interactive e-learning platform for experimenting with classical ciphers, modern cryptography, and cryptanalysis.",
    "description": "Visualizes cryptographic algorithms from ancient Caesar and Vigenere ciphers up to modern RSA, AES, and SHA-256 hashing.",
    "atlJustification": "Demystifies cybersecurity: students crack classical ciphers using frequency analysis before exploring modern public-key mathematics.",
    "classroomActivities": {
      "beginner": {
        "level": "MYP 2-3",
        "title": "Cracking Caesar with Frequency Analysis",
        "activity": "Students analyze letter distribution histograms of an intercepted ciphertext to deduce the rot-shift key."
      },
      "intermediate": {
        "level": "Cambridge 0478",
        "title": "Symmetric vs Asymmetric Key Exchange",
        "activity": "Students simulate Alice and Bob generating RSA public/private key pairs and encrypting sensitive messages."
      },
      "advanced": {
        "level": "Cambridge 9618 / IB DP CS",
        "title": "Hash Avalanche Effect Investigation",
        "activity": "Students alter a single bit in a plaintext document and calculate SHA-256 digests, observing the 50% bit flip avalanche."
      }
    },
    "courseworkProjectIdea": "Program an authentic implementation of RSA key generation and digital signatures with mathematical step verification.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge IGCSE CS",
        "code": "0478",
        "topic": "Section 5: Security & Encryption Methods"
      },
      {
        "curriculum": "Cambridge AS/A Level CS",
        "code": "9618",
        "topic": "Section 1.4: Asymmetric Keys & Digital Certificates"
      },
      {
        "curriculum": "IB DP Computer Science",
        "code": "Topic 3",
        "topic": "Data Encryption & Authentication"
      }
    ],
    "alternatives": [
      "CyberChef",
      "Wireshark",
      "GnuPG"
    ],
    "id": "TH-21"
  },
  {
    "atomicNumber": 99,
    "period": 9,
    "group": 13,
    "symbol": "Cs",
    "name": "CyberStart America",
    "officialUrl": "https://www.cyberstartamerica.org/",
    "primaryATL": "Thinking",
    "secondaryATL": [
      "Research"
    ],
    "skillClusters": [
      "Defensive Cybersecurity",
      "Web Vulnerability Auditing",
      "Capture The Flag (CTF)"
    ],
    "toolTypes": [
      "Cybersecurity Sandbox",
      "Gamified Learning",
      "Ethical Hacking"
    ],
    "subjects": [
      "Computer Science",
      "Computing"
    ],
    "ibProgrammes": [
      "MYP",
      "DP"
    ],
    "cambridgeLevels": [
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "13-19",
    "difficulty": "Intermediate",
    "accessModel": "FREE",
    "freeTierLimitations": "Free educational gamified cybersecurity platform for high school students.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": false,
    "collaborationFeatures": "Classroom teacher dashboards, leaderboard challenges, hint-based scaffolding.",
    "privacySafeguarding": "Safe, legal, and contained sandbox environment preventing unauthorized exploitation outside lab perimeters.",
    "oneLinePurpose": "Immersive gamified cybersecurity puzzle platform teaching safe, ethical penetration testing and defensive engineering.",
    "description": "Engages students in authentic cybersecurity challenges spanning Linux CLI, SQL injection, Base64 decoding, and network defense.",
    "atlJustification": "Builds adversarial thinking: students learn how systems fail and how attackers think in order to build resilient defenses.",
    "classroomActivities": {
      "beginner": {
        "level": "MYP 3-4",
        "title": "Inspect Element Password Retrieval",
        "activity": "Students inspect disabled form buttons and hidden input fields to bypass simulated authentication barriers."
      },
      "intermediate": {
        "level": "Cambridge 0478",
        "title": "SQL Injection Defense Lab",
        "activity": "Students test malicious input strings (' OR 1=1 --) in an insecure login box, then explain how prepared statements patch the bug."
      },
      "advanced": {
        "level": "Cambridge 9618 / IB DP CS",
        "title": "Forensic Steganography Investigation",
        "activity": "Students extract secret metadata strings hidden inside PNG image chunk headers using Linux strings utilities."
      }
    },
    "courseworkProjectIdea": "Design a series of 5 beginner-friendly Capture The Flag (CTF) cybersecurity challenges for a school STEM week.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge IGCSE CS",
        "code": "0478",
        "topic": "Section 5: Cyber Threats & Defense Methods"
      },
      {
        "curriculum": "Cambridge AS/A Level CS",
        "code": "9618",
        "topic": "Section 1.4: Software Security & Penetration Testing"
      }
    ],
    "alternatives": [
      "OverTheWire",
      "TryHackMe",
      "CyberChef"
    ],
    "id": "TH-22"
  },
  {
    "atomicNumber": 100,
    "period": 9,
    "group": 14,
    "symbol": "Ws",
    "name": "Wireshark",
    "officialUrl": "https://www.wireshark.org/",
    "primaryATL": "Thinking",
    "secondaryATL": [
      "Research"
    ],
    "skillClusters": [
      "Network Packet Analysis",
      "TCP Three-Way Handshake",
      "Protocol Layer Deconstruction"
    ],
    "toolTypes": [
      "Packet Analyzer",
      "Open Source",
      "Desktop Suite"
    ],
    "subjects": [
      "Computer Science",
      "IT"
    ],
    "ibProgrammes": [
      "DP",
      "CP"
    ],
    "cambridgeLevels": [
      "A Level"
    ],
    "recommendedAgeRange": "14-19",
    "difficulty": "Advanced",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free and open source (GPLv2). Industry-standard packet analyzer used across universities.",
    "browserBased": false,
    "installationRequired": true,
    "offlineSuitable": true,
    "collaborationFeatures": "PCAP packet capture file sharing, display filter macros, statistical packet flow summaries.",
    "privacySafeguarding": "School labs should use pre-recorded PCAP sample files to respect student privacy and avoid live network sniffing.",
    "oneLinePurpose": "The world's foremost network packet analyzer for inspecting protocols, frames, and packets down to the bit level.",
    "description": "Lets students open network capture files (PCAPs) to dissect the OSI 7-layer stack, inspecting IP headers, TCP flags, and DNS lookups.",
    "atlJustification": "Grounds abstract networking models: students physically see the TCP SYN, SYN-ACK, ACK handshake frames flowing across wire.",
    "classroomActivities": {
      "beginner": {
        "level": "Cambridge 9618",
        "title": "Analyzing the TCP Three-Way Handshake",
        "activity": "Students filter by tcp.flags.syn == 1 in a sample PCAP to observe how clients establish socket connections."
      },
      "intermediate": {
        "level": "IB DP Computer Science",
        "title": "DNS Lookup Resolution Trace",
        "activity": "Students inspect a DNS query packet and response record, verifying how domain names map to IPv4 addresses."
      },
      "advanced": {
        "level": "Cambridge A Level CS",
        "title": "HTTP vs HTTPS Security Audit",
        "activity": "Students inspect cleartext passwords in unencrypted HTTP POST packets, verifying that TLS/HTTPS payloads are unintelligible."
      }
    },
    "courseworkProjectIdea": "Analyze a network trace to diagnose packet loss and latency bottlenecks across a simulated client-server system.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge AS/A Level CS",
        "code": "9618",
        "topic": "Section 1.3: Network Protocols, IP Headers & TCP Handshake"
      },
      {
        "curriculum": "IB DP Computer Science",
        "code": "Topic 3",
        "topic": "Protocols, Data Transmission & Packet Switching"
      }
    ],
    "alternatives": [
      "Cisco Packet Tracer",
      "Postman",
      "CyberChef"
    ],
    "id": "TH-23"
  },
  {
    "atomicNumber": 101,
    "period": 9,
    "group": 15,
    "symbol": "Cf",
    "name": "CyberChef",
    "officialUrl": "https://gchq.github.io/CyberChef/",
    "primaryATL": "Thinking",
    "secondaryATL": [
      "Research"
    ],
    "skillClusters": [
      "Data Encoding & Decoding",
      "Regular Expression Extraction",
      "Cryptographic Recipe Pipelines"
    ],
    "toolTypes": [
      "Data Transformation Tool",
      "Open Source",
      "Client-Side App"
    ],
    "subjects": [
      "Computer Science",
      "Computing"
    ],
    "ibProgrammes": [
      "MYP",
      "DP"
    ],
    "cambridgeLevels": [
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "12-19",
    "difficulty": "Introductory",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free and open source (Apache 2.0) developed by GCHQ. Runs completely client-side in browser.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": true,
    "collaborationFeatures": "Shareable recipe URLs, JSON recipe exports, offline HTML downloadable runner.",
    "privacySafeguarding": "100% Client-side execution; input data is processed in local browser memory and never uploaded.",
    "oneLinePurpose": "The Cyber Swiss Army Knife for encoding, decoding, converting, hashing, and parsing arbitrary data formats.",
    "description": "Created by UK GCHQ, CyberChef provides drag-and-drop 'recipes' allowing students to chain Base64, Hex, URL encoding, gzip, and hashing.",
    "atlJustification": "Teaches algorithmic pipelines: students chain simple single-purpose functions to transform complex data streams.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1-2",
        "title": "Hex to ASCII Translation Chain",
        "activity": "Students input a raw hexadecimal string and apply a 'From Hex' operation recipe to reveal hidden ASCII messages."
      },
      "intermediate": {
        "level": "Cambridge 0478",
        "title": "Base64 & URL Encoding Demystified",
        "activity": "Students construct a recipe demonstrating why spaces become %20 and binary images become Base64 strings in web URLs."
      },
      "advanced": {
        "level": "Cambridge 9618 / IB DP CS",
        "title": "Multi-Stage De-obfuscation Pipeline",
        "activity": "Students chain 'From Base64' -> 'XOR (key=42)' -> 'Gunzip' to decode an obfuscated educational CTF payload."
      }
    },
    "courseworkProjectIdea": "Construct automated data preprocessing recipes for formatting legacy data imports into a new coursework database.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge IGCSE CS",
        "code": "0478",
        "topic": "Section 1: Data Representation & Encoding"
      },
      {
        "curriculum": "Cambridge AS/A Level CS",
        "code": "9618",
        "topic": "Section 1.1: Information Representation"
      }
    ],
    "alternatives": [
      "Regex101",
      "CrypTool Online",
      "Wireshark"
    ],
    "id": "TH-24"
  },
  {
    "atomicNumber": 102,
    "period": 9,
    "group": 16,
    "symbol": "Rx",
    "name": "Regex101",
    "officialUrl": "https://regex101.com/",
    "primaryATL": "Thinking",
    "secondaryATL": [
      "Research"
    ],
    "skillClusters": [
      "Regular Expressions Syntax",
      "Pattern Matching Validation",
      "Regex Catastrophic Backtracking"
    ],
    "toolTypes": [
      "Syntax Debugger",
      "Interactive Tester",
      "Educational Web App"
    ],
    "subjects": [
      "Computer Science",
      "Computing"
    ],
    "ibProgrammes": [
      "DP",
      "CP"
    ],
    "cambridgeLevels": [
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "13-19",
    "difficulty": "Intermediate",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free interactive web tool for PCRE, Python, JavaScript, and Golang regex flavors.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": true,
    "collaborationFeatures": "Shareable permalink regex tests, interactive regex quiz challenges, code snippet generator.",
    "privacySafeguarding": "Zero student login required; regex patterns and test strings are evaluated client-side in browser.",
    "oneLinePurpose": "Interactive regular expression editor providing instant visual breakdown and regex debugging.",
    "description": "An interactive playground providing real-time color-coded syntax explanations, step-by-step regex debuggers, and capture group tables.",
    "atlJustification": "Transforms opaque regex syntax into clear mental models: explains exactly what every quantifier and character class does.",
    "classroomActivities": {
      "beginner": {
        "level": "MYP 4-5",
        "title": "Validating Email Addresses",
        "activity": "Students formulate regex patterns ensuring email strings have a user, an @ symbol, a domain, and a valid TLD."
      },
      "intermediate": {
        "level": "Cambridge 0478",
        "title": "Input Validation & Verification Rules",
        "activity": "Students test regex patterns verifying date formats (YYYY-MM-DD) and international phone number codes."
      },
      "advanced": {
        "level": "Cambridge 9618 / IB DP CS",
        "title": "Catastrophic Backtracking Diagnosis",
        "activity": "Students step through the Regex Debugger to observe why nested greedy quantifiers trigger exponential computation cycles."
      }
    },
    "courseworkProjectIdea": "Author and test a complete input validation regex suite for an IB DP Criterion C user registration form.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge IGCSE CS",
        "code": "0478",
        "topic": "Section 7: Validation & Verification Checks"
      },
      {
        "curriculum": "Cambridge AS/A Level CS",
        "code": "9618",
        "topic": "Section 4.1: Regular Expressions & Finite Automata"
      }
    ],
    "alternatives": [
      "RegExr",
      "CyberChef",
      "Python re module"
    ],
    "id": "TH-25"
  },
  {
    "id": "RE-30",
    "atomicNumber": 103,
    "symbol": "Px",
    "name": "Perplexity / Socratic AI",
    "officialUrl": "https://www.perplexity.ai",
    "primaryATL": "Research",
    "secondaryATL": [
      "Thinking",
      "Self-Management"
    ],
    "skillClusters": [
      "Cited AI Research",
      "Source Triangulation",
      "Hallucination Auditing"
    ],
    "toolTypes": [
      "AI Answer Engine",
      "Grounded Search",
      "Cloud Service"
    ],
    "subjects": [
      "Computing",
      "ICT",
      "IT",
      "Computer Science"
    ],
    "ibProgrammes": [
      "MYP",
      "DP",
      "CP"
    ],
    "cambridgeLevels": [
      "Lower Sec",
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "13\u201319",
    "difficulty": "Intermediate",
    "accessModel": "FREEMIUM",
    "freeTierLimitations": "Free tier allows unlimited standard grounded searches with inline bibliographic citations and source domain badges.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": false,
    "collaborationFeatures": "Share public query collections and research threads with classmates for peer verification.",
    "privacySafeguarding": "Queries can be conducted anonymously or under school email accounts; student data is not used to train public foundational models on free tier.",
    "oneLinePurpose": "Grounded conversational answer engine with inline citations, teaching students source verification and critical AI evaluation.",
    "description": "An AI research engine that pairs conversational language generation with real-time web retrieval, backing every sentence with numbered clickable citations.",
    "atlJustification": "Transforms AI interaction from passive answers to active source interrogation: students learn to click citations, verify evidence, and spot hallucinations.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1\u20132",
        "title": "Fact-Checking AI Summaries Against Source Links",
        "activity": "Students ask a question about quantum computing, click 3 citation links, and verify whether the AI faithfully represented the source."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3\u20134",
        "title": "Cambridge ICT Source Triangulation Challenge",
        "activity": "Students use Perplexity to research 5G health myths, comparing primary scientific citations against commercial marketing claims."
      },
      "advanced": {
        "level": "IB DP / Cambridge A Level",
        "title": "Auditing LLM Hallucinations on Algorithm Edge Cases",
        "activity": "Students ask for a proof of an algorithmic boundary condition, interrogate the citations, and identify where the AI hallucinated logic."
      }
    },
    "courseworkProjectIdea": "Author a student guide on ethical AI prompt harness design and source verification for high school academic research.",
    "syllabusConnections": [
      {
        "curriculum": "IB DP Core: Academic Integrity",
        "code": "AI Guidance",
        "topic": "Ethical Use of AI, Attribution & Critical Triangulation"
      },
      {
        "curriculum": "Cambridge AS/A Level CS",
        "code": "9618",
        "topic": "Section 1.5: Artificial Intelligence & Ethical Considerations"
      }
    ],
    "alternatives": [
      "Google Scholar",
      "OpenAlex",
      "Zotero"
    ],
    "period": 9,
    "group": 17
  },
  {
    "id": "TH-26",
    "atomicNumber": 104,
    "symbol": "Ci",
    "name": "CircuitVerse",
    "officialUrl": "https://circuitverse.org",
    "primaryATL": "Thinking",
    "secondaryATL": [
      "Communication"
    ],
    "skillClusters": [
      "Digital Logic Gate Simulation",
      "Combinational Circuit Design",
      "ALU & CPU Architecture"
    ],
    "toolTypes": [
      "Logic Simulator",
      "CPU Architecture Lab",
      "Open Source"
    ],
    "subjects": [
      "Computer Science"
    ],
    "ibProgrammes": [
      "MYP",
      "DP",
      "CP"
    ],
    "cambridgeLevels": [
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "11\u201319",
    "difficulty": "Intermediate",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free and open-source web application. Zero fees, unlimited circuits; public and private sub-circuits supported.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": true,
    "collaborationFeatures": "Embed interactive live circuits in websites; export circuit schematics as SVG/PNG; share project URLs.",
    "privacySafeguarding": "Open-source platform with optional student accounts; can be run without login, or self-hosted in a school lab.",
    "oneLinePurpose": "Browser-based digital logic circuit simulator for building truth-table verified logic gates, full-adders, decoders, and multi-bit CPUs.",
    "description": "An open-source online digital logic simulator allowing students to wire AND, OR, NOT, XOR gates into complex hierarchical sub-circuits and microprocessors.",
    "atlJustification": "Transforms abstract Boolean algebra into tangible interactive electronics: students prove Karnaugh maps and truth tables through immediate visual feedback.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1\u20132",
        "title": "Building Basic Logic Gates from Scratch",
        "activity": "Students wire input switches and output lightbulbs to AND, OR, and NOT gates, verifying truth-table outputs against theory."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3\u20134",
        "title": "Cambridge 0478 Half-Adder & Full-Adder Circuit",
        "activity": "Students combine XOR, AND, and OR gates to build a 1-bit full adder with Sum and Carry-out, cascading them into a 4-bit ripple-carry adder."
      },
      "advanced": {
        "level": "IB DP / Cambridge A Level",
        "title": "Building an 8-bit Arithmetic Logic Unit (ALU)",
        "activity": "Students design a modular 8-bit ALU with opcode selectors supporting ADD, SUB, AND, OR, and NOT operations, wiring multiplexers."
      }
    },
    "courseworkProjectIdea": "Design, simulate, and verify a complete functional 4-bit processor architecture with instruction registers and program counter.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge IGCSE CS",
        "code": "0478",
        "topic": "Section 1.3: Logic Gates, Combinational Logic & Truth Tables"
      },
      {
        "curriculum": "Cambridge AS/A Level CS",
        "code": "9618",
        "topic": "Section 1.3.2: Boolean Algebra, Karnaugh Maps & Sequential Circuits"
      },
      {
        "curriculum": "IB DP Computer Science",
        "code": "Core Topic 2",
        "topic": "Computer Organisation & Logic Gates"
      }
    ],
    "alternatives": [
      "Tinkercad Circuits",
      "PhET Interactive Simulations"
    ],
    "period": 7,
    "group": 4
  },
  {
    "atomicNumber": 105,
    "period": 7,
    "group": 5,
    "symbol": "Fs",
    "name": "Falstad Circuit Sim",
    "officialUrl": "https://www.falstad.com/circuit/",
    "primaryATL": "Thinking",
    "secondaryATL": [
      "Research"
    ],
    "skillClusters": [
      "Real-Time Current Visualization",
      "Analog & Digital Hybrid",
      "Oscilloscope Waveforms"
    ],
    "toolTypes": [
      "Electronic Simulator",
      "Open Source",
      "Web App"
    ],
    "subjects": [
      "Computer Science",
      "Design Technology",
      "Computing"
    ],
    "ibProgrammes": [
      "MYP",
      "DP"
    ],
    "cambridgeLevels": [
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "12-19",
    "difficulty": "Intermediate",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free and open source (GPLv2). Interactive web app; zero ads, runs in any browser.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": true,
    "collaborationFeatures": "Export circuits as text files or shareable URLs; real-time oscilloscope graphs.",
    "privacySafeguarding": "100% Free open-source academic tool; zero tracking; runs entirely in client-side canvas.",
    "oneLinePurpose": "Interactive electronic circuit simulator displaying live current flow animation and oscilloscope traces.",
    "description": "Visualizes electrical circuits with animated moving green dots illustrating conventional current flow, simulating resistors, transistors, op-amps, and logic gates.",
    "atlJustification": "Makes invisible electricity visible: students observe how voltages divide and how capacitor charging curves behave in real time.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1-2",
        "title": "Ohm's Law & Resistor Division",
        "activity": "Students change resistor values in a voltage divider, watching the simulated current dots slow down or speed up."
      },
      "intermediate": {
        "level": "Cambridge 0478",
        "title": "Transistor as a Digital Switch",
        "activity": "Students wire an NPN transistor, observing how small base current allows large collector current to flow to an LED."
      },
      "advanced": {
        "level": "Cambridge 9618 / IB DP CS",
        "title": "555 Timer Clock Generator",
        "activity": "Students configure a 555 timer in astable multivibrator mode, measuring clock frequency outputs on the virtual oscilloscope."
      }
    },
    "courseworkProjectIdea": "Simulate a reliable regulated DC power supply with filter capacitors and voltage regulator ICs for a design project.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge IGCSE CS",
        "code": "0478",
        "topic": "Section 3: Logic Gates & Basic Hardware"
      },
      {
        "curriculum": "Cambridge AS/A Level CS",
        "code": "9618",
        "topic": "Section 1.2: Computer Architecture & Digital Systems"
      }
    ],
    "alternatives": [
      "CircuitVerse",
      "Logicly",
      "Tinkercad Circuits"
    ],
    "id": "TH-27"
  },
  {
    "id": "TH-28",
    "atomicNumber": 106,
    "symbol": "Pt",
    "name": "Cisco Packet Tracer",
    "officialUrl": "https://www.netacad.com/courses/packet-tracer",
    "primaryATL": "Thinking",
    "secondaryATL": [
      "Self-Management"
    ],
    "skillClusters": [
      "Network Topology Simulation",
      "Packet Tracing & Inspection",
      "IP Subnetting & Routing"
    ],
    "toolTypes": [
      "Network Simulator",
      "Protocol Analyzer",
      "Educational Tool"
    ],
    "subjects": [
      "Computer Science",
      "IT"
    ],
    "ibProgrammes": [
      "DP",
      "CP"
    ],
    "cambridgeLevels": [
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "13\u201319",
    "difficulty": "Advanced",
    "accessModel": "FREE",
    "freeTierLimitations": "100% Free download via free self-enrolled Cisco Networking Academy account. Unlimited simulated switches, routers, and PCs.",
    "browserBased": false,
    "installationRequired": true,
    "offlineSuitable": true,
    "collaborationFeatures": "Multiuser mode allows peer-to-peer network interconnection between distinct student workstations across the lab.",
    "privacySafeguarding": "Cisco NetAcad student privacy compliance; simulations run locally on workstation without transmitting network traffic externally.",
    "oneLinePurpose": "Industrial-grade network simulation software for designing topologies, configuring switches and routers, and inspecting packet travel.",
    "description": "A comprehensive network simulation program that allows students to model complex telecommunication topologies, configure Cisco IOS CLI commands, and step through OSI packets.",
    "atlJustification": "Renders the invisible infrastructure of the internet visible: students trace IP packets as they are encapsulated, routed, and delivered across gateways.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1\u20132",
        "title": "Simulating a Home Local Area Network (LAN)",
        "activity": "Students connect a wireless router, 2 laptops, and a printer, observing DHCP IP assignment and testing connectivity via `ping`."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3\u20134",
        "title": "Cambridge CS / IT Subnetting & Gateway Routing",
        "activity": "Students design two separate subnets (`192.168.1.0/24` and `192.168.2.0/24`), configure a router interface, and verify inter-VLAN routing."
      },
      "advanced": {
        "level": "IB DP / Cambridge A Level",
        "title": "OSI Model Simulation Mode & Packet Sniffing",
        "activity": "Students switch to Simulation Mode, freeze packet transmission, and inspect Layer 2 Ethernet frames and Layer 3 IP headers at each hop."
      }
    },
    "courseworkProjectIdea": "Design a resilient campus network infrastructure with redundant links, Spanning Tree Protocol (STP), and firewall access control lists.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge AS/A Level CS",
        "code": "9618",
        "topic": "Section 1.2: Networks, IP Addressing & Client-Server Topologies"
      },
      {
        "curriculum": "Cambridge AS/A Level IT",
        "code": "9626",
        "topic": "Section 3: Networks & The Internet (Protocols, TCP/IP, OSI)"
      },
      {
        "curriculum": "IB DP Computer Science",
        "code": "Core Topic 3",
        "topic": "Networks, Data Transmission & Packet Switching"
      }
    ],
    "alternatives": [
      "Browser Developer Tools",
      "NetLogo"
    ],
    "period": 7,
    "group": 6
  },
  {
    "id": "TH-29",
    "atomicNumber": 107,
    "symbol": "Ge",
    "name": "Godot Engine",
    "officialUrl": "https://godotengine.org",
    "primaryATL": "Thinking",
    "secondaryATL": [
      "Self-Management",
      "Communication"
    ],
    "skillClusters": [
      "Object-Oriented Game Architecture",
      "Scene Tree Node Hierarchy",
      "Physics & State Machines"
    ],
    "toolTypes": [
      "Game Engine",
      "2D/3D IDE",
      "Open Source"
    ],
    "subjects": [
      "Computer Science",
      "Design Technology"
    ],
    "ibProgrammes": [
      "MYP",
      "DP",
      "CP"
    ],
    "cambridgeLevels": [
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "13\u201319",
    "difficulty": "Intermediate",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free and open-source (MIT). Zero royalties, zero subscriptions, tiny ~50MB download, runs completely standalone and offline.",
    "browserBased": false,
    "installationRequired": true,
    "offlineSuitable": true,
    "collaborationFeatures": "Projects are plain-text `.tscn` and `.gd` files that version-control smoothly in Git without binary merge conflicts.",
    "privacySafeguarding": "Zero corporate telemetry, non-profit Godot Foundation; 100% private, zero user tracking, zero student accounts required.",
    "oneLinePurpose": "Lightweight, open-source 2D/3D game engine using GDScript and C# for teaching object-oriented design, state machines, and game physics.",
    "description": "A revolutionary open-source game engine built on an elegant \"Node and Scene\" architecture that directly mirrors object-oriented inheritance and encapsulation.",
    "atlJustification": "Translates abstract OOP principles into tangible gameplay systems: classes become reusable Scenes, inheritance is visually navigable, and state machines manage complexity.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1\u20132",
        "title": "2D Top-Down Character Movement & Collisions",
        "activity": "Students create a CharacterBody2D node, attach a GDScript script handling `Input.get_vector()`, and move with `move_and_slide()`."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3\u20134",
        "title": "Finite State Machine for Enemy AI",
        "activity": "Students implement a modular State pattern script with states (Idle, Chase, Attack), preventing chaotic spaghetti code."
      },
      "advanced": {
        "level": "IB DP / Cambridge A Level",
        "title": "Full Object-Oriented Inventory System",
        "activity": "Students program a custom Item Resource class with subclasses for Weapons and Potions, populating dynamic UI inventory grids."
      }
    },
    "courseworkProjectIdea": "Build a 2D physics puzzle game demonstrating mechanics for an IB DP Computer Science Criterion C software solution.",
    "syllabusConnections": [
      {
        "curriculum": "IB DP Computer Science",
        "code": "Option D: OOP",
        "topic": "Encapsulation, Inheritance, Polymorphism & Class Design"
      },
      {
        "curriculum": "Cambridge AS/A Level CS",
        "code": "9618",
        "topic": "Section 4.3: Object-Oriented Programming & Event-Driven Systems"
      }
    ],
    "alternatives": [
      "Blender 3D",
      "Scratch 3.0",
      "Python IDLE"
    ],
    "period": 7,
    "group": 7
  },
  {
    "id": "TH-30",
    "atomicNumber": 108,
    "symbol": "Wk",
    "name": "Weka Machine Learning Workbench",
    "officialUrl": "https://www.cs.waikato.ac.nz/ml/weka/",
    "primaryATL": "Thinking",
    "secondaryATL": [
      "Research"
    ],
    "skillClusters": [
      "Machine Learning Classifiers",
      "Decision Tree Visualizer",
      "Confusion Matrix Evaluation"
    ],
    "toolTypes": [
      "Machine Learning Workbench",
      "Data Mining Studio",
      "Open Source"
    ],
    "subjects": [
      "Computer Science"
    ],
    "ibProgrammes": [
      "DP",
      "CP"
    ],
    "cambridgeLevels": [
      "A Level"
    ],
    "recommendedAgeRange": "14\u201319",
    "difficulty": "Intermediate",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free and open-source software (GPLv3) developed by University of Waikato. Zero fees, fully offline desktop workbench.",
    "browserBased": false,
    "installationRequired": true,
    "offlineSuitable": true,
    "collaborationFeatures": "Export models, decision tree graphs, and classification reports as standard text and graphical formats.",
    "privacySafeguarding": "Completely offline desktop application. No student datasets or machine learning models leave the local computer disk.",
    "oneLinePurpose": "Visual workbench of machine learning algorithms for teaching classification, clustering, association rules, and model evaluation.",
    "description": "A classic data-mining platform providing visual tools for data preprocessing, running classifiers (J48 Decision Trees, Naive Bayes, k-NN), and visualizing ROC curves.",
    "atlJustification": "Demystifies machine learning: students see exactly how algorithms split decision trees, compute probabilities, and make predictions without hidden neural black boxes.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1\u20132",
        "title": "Visualizing a Weather Decision Tree (J48)",
        "activity": "Students train a J48 decision tree on the classic weather dataset, visualizing how the algorithm asks Outlook \rightarrow Humidity \rightarrow Wind questions."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3\u20134",
        "title": "Evaluating Model Accuracy with Confusion Matrices",
        "activity": "Students train a classifier on Iris flower data, calculating Precision, Recall, and False Positive rates using a confusion matrix."
      },
      "advanced": {
        "level": "IB DP / Cambridge A Level",
        "title": "Comparing k-NN vs Naive Bayes on Medical Diagnoses",
        "activity": "Students evaluate algorithmic trade-offs between instance-based learners (k-NN) and probabilistic classifiers (Naive Bayes) on cancer datasets."
      }
    },
    "courseworkProjectIdea": "Train and evaluate multiple machine learning classifiers on an empirical cybersecurity dataset to detect malicious network packets.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge AS/A Level CS",
        "code": "9618",
        "topic": "Section 1.5: Artificial Intelligence, Machine Learning & Supervised Training"
      },
      {
        "curriculum": "IB DP Computer Science",
        "code": "Emerging Topics",
        "topic": "Machine Learning Models, Training Data & Algorithmic Bias"
      }
    ],
    "alternatives": [
      "JupyterLite",
      "OpenRefine",
      "NetLogo"
    ],
    "period": 7,
    "group": 8
  },
  {
    "id": "TH-31",
    "atomicNumber": 109,
    "symbol": "Nl",
    "name": "NetLogo Multi-Agent Modeler",
    "officialUrl": "https://ccl.northwestern.edu/netlogo/",
    "primaryATL": "Thinking",
    "secondaryATL": [
      "Research"
    ],
    "skillClusters": [
      "Agent-Based Complex Systems",
      "Emergent Behaviors",
      "Decentralized Simulations"
    ],
    "toolTypes": [
      "Agent-Based Modeler",
      "Simulation Studio",
      "Open Source"
    ],
    "subjects": [
      "Computing",
      "Computer Science"
    ],
    "ibProgrammes": [
      "MYP",
      "DP"
    ],
    "cambridgeLevels": [
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "12\u201319",
    "difficulty": "Intermediate",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free and open-source software (GPLv2). Desktop and web versions (NetLogo Web) with an extensive model library of 500+ simulations.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": true,
    "collaborationFeatures": "HubNet architecture allows participatory classroom simulations where entire cohorts control individual agents on their devices.",
    "privacySafeguarding": "Zero corporate telemetry, Northwestern University non-profit; works completely offline or in client browser tabs with zero student login.",
    "oneLinePurpose": "Programmable multi-agent modeling environment for simulating decentralized phenomena, emergent behaviors, and concurrent algorithms.",
    "description": "A powerful multi-agent modeling environment where students program thousands of independent \"turtles\" following local rules to observe emergent global patterns.",
    "atlJustification": "Cultivates systems thinking: students discover that complex macro-level phenomena (traffic jams, flocking, epidemic spread) arise from simple micro-level rules.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1\u20132",
        "title": "Simulating Forest Fire Spread Probabilities",
        "activity": "Students adjust tree density sliders from 55% to 65%, discovering the sharp phase transition where fire spreads across the entire forest."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3\u20134",
        "title": "Cambridge CS Packet Routing & Traffic Jam Simulation",
        "activity": "Students program car agents that accelerate when clear and decelerate when approaching a neighbor, observing how phantom traffic jams emerge."
      },
      "advanced": {
        "level": "IB DP / Cambridge A Level",
        "title": "Decentralized Peer-to-Peer File Sharing Simulation",
        "activity": "Students program peer agents that discover neighbors, request chunk data, and throttle upload bandwidth, modeling BitTorrent network dynamics."
      }
    },
    "courseworkProjectIdea": "Build a multi-agent simulation modeling virus spread with configurable mask adherence, vaccination rates, and quarantine thresholds.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge AS/A Level CS",
        "code": "9618",
        "topic": "Section 4.2: Computational Modeling & Concurrent Systems"
      },
      {
        "curriculum": "IB DP Computer Science",
        "code": "Topic 1",
        "topic": "1.1 Complex Systems Modeling & Simulation Testing"
      }
    ],
    "alternatives": [
      "PhET Interactive Simulations",
      "Observable HQ",
      "JupyterLite"
    ],
    "period": 7,
    "group": 9
  },
  {
    "atomicNumber": 110,
    "period": 7,
    "group": 10,
    "symbol": "Pq",
    "name": "Pygame CE",
    "officialUrl": "https://pyga.me/",
    "primaryATL": "Thinking",
    "secondaryATL": [
      "Social"
    ],
    "skillClusters": [
      "Game Loop Architecture",
      "2D Sprite Collision Physics",
      "Event Queue Handling"
    ],
    "toolTypes": [
      "Python Library",
      "Game Framework",
      "Open Source"
    ],
    "subjects": [
      "Computer Science",
      "Computing"
    ],
    "ibProgrammes": [
      "MYP",
      "DP",
      "CP"
    ],
    "cambridgeLevels": [
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "12-19",
    "difficulty": "Intermediate",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free and open source (LGPL). Standard pip installable Python library.",
    "browserBased": false,
    "installationRequired": true,
    "offlineSuitable": true,
    "collaborationFeatures": "Integrates with git version control; exportable desktop executables.",
    "privacySafeguarding": "100% Local desktop library with zero network requirements or telemetry.",
    "oneLinePurpose": "Fast, accessible 2D game development framework for Python teaching loops, physics, and state engines.",
    "description": "The quintessential library for teaching event-driven object-oriented programming: students manage sprite rects, frame rates, and sound effects.",
    "atlJustification": "Teaches fundamental game engine architectures: students structure clean while-running loops handling events, updates, and renders.",
    "classroomActivities": {
      "beginner": {
        "level": "MYP 3-4",
        "title": "Bouncing Ball Physics & Wall Bounce",
        "activity": "Students program a ball rect that moves with velocity vectors, inverting direction upon colliding with screen boundaries."
      },
      "intermediate": {
        "level": "Cambridge 0478",
        "title": "Sprite Group Collision Detection",
        "activity": "Students use pygame.sprite.groupcollide() to detect laser projectiles hitting alien invader fleets."
      },
      "advanced": {
        "level": "Cambridge 9618 / IB DP CS",
        "title": "Object-Oriented Tile Map Platformer",
        "activity": "Students build an OOP platformer with custom Player and Tile classes, implementing gravity acceleration."
      }
    },
    "courseworkProjectIdea": "Program an educational 2D physics puzzle game demonstrating mechanics for an IB DP Criterion C software solution.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge IGCSE CS",
        "code": "0478",
        "topic": "Section 8: Programming Concepts"
      },
      {
        "curriculum": "IB DP Computer Science",
        "code": "Option D: OOP",
        "topic": "Object-Oriented Program Architecture"
      }
    ],
    "alternatives": [
      "Godot Engine",
      "Processing",
      "Arcade (Python)"
    ],
    "id": "TH-32"
  },
  {
    "atomicNumber": 111,
    "period": 7,
    "group": 11,
    "symbol": "Mv",
    "name": "MicroPython",
    "officialUrl": "https://micropython.org/",
    "primaryATL": "Thinking",
    "secondaryATL": [
      "Self-Management"
    ],
    "skillClusters": [
      "Embedded Python Runtime",
      "Hardware GPIO Interfacing",
      "Microcontroller REPL"
    ],
    "toolTypes": [
      "Embedded Language",
      "Open Source",
      "Hardware Runtime"
    ],
    "subjects": [
      "Computer Science",
      "Computing",
      "Design Technology"
    ],
    "ibProgrammes": [
      "MYP",
      "DP"
    ],
    "cambridgeLevels": [
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "12-19",
    "difficulty": "Intermediate",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free and open source (MIT). Zero licenses; flashes onto Raspberry Pi Pico, BBC micro:bit, ESP32.",
    "browserBased": false,
    "installationRequired": true,
    "offlineSuitable": true,
    "collaborationFeatures": "Live interactive REPL prompt over USB serial connection, Thonny IDE integration.",
    "privacySafeguarding": "100% Local embedded execution on physical microcontroller silicon.",
    "oneLinePurpose": "A lean, efficient implementation of Python 3 optimized to run directly on bare-metal microcontrollers.",
    "description": "Brings the simplicity of Python to physical microcontrollers, allowing students to import machine and read analog pins with clean syntax.",
    "atlJustification": "Removes C++ syntax barriers in physical computing: novice coders control real physical sensors using familiar Python constructs.",
    "classroomActivities": {
      "beginner": {
        "level": "MYP 2-3",
        "title": "Interactive REPL Microcontroller Control",
        "activity": "Students type commands in the Thonny shell to toggle an LED pin on a Raspberry Pi Pico in real time."
      },
      "intermediate": {
        "level": "Cambridge 0478",
        "title": "Analog Temperature Monitoring System",
        "activity": "Students read analog voltage from a thermistor pin, convert to Celsius, and print values to an LCD screen."
      },
      "advanced": {
        "level": "Cambridge 9618 / IB DP CS",
        "title": "Hardware Timer Interrupts & Watchdog",
        "activity": "Students configure hardware machine.Timer interrupts to poll sensors periodically without blocking the main loop."
      }
    },
    "courseworkProjectIdea": "Build an environmental telemetry datalogger storing sensor readings to an onboard flash file system in CSV format.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge IGCSE CS",
        "code": "0478",
        "topic": "Section 4: Automated Systems & Sensor Inputs"
      },
      {
        "curriculum": "Cambridge AS/A Level CS",
        "code": "9618",
        "topic": "Section 1.2: Hardware & Embedded Software"
      }
    ],
    "alternatives": [
      "Arduino IDE",
      "CircuitPython",
      "MakeCode"
    ],
    "id": "TH-33"
  },
  {
    "atomicNumber": 112,
    "period": 7,
    "group": 12,
    "symbol": "Vc",
    "name": "VSCodium",
    "officialUrl": "https://vscodium.com/",
    "primaryATL": "Thinking",
    "secondaryATL": [
      "Self-Management"
    ],
    "skillClusters": [
      "Telemetry-Free Code Editing",
      "Open Source Toolchains",
      "Developer Workspaces"
    ],
    "toolTypes": [
      "Code Editor",
      "Open Source Binary",
      "Desktop IDE"
    ],
    "subjects": [
      "Computer Science",
      "Computing"
    ],
    "ibProgrammes": [
      "MYP",
      "DP",
      "CP"
    ],
    "cambridgeLevels": [
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "12-19",
    "difficulty": "Intermediate",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free and open source (MIT). Zero telemetry, tracking, or proprietary Microsoft branding.",
    "browserBased": false,
    "installationRequired": true,
    "offlineSuitable": true,
    "collaborationFeatures": "Open VSX extension registry, git source control panel, integrated multi-shell terminal.",
    "privacySafeguarding": "Completely privacy-respecting community build of VS Code; zero telemetry calls back to corporate servers.",
    "oneLinePurpose": "Community-driven, telemetry-free distribution of Microsoft's VS Code editor ensuring complete data sovereignty.",
    "description": "Provides the complete power of Visual Studio Code without proprietary Microsoft trackers, telemetry, or licenses.",
    "atlJustification": "Instills ethical developer tooling habits: students understand open-source source code versus proprietary vendor distributions.",
    "classroomActivities": {
      "beginner": {
        "level": "MYP 3-4",
        "title": "Configuring a Clean Python Workspace",
        "activity": "Students install Python extensions from the Open VSX registry and configure code linting and auto-formatting."
      },
      "intermediate": {
        "level": "Cambridge 0478",
        "title": "Source Control Diff Tracking",
        "activity": "Students inspect Git side-by-side file differences, staging changes and authoring descriptive commit messages."
      },
      "advanced": {
        "level": "IB DP Computer Science",
        "title": "Integrated Debugger & Breakpoints",
        "activity": "Students set conditional breakpoints and inspect call stacks to diagnose logical flaws in multi-file projects."
      }
    },
    "courseworkProjectIdea": "Configure a reproducible development environment with automated build tasks and linting for senior coursework.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge AS/A Level CS",
        "code": "9618",
        "topic": "Section 2.1: Software Development Tools"
      },
      {
        "curriculum": "IB DP Computer Science",
        "code": "Criterion C",
        "topic": "Development Environment & Code Architecture"
      }
    ],
    "alternatives": [
      "Thonny IDE",
      "Visual Studio Code",
      "Geany"
    ],
    "id": "TH-34"
  },
  {
    "atomicNumber": 113,
    "period": 7,
    "group": 13,
    "symbol": "Gg",
    "name": "GeoGebra",
    "officialUrl": "https://www.geogebra.org/",
    "primaryATL": "Thinking",
    "secondaryATL": [
      "Research"
    ],
    "skillClusters": [
      "Dynamic Geometry & Algebra",
      "Coordinate Geometry Simulation",
      "Parametric Visualizations"
    ],
    "toolTypes": [
      "Mathematical Engine",
      "Interactive Sandbox",
      "Educational Tool"
    ],
    "subjects": [
      "Computing",
      "Computer Science"
    ],
    "ibProgrammes": [
      "MYP",
      "DP"
    ],
    "cambridgeLevels": [
      "Lower Sec",
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "11-19",
    "difficulty": "Introductory",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free dynamic mathematics software for education. Web, desktop, and mobile versions.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": true,
    "collaborationFeatures": "GeoGebra Classroom live student activity monitoring, shareable dynamic applets.",
    "privacySafeguarding": "Non-profit educational software; GDPR and COPPA compliant; zero student tracking.",
    "oneLinePurpose": "Dynamic mathematics software connecting algebra, geometry, calculus, and 3D modeling interactively.",
    "description": "An interactive geometry, algebra, and calculus suite where dragging a point updates equations, matrices, and curves in real time.",
    "atlJustification": "Connects mathematics to computer graphics algorithms: students explore vectors, coordinate geometry, and transformations.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1-2",
        "title": "2D Vector Transformation & Rotation",
        "activity": "Students apply 2x2 transformation matrices to geometric polygons, observing reflection and rotation dynamically."
      },
      "intermediate": {
        "level": "Cambridge 0478",
        "title": "Bezier Curves in Computer Graphics",
        "activity": "Students construct quadratic and cubic Bezier curves using slider parameters to understand vector font rendering."
      },
      "advanced": {
        "level": "IB DP / Cambridge A Level",
        "title": "3D Ray-Sphere Intersection Geometry",
        "activity": "Students model the geometry of a 3D light ray intersecting a virtual sphere, modeling ray-tracing calculations."
      }
    },
    "courseworkProjectIdea": "Build an interactive dynamic mathematics applet modeling projectile trajectories with aerodynamic drag.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge IGCSE CS",
        "code": "0478",
        "topic": "Section 1: Data Representation & Vector Graphics"
      },
      {
        "curriculum": "IB DP Computer Science",
        "code": "Mathematics Connections",
        "topic": "Matrices & Vector Transformations"
      }
    ],
    "alternatives": [
      "Desmos Graphing",
      "Wolfram Alpha",
      "Falstad Circuit Sim"
    ],
    "id": "TH-35"
  },
  {
    "atomicNumber": 114,
    "period": 7,
    "group": 14,
    "symbol": "Ds",
    "name": "Desmos",
    "officialUrl": "https://www.desmos.com/calculator",
    "primaryATL": "Thinking",
    "secondaryATL": [
      "Communication"
    ],
    "skillClusters": [
      "Parametric Function Graphing",
      "Algorithmic Math Art",
      "Dynamic Sliders"
    ],
    "toolTypes": [
      "Graphing Calculator",
      "Interactive Math",
      "Accessible Web App"
    ],
    "subjects": [
      "Computing",
      "Computer Science"
    ],
    "ibProgrammes": [
      "MYP",
      "DP"
    ],
    "cambridgeLevels": [
      "Lower Sec",
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "11-19",
    "difficulty": "Introductory",
    "accessModel": "FREE",
    "freeTierLimitations": "100% Free web and mobile graphing calculator. Zero ads, zero subscriptions.",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": true,
    "collaborationFeatures": "Desmos Classroom live teacher dashboards, shareable calculation links, audio graph tracing.",
    "privacySafeguarding": "Gold-standard accessible math tool; audio traces for visually impaired students; COPPA certified.",
    "oneLinePurpose": "Intuitive, high-performance web graphing calculator for visualizing functions, inequalities, and math art.",
    "description": "A responsive, accessible 2D graphing calculator that instantly plots functions, polar curves, inequalities, and parametric equations.",
    "atlJustification": "Fosters computational creativity through mathematical equations: students discover how code and math define visual beauty.",
    "classroomActivities": {
      "beginner": {
        "level": "MYP 1-2",
        "title": "Slider-Driven Parabolic Trajectories",
        "activity": "Students adjust slider variables for gravity and velocity to hit target coordinates on a 2D coordinate plane."
      },
      "intermediate": {
        "level": "IGCSE / MYP 3-4",
        "title": "Algorithmic Math Art Challenge",
        "activity": "Students write 20+ piecewise equations with domain restrictions to draw an authentic cartoon character face."
      },
      "advanced": {
        "level": "IB DP Computer Science",
        "title": "Visualizing Algorithmic Big-O Growth Curves",
        "activity": "Students plot O(1), O(log n), O(n), O(n log n), O(n^2), and O(2^n) curves, observing the polynomial explosion."
      }
    },
    "courseworkProjectIdea": "Construct a dynamic interactive model comparing sorting algorithm time-complexity growth rates under variable input sizes.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge AS/A Level CS",
        "code": "9618",
        "topic": "Section 4.1: Algorithmic Efficiency & Big-O Curves"
      },
      {
        "curriculum": "IB DP Computer Science",
        "code": "Topic 4",
        "topic": "Algorithm Resource Consumption"
      }
    ],
    "alternatives": [
      "GeoGebra",
      "Wolfram Alpha",
      "PhET Simulations"
    ],
    "id": "TH-36"
  },
  {
    "atomicNumber": 115,
    "period": 7,
    "group": 15,
    "symbol": "Oc",
    "name": "OpenSCAD",
    "officialUrl": "https://openscad.org/",
    "primaryATL": "Thinking",
    "secondaryATL": [
      "Self-Management"
    ],
    "skillClusters": [
      "Code-Based 3D Modeling",
      "Constructive Solid Geometry (CSG)",
      "Parametric Fabrication"
    ],
    "toolTypes": [
      "Programmatic CAD",
      "Open Source",
      "Desktop Suite"
    ],
    "subjects": [
      "Design Technology",
      "Computer Science"
    ],
    "ibProgrammes": [
      "MYP",
      "DP",
      "CP"
    ],
    "cambridgeLevels": [
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "13-19",
    "difficulty": "Intermediate",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free and open source (GPLv2). Completely offline desktop application.",
    "browserBased": false,
    "installationRequired": true,
    "offlineSuitable": true,
    "collaborationFeatures": "Plain text script (.scad) version control via Git; STL and 3MF export for 3D printers.",
    "privacySafeguarding": "100% Offline desktop software with zero internet connectivity requirements.",
    "oneLinePurpose": "The programmer's solid 3D CAD modeler: generates 3D objects purely from textual code scripts.",
    "description": "Unlike interactive CAD tools where you drag shapes with a mouse, OpenSCAD compiles declarative code scripts into exact 3D models using union, difference, and intersection.",
    "atlJustification": "Unifies coding and physical engineering: students write loops and conditional variables to generate 3D printable objects.",
    "classroomActivities": {
      "beginner": {
        "level": "MYP 3-4",
        "title": "Parametric Custom Nameplate",
        "activity": "Students write script variables for length, width, and font size, generating an automated 3D-printable keychain."
      },
      "intermediate": {
        "level": "Design Technology",
        "title": "Constructive Solid Geometry (CSG) Enclosure",
        "activity": "Students subtract cylinder cutouts from a rounded cube to engineer a custom microcontroller project box."
      },
      "advanced": {
        "level": "IB DP Design Technology",
        "title": "Parametric Involute Gear Generator",
        "activity": "Students program a module using trigonometry that calculates tooth involute profiles for a mechanical gear train."
      }
    },
    "courseworkProjectIdea": "Program a fully parametric modular storage system with configurable interlocking dovetail joints for fabrication.",
    "syllabusConnections": [
      {
        "curriculum": "IB MYP Design",
        "code": "Criteria B & C",
        "topic": "CAD Modeling & Digital Fabrication"
      },
      {
        "curriculum": "Cambridge AS/A Level IT",
        "code": "9626",
        "topic": "Section 19: Computer-Aided Design"
      }
    ],
    "alternatives": [
      "FreeCAD",
      "Tinkercad",
      "Blender 3D"
    ],
    "id": "TH-37"
  },
  {
    "atomicNumber": 116,
    "period": 7,
    "group": 16,
    "symbol": "Pr",
    "name": "Processing",
    "officialUrl": "https://processing.org/",
    "primaryATL": "Thinking",
    "secondaryATL": [
      "Communication"
    ],
    "skillClusters": [
      "Algorithmic Generative Art",
      "Interactive Canvas Graphics",
      "Computational Aesthetics"
    ],
    "toolTypes": [
      "Creative Coding IDE",
      "Open Source",
      "Visual Arts Framework"
    ],
    "subjects": [
      "Computer Science",
      "Computing",
      "Design Technology"
    ],
    "ibProgrammes": [
      "MYP",
      "DP"
    ],
    "cambridgeLevels": [
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "12-19",
    "difficulty": "Intermediate",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free and open source (GPL & LGPL) non-profit software created by Casey Reas and Ben Fry.",
    "browserBased": false,
    "installationRequired": true,
    "offlineSuitable": true,
    "collaborationFeatures": "Export sketches to standalone executables; p5.js sister project for web publishing.",
    "privacySafeguarding": "100% Free open-source software; runs locally on computer with zero data collection.",
    "oneLinePurpose": "Flexible software sketchbook and language for learning how to code within the context of the visual arts.",
    "description": "A pioneering coding environment built on Java/p5.js that teaches programming through instant visual feedback, particle systems, and kinetic typography.",
    "atlJustification": "Engages visual learners: students immediately perceive how variables and trigonometry manifest as dynamic visual motion.",
    "classroomActivities": {
      "beginner": {
        "level": "MYP 2-3",
        "title": "Interactive Mouse-Following Particle Swarm",
        "activity": "Students code an array of particle objects that accelerate toward the current mouse coordinates with dampening."
      },
      "intermediate": {
        "level": "Cambridge 0478",
        "title": "Algorithmic Sine Wave Oscillations",
        "activity": "Students plot pulsating trigonometric wave patterns using sin() and cos() functions mapped to screen dimensions."
      },
      "advanced": {
        "level": "IB DP Computer Science",
        "title": "Autonomous Boids Flocking Simulation",
        "activity": "Students program Craig Reynolds' boids algorithm implementing Separation, Alignment, and Cohesion vector rules."
      }
    },
    "courseworkProjectIdea": "Program an interactive generative art installation that responds to live audio input or webcam motion.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge IGCSE CS",
        "code": "0478",
        "topic": "Section 8: Procedural Programming & Visual Output"
      },
      {
        "curriculum": "IB DP Computer Science",
        "code": "Option D: OOP",
        "topic": "Object-Oriented Simulation Systems"
      }
    ],
    "alternatives": [
      "p5.js",
      "Sonic Pi",
      "Pygame Community"
    ],
    "id": "TH-38"
  },
  {
    "atomicNumber": 117,
    "period": 7,
    "group": 17,
    "symbol": "Sp",
    "name": "Sonic Pi",
    "officialUrl": "https://sonic-pi.net/",
    "primaryATL": "Thinking",
    "secondaryATL": [
      "Communication"
    ],
    "skillClusters": [
      "Live Coding Synthesizer",
      "Algorithmic Music Composition",
      "Concurrency & Threads"
    ],
    "toolTypes": [
      "Live Coding Music",
      "Audio Synthesizer",
      "Open Source"
    ],
    "subjects": [
      "Computing",
      "Computer Science"
    ],
    "ibProgrammes": [
      "MYP",
      "DP"
    ],
    "cambridgeLevels": [
      "Lower Sec",
      "IGCSE"
    ],
    "recommendedAgeRange": "10-19",
    "difficulty": "Introductory",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free and open source (MIT). Built by Sam Aaron at the University of Cambridge.",
    "browserBased": false,
    "installationRequired": true,
    "offlineSuitable": true,
    "collaborationFeatures": "Live performance studio, OSC (Open Sound Control) networking, MIDI hardware integration.",
    "privacySafeguarding": "100% Offline application; zero tracking; designed for classrooms and Cambridge research.",
    "oneLinePurpose": "Code-based music synthesizer for live performance and teaching computing through sound and algorithmic composition.",
    "description": "Developed at Cambridge University, Sonic Pi turns code into musical synth chords, drum beats, and live electronic DJ performances.",
    "atlJustification": "Provides auditory cognitive feedback: students instantly hear logical errors such as race conditions and out-of-sync loops.",
    "classroomActivities": {
      "beginner": {
        "level": "Lower Sec / MYP 1-2",
        "title": "Programming a Drum Beat Loop",
        "activity": "Students write timed live_loop blocks triggering sample :drum_bass_hard and sample :drum_snare_hard with sleep intervals."
      },
      "intermediate": {
        "level": "Cambridge 0478",
        "title": "Algorithmic Arpeggiator with Conditionals",
        "activity": "Students write code that iterates through musical note arrays, applying random octaves based on IF conditions."
      },
      "advanced": {
        "level": "IB DP Computer Science",
        "title": "Concurrent Thread Synchronization",
        "activity": "Students synchronize 4 concurrent live_loop threads using cue and sync primitives, modeling multi-threaded processing."
      }
    },
    "courseworkProjectIdea": "Compose and live-code a 3-minute generative algorithmic electronic music piece for a school arts showcase.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge Lower Sec Computing",
        "code": "0860",
        "topic": "Sequencing, Iteration & Audio Synthesis"
      },
      {
        "curriculum": "IB DP Computer Science",
        "code": "Core Topic 4",
        "topic": "Concurrency, Scheduling & Thread Synchronization"
      }
    ],
    "alternatives": [
      "Processing",
      "Scratch 3.0",
      "TidalCycles"
    ],
    "id": "TH-39"
  },
  {
    "atomicNumber": 118,
    "period": 7,
    "group": 18,
    "symbol": "Pl",
    "name": "Pyret Language",
    "officialUrl": "https://www.pyret.org/",
    "primaryATL": "Thinking",
    "secondaryATL": [
      "Research"
    ],
    "skillClusters": [
      "Test-Driven Development",
      "Pedagogical Data Science",
      "Tabular Functional Programming"
    ],
    "toolTypes": [
      "Programming Language",
      "Educational IDE",
      "Open Source"
    ],
    "subjects": [
      "Computer Science",
      "Computing"
    ],
    "ibProgrammes": [
      "MYP",
      "DP"
    ],
    "cambridgeLevels": [
      "IGCSE",
      "A Level"
    ],
    "recommendedAgeRange": "12-19",
    "difficulty": "Introductory",
    "accessModel": "OPEN",
    "freeTierLimitations": "100% Free and open source (Software Freedom Conservancy). Runs in browser (code.pyret.org).",
    "browserBased": true,
    "installationRequired": false,
    "offlineSuitable": true,
    "collaborationFeatures": "Google Drive cloud file integration, built-in automated test suites, shareable programs.",
    "privacySafeguarding": "Academic non-profit project (Brown University); designed specifically for K-12 and university pedagogy.",
    "oneLinePurpose": "Pedagogical programming language designed by Brown University prioritizing test-driven development and data science.",
    "description": "Designed by the authors of Bootstrap World and Brown University CS, Pyret embeds unit test blocks (where:) directly into function definitions.",
    "atlJustification": "Instills test-driven development from day one: students write example test cases before drafting algorithmic implementation code.",
    "classroomActivities": {
      "beginner": {
        "level": "MYP 2-3",
        "title": "Functions with Mandatory Test Cases",
        "activity": "Students write an 'is-teenager' function with 4 required 'where:' assertions verifying boundary conditions (ages 12, 13, 19, 20)."
      },
      "intermediate": {
        "level": "Cambridge 0478",
        "title": "Tabular Data Filtering & Row Transformers",
        "activity": "Students import a table of endangered animal weights, writing pure functions that filter species and compute median mass."
      },
      "advanced": {
        "level": "Cambridge 9618 / IB DP CS",
        "title": "Structural Recursion on Custom Data Types",
        "activity": "Students define custom recursive data types (BinaryTree) and write recursive traversals verified with automated test suites."
      }
    },
    "courseworkProjectIdea": "Build a test-driven tabular data analysis pipeline evaluating municipal air quality sensor records.",
    "syllabusConnections": [
      {
        "curriculum": "Cambridge IGCSE CS",
        "code": "0478",
        "topic": "Section 8: Function Definitions & Test Data"
      },
      {
        "curriculum": "Cambridge AS/A Level CS",
        "code": "9618",
        "topic": "Section 2.2: Test-Driven Design & Unit Verification"
      },
      {
        "curriculum": "IB DP Computer Science",
        "code": "Core Topic 4",
        "topic": "Modular Programming & Test Case Design"
      }
    ],
    "alternatives": [
      "Python IDLE",
      "Snap!",
      "Racket"
    ],
    "id": "TH-40"
  }
];
