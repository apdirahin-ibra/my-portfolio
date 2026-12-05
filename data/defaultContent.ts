import type { PortfolioContent } from '../types';

const LEGACY_SERVICES: PortfolioContent['services'] = [
  { id: 'service-web', number: '01', title: 'Digital products', description: 'High-performing websites and web applications shaped around real business goals.' },
  { id: 'service-ai', number: '02', title: 'Applied AI', description: 'Machine learning systems that classify, predict, recommend, and automate useful work.' },
  { id: 'service-it', number: '03', title: 'Technical systems', description: 'Secure, maintainable infrastructure and practical IT support that keep teams moving.' },
];

const SERVICES: PortfolioContent['services'] = [
  { id: 'service-business', number: '01', title: 'Business Software', description: 'Custom tools that automate repetitive work and simplify day-to-day operations.' },
  { id: 'service-mobile', number: '02', title: 'Mobile Apps', description: 'Mobile apps designed around what your users need to do on the go.' },
  { id: 'service-websites', number: '03', title: 'Custom Websites', description: 'Fast, responsive sites that present your business clearly and make it easy to get in touch.' },
  { id: 'service-platforms', number: '04', title: 'Web Platforms', description: 'Portals, dashboards, and online platforms with accounts, data, and workflows.' },
];

const LEGACY_SKILL_GROUPS: PortfolioContent['skillGroups'] = [
  { id: 'skill-web', title: 'Product engineering', description: 'Modern interfaces and dependable backends.', skills: ['React', 'TypeScript', 'JavaScript', 'Node.js', 'Next.js', 'PHP', 'WordPress', 'PostgreSQL'] },
  { id: 'skill-ai', title: 'AI & data', description: 'Models that solve concrete problems.', skills: ['Python', 'TensorFlow', 'PyTorch', 'Scikit-learn', 'NLP', 'Computer Vision', 'Pandas', 'Generative AI'] },
  { id: 'skill-it', title: 'Systems & delivery', description: 'The foundations behind reliable products.', skills: ['Linux', 'Networking', 'Cloud services', 'Cybersecurity', 'System administration', 'Databases', 'Git', 'Technical support'] },
];

const SKILL_GROUPS: PortfolioContent['skillGroups'] = [
  {
    id: 'skill-web',
    title: 'Web Development',
    description: 'Responsive websites, dashboards, and web application interfaces.',
    skills: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML & CSS', 'Vite', 'WordPress', 'Elementor'],
  },
  {
    id: 'skill-backend',
    title: 'Backend & Databases',
    description: 'APIs, databases, and server-side logic for business software and web platforms.',
    skills: ['Node.js', 'PHP', 'REST APIs', 'PostgreSQL', 'Cloudflare D1', 'Pages Functions'],
  },
  {
    id: 'skill-ai',
    title: 'AI & Machine Learning',
    description: 'Tools for classification, prediction, language processing, and applied automation.',
    skills: ['Python', 'Pandas', 'scikit-learn', 'TensorFlow', 'PyTorch', 'Natural Language Processing', 'Computer Vision', 'Generative AI'],
  },
  {
    id: 'skill-it',
    title: 'Cloud & IT Systems',
    description: 'Hosting, deployment, and the infrastructure that keeps software running.',
    skills: ['Cloudflare Pages', 'Git & GitHub', 'Linux', 'Networking', 'System Administration', 'Cybersecurity', 'Technical Support'],
  },
];

