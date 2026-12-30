// Central content for Abhishek H.S's portfolio.

export const profile = {
  name: 'Abhishek H.S',
  role: 'Final Year BCA Student | Python Backend, APIs & AI/ML',
  intro:
    "Hi, I'm Abhishek H.S., a final-year BCA student (Class of 2027) building backend systems, REST APIs, and applied AI/ML projects using Python, FastAPI, Flask, SQL/SQLite, Pandas, Scikit-learn, and LLM APIs (Google Gemini, Groq). Completed virtual internships with EWB Courses, BeeSkilled, and InAmigos Foundation.",
  location: 'Thirthahalli, Karnataka, India · Open to Remote & Bengaluru (2027)',
  contactLocation: 'Thirthahalli, Karnataka, India (Open to Remote & Bengaluru)',
  availability: 'Available after 2:00 PM IST for remote internships & roles',
  resumeUrl: '/abhishek-hs-resume.pdf',
}

export const contact = {
  email: 'ssomashekhar794@gmail.com',
  github: 'https://github.com/Abhishekhs794',
  linkedin: 'https://www.linkedin.com/in/abhishek-hs-798505258',
}

export const coreTechTicker = [
  'PYTHON',
  'FASTAPI',
  'REST APIS',
  'SQLITE',
  'PANDAS',
  'SCIKIT-LEARN',
  'LLM APIS',
  'LINUX',
]

export const traits = [
  'Backend API & SQL Builder',
  'Data & Applied AI/ML Focus',
  'Available After 2:00 PM IST (Remote)',
]

export const languages = ['Kannada (Native)', 'English', 'Hindi']

export const softSkills = [
  'Problem Solving',
  'Analytical Thinking',
  'Teamwork',
  'Adaptability',
]

export const about =
  'I am Abhishek H.S, a final-year Bachelor of Computer Applications (BCA) student (Class of 2027) focused on building reliable backend APIs with Python and FastAPI, exploring data analytics with Pandas and Matplotlib, and shipping applied AI/ML models with Scikit-learn and LLM APIs. Through hands-on virtual internships and practical personal projects, I turn ideas into clean, testable software. I am available after 2:00 PM IST for remote internships and developer roles.'

export const skills: { title: string; items: string[] }[] = [
  {
    title: 'Backend & APIs',
    items: [
      'Python',
      'FastAPI',
      'Flask',
      'REST APIs',
      'Swagger / OpenAPI',
      'CRUD Operations',
    ],
  },
  {
    title: 'AI / ML & Data',
    items: [
      'Pandas',
      'Matplotlib',
      'Scikit-learn',
      'Google Gemini API',
      'Groq API',
    ],
  },
  {
    title: 'Databases',
    items: ['SQL', 'SQLite', 'MySQL'],
  },
  {
    title: 'Frontend & Web',
    items: ['HTML', 'CSS', 'JavaScript', 'Next.js', 'TypeScript', 'Wix'],
  },
  {
    title: 'Dev Tools & Environment',
    items: ['Git', 'GitHub', 'VS Code', 'Linux Mint', 'Terminal / CLI'],
  },
  {
    title: 'Programming Languages',
    items: ['Python', 'SQL', 'C', 'JavaScript'],
  },
]

export type ProjectCategory =
  | 'Backend & API'
  | 'AI / ML'
  | 'Data & Python'
  | 'Web'

export interface ProjectItem {
  title: string
  category: ProjectCategory
  description: string
  tags: string[]
  image?: string
  link?: string
  featured?: boolean
}

export const projectFilterTabs: ('All' | ProjectCategory)[] = [
  'All',
  'Backend & API',
  'AI / ML',
  'Data & Python',
  'Web',
]

