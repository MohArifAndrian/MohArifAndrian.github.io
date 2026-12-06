export const enProfile = {
  location: "Bojonegoro, East Java",
  greeting: "Hello, I am Moh. Arif Andrian.",
  tagline: "I build systems that support everyday work.",
  bio: [
    "I am a software engineer with more than seven years of experience in backend development, system architecture, APIs, databases, CMS, e-commerce, and CRM. I hold a bachelor's degree in Information Technology Education from the Faculty of Computer Science, Universitas Brawijaya, graduating cum laude with a GPA of 3.85.",
    "Day to day I design data flows, integrate payments and third-party services, maintain servers, and work with teams. My main interests are backend development, system architecture, and applying AI to business processes.",
  ],
};

export const enAboutHighlights = [
  "System Architecture",
  "API Development",
  "Database Design",
  "Payment Integration",
  "Server Management",
  "CMS & WordPress",
  "AI Integration",
  "Geospatial Information Systems",
  "Data Analytics",
  "Business Analyst & Quality Assurance",
] as const;

export const enServices: Record<string, { title?: string; description: string }> = {
  "01": {
    description:
      "Design backend architecture and REST APIs, shape database schemas, and integrate payments and third-party services so systems stay stable.",
  },
  "02": {
    description:
      "Build CMS, WordPress, CRM, and e-commerce platforms around each organization's needs.",
  },
  "03": {
    title: "AI & System Integration",
    description:
      "Integrate OCR, automation, AWS services, payment gateways, and AI into workflows that already exist.",
  },
  "04": {
    description:
      "Manage server infrastructure, environment setup, application deployment, and service maintenance so systems stay stable, secure, and efficient.",
  },
};

export const enExperience: Record<
  string,
  { type: string; location: string; period: string; role?: string; points: string[] }
> = {
  "PT. Global Coding Indonesia (Gloding Inc.)": {
    type: "Full-time",
    location: "Malang, East Java",
    period: "June 2021 — Present",
    points: [
      "Build and maintain web apps, CMS, e-commerce, and CRM systems for client needs.",
      "Integrate systems with APIs, third-party services, payment gateways, and AWS.",
      "Handle maintenance, bug fixes, and team collaboration on feature delivery.",
    ],
  },
  "Dinas Perumahan Rakyat dan Kawasan Permukiman, Cipta Karya dan Tata Ruang Kota Surabaya": {
    type: "Contract",
    location: "Surabaya, East Java",
    period: "March 2021 — May 2021",
    role: "Project Analysis Assistant · IT Staff",
    points: [
      "Built applications to support administration and activity monitoring inside the department.",
      "Provided technical support, including IT hardware repair when issues occurred.",
    ],
  },
  "PT. Sinergi Informatika Semen Indonesia (SISI)": {
    type: "Freelance",
    location: "Gresik, East Java",
    period: "August 2019 — February 2021",
    points: [
      "Developed information systems for Semen Indonesia Group internals and external partners.",
      "Took part in requirements analysis, feature implementation, and maintenance of live systems.",
    ],
  },
  "Dinas Komunikasi dan Informatika Kota Batu": {
    type: "Internship",
    location: "Batu, East Java",
    period: "June 2018 — August 2018",
    points: [
      "Built the agency website as a channel for public information.",
      "Built an inventory management system for recording, monitoring, and reporting departmental assets.",
    ],
  },
};

export type ProjectText = {
  description: string;
  org?: string;
  stack?: string[];
  caseStudy?: {
    problem: string;
    contribution: string;
    outcome: string;
  };
};