export const DEFAULT_CONTENT: PortfolioContent = {
  profile: {
    name: 'Abdirahin Ibrahim Mowliid',
    shortName: 'Abdirahin',
    eyebrow: SERVICES.map((service) => service.title).join(' · '),
    headline: 'Digital products that think.',
    role: 'Software Developer',
    intro: 'I design and build fast web experiences, useful AI systems, and dependable technical infrastructure for teams ready to grow.',
    bio: 'Based in Mogadishu, I work across product design, full-stack engineering, machine learning, and IT operations. That range lets me move from an early idea to a polished, production-ready solution without losing sight of the people using it.',
    portrait: '/images/myimg-midnight-aqua.png',
    availability: 'Available for select projects',
    email: 'apdirahiimipraahim@gmail.com',
    phone: '+252 61 770 5363',
    location: 'Mogadishu, Somalia',
    cvUrl: '/cv.pdf',
    whatsapp: '252617705363',
    github: 'https://github.com/apdirahin-ibra',
    linkedin: 'https://www.linkedin.com/in/abdirahin-ibarahim-mowliid-b18277326',
  },
  stats: [
    { value: '30+', label: 'Projects delivered' },
    { value: '3+', label: 'Years of experience' },
    { value: '20+', label: 'Clients supported' },
    { value: '100%', label: 'Focus on quality' },
  ],
  services: SERVICES,
  skillGroups: SKILL_GROUPS,
  projects: [
    {
      id: 'news-classification',
      title: 'News Classification Using ML',
      description: 'A machine learning system that automatically organizes news articles by topic, improving content discovery and editorial workflows.',
      category: 'Machine learning', year: '2025', tags: ['Python', 'NLP', 'Classification'],
      imageUrl: '/images/newsimages/image1.png',
      galleryImages: ['/images/newsimages/image1.png', '/images/newsimages/image2.png', '/images/newsimages/image3.png'],
      githubUrl: '', demoUrl: '', featured: true,
    },
    {
      id: 'snwo-web',
      title: 'Somali National Women Organization',
      description: 'A public-facing platform for programs, events, resources, and community engagement at a national nonprofit organization.',
      category: 'Web platform', year: '2024', tags: ['WordPress', 'PHP', 'Community'],
      imageUrl: '/images/snwoimages/image.png',
      galleryImages: ['/images/snwoimages/image.png', '/images/snwoimages/image1.png', '/images/snwoimages/image2.png'],
      githubUrl: '', demoUrl: 'https://snwo.so/', featured: true,
    },
    {
      id: 'kunshilin',
      title: 'Kunshilin',
      description: 'A flexible, editorial website designed and developed to give the organization a credible and easy-to-manage digital presence.',
      category: 'Website', year: '2025', tags: ['WordPress', 'Elementor', 'UX'],
      imageUrl: '/images/kunshilinimages/image.png',
      galleryImages: ['/images/kunshilinimages/image.png', '/images/kunshilinimages/image1.png'],
      githubUrl: '', demoUrl: 'https://kunshilin.so/', featured: true,
    },
    {
      id: 'fake-review-detection',
      title: 'Fake Review Detection',
      description: 'An AI system that identifies suspicious product reviews to help marketplaces improve trust and content quality.',
      category: 'Trust & safety AI', year: '2025', tags: ['Python', 'NLP', 'Fraud detection'],
      imageUrl: '/images/fakereviewimages/image.png',
      galleryImages: ['/images/fakereviewimages/image.png', '/images/fakereviewimages/image1.png'],
      githubUrl: '', demoUrl: '', featured: false,
    },
    {
      id: 'oral-disease',
      title: 'Oral Disease Detection',
      description: 'A clinical image classification concept designed to support earlier identification of oral health conditions.',
      category: 'Healthcare AI', year: '2025', tags: ['Computer vision', 'Medical AI', 'Python'],
      imageUrl: '/images/OralDiseaseimages/image.png',
      galleryImages: ['/images/OralDiseaseimages/image.png', '/images/OralDiseaseimages/image1.png'],
      githubUrl: '', demoUrl: '', featured: false,
    },
    {
      id: 'mental-health',
      title: 'Mental Health Recommendations',
      description: 'A recommendation engine that connects user needs with relevant wellbeing resources and practical coping strategies.',
      category: 'Recommendation system', year: '2025', tags: ['NLP', 'Healthcare', 'Machine learning'],
      imageUrl: '/images/mentalhealthimages/image.png',
      galleryImages: ['/images/mentalhealthimages/image.png', '/images/mentalhealthimages/image1.png'],
      githubUrl: '', demoUrl: '', featured: false,
    },
    {
      id: 'retention-prediction',
      title: 'Customer Retention Prediction',
      description: 'A predictive analytics model that surfaces churn risk and helps businesses focus retention efforts where they matter most.',
      category: 'Predictive analytics', year: '2025', tags: ['Data analytics', 'Prediction', 'Business intelligence'],
      imageUrl: '/images/customerretentionimages/image.png',
      galleryImages: ['/images/customerretentionimages/image.png', '/images/customerretentionimages/image1.png'],
      githubUrl: '', demoUrl: '', featured: false,
    },
    {
      id: 'glaucoma-prediction',
      title: 'Glaucoma Prediction',
      description: 'A convolutional neural network prototype for detecting glaucoma patterns in optical nerve scan imagery.',
      category: 'Medical AI', year: '2025', tags: ['Deep learning', 'CNN', 'Computer vision'],
      imageUrl: '/images/glaucomaimages/image.png',
      galleryImages: ['/images/glaucomaimages/image.png', '/images/glaucomaimages/image1.png'],
      githubUrl: '', demoUrl: '', featured: false,
    },
    {
      id: 'fraudulent-jobs',
      title: 'Fraudulent Job Advertisement Detection',
      description: 'A classification system that flags suspicious job listings and helps protect job seekers from online scams.',
      category: 'Trust & safety AI', year: '2025', tags: ['NLP', 'Fraud detection', 'Python'],
      imageUrl: '/images/Identifyingjopsimages/image.png',
      galleryImages: ['/images/Identifyingjopsimages/image.png', '/images/Identifyingjopsimages/image1.png'],
      githubUrl: '', demoUrl: '', featured: false,
    },
  ],
  experience: [
    {
      id: 'setsom', role: 'Machine Learning Engineer', company: 'Setsom Institute for Robotics Engineering and Technology',
      period: 'Jun 2024 — Present', location: 'Mogadishu, Somalia',
      description: 'Developing predictive, classification, and automation solutions with Python and modern machine learning frameworks. Building data pipelines, integrating models into web applications, and collaborating across technical teams.',
      skills: ['Python', 'TensorFlow', 'Scikit-learn', 'NLP'], imageUrl: '',
    },
    {
      id: 'kunshilin-exp', role: 'Freelance Web Developer', company: 'Kunshilin',
      period: 'Nov 2024 — Jan 2025', location: 'Remote',
      description: 'Developed and maintained a responsive web presence, improved performance and security, and delivered both interface and backend enhancements.',
      skills: ['Web development', 'Performance', 'Security', 'UX'], imageUrl: '',
    },
    {
      id: 'snwo-exp', role: 'IT & Web Developer Specialist', company: 'Somali National Women Organization',
      period: 'Oct 2023 — Jan 2025', location: 'Mogadishu, Somalia',
      description: 'Led day-to-day website development and IT operations, including backend work, server administration, troubleshooting, databases, cloud services, and cybersecurity practices.',
      skills: ['PHP', 'WordPress', 'IT support', 'Security'], imageUrl: '',
    },
  ],
  education: [],
};

