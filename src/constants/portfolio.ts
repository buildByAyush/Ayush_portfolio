import { Project, SkillItem } from '@/types';

export const EDUCATION = [
  {
    institution: "Noida Institute of Engineering and Technology",
    period: "2023 – 2027",
    degree: "Bachelor of Technology (B.Tech) – Artificial Intelligence",
    expectedGraduation: "Greater Noida",
    score: "CGPA : 8.24"
  },
  {
    institution: "Heritage Academy Gorakhpur",
    period: "2020 – 2021",
    degree: "Class XII (PCM) | (Central Board of Secondary Education)",
    expectedGraduation: "Gorakhpur",
    score: "Percentage : 70.6%"
  },
  {
    institution: "Naval’s National Academy Gorakhpur",
    period: "2018 – 2019",
    degree: "Class X | (Central Board of Secondary Education)",
    expectedGraduation: "Gorakhpur",
    score: "Percentage : 85%"
  }
];

export const PERSONAL_INFO = {
  name: "Ayush",
  fullName: "Ayush",
  title: "AI Engineer | Full Stack Developer",
  tagline: "Computer Science undergraduate specializing in Artificial Intelligence with hands-on experience building scalable full-stack applications and AI-powered solutions.",
  extendedBio: "I'm Ayush, a Computer Science (Artificial Intelligence) student and full-stack developer who enjoys building meaningful digital products. My work spans AI, web development, and modern user experiences, with a focus on creating applications that solve real-world problems.\n\nI believe great software is more than just writing code, it's about understanding users, designing intuitive experiences, and building reliable systems. From machine learning projects to responsive web applications, I enjoy taking ideas from concept to deployment.\n\nCurrently available for Freelance Projects, Internships, and Full-Time Software Engineering Roles.",
  professionalSummary: "Computer Science undergraduate specializing in Artificial Intelligence with hands-on experience building scalable full-stack applications and AI-powered solutions. Proficient in Java, Spring Boot, Python, SQL, and REST APIs, with experience in authentication, database design, and machine learning. Passionate about solving real-world problems through software engineering and developing reliable, user-focused applications.",
  education: "B.Tech (Artificial Intelligence)",
  institute: "Noida Institute of Engineering and Technology",
  cgpa: "8.24",
  phone: "+91 9118178440",
  location: "Greater Noida, India",
  graduationYear: "2027",
  email: "ayushsharma10981@gmail.com",
  github: "https://github.com/buildByAyush",
  linkedin: "https://www.linkedin.com/in/ayush-sharma-52196a2a5",
  leetcode: "https://leetcode.com/u/ayushsharma10981/",
  availability: "Available for Freelancing, Internships & Jobs",
  resumeUrl: "#contact"
};

