export const profile = {
  name: 'Luis Juarez Corral',
  displayName: 'Luis Juarez',
  role: 'Software Engineer & Creative Technologist',
  location: 'El Paso, Texas',
  email: 'lejuarezcorral.work@gmail.com',
  github: 'https://github.com/EmmanuelJuarez2811',
  linkedin: 'https://www.linkedin.com/in/eljuarez/',
  website: 'https://emmanueljuarez2811.github.io/MyPortfolio2/',
  graduation: 'May 2029',
  gpa: '3.88 / 4.00',
  honors: 'Engineering Dean’s List',
  portrait: { path: '', alt: 'Portrait of Luis Juarez Corral' },
  photos: [],
  resume: 'assets/documents/Luis-Juarez-Resume.pdf',
};

export const interests = [
  'Software engineering', 'Creative technology', 'Interactive design',
  'Game development', 'Artificial intelligence', 'Educational technology',
  'Cloud infrastructure',
];

export const skills = [
  { title: 'Programming languages', icon: 'code', list: ['Python', 'JavaScript', 'TypeScript', 'Java', 'C++', 'C#', 'Luau', 'SQL'] },
  { title: 'Frontend & backend', icon: 'layers', list: ['React', 'Node.js', '.NET', 'HTML/CSS', 'Tailwind CSS', 'REST APIs', 'JSON'] },
  { title: 'Databases & machine learning', icon: 'database', list: ['MySQL', 'Supabase', 'MongoDB', 'Roblox DataStore', 'PyTorch'] },
  { title: 'Creative technology', icon: 'cube', list: ['Roblox Studio', 'Rojo', 'Interactive UI', 'Game Prototyping', 'Real-Time 3D Rendering'] },
  { title: 'Developer tools', icon: 'terminal', list: ['Git', 'GitHub', 'Microsoft Intune/MECM', 'Codex', 'Claude', 'Gemini', 'MCP'] },
];

export const experience = [
  {
    title: 'Information Technology Assistant',
    detail: 'Undergraduate Assistant I · UTEP Library Technology Support',
    period: 'Apr 2026 – Present',
    points: [
      'Troubleshoot 25+ weekly ServiceNow tickets for students, faculty, and campus equipment.',
      'Deploy software and image 100+ devices weekly with Microsoft Intune and MECM.',
      'Work with Desktop Management on disk encryption, network compliance, and system hardening.',
    ],
  },
  {
    title: 'Computer Science Tech Support Volunteer',
    detail: 'UTEP Department of Computer Science',
    period: 'Aug – Dec 2025',
    points: [
      'Resolved 10+ technical tickets weekly.',
      'Supported software and security updates across 45+ workstations.',
      'Audited 50+ technology assets.',
    ],
  },
];

export const leadership = [
  {
    group: 'Coding Interview Club',
    title: 'Vice President of Operations',
    earlier: 'Previously Chief of Outreach',
    metric: '20+',
    measure: 'workshops and events organized with the club',
    description: 'I’ve worked on industry outreach and student engagement, helped run technical workshops and mock interviews, and built Capybara Games for our semester social.',
    icon: 'people',
  },
  {
    group: 'Google Developer Group',
    title: 'Mentor',
    metric: '30+',
    measure: 'technical events and workshops I helped run',
    description: 'I mentor students working on software projects and GitHub collaboration, and help with professional development and résumé reviews.',
    icon: 'brackets',
  },
];
