export const info = {
  name: "Ishita Juluru",
  tagline: "CS Graduate · AI/ML · Full-Stack Engineer",
  location: "Salt Lake City, UT",
  email: "juluru.ishita@gmail.com",
  linkedin: "https://www.linkedin.com/in/ishita-juluru",
  github: "https://github.com/meishijul",
  about:
    "I'm a 21-year-old CS grad who gets way too excited about carbon footprints and also works in fintech. I co-founded Conscious — a sustainability app on the App Store and Google Play — and I ship production software at WebBank. First-gen immigrant, Honors grad, Dean's List 2022–2026. Currently figuring out how to make both the planet and software a little better.",
  interests: "When I'm not coding, I'm fostering cats 🐱, on the pickleball or tennis court, or painting something.",
};

export const education = {
  degree: "Honors B.S. Computer Science",
  school: "University of Utah",
  location: "Salt Lake City, UT",
  gpa: "3.66",
  grad: "May 2026",
  minor: "Mathematics",
  emphasis: "Artificial Intelligence, Information, Visual Computing",
  honors: "Dean's List 2022–2026",
  scholarships: [
    "Patwardhan Family Scholarship",
    "Lowell & Sheila Gill Memorial Endowed Scholarship",
    "Keaton Walker Scholarship",
    "Pehrson Family Trust & Scott L. Pehrson Scholarship",
  ],
  scholarshipNote: "Full-ride — tuition, housing & food · University of Utah College of Engineering",
};

export const experience = [
  {
    title: "Software Engineer",
    company: "WebBank",
    location: "Salt Lake City, UT",
    dates: "May 2026 – Present",
    bullets: [
      "Built core features for a company-wide internal AI assistant (Python, Google ADK, Gemini, Claude, MCP): multi-step workflow automation, OCR for image-only PDFs, and versioned widget builds in cloud storage. Cut time to first response on model stalls from 28–47 s to ~12 s, and made hung code-sandbox calls time out after 3 minutes instead of blocking chat for 10.",
      "Led an AI-agent bug hunt before launching an internal compliance-testing platform: ran 29 rounds of parallel AI code review and shipped ~170 fix commits across 4 Node.js/TypeScript and React repos, including stricter authorization and reviewer-separation checks.",
      "Engineered ingestion and review features for an internal data platform (Node.js, SQL Server, Postgres, DuckDB): schema-change and PII review workflows, plus event-driven dataset refreshes via Postgres LISTEN/NOTIFY with leader election. Added a per-user write rate limit that stopped a runaway client loop (100–150 writes/min per viewer) from overloading production.",
      "Delivered full-stack React, TypeScript, and Node.js features: lender-finance reporting with PDF export and spreadsheet budget import, plus drag-and-drop dashboard components in a shared UI library used by 7+ internal apps. Rewrote a scheduling-calendar query from 190 ms to 48 ms.",
    ],
    skills: ["Python", "TypeScript", "React", "Node.js", "Google ADK", "Gemini", "Claude", "MCP", "PostgreSQL", "SQL Server", "DuckDB"],
    highlight: true,
  },
  {
    title: "Software Engineering Intern",
    company: "CHG Healthcare",
    location: "Salt Lake City, UT",
    dates: "May 2025 – Aug 2025",
    bullets: [
      "Developed backend features to automate the physician reimbursement workflow, reducing manual processing time and improving payment accuracy.",
      "Built and tested RESTful APIs using Java, Spring Boot, and Apache Kafka; validated endpoints with Postman and implemented robust JUnit tests.",
      "Participated in Agile/Scrum development including sprint planning and retrospectives; occasionally led team standups.",
      "Collaborated with cross-functional teams using Jira, Confluence, and Docker to streamline deployment and issue tracking.",
    ],
    skills: ["Java", "Spring Boot", "Apache Kafka", "Docker", "PostgreSQL", "REST APIs", "JUnit"],
  },
  {
    title: "Co-Founder & Lead Engineer",
    company: "Conscious LLC",
    location: "consciousapp.org",
    dates: "May 2024 – Present",
    link: "https://www.consciousapp.org/",
    bullets: [
      "Co-founded an LLC and built a mobile app + Chrome extension to empower eco-conscious purchasing using sustainability metrics and barcode scanning.",
      "Developed and trained two custom GPT models on a validated product-level carbon footprint dataset, integrating a dual-GPT validation API for data accuracy.",
      "Won the Wilkes Center Student Innovation Prize ($20,000); listed in top 20 small businesses.",
      "Created the MVP and UI mockups in Figma; authored 50+ grant writing documents.",
    ],
    skills: ["Flutter", "Dart", "React.js", "Node.js", "Firebase", "Python", "OpenAI", "Figma"],
    highlight: true,
  },
  {
    title: "Researcher",
    company: "Dr. Acevedo's Fracture & Fatigue Lab, University of Utah",
    location: "Salt Lake City, UT",
    dates: "Aug 2022 – June 2024",
    bullets: [
      "Improved UNet segmentation accuracy by 82% for bone structure analysis using deep learning.",
      "Developed a semantic segmentation pipeline for analyzing the impact of diabetes on rat bone samples.",
      "Utilized Dragonfly for cochlea segmentation, achieving 90% accuracy via dice coefficients.",
    ],
    skills: ["Python", "PyTorch", "TensorFlow", "UNet", "Deep Learning", "Semantic Segmentation"],
  },
  {
    title: "Bioinformatics Intern",
    company: "Boise State University",
    location: "Boise, ID",
    dates: "Oct 2021 – June 2022",
    bullets: [
      "Automated RNA sequencing analysis pipelines using paired-end sequence files.",
      "Deployed Bash scripts to schedule and run workflows on the Idaho National Laboratory supercomputer.",
      "Used machine learning to predict how multiple mutations affect the function of an RNA enzyme.",
    ],
    skills: ["Python", "Bash", "R", "RStudio", "Machine Learning", "FastQC"],
  },
];