export const FEATURED_PROJECTS: Project[] = [
  {
    id: "localdeck",
    title: "LocalDeck",
    subtitle: "Travel Knowledge Infrastructure for Indian Explorers",
    description: "A structured, recency-weighted travel tip platform turning hyperlocal knowledge into searchable, trust-weighted infrastructure.",
    longDescription: "A structured, recency-weighted travel tip platform built to solve a problem generic platforms can't: Indian travelers' hyperlocal knowledge is real, abundant, and completely unusable — scattered across dead WhatsApp groups, stale Reddit threads, and blogs with no way to know if a tip is still true. LocalDeck turns that knowledge into structured, searchable, trust-weighted infrastructure instead of another feed to scroll.",
    category: "Full Stack",
    image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1000&q=80",
    badgeIconName: "Map",
    technologies: ["Spring Boot", "Flutter", "PostgreSQL", "Elasticsearch", "Redis", "AWS"],
    githubUrl: "https://github.com/buildByAyush/LocalDeck",
    featured: true,
    status: "Ongoing",
    architecture: [
      "Spring Boot modular monolith with domain-separated packages for auth, tips, search, and jobs",
      "Elasticsearch with dual-write sync from PostgreSQL for search and recency boosting",
      "Flutter with Riverpod state management, offline-first collections via Hive",
      "Dockerized on AWS (EC2, RDS, ElastiCache, OpenSearch) with Cloudflare and CI/CD"
    ],
    keyHighlights: [
      "Quality-scoring algorithm (recency×0.4 + upvotes×0.3 + confirmations×0.2 + contributorLevel×0.1)",
      "Automated staleness engine via Spring Batch to auto-flag tips after 18 months",
      "JWT with refresh token rotation and India-specific GPS bounding-box validation",
      "All schema changes versioned through Flyway migrations, preserving solo-dev velocity"
    ],
    metrics: [
      { label: "Backend", value: "Spring Boot Monolith" },
      { label: "Search", value: "Elasticsearch" },
      { label: "Infra", value: "AWS & Docker" }
    ]
  },
  {
    id: "customer-churn",
    title: "Customer Churn Prediction",
    subtitle: "Explainable AI Framework for Telecom Churn",
    description: "End-to-end ML pipeline with XGBoost and SHAP to predict and explain customer churn, achieving 0.834 ROC-AUC.",
    longDescription: "Telecom companies lose 15–25% of their customers annually, and it costs 5–7x more to acquire a new customer than to retain an existing one — yet most churn-prediction models used in industry are black boxes that flag \"at-risk\" customers without explaining why. This project was built to solve that exact gap. I designed and implemented an end-to-end machine learning pipeline on the IBM Telco Customer Churn dataset. The core contribution is the explainability layer: integrating SHAP (SHapley Additive exPlanations) using TreeExplainer to generate both global feature-importance rankings and per-customer local explanations.",
    category: "AI/ML",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80",
    badgeIconName: "BrainCircuit",
    technologies: ["Python", "Pandas", "Scikit-learn", "XGBoost", "SHAP", "Matplotlib"],
    githubUrl: "https://github.com/buildByAyush/churn-prediction-xai",
    featured: true,
    status: "Completed",
    architecture: [
      "Full preprocessing stage with missing value handling, type coercion, and one-hot encoding",
      "Trained Logistic Regression baseline and XGBoost classifier (200 estimators, max depth 5)",
      "Integrated SHAP TreeExplainer for global feature rankings and local waterfall plots",
      "Modular, production-style codebase with separate modules for preprocessing, training, and explainability"
    ],
    keyHighlights: [
      "Achieved 0.834 ROC-AUC with XGBoost, outperforming Logistic Regression baseline (0.792)",
      "Revealed contract type, tenure, internet service, and monthly charges as dominant churn drivers",
      "Translated model insights into actionable business strategy for retention campaigns",
      "Submitted and presented at an International Conference on Intelligent Computing"
    ],
    metrics: [
      { label: "ROC-AUC", value: "0.834" },
      { label: "Model", value: "XGBoost" },
      { label: "Dataset", value: "7,043 Records" }
    ]
  },
  {
    id: "campus-ledger",
    title: "Campus Ledger",
    subtitle: "Campus Grievance and Complaint Escalation System",
    description: "A role-based campus grievance platform where verified students file trackable complaints, administrators assign work, and staff resolve tasks.",
    longDescription: "Campus Ledger digitizes the campus/hostel complaint register. It creates a traceable record from complaint submission to resolution so that students have visibility, staff receive accountable work queues, and administrators can monitor SLA risk. The system records status history and automatically flags SLA breaches.",
    category: "Full Stack",
    image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1000&q=80",
    badgeIconName: "ShieldCheck",
    technologies: ["Java 17", "Spring Boot 3", "Spring Security", "JWT", "MySQL", "Vanilla JS"],
    githubUrl: "https://github.com/buildByAyush/campus-grievance-escalation-system",
    featured: true,
    status: "Completed",
    architecture: [
      "Separated Vanilla JS frontend mapping to Spring Boot REST Controllers",
      "Stateless API authentication with expiring Bearer JWTs and role claims",
      "Business logic enforcing strict state machine transitions (Submitted → Assigned → In Progress → Resolved)",
      "Automated scheduler executing SLA breach checks with optimistic locking"
    ],
    keyHighlights: [
      "Role-based dashboards for Students, Staff, and Administrators with isolated data visibility",
      "Robust row-level access control preventing unauthorized cross-student view access",
      "Immutable-like status history table tracking every state change and reassignment",
      "Optional anonymous complaint option masking student identity while preserving backend traceability"
    ],
    metrics: [
      { label: "Architecture", value: "REST API" },
      { label: "Auth", value: "JWT Stateless" },
      { label: "Database", value: "Relational" }
    ]
  }
];

