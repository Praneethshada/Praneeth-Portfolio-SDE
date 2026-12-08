/* =============================================================================
   PORTFOLIO CONTENT: edit this file to update the site.
   -----------------------------------------------------------------------------
   - Order on the page = order in each list. Move an entry up or down to
     re-prioritise it.
   - `sectionOrder` decides which sections appear and in what order. Remove a
     name to hide that section.
   - Wrap words in **double asterisks** to make them bold.
   - Links look like { label: "Code", url: "https://..." }. The icon is picked
     from the URL (GitHub, YouTube, Figma, Notion, LinkedIn, mailto:). Add
     `icon: "fa-solid fa-..."` to choose one yourself.
   - Icons are Font Awesome 6 (free) class names:
     https://fontawesome.com/search?ic=free
   - Optional fields (links, role, subtitle, ...) can simply be left out.
   ============================================================================= */

window.PORTFOLIO = {
  profile: {
    name: "Shada Praneeth Reddy",
    email: "praneethreddyshada@gmail.com",
    links: [
      { label: "GitHub", url: "https://github.com/Praneethshada" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/praneeth-reddy-shada/" },
    ],
  },

  hero: {
    eyebrow: "Software Engineering · Backend · AI/ML",
    greeting: "Hi, I'm",
    name: "Praneeth",
    bio:
      "I build backend services, full-stack apps and LLM-powered tools, from Spring Boot APIs to " +
      "language models pretrained from scratch. Alongside my CS degree, I'm pursuing an M.Tech in " +
      "Product Design & Management at IIIT Hyderabad, so I care about **what** gets built as much as **how**.",
    photo: "assets/img/praneeth.jpg",
    photoAlt: "Portrait of Shada Praneeth Reddy",
    buttons: [
      { label: "View projects", href: "#projects", primary: true },
      { label: "Product case studies", href: "#product" },
    ],
    stats: [
      { value: "2", label: "internships in backend & ML" },
      { value: "450+", label: "DSA problems solved" },
      { value: "1st", label: "place, IEEE Code Garage" },
    ],
  },

  // Sections in page order. Each name must match a section below.
  sectionOrder: ["experience", "projects", "product", "skills", "education", "achievements"],

  experience: {
    nav: "Experience",
    title: "Where I've worked",
    items: [
      {
        role: "Project Associate Trainee (Intern)",
        org: "OSI Digital",
        location: "Hyderabad",
        period: "Apr 2025 – Jun 2025",
        project: "Employee Onboarding Application",
        points: [
          "Developed and integrated backend components and application logic for an enterprise employee onboarding application in **Java** and **Spring Boot**.",
          "Handled relational database work in **SQL** and **PL/SQL**, collaborating with mentors and engineers across iterative development cycles.",
          "Worked in a Linux environment and wrote shell scripts to automate routine workflows.",
        ],
        tech: ["Java", "Spring Boot", "SQL", "PL/SQL", "Linux", "Shell Scripting"],
      },
      {
        role: "Summer Intern, Machine Learning",
        org: "Center of Excellence in AI & ML, Osmania University",
        location: "Hyderabad",
        period: "Summer 2024",
        project: "Audio Generation from Lip Movements",
        points: [
          "Built a **TensorFlow** deep-learning system that synthesizes speech from lip-movement video, aimed at speech rehabilitation, hearing support and silent communication.",
          "Owned the full pipeline: video preprocessing, visual feature extraction, model training and inference.",
          "Built an interactive **Streamlit** demo integrated with gTTS for video-to-audio generation.",
        ],
        tech: ["Python", "TensorFlow", "Deep Learning", "Streamlit", "gTTS"],
      },
    ],
  },

  projects: {
    nav: "Projects",
    title: "Technical projects",
    intro: "Backend services, full-stack apps and applied AI. Use the filters to focus on one area.",
    items: [
      {
        title: "Telugu & Nepali Language Models from Scratch",
        category: "AI & ML",
        summary:
          "Built and pretrained two independent **25M-parameter** decoder-only Transformer language models from scratch for low-resource languages.",
        highlights: [
          "End-to-end pipeline: corpus construction, a **16K-token** SentencePiece vocabulary and **500M-token** pretraining per language.",
          "Fine-tuned on controlled reasoning tasks: exact-match accuracy rose from 0% to **51.3%** (Telugu) and **59.2%** (Nepali).",
          "Evaluated out-of-distribution generalization to unseen entities.",
        ],
        tech: ["Python", "PyTorch", "Transformers", "SentencePiece", "NumPy"],
        links: [], // TODO: add { label: "Code", url: "https://github.com/..." } and a report link
      },
      {
        title: "RTI RAG Chatbot",
        category: "AI & ML",
        summary:
          "A source-grounded RAG chatbot that answers Indian Right to Information (RTI) questions from official government PDFs, with inline citations on every answer.",
        highlights: [
          "Ingestion pipeline with section-aware chunking, MiniLM embeddings and a persistent **ChromaDB** vector index.",
          "History-aware query reformulation and **Maximal Marginal Relevance** retrieval for relevant, non-redundant context.",
          "Answers generated by **Llama 3** on Groq and served through a Streamlit UI.",
        ],
        tech: ["Python", "LangChain", "ChromaDB", "Llama 3", "Groq", "Streamlit"],
        links: [
          { label: "Code", url: "https://github.com/Praneethshada/SMAI_A3_RAG" },
          // TODO: add { label: "Live demo", url: "..." }
        ],
      },
      {
        title: "QueryTime: Classroom Q&A Platform",
        category: "Full-Stack & Backend",
        summary:
          "A full-stack MERN platform where teachers open virtual classrooms with unique join codes and students ask questions in one place.",
        highlights: [
          "RESTful APIs secured with **JWT** authentication and **role-based access control** for teachers and students.",
          "Centralized client state with Redux Toolkit.",
          "MongoDB schemas for classrooms and questions, modeled for scalable workflows.",
        ],
        tech: ["React", "Redux Toolkit", "Node.js", "Express", "MongoDB", "JWT"],
        links: [{ label: "Code", url: "https://github.com/Praneethshada/Query-Time" }],
      },
      {
        title: "Evidence-Supported Relationship Discovery with LLMs",
        category: "AI & ML",
        summary:
          "An LLM pipeline that discovers relationships in noisy, real-world investigative records, with an explicit evidence-verification step before anything is reported.",
        highlights: [
          "Verification workflow that copes with fragmented records, aliases, missing information and distractors.",
          "Benchmarked RAG-only against evidence verification on **200 test cases**, measuring relationship accuracy and unsupported claims.",
        ],
        tech: ["Python", "LLMs", "RAG"],
        links: [], // TODO: add { label: "Code", url: "https://github.com/..." }
      },
      {
        title: "Student Management System",
        category: "Full-Stack & Backend",
        summary:
          "A layered RESTful backend service for managing student records, built on clean object-oriented design and a relational data model.",
        highlights: [
          "Controller → service → repository layering in **Java** and **Spring Boot**.",
          "Relational schema and entity relationships designed in MySQL.",
          "CRUD endpoints with DTOs, request validation and centralized exception handling.",
        ],
        tech: ["Java", "Spring Boot", "MySQL", "REST APIs"],
        links: [{ label: "Code", url: "https://github.com/Praneethshada/Student-data-management-spring-boot" }],
      },
      {
        title: "Indian Currency Classifier",
        category: "AI & ML",
        summary:
          "A CNN image classifier for Indian currency notes that compares a baseline CNN with a lightweight depthwise-separable design.",
        highlights: [
          "The depthwise-separable CNN reached similar accuracy with **5.5× fewer parameters**.",
          "Data augmentation improved accuracy from **50.4% to 60.0%**.",
          "Interpreted predictions with confusion matrices and Grad-CAM.",
        ],
        tech: ["Python", "PyTorch", "CNNs", "Grad-CAM"],
        links: [], // TODO: add { label: "Code", url: "https://github.com/..." }
      },
    ],
  },

  product: {
    nav: "Product",
    title: "Product case studies",
    intro:
      "From my M.Tech at IIIT Hyderabad: user research, service design and data-backed decisions about what to build.",
    // `featured: true` = large card with metrics and an expandable case study.
    // Everything else appears under `moreTitle` as a compact card.
    moreTitle: "More product work",
    cta: {
      label: "Full product portfolio on Notion",
      url: "https://wood-block-027.notion.site/Praneeth-s-Product-Profile-29971f863cb2804ab1fefceca824470f",
    },
    items: [
      {
        featured: true,
        title: "Tap, Find, Hold, Ask",
        subtitle: "IIIT Hyderabad Library service redesign",
        context: "Service Design · IIIT Hyderabad · Team of 2",
        role: "End-to-end service designer & product strategist",
        summary:
          "Redesigned a multi-touchpoint campus library experience into one privacy-first service, where every student touchpoint has a named backstage owner and a fallback.",
        metrics: [
          { value: "91", label: "stakeholders mapped" },
          { value: "60 → 41", label: "ideas prioritized" },
          { value: "5", label: "integrated interventions" },
          { value: "39", label: "changes prototyped" },
        ],
        problem:
          "The issue counter works well, but the service breaks at its edges, especially in exam weeks. A failing fingerprint gate makes students re-write laptop details on paper every visit, the catalogue gives a call number but no floor or map, and a “don't reserve seats” rule has no time limit, rounds or owner.",
        approach: [
          "Benchmarked 20 academic libraries, interviewed library and academic staff, ran field walkthroughs and a student survey, and mapped **91 stakeholders** into As-Is and To-Be service blueprints.",
          "Narrowed 50 service fragments to **30 evidence-backed gaps**, then prioritized **41 of 60 ideas** with a 6-question rubric and a value-vs-effort matrix, deliberately rejecting seat-booking apps, cameras and fines.",
          "Designed 5 interventions on one ID card and one shared log: **Tap In** (under 30-second entry), **Find It** (shelf-level maps), **Hold It** (45-minute flip timers on chairs), **Ask Once** (ticketed requests with a named owner) and a **Backstage Loop** (after-hours book drop and a public “You said, we did” board).",
        ],
        outcome:
          "Built an interactive web prototype covering 39 changes across objects, screens, staff processes and rules. Library staff validated it as operationally feasible.",
        tags: ["Service Design", "Service Blueprinting", "Stakeholder Mapping", "Prioritization", "Prototyping"],
        links: [], // TODO: add { label: "Prototype", url: "..." }
      },
      {
        featured: true,
        title: "FlatmateFit",
        subtitle: "Explainable flatmate-compatibility decision support",
        context: "Market Research & Customer Validation · IIIT Hyderabad · Team of 3",
        role: "Product researcher, data analyst & algorithm designer",
        summary:
          "Validated the pre-move flatmate evaluation gap for early-career professionals in Indian metros, then designed a transparent 4-layer compatibility engine instead of a black-box “% match”.",
        metrics: [
          { value: "58", label: "qualified respondents (of 112)" },
          { value: "9", label: "KPIs in a Tableau dashboard" },
          { value: "91.1%", label: "pre-move blind spot" },
          { value: "90.6%", label: "want verified information" },
        ],
        problem:
          "Professionals aged 20–25 moving to Bengaluru, Hyderabad, Delhi-NCR and Pune can't tell whether a barely-known flatmate will be compatible day to day. Housing platforms help people find property, not flatmates, so mismatches only surface after moving in.",
        approach: [
          "Screened 112 survey responses down to **58** respondents with recent shared-housing experience and built a **9-KPI Tableau dashboard** covering evaluation difficulty, expectation-reality gap, early exits and verification demand.",
          "Found that **91.1%** of factors that mattered after moving in were never checked beforehand, and **90.6%** of respondents wanted verified information over self-descriptions.",
          "Showed that hard constraints (diet, smoking, alcohol) barely correlate with lifestyle habits (r ≈ 0.02–0.12): a pair can score ~78/100 on lifestyle and still be unlivable.",
          "Derived **6 personas** on two data-backed axes and designed a 4-layer engine: hard-constraint gate → directional, importance-weighted lifestyle fit → confidence proxy → the topics a pair should discuss before committing.",
        ],
        outcome:
          "Defined the acquisition-to-match funnel and its success metrics: profile activation rate, qualified match coverage, match-to-conversion rate, cost per activated profile and referral rate.",
        tags: ["Market Research", "Customer Validation", "Tableau", "Algorithm Design", "Product Metrics"],
      },
      {
        featured: true,
        title: "Saathi",
        subtitle: "Peer-to-peer trust & AI travel community",
        context: "User Interaction & Usability · IIIT Hyderabad · Team of 3",
        summary:
          "Pivoted a paid local-guide marketplace into a peer-verified travel community built on 2nd-degree trust signals, non-monetary Travel Karma and an AI etiquette assistant that cites a community wiki.",
        metrics: [
          { value: "18", label: "persona interviews" },
          { value: "10", label: "high-fidelity Figma screens" },
          { value: "100%", label: "completion on 3 of 5 tasks" },
          { value: "4.0/5", label: "learnability, AI & messaging" },
        ],
        problem:
          "Star ratings and paid transactions don't tell a solo female traveler whether a local guide is safe. Tourists cross-check 3–5 platforms and read reviews negative-first, while honest locals face default distrust.",
        approach: [
          "Ran **18** structured synthetic-persona interviews and a 22-question survey, then synthesized 5 personas and empathy maps.",
          "**Key pivot:** money breeds scam anxiety, so local “Wayfinders” earn non-monetary **Travel Karma** and social capital instead of fees.",
          "Designed the information architecture, 4 core task flows and a **10-screen** high-fidelity Figma prototype: affinity-based matching, “Common Ground” peer vouches (e.g. “Vouched as safe for solo females”), a peer-reviewed community wiki and a location-aware AI assistant that cites it.",
        ],
        outcome:
          "Moderated usability tests with 5 target users: 100% completion on 3 of 5 tasks and 80% on the other two. Learnability scored 4.0/5 for the AI and messaging flows and 3.4–3.6/5 for review filtering and onboarding, which set the next iteration.",
        tags: ["0→1 Discovery", "UX/UI Design", "Conversational AI", "Usability Testing", "Figma"],
        links: [
          { label: "Figma prototype", url: "https://spot-liter-19187199.figma.site/" },
          { label: "Demo video", url: "https://www.youtube.com/watch?v=9r3GweXc10k" },
        ],
      },
      {
        title: "Hawkeye",
        subtitle: "Library staff support system",
        context: "Design Thinking · IIIT Hyderabad · Team of 4",
        summary:
          "Applied the Double Diamond to reduce physical strain for library staff. A field experiment showed misplaced books went unnoticed for 3+ days because RFID tags were only used for theft detection, so we built an Arduino + RFID handheld scanner for row-level checks and a shelf-level spine-width sensor concept.",
        tags: ["Design Thinking", "Contextual Inquiry", "Arduino", "RFID"],
      },
      {
        title: "Canva Professionals",
        subtitle: "Product strategy & go-to-market",
        context: "Product strategy case study",
        summary:
          "Analyzed Canva's product-market fit and identified “pro-user drain” (skilled designers moving to professional tools) as a core retention risk. Proposed a professional tier with a 3-phase GTM plan, phased roadmap, risk analysis and retention and monetization metrics.",
        tags: ["Product Strategy", "GTM", "Monetization", "Roadmapping"],
      },
      {
        title: "Clothing Choices & Emotional States",
        subtitle: "Quantitative user research",
        context: "User Research Methods · IIIT Hyderabad · Team of 3",
        summary:
          "Ran an ethics-compliant within-subject survey (64 responses, 46 valid after attention checks) using the PANAS scale, analyzed in JASP. Work outfits are chosen for confidence (30.4%) and bring stronger emotions; casual ones for comfort (37.0%) and calmer states.",
        tags: ["Survey Design", "Experimental Design", "Statistics", "JASP"],
      },
    ],
  },

  skills: {
    nav: "Skills",
    title: "Skills & tools",
    groups: [
      { name: "Languages", icon: "fa-solid fa-code", items: ["Java", "Python", "JavaScript", "SQL", "PL/SQL", "C"] },
      {
        name: "Frameworks & Web",
        icon: "fa-solid fa-server",
        items: ["Spring Boot", "Node.js", "Express", "FastAPI", "REST APIs", "React", "Redux Toolkit", "HTML & CSS", "Streamlit"],
      },
      {
        name: "AI & Machine Learning",
        icon: "fa-solid fa-brain",
        items: ["PyTorch", "TensorFlow", "Transformers", "LLMs", "RAG", "LangChain", "ChromaDB", "CNNs", "Scikit-learn", "Pandas", "NumPy"],
      },
      {
        name: "Databases & Tools",
        icon: "fa-solid fa-database",
        items: ["MySQL", "PostgreSQL", "MongoDB", "SQLite", "Git", "GitHub", "Linux", "Shell Scripting"],
      },
      {
        name: "CS Fundamentals",
        icon: "fa-solid fa-diagram-project",
        items: ["Data Structures & Algorithms", "OOP", "DBMS", "Operating Systems", "Computer Networks", "System Design"],
      },
      {
        name: "Product & Research",
        icon: "fa-solid fa-compass-drafting",
        items: ["Product Discovery", "User Research", "Service Blueprinting", "Usability Testing", "KPI & Funnel Analytics", "Prioritization", "Figma", "Tableau"],
      },
    ],
  },

  education: {
    nav: "Education",
    title: "Education",
    items: [
      {
        degree: "M.Tech, Product Design and Management",
        school: "IIIT Hyderabad",
        period: "2025 – 2027",
        grade: "CGPA 8.41 / 10",
        coursework: ["Software Systems Development", "Software Engineering", "Statistical Methods in AI", "Service Design", "User Research Methods"],
      },
      {
        degree: "B.E., Computer Science and Engineering",
        school: "University College of Engineering, Osmania University",
        period: "2021 – 2025",
        grade: "CGPA 8.95 / 10",
        coursework: ["Data Structures & Algorithms", "Operating Systems", "DBMS", "Distributed Systems", "OOP with Java"],
      },
    ],
  },

  achievements: {
    nav: "Achievements",
    title: "Achievements & leadership",
    items: [
      {
        icon: "fa-solid fa-trophy",
        title: "1st Place, Code Garage",
        org: "IEEE Computer Society, SB OUCE",
        text: "Won first place and a cash prize in a competitive technical challenge.",
      },
      {
        icon: "fa-solid fa-medal",
        title: "Bronze Smart Coder",
        org: "Smart Interviews",
        text: "Certified for data structures, algorithms and problem solving.",
      },
      {
        icon: "fa-solid fa-code",
        title: "450+ DSA problems solved",
        org: "LeetCode · GeeksforGeeks",
        text: "LeetCode contest rating **1590** · CodeChef rating **1410**.",
      },
      {
        icon: "fa-solid fa-people-group",
        title: "Organizer & Lead, AI Pictionary",
        org: "Infinity 2k25, OUCE",
        text: "Led logistics, rule design and execution for the technical event.",
      },
    ],
  },

  contact: {
    nav: "Contact",
    title: "Let's build something",
    text: "I'm based in Hyderabad and open to software engineering roles. Email is the quickest way to reach me.",
  },
};
