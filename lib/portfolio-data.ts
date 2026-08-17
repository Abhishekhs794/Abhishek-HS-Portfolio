// Central content for the portfolio.
// Values marked PLACEHOLDER are waiting on real details from Abhishek.

export const profile = {
  name: 'Abhishek H.S',
  role: 'Final Year BCA Student | AI & Web Development',
  intro:
    "Hi, I'm Abhishek H.S., a final-year BCA student at Government First Grade College, Thirthahalli, affiliated with Kuvempu University. I'm continuously building practical skills in Python, PHP, SQL, and Web Development through academic learning and a completed AI Web Development Internship at InAmigos Foundation (IAF).",
  location: 'Thirthahalli, Karnataka, India',
}

// GitHub/LinkedIn were not detected from the existing portfolio — add them here when available.
export const contact = {
  email: 'ssomashekhar794@gmail.com',
  github: '#', // add your GitHub profile URL, e.g. https://github.com/your-username
  linkedin: '#', // add your LinkedIn profile URL, e.g. https://www.linkedin.com/in/your-handle
}

export const traits = ['Collaborative', 'Problem Solver', 'Continuous Learner']

export const about =
  'I am Abhishek H.S, a final-year Bachelor of Computer Applications (BCA) student with a strong interest in Artificial Intelligence, Python, PHP, and Web Development. I enjoy learning new technologies and building practical projects that solve real-world problems. Through my internship and personal projects, I am continuously improving my technical skills and preparing for a successful career in software development.'

export const skills: { title: string; items: string[] }[] = [
  { title: 'Web Development', items: ['HTML', 'CSS', 'JavaScript'] },
  { title: 'PHP Development', items: ['PHP', 'CRUD Operations', 'Basic APIs'] },
  { title: 'Database', items: ['MySQL', 'SQL Queries'] },
  { title: 'AI Tools', items: ['ChatGPT', 'Gemini', 'Prompt Engineering'] },
  { title: 'Development Tools', items: ['VS Code', 'GitHub', 'Linux Mint'] },
  { title: 'Programming Languages', items: ['Python', 'PHP', 'C'] },
]

export const projects: {
  title: string
  description: string
  tags: string[]
  image: string
  link?: string
}[] = [
  {
    title: 'Personal Portfolio',
    description:
      'A responsive personal portfolio website showcasing my education, technical skills, projects, learning journey, and internship experience.',
    tags: ['Web'],
    image: '/projects/personal-portfolio.png',
  },
  {
    title: 'Smart Farmer Hub',
    description:
      'A web project focused on helping farmers access useful information and digital resources through a simple, user-friendly interface.',
    tags: ['Web'],
    image: '/projects/smart-farmer-hub.png',
  },
  {
    title: 'InAmigos Foundation NGO Website',
    description:
      'An NGO-focused website developed during my AI Web Development Internship, with sections for initiatives, focus areas, upcoming events, and community activities.',
    tags: ['Web', 'Internship'],
    image: '/projects/inamigos-ngo.png',
  },
]

// Completed internship experience (used for the experience highlight card).
export const internship = {
  role: 'AI Web Development Intern',
  organization: 'InAmigos Foundation (IAF)',
  status: 'Completed',
  period: 'August 2026',
  description:
    'Completed an AI Web Development Internship at InAmigos Foundation, building and customizing responsive websites with AI-assisted tools while strengthening technical, design, and problem-solving skills.',
  highlights: [
    'Developed the InAmigos Foundation NGO website',
    'Applied AI-assisted web development workflows',
    'Improved responsive design and problem-solving skills',
  ],
}

export const education: {
  title: string
  period: string
  description: string
}[] = [
  {
    title: 'Bachelor of Computer Applications (BCA)',
    period: '2024 - 2027',
    description:
      'Final Year BCA student at Government First Grade College, Thirthahalli, affiliated with Kuvempu University. Currently developing practical skills in Python, PHP, SQL and Web Development through academic and internship projects.',
  },
  {
    title: 'Government Pre-University College, Thirthahalli',
    period: '2022 - 2024',
    description:
      'Completed Pre-University Course (PUC) from Government Pre-University College, Thirthahalli with 75%. Studied the EBACs combination, including Economics, Business Studies, Accountancy, and Computer Science, which developed a strong foundation in commerce, business concepts, and computer applications.',
  },
  {
    title: 'Carmel Garden Public School, Bengaluru',
    period: 'Graduated 2022',
    description:
      'Completed Secondary School Leaving Certificate (SSLC) from Carmel Garden Public School, Bengaluru, securing 84%. Built a strong academic foundation in Mathematics, Science, English, and Computer fundamentals while developing problem-solving and analytical skills.',
  },
]

export const learningJourney: { title: string; description: string }[] = [
  {
    title: 'Python Programming',
    description:
      'Learning Python fundamentals including variables, loops, functions, file handling, and problem-solving through hands-on practice.',
  },
  {
    title: 'Web Development',
    description:
      'Learning HTML, CSS, PHP, and responsive web design while building simple websites and understanding modern web development concepts.',
  },
  {
    title: 'AI Web Development Internship',
    description:
      'Completed an AI Web Development Internship at InAmigos Foundation (IAF), involving practical web development and AI-assisted website creation, while improving technical, design, and problem-solving skills.',
  },
]

export const certifications: { name: string; issuer: string; year: string }[] =
  [
    {
      name: 'Web Development Internship',
      issuer: 'InAmigos Foundation (IAF)',
      year: 'August 2026',
    },
  ]