export const enProjects: Record<string, ProjectText> = {
  TONOOKASHOTEN: {
    description:
      "A system that processes orders by reading documents with OCR and AI, then automatically matches product data to the catalog. Order matching used to depend on manual reading, which was slow and error-prone. The flow extracts information from order documents, maps it to product records, and enters it into the system so orders can be handled faster with more consistent product data in one platform.",
  },
  "DRAMATIC CAREERS": {
    description:
      "A web app for professionals to search jobs and internships. Users sign in with Google OAuth so they do not need to create a new account first, which often blocked the search flow. The platform integrates authentication and API services on Google Cloud Platform so listings and sign-in can be accessed after login, with a simpler experience for job and internship seekers.",
  },
  SPORTIC: {
    description:
      "SPORTICS is a sports training and coaching platform that combines online and in-person sessions, connecting athletes and fitness users with professional trainers. Through the website and mobile apps, users can follow personalized workout plans, use video content for movement guidance, and get started via counseling. The web UI and JavaScript-based REST API support member registration, account verification, dashboards, and points and operational data so hybrid coaching services run as one integrated digital ecosystem.",
  },
  MAHASU: {
    description:
      "MAHASU (kmahasu) is a parent skill-up course service in Japan that helps parents become the “admired parent” they aspire to be—understanding everyday parenting challenges, nurturing children’s potential, and applying communication and mutual-support skills at home. Through the website, families learn the program approach, follow practical content, and reach out when they need help. A backend CRM and REST API with a database organize participants, program activity, and course information so program teams can run the parenting service structurally from one system.",
  },
  SHASHUSHO: {
    description:
      "Shashusho is an online Japanese calligraphy (shodo) platform that connects teachers and learners across locations—a single online environment where people who want to teach and learn can meet. Teachers open classes and manage branches flexibly; learners find the right teacher and style, study on mobile devices, and get feedback via Zoom or messaging from beginner to advanced levels. Java on AWS, including Amazon SES and image processing, was optimized so email, assignment content, and course operations run as one integrated flow.",
  },
  OTSUKA: {
    description:
      "A digital health app integrated with the Docomo ecosystem, with a Node.js REST API and React and Next.js front ends. It includes health checkups, physical exams, exercise, meal and health advice, improvement programs, and an AI avatar to guide users. The work brings those flows into one application so users can access digital health coaching without moving between separate services.",
  },
  "CRM Retail SMIG": {
    description:
      "Retail Customer Relationship Management (CRM) for Semen Indonesia Group, delivered as an internal system. It was built on PHP and Oracle so retail customer data and sales processes can be managed centrally at group level. Retail customer management needed to be standardized across operating units. The system helps teams record, monitor, and manage customers and retail flows in one consistent internal platform for SMIG operations.",
  },
  "MSC — PT SBI": {
    description:
      "A Marketing & Supply Chain (MSC) system for PT Solusi Bangun Indonesia (PT SBI) on PHP and Oracle. This internal application unifies marketing and supply-chain processes so operational data is easier to manage and monitor. Marketing and supply flows that used to run separately can be viewed in one integrated service. MSC supports the company’s operations in tracking marketing activity, distribution, and related supply-chain data in a structured way.",
  },
  "E-DEMS": {
    description:
      "Electronic Design Engineering Management Systems (E-DEMS) for SMIG Jasa services, implemented on PHP and Oracle. This internal system documents engineering and design work electronically so documents and processes are easier to trace. Engineering teams can manage design documents, workflows, and related processes in one platform instead of scattered records. E-DEMS centralizes engineering design documentation for SMIG Jasa operations.",
  },
  "Quality Management": {
    description:
      "Quality Management features on the SMIG Jasa system. Supports recording, monitoring, and quality-control workflows for engineering services on PHP and Oracle.",
  },
  "Solusi Anggaran PTPN VI": {
    description:
      "Budget solution optimization for PT Perkebunan Nusantara VI. Internal PHP and Oracle system for structured plantation budget planning, monitoring, and reporting.",
  },
  JHIA: {
    description:
      "Integrated operations for handicraft and handwriting courses in Japan. Participant data, class administration, and business processes in one Java app with JSF, PrimeFaces, and MySQL.",
  },
  AMIMONO: {
    description:
      "Japanese knitting web magazine: articles, community, reader works, and a yarn database. WordPress CMS for editorial publishing tied to the Nihon Vogue ecosystem.",
  },
  "ROCK CHOCOLATE": {
    description:
      "Internal CMS for chocolate orders and shipping in Japan. Document reading, AI product matching, and operations monitoring in one Node.js, React, Redis, and OpenAI flow.",
  },
  LIFECARE: {
    description:
      "Web app and CMS for elderly care on the jijity platform. Care education content, service information, and operational data through an integrated backend.",
  },
  UM: {
    description:
      "Japanese law exam and practice platform. React CMS and Node.js API with content banks, news, and AI analysis for question types and historical similarity.",
  },
  ANDRACE: {
    description:
      "Corporate WordPress maintenance in Japan: content, themes, plugins, performance, security, and AWS hosting for a stable, manageable site.",
  },
  "E-Monitoring Project": {
    description: "An app to support project monitoring and administration inside the department.",
  },
  "Sistem Penomoran Surat": {
    description: "An app to support administration and letter numbering inside the department.",
  },
  "Website PPID Kota Batu": {
    description:
      "Website for the Information and Documentation Management Officer as a public information channel.",
  },
  "Sistem Manajemen Inventaris": {
    description:
      "Inventory recording and management for Diskominfo Kota Batu, covering asset data, transfers, and stock reports so departmental assets are easier to track.",
  },
  "El-MaHiDa": {
    description:
      "El-MaHiDa (Electronic Regional Grant Management) helps manage regional grants with transparency, efficiency, and accountability. It provides access to grant recipients across sectors such as places of worship, education institutions, religious organizations, and foundations that support orphans and people in need. The full grant process is handled in one system, from application and disbursement to accountability for how funds are used.",
    caseStudy: {
      problem:
        "Regional grant processes were hard to trace in the open, from application through fund accountability.",
      contribution:
        "Built El-MaHiDa so recipient lists, applications, disbursement, and accountability live in one system.",
      outcome: "Regional grant management became more transparent, integrated, and easier to oversee.",
    },
  },
  SMARTLBM: {
    description:
      "An Islamic-character virtual learning platform and school information system. Built with Yayasan Lembaga Bakti Muslim Al Falah Sragen to create online learning to Integrated Islamic School standards, and to connect schools, students, parents, and education partners in one SMARTLBM platform.",
    caseStudy: {
      problem:
        "Schools, students, parents, and education partners were not yet connected in one standard learning medium.",
      contribution:
        "Built an e-learning platform and school information system with Yayasan Al Falah Sragen.",
      outcome:
        "Online learning and school-wide communication can take place in one SMARTLBM platform.",
    },
  },
  "SIM-APPS": {
    description:
      "SIM-APPS (learning-device administration and supervision information system) helps SMK Negeri 5 Malang manage teaching documents and teacher performance supervision. It supports teachers in preparing materials, tracks performance through supervision, and connects supervisors with the teachers being assessed.",
    stack: ["Information System", "Education"],
    caseStudy: {
      problem:
        "Teaching-document preparation and teacher supervision at SMKN 5 Malang were hard to monitor in one place.",
      contribution:
        "Built SIM-APPS for document preparation, supervision tracking, and linking teachers with supervisors.",
      outcome:
        "Teaching-document administration and teacher performance assessment can be managed in one system.",
    },
  },
  SnorDive: {
    description:
      "A web-based geographic information system with the distribution and potential of snorkeling and diving spots, plus ecological conditions on the southern coast of Malang Regency. Built under UPT Pelabuhan Perikanan Pantai of the East Java Marine and Fisheries Office.",
    caseStudy: {
      problem:
        "Information on snorkeling and diving spots along the southern coast of Malang Regency was not easy to access spatially.",
      contribution:
        "Built a web GIS to map spots, potential, and ecological conditions under UPT PPP.",
      outcome: "Location distribution and ecological information can be explored on a digital map.",
    },
  },
  "Web Profile MAN 2 Lamongan": {
    description:
      "A public profile site for Madrasah Aliyah Negeri 2 Lamongan. It presents the institution profile, education programs, news, and school activities so students, parents, and the public can find information more easily.",
    stack: ["Web Design", "Education"],
    caseStudy: {
      problem:
        "Profile, program, and school activity information was not easy for students, parents, and the public to access.",
      contribution: "Built the MAN 2 Lamongan profile website as a public information channel.",
      outcome: "The institution profile, news, and school activities can be accessed online.",
    },
  },
  "Heliport Simulator": {
    description:
      "An LMS for heliport design learning for admins, lecturers, and students, with dimension checks against ICAO and FAA standards.",
    caseStudy: {
      problem:
        "Students needed to design heliports to standard, while checking dimensions by hand was still difficult.",
      contribution:
        "Built an LMS with Fabric and Three.js canvases, admin-lecturer-student roles, ICAO Annex 14 Vol II, Doc 9261, and FAA AC 150/5390-2D checks, plus PDF collection.",
      outcome:
        "Design assignments can be completed, checked against standards, and graded in one learning flow.",
    },
  },
  OneEduPlus: {
    description:
      "A multi-tenant school CMS and LMS for foundations with several units, from elementary through senior high school.",
    caseStudy: {
      problem:
        "A foundation with many school units needed one system for academics, LMS, finance, and portals, without a separate app per school.",
      contribution:
        "Designed a multi-tenant CMS/LMS: master data, RBAC, Merdeka and K13 assessment, tuition, admissions, parent/student portals, and a Node.js API with Next.js, BullMQ, MySQL, and Redis.",
      outcome: "Several units from elementary through senior high can be managed on one platform.",
    },
  },
  "Tour Travel Wisata": {
    description:
      "A profile and tour-package booking site for CV. Sendiko Tour Jogja. It presents Yogyakarta tour packages, tour and vehicle-rental services, company profile, testimonials, booking terms, and a contact form so travelers can choose a package and reach the agency in one place.",
    caseStudy: {
      problem:
        "Tour packages, services, and booking for CV. Sendiko Jogja were not yet gathered in one site that travelers could easily use.",
      contribution:
        "Built a tour-package catalog and booking website, including tour services, vehicle rental, company profile, and a contact form.",
      outcome: "Travelers can view packages, services, and contact the agency online.",
    },
  },
};