export const CERTIFICATIONS: import('@/types').Certification[] = [
  {
    id: "cert-1",
    name: "Building Machine Learning Systems with TensorFlow",
    issuer: "Infosys Springboard",
    date: "May 2025",
    iconName: "BrainCircuit",
    url: "https://ibb.co/C5W1GBhd",
  },
  {
    id: "cert-2",
    name: "Data Analysis with Pandas and Python",
    issuer: "Infosys Springboard",
    date: "May 2026",
    iconName: "BarChart",
    url: "https://ibb.co/YBd21XSM",
  },
  {
    id: "cert-3",
    name: "Deep Learning for Developers",
    issuer: "Infosys Springboard",
    date: "Oct 2025",
    iconName: "Cpu",
    url: "https://ibb.co/Z1KSrGm6",
  },
  {
    id: "cert-4",
    name: "Front End Web Developer Certification",
    issuer: "Infosys Springboard",
    date: "May 2026",
    iconName: "Layout",
    url: "https://ibb.co/8LQNTxDS",
  },
  {
    id: "cert-5",
    name: "JavaScript",
    issuer: "Infosys Springboard",
    date: "May 2026",
    iconName: "FileCode",
    url: "https://ibb.co/zHWPZMDG",
  },
  {
    id: "cert-6",
    name: "JavaScript Essentials",
    issuer: "Infosys Springboard",
    date: "May 2026",
    iconName: "Code2",
    url: "https://ibb.co/jZqwr8JB",
  },
  {
    id: "cert-7",
    name: "Principles of Generative AI Certification",
    issuer: "Infosys Springboard",
    date: "Nov 2025",
    iconName: "Sparkles",
    url: "https://ibb.co/KpRNV5Zn",
  },
  {
    id: "cert-8",
    name: "ReactJS",
    issuer: "Infosys Springboard",
    date: "Oct 2025",
    iconName: "Component",
    url: "https://ibb.co/v4rsghPQ",
  }
];

export const SKILL_CATEGORIES: { name: string; items: SkillItem[] }[] = [
  {
    name: "Languages",
    items: [
      { name: "Python", iconName: "FileCode2", category: "Languages", description: "AI/ML, Data Science, Scripting & Web Backend" },
      { name: "Java", iconName: "Coffee", category: "Languages", description: "Object-Oriented Programming, Spring Framework" },
      { name: "JavaScript", iconName: "Code2", category: "Languages", description: "ES6+, Web Development, Dynamic Frontend" },
      { name: "HTML", iconName: "Layout", category: "Languages", description: "Semantic markup, Accessibility & Web Standards" },
      { name: "SQL", iconName: "Database", category: "Languages", description: "Relational Queries, Joins, Database Schema Design" }
    ]
  },
  {
    name: "Backend",
    items: [
      { name: "Spring Boot", iconName: "Boxes", category: "Backend", description: "Enterprise Java backend, REST APIs, Microservices" },
      { name: "Django", iconName: "ShieldCheck", category: "Backend", description: "Python Web Framework, ORM, REST API Development" }
    ]
  },
  {
    name: "AI / ML",
    items: [
      { name: "Gen AI", iconName: "Sparkles", category: "AI / ML", description: "Generative Artificial Intelligence, LLMs" },
      { name: "RAG", iconName: "BookOpen", category: "AI / ML", description: "Retrieval-Augmented Generation" },
      { name: "Agentic AI", iconName: "Bot", category: "AI / ML", description: "Autonomous AI Agents, Multi-Agent Systems" },
      { name: "XGBoost", iconName: "Zap", category: "AI / ML", description: "Gradient Boosted Decision Trees, Classification" },
      { name: "SHAP", iconName: "Binary", category: "AI / ML", description: "Explainable AI, Model Interpretability & Feature Importance" },
      { name: "scikit-learn", iconName: "Table", category: "AI / ML", description: "Machine Learning Algorithms, Preprocessing, Evaluation" },
      { name: "NumPy", iconName: "Grid", category: "AI / ML", description: "Vectorized Operations, Linear Algebra, Arrays" },
      { name: "Pandas", iconName: "Table", category: "AI / ML", description: "Data Manipulation, Analysis, Data Cleaning" }
    ]
  },
  {
    name: "Databases",
    items: [
      { name: "PostgreSQL", iconName: "HardDrive", category: "Databases", description: "Relational Database, ACID Compliance, Complex Queries" },
      { name: "MySQL", iconName: "Database", category: "Databases", description: "Structured Data Storage, Relational Schema" },
      { name: "MongoDB", iconName: "FolderTree", category: "Databases", description: "Document-oriented NoSQL Database" }
    ]
  },
  {
    name: "Tools",
    items: [
      { name: "Git", iconName: "GitBranch", category: "Tools", description: "Distributed Version Control System" },
      { name: "GitHub", iconName: "Laptop", category: "Tools", description: "Code Hosting, Collaboration, Portfolio Repositories" },
      { name: "VS Code", iconName: "Code", category: "Tools", description: "Code Editor, Extensions, Debugging" },
      { name: "Google Colab", iconName: "Send", category: "Tools", description: "Interactive Python & AI/ML Jupyter Notebook Environment" }
    ]
  }
];