export const projects = [
  {
    name: "Conscious App",
    description:
      "Mobile app + Chrome extension that empowers eco-conscious purchasing via barcode scanning and carbon footprint data. Live on the App Store and Google Play. Won the $20k Wilkes Center Student Innovation Prize.",
    skills: ["Flutter", "React.js", "Node.js", "Firebase", "OpenAI", "Python"],
    link: "https://www.consciousapp.org/",
    github: "https://github.com/ConscioussLLC",
    appStore: "https://apps.apple.com/us/app/consciouss/id6759814422",
    playStore: "https://play.google.com/store/apps/details?id=com.conscious.app",
    featured: true,
  },
  {
    name: "BreatheSafeSLC",
    description:
      "AI-powered air quality forecasting tool using Gradient Boosting Regression on EPA air quality data to predict AQI and send personalized SMS/email alerts to at-risk Salt Lake City residents.",
    skills: ["Python", "Machine Learning", "Gradient Boosting", "EPA Data"],
    github: "https://github.com/meishijul/BreatheSafeSLC",
    featured: true,
  },
  {
    name: "Mars Weather Classifier",
    description:
      "MobileNetV2 pipeline that classifies Mars rover images as dusty/clear and generates a 10-day forecast to inform solar charging and mission planning via a web UI. Won Best Use of AI/ML at Crimson Hacks 2025.",
    skills: ["Python", "TensorFlow", "MobileNetV2", "Image Classification"],
    github: "https://github.com/meishijul/WeatherAwarePathfinder",
    featured: true,
  },
  {
    name: "MRI Reconstruction",
    description:
      "Accelerated MRI image reconstruction by implementing k-space sampling strategies and deep learning to improve image quality from undersampled data.",
    skills: ["Python", "Deep Learning", "Image Processing"],
  },
  {
    name: "Natural Language Processing",
    description:
      "Machine learning models for sentiment analysis, language modeling, and text summarization, leveraging quantization and batching for optimized performance.",
    skills: ["Python", "NLP", "Machine Learning", "Transformers"],
  },
  {
    name: "Google Sheets Clone",
    description:
      "Spreadsheet application with a formula editor supporting Excel-like functions and spreadsheet-saving capabilities.",
    skills: ["JavaScript"],
  },
  {
    name: "Snake.io Clone",
    description:
      "Multiplayer Snake game with real gameplay, player-controlled snakes, and power-ups.",
    skills: ["C#"],
  },
];

// Publications (from LinkedIn, Dec 2026). `authors` lists everyone in order; her name is highlighted on the page.
export const publications = [
  {
    title: "Conscious: Empowering Climate Conscious Purchasing through Product Footprint Intelligence",
    venue: "Honors Thesis, Kahlert School of Computing, University of Utah",
    date: "Apr 2026",
    authors: ["Ishita Juluru"],
    note: "Faculty mentor: Jeffrey Coles",
    link: "https://collections.lib.utah.edu/details?id=3041948",
    linkLabel: "Read the thesis",
    summary: "How Conscious turns a barcode scan into a product-level carbon and water estimate, with lower-impact swaps, that shoppers can act on in the aisle.",
    caseStudy: "/conscious",
  },
  {
    title: "Disruption of the Lacunar Canalicular Network in Type 2 Diabetes: Impaired Osteocyte Connectivity in Zucker Diabetic Rats",
    venue: "bioRxiv preprint",
    date: "Oct 2025",
    authors: ["M. Sieverts", "A. Gyulassy", "Ishita Juluru", "V. Pascucci", "C. Acevedo"],
    summary: "3D confocal reconstructions and connectomics modeling show type 2 diabetes thins the canal network bone cells rely on, a likely contributor to diabetic bone fragility.",
    link: "https://www.biorxiv.org/content/10.1101/2025.10.29.683583v1",
    linkLabel: "Read on bioRxiv",
  },
  {
    title: "Segmentation of the lacunar canalicular network in diabetic rat bone",
    venue: "University of Utah Library (poster from the 2022 ACCESS Symposium)",
    date: "Apr 2023",
    authors: ["Ishita Juluru", "M. Sieverts", "C. Acevedo"],
    summary: "Combined image filters with a U-Net to segment noisy confocal images of rat bone, so diabetic and healthy samples could be compared.",
    link: "https://collections.lib.utah.edu/ark:/87278/s6psbs9x",
    linkLabel: "View the poster",
  },
];