export const enEducation = {
  faculty: "Faculty of Computer Science (FILKOM)",
  program: "B.Ed. in Information Technology Education",
  predicate: "Cum laude",
};

export const enTeaching = {
  intro:
    "I was a lab assistant at the Faculty of Computer Science, Universitas Brawijaya, for five courses.",
  courses: [
    "Basic Programming",
    "Computer Networks",
    "System Administration",
    "Databases",
    "Software Engineering",
  ],
  note: "A bachelor's in Information Technology Education meant that role was part of the degree, not a separate job.",
};

export const enCertifications: Record<string, { title?: string; org?: string }> = {
  "Google Sertifikat Analisis Data": {
    title: "Google Data Analytics Certificate",
  },
};

export const enAwards: Record<string, { title?: string }> = {
  "Finalis iFest 2.0": {
    title: "iFest 2.0 Finalist",
  },
};

export const enResearch = [
  {
    year: "2019",
    title:
      "Teaching-document administration and teacher supervision information system at SMKN 5 Malang.",
  },
  {
    year: "2018",
    title: "Grade prediction and vocational internship placement, a study at SMKN 4 Malang.",
  },
  {
    year: "2017",
    title:
      "Optimizing vocational internship placement with a genetic algorithm, a study at SMKN 3 Malang.",
  },
];
