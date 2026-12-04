/* Single source for projects, experience and owner details (DESIGN.md §5).
   Paths are relative to the site root; site.js adds the prefix for nested pages. */
window.SITE = {
  owner: {
    name: 'Mohammad Shafiq Firdaus',
    email: 'mshafiqqsukri@gmail.com',
    phone: '+60 13-269 6757',
    tel: '+60132696757',
    github: 'https://github.com/Shafiqqsukri',
    githubLabel: 'github.com/Shafiqqsukri',
    location: 'Malacca, Malaysia (GMT+8)',
    available: 'October 2027',
    resume: 'public/resume/Resume_Shafiq_Firdaus.pdf',
  },

  categories: [
    { id: 'mobile', label: 'Mobile apps', chip: 'Mobile' },
    { id: 'fullstack', label: 'Full-stack', chip: 'Full-stack' },
    { id: 'web', label: 'Websites', chip: 'Websites' },
    { id: 'ai', label: 'AI & LLMs', chip: 'AI & LLMs' },
    { id: 'tools', label: 'Tools & pipelines', chip: 'Tools & pipelines' },
    { id: 'testing', label: 'Testing & QA', chip: 'Testing' },
  ],

  // Only finished projects. CampusBite, KLSE Signal Bot and Mazri Jaya are intentionally excluded.
  projects: [
    { slug: 'careconnect', name: 'CareConnect', cats: ['mobile'], top: true, tone: 'ink',
      image: 'public/images/work/careconnect-wide.webp', imageTall: 'public/images/work/careconnect-tall.webp', imageAlt: 'CareConnect senior home screen with link code card, care team and SOS button',
      type: 'Mobile app', context: 'Coursework',
      desc: 'Role-based healthcare app for seniors, families and nurses, with SOS, health monitoring, medication management and chat.',
      stack: ['Flutter', 'Firebase Auth', 'Firestore'] },
    { slug: 'masakgram', name: 'MasakGram', cats: ['fullstack', 'ai'], top: true, spotlight: true, tone: 'ink',
      type: 'Full-stack · AI', context: 'Research project',
      desc: 'Extracts ingredients from Malay cooking-reel transcripts and compares five local LLMs against 776 hand-labelled ingredients.',
      stack: ['Spring Boot', 'React', 'MySQL', 'Ollama', 'LangChain4j'] },
    { slug: 'explore-anak2u', name: 'Explore Anak2U', cats: ['web'], top: true, tone: 'ink',
      shot: 'public/images/work/anak2u.png', shotAlt: 'Explore Anak2U home page: find trusted tadika and taska in Malaysia',
      type: 'Website · Industry', context: 'Anak2U Sdn Bhd',
      desc: 'A website that helps Malaysian parents find trusted kindergartens (tadika) and nurseries (taska), built for Anak2U.',
      stack: ['React', 'Tailwind CSS', 'Flowbite'] },
    { slug: 'allergen-predictor', name: 'Food Allergen Predictor', cats: ['mobile', 'ai'], top: true, tone: 'ink',
      image: 'public/images/work/allergen-wide.webp', imageTall: 'public/images/work/allergen-tall.webp', imageAlt: 'Food Allergen Predictor model picker and dataset list on Android',
      type: 'Android app · AI', context: 'Research project',
      desc: 'Android app benchmarking seven on-device LLMs for allergen detection, with accuracy, precision, recall and F1 export.',
      stack: ['Android', 'C++ JNI', 'llama.cpp', 'Room'] },
    { slug: 'batchtranscriber', name: 'BatchTranscriber', cats: ['tools', 'ai'], top: true, tone: 'ink',
      type: 'CLI tool', context: 'Personal tool',
      desc: 'Parallel Instagram-reel download and transcription pipeline with a 4-thread executor.',
      stack: ['Java', 'yt-dlp', 'ffmpeg', 'faster-whisper'] },
    { slug: 'api-testing', name: 'API & Performance Testing', cats: ['testing'], tone: 'ink',
      type: 'Testing', context: 'Coursework',
      desc: 'API and load testing of a Mattermost server, plus white-box and static analysis.',
      stack: ['Postman', 'JMeter', 'SonarQube', 'Coverage.py'] },
  ],

  experiences: [
    {
      id: 'anak2u',
      company: 'Anak2U Sdn. Bhd.',
      role: 'Software Developer (Industry Projects)',
      intro: 'Anak2U is a school management system for Malaysian preschools and nurseries, covering attendance, daily reports, invoices and parent communication.',
      short: 'A school management system for Malaysian preschools and nurseries.',
      image: 'public/images/work/anak2u.png',
      imageAlt: 'Anak2U school management system website',
      contributions: [
        { name: 'Daily Lesson Plan (RPH) module', description: 'Built a module that lets teachers create and manage daily lesson plans.', stack: ['Laravel', 'React', 'TypeScript'] },
        { name: 'Indonesian localisation', description: 'Fixed and improved Bahasa Indonesia translations across the web and mobile apps.', stack: ['Angular', 'React Native', 'TypeScript'] },
        { name: 'PCB tax calculator', description: 'Implemented a monthly tax deduction (PCB) calculator based on LHDN tax brackets.', stack: ['JavaScript', 'jQuery'] },
        { name: 'Explore Anak2U website', description: 'Built the front end of the public Explore Anak2U site.', stack: ['React', 'Tailwind CSS', 'Flowbite'] },
        { name: 'AI Academy platform', description: "Currently developing features for Anak2U's AI Academy platform. Details to be shared upon release.", stack: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL'], ongoing: true },
      ],
      tech: ['TypeScript', 'React', 'Next.js', 'React Native', 'Angular', 'Laravel', 'Prisma', 'PostgreSQL', 'Tailwind CSS'],
    },
  ],
};

window.SITE.href = (p) => (p.slug === 'explore-anak2u' ? 'work.html#experience' : `work.html#${p.slug}`);
window.SITE.label = (id) => (window.SITE.categories.find((c) => c.id === id) || {}).label || id;