export const projects: ProjectItem[] = [
  {
    title: 'Student Database CRUD API',
    category: 'Backend & API',
    description:
      'RESTful backend service for managing student records with full CRUD operations, input validation, SQLite persistence, and interactive Swagger UI documentation.',
    tags: ['FastAPI', 'SQLite', 'Swagger UI', 'Python'],
    link: 'https://github.com/Abhishekhs794/EWB-Student-Database-Backend',
    featured: true,
  },
  {
    title: 'Credit Scoring Model',
    category: 'AI / ML',
    description:
      'Machine Learning Credit Scoring Model built with Python (Scikit-learn) and a Next.js interface for evaluating creditworthiness predictions.',
    tags: ['Python', 'Scikit-learn', 'Next.js', 'AI / ML'],
    link: 'https://github.com/Abhishekhs794/Credit_Scoring_Model',
    featured: true,
  },
  {
    title: 'Disease Prediction',
    category: 'AI / ML',
    description:
      'Disease Prediction ML model and interactive dashboard built with Python (Scikit-learn) and Next.js for symptom-based prediction workflows.',
    tags: ['Python', 'Scikit-learn', 'Next.js', 'AI / ML'],
    link: 'https://github.com/Abhishekhs794/Disease_Prediction',
    featured: true,
  },
  {
    title: 'Handwritten Character Recognition',
    category: 'AI / ML',
    description:
      'MNIST/EMNIST Convolutional Neural Network (CNN) paired with a client-side React + TypeScript interface for handwritten character recognition.',
    tags: ['CNN', 'MNIST/EMNIST', 'React', 'TypeScript'],
    link: 'https://github.com/Abhishekhs794/Handwritten_Character_Recognition',
    featured: true,
  },
  {
    title: 'Employee Data Analysis',
    category: 'Data & Python',
    description:
      'Pandas CSV analysis pipeline computing salary averages, department headcount breakdowns, and high-salary employee filtering.',
    tags: ['Python', 'Pandas', 'CSV'],
  },
  {
    title: 'COVID-19 Data Tracker',
    category: 'Data & Python',
    description:
      'Pandas & Matplotlib analytics script identifying top countries by total cases and exporting clean summary bar charts.',
    tags: ['Python', 'Pandas', 'Matplotlib'],
  },
  {
    title: 'Email Automation Tool',
    category: 'Data & Python',
    description:
      'Automated personalized email sender built with CSV recipient ingestion and Python smtplib for batch messaging workflows.',
    tags: ['Python', 'CSV', 'smtplib'],
  },
  {
    title: 'Python Fundamentals Suite',
    category: 'Data & Python',
    description:
      'Collection of core Python CLI projects: Simple ATM Simulator, CSV Student Management System (CRUD), and an OOP Billing System.',
    tags: ['Python', 'OOP', 'CRUD', 'CSV'],
  },
  {
    title: 'InAmigos Foundation NGO Website',
    category: 'Web',
    description:
      'An NGO-focused website completed during my AI Web Development Internship, featuring sections for initiatives, focus areas, upcoming events, and community activities.',
    tags: ['Web', 'Internship'],
    image: '/projects/inamigos-ngo.png',
  },
  {
    title: 'Smart Farmer Hub',
    category: 'Web',
    description:
      'A web project focused on helping farmers access useful information and digital resources through a simple, user-friendly interface.',
    tags: ['Web'],
    image: '/projects/smart-farmer-hub.png',
  },
  {
    title: 'Personal Portfolio',
    category: 'Web',
    description:
      'A responsive personal portfolio website showcasing my backend API projects, AI/ML models, education, certifications, and learning journey.',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    image: '/projects/personal-portfolio.png',
  },
]

export const internship = {
  role: 'Python, AI & Web Development Virtual Intern',
  organization: 'EWB Courses, BeeSkilled & InAmigos Foundation',
  status: 'Completed',
  period: '2026',
  description:
    'Completed hands-on virtual internships building FastAPI/SQLite backends, applied AI/ML scripts, and responsive web projects.',
  highlights: [
    'Built the Student Database CRUD API with FastAPI & SQLite (EWB Courses)',
    'Strengthened Python, data analytics & applied AI skills (BeeSkilled)',
    'Developed the InAmigos Foundation NGO website (InAmigos Foundation)',
  ],
}

export const education: {
  title: string
  period: string
  description: string
}[] = [
  {
    title: 'Bachelor of Computer Applications (BCA)',
    period: '2024 – 2027',
    description:
      'Final Year BCA student at Government First Grade College, Thirthahalli (Kuvempu University). Building practical skills in Python, FastAPI, SQL, Machine Learning, and REST APIs through academic and internship projects.',
  },
  {
    title: 'Second PUC (EBACs)',
    period: '2022 – 2024',
    description:
      'Completed Pre-University Course from Government Pre-University College, Thirthahalli with 75% (EBACs combination: Economics, Business Studies, Accountancy, and Computer Science).',
  },
  {
    title: 'SSLC',
    period: '2022',
    description:
      'Completed Secondary School Leaving Certificate from Carmel Garden Public School, Bengaluru with 84%, building a strong foundation in Mathematics, Science, English, and Computer fundamentals.',
  },
]