export const cloneDefaultContent = (): PortfolioContent => JSON.parse(JSON.stringify(DEFAULT_CONTENT));

// Refresh previous bundled defaults without replacing custom admin content.
export function withCurrentContentDefaults(content: PortfolioContent): PortfolioContent {
  const { profile } = content;
  const role = profile.role?.trim() || '';
  const portrait = profile.portrait?.trim() || '';
  const specialties = profile.eyebrow?.split('·').map((item) => item.trim().toLowerCase()).join('·');
  const legacySpecialties = specialties === 'web development·ai engineering·it systems'
    || specialties === 'software development·applied ai·it infrastructure'
    || specialties === 'software development·mobile apps·websites·web applications';
  const legacyRole = /^full[\s-]+stack developer(?: and machine learning engineer)?$/i.test(role);
  const legacyPortrait = /(?:^|\/)images\/(?:myimage\.jpeg|myimg\.png)(?:[?#].*)?$/i.test(portrait);
  const legacyServices = content.services?.length === LEGACY_SERVICES.length
    && content.services.every((service, index) => {
      const original = LEGACY_SERVICES[index];
      return service.id === original.id && service.number === original.number
        && service.title === original.title && service.description === original.description;
    });
  const legacySkills = content.skillGroups?.length === LEGACY_SKILL_GROUPS.length
    && content.skillGroups.every((group, index) => {
      const original = LEGACY_SKILL_GROUPS[index];
      return group.id === original.id && group.title === original.title
        && group.description === original.description && group.skills?.length === original.skills.length
        && group.skills.every((skill, skillIndex) => skill === original.skills[skillIndex]);
    });

  return {
    ...content,
    services: legacyServices ? SERVICES.map((service) => ({ ...service })) : content.services,
    skillGroups: legacySkills ? SKILL_GROUPS.map((group) => ({ ...group, skills: [...group.skills] })) : content.skillGroups,
    profile: {
      ...profile,
      eyebrow: legacySpecialties ? DEFAULT_CONTENT.profile.eyebrow : profile.eyebrow,
      role: legacyRole || !role ? DEFAULT_CONTENT.profile.role : profile.role,
      portrait: legacyPortrait || !portrait ? DEFAULT_CONTENT.profile.portrait : profile.portrait,
    },
  };
}