export const skills = {
  "AI / ML": ["TensorFlow", "PyTorch", "Scikit-learn", "Hugging Face", "OpenAI API", "LLMs / Prompt Engineering", "Deep Learning", "NLP", "Computer Vision", "UNet", "MobileNetV2"],
  "Languages": ["Python", "Java", "JavaScript", "TypeScript", "C++", "C", "C#", "Dart", "R", "SQL", "Bash", "YAML"],
  "Full-Stack": ["React.js", "Node.js", "Flutter", "FastAPI", "Firebase", "DynamoDB", "REST APIs", "MySQL", "PostgreSQL", "Flutter Bloc", "Hive"],
  "Tools & Infra": ["AWS (Lambda, API Gateway, DynamoDB, Cognito, S3)", "AWS SAM", "Docker", "Git/GitHub", "CI/CD (GitHub Actions)", "Spring Boot", "Apache Kafka", "Jira", "Confluence", "Figma", "Postman", "pytest"],
};

export const awards = [
  {
    name: "1st Place — AWS AI Hackathon: A Breath of Fresh Air",
    competition: "AWS & One-U Responsible AI Initiative, University of Utah",
    description: "Won first place for BreatheSafeSLC — an AI-powered air quality forecasting app delivering personalized health alerts based on EPA air quality data.",
    link: "https://rai.utah.edu/students-use-ai-to-solve-air-quality-challenges/",
    year: "Jun 2025",
  },
  {
    name: "Best Use of AI/ML for Mars — Crimson Hacks",
    competition: "Redo, Just Build & University of Utah",
    description: "Won for Weather Aware Predictions — MobileNetV2 Mars rover image classifier that generates a 10-day dusty/clear forecast to estimate solar panel charging needs.",
    link: "https://github.com/meishijul/WeatherAwarePathfinder",
    year: "Oct 2025",
  },
  {
    name: "Wilkes Center Student Innovation Prize — 1st Place",
    amount: "$20,000",
    competition: "University of Utah Wilkes Center for Climate Science & Policy",
    description: "Won for Conscious LLC — a sustainability app empowering eco-conscious purchasing. Listed in top 20 small businesses.",
    link: "https://wilkes.utah.edu/conscious-of-the-planet/",
    year: "May 2024",
  },
  {
    name: "Taco Bell Live Más Scholarship",
    competition: "Taco Bell Foundation",
    description: "4× scholar (2022, 2023, 2024, 2025). Awarded based on a passion video demonstrating community impact.",
    link: "https://www.tacobellfoundation.org/live-mas-scholarship/",
    year: "2022–2025",
  },
  {
    name: "Presidential Scholarship",
    competition: "University of Utah",
    description: "Premier merit scholarship. Non-Resident Presidential Scholar Year 1; Resident Presidential Scholar Years 2–4. Covered tuition and housing.",
    year: "2022",
  },
  {
    name: "ACCESS Starfish Scholarship",
    competition: "University of Utah College of Science",
    description: "Awarded to only 10 ACCESS students. Covers any costs associated with education and living expenses.",
    link: "https://access.utah.edu/scholars/",
    year: "Jun 2022",
  },
  {
    name: "Undergraduate Research Opportunities Program (UROP) Award",
    competition: "University of Utah Office of Undergraduate Research",
    description: "Research stipend, dedicated support, and conference presentation opportunity for work in the Fracture & Fatigue Lab.",
    year: "Aug 2023",
  },
  {
    name: "College of Engineering Scholarships",
    competition: "John and Marcia Price College of Engineering, University of Utah",
    description: "Recipient of the Patwardhan Family, Lowell & Sheila Gill Memorial Endowed, Keaton Walker, and Pehrson Family Trust scholarships.",
    year: "May 2025",
  },
  {
    name: "Dean's List",
    competition: "University of Utah College of Engineering",
    description: "Fall 2022, Spring 2023, Fall 2023, Spring 2024, Fall 2024, Spring 2025, Fall 2025, Spring 2026.",
    year: "2022–2026",
  },
  {
    name: "1st Place — HOSA State Health Informatics",
    competition: "Health Occupations Students of America",
    description: "Won first place in Idaho and regionals for the Health Informatics competitive event.",
    year: "Apr 2022",
  },
];