export const learningJourney: { title: string; description: string }[] = [
  {
    title: 'Python Programming',
    description:
      'Strong foundation in Python fundamentals, OOP, CSV/file handling, scripting, and practical task automation.',
  },
  {
    title: 'FastAPI & Backend APIs',
    description:
      'Designing REST endpoints, integrating SQLite databases, validating schemas, and testing APIs with Swagger UI.',
  },
  {
    title: 'Machine Learning & Data Analytics',
    description:
      'Building classification and prediction models with Scikit-learn alongside exploratory data analysis and charting with Pandas and Matplotlib.',
  },
  {
    title: 'Virtual Internships',
    description:
      'Completed practical virtual internships across EWB Courses, BeeSkilled, and InAmigos Foundation focusing on backend, AI, and web workflows.',
  },
  {
    title: 'McKinsey.org Forward Program',
    description:
      'Advancing structured problem-solving, communication, and digital leadership skills. Graduating January 2027.',
  },
]

export interface CertificationItem {
  name: string
  issuer: string
  year: string
  credentialId?: string
  pdf?: string
  badge?: string
  description: string
  status?: 'Completed' | 'In Progress'
}

export const certifications: CertificationItem[] = [
  {
    name: 'Python with AI Virtual Internship',
    issuer: 'EWB Courses',
    year: 'Oct 6, 2026',
    credentialId: 'EWB/INT/2026/0226',
    pdf: '/certificates/ewb-python-ai.pdf',
    description:
      'Built and tested a Student Database CRUD API using FastAPI and SQLite, implementing full create, read, update, and delete workflows documented with Swagger UI.',
    status: 'Completed',
  },
  {
    name: 'Web Development Internship',
    issuer: 'InAmigos Foundation (IAF)',
    year: 'Jul – Aug 2026',
    pdf: '/certificates/inamigos-web-dev.pdf',
    description:
      'Developed and deployed an NGO website using Wix and AI-assisted tools featuring campaigns, donation support, volunteer registration, and contact modules.',
    status: 'Completed',
  },
  {
    name: 'Virtual Internship (Python — 6-Week)',
    issuer: 'BeeSkilled',
    year: 'Sep 2026',
    pdf: '/certificates/beeskilled.pdf',
    description:
      'Completed structured Python programming tasks focused on automation, CSV/file handling, OOP, and core software logic (Cert: Sep 18, 2026).',
    status: 'Completed',
  },
  {
    name: 'Technology Job Simulation',
    issuer: 'Deloitte Australia (Forage)',
    year: 'Jun 2026',
    pdf: '/certificates/deloitte-forage.pdf',
    description:
      'Completed practical coding and software development simulation tasks covering engineering workflows and technical solution planning.',
    status: 'Completed',
  },
  {
    name: 'GenAI Data Analytics Job Simulation',
    issuer: 'Tata (Forage)',
    year: 'Sep 2026',
    pdf: '/certificates/tata-genai-forage.pdf',
    description:
      'Completed simulation covering EDA, risk profiling, delinquency prediction, and responsible AI applications.',
    status: 'Completed',
  },
  {
    name: 'Completion Certificate — Exploring Artificial Intelligence',
    issuer: 'IBM SkillsBuild',
    year: 'Aug 5, 2026',
    pdf: '/certificates/ibm-skillsbuild.pdf',
    description:
      'Completed Exploring Artificial Intelligence (ALM-COURSE_3825247) covering foundational AI concepts and real-world applications.',
    status: 'Completed',
  },
  {
    name: 'Forward Program',
    issuer: 'McKinsey.org',
    year: 'Graduating January 2027',
    badge: '/badges/mckinsey-forward.png',
    description:
      'Core professional skills program focused on structured problem-solving, adaptable thinking, communication, and digital fluency.',
    status: 'In Progress',
  },
]
