// Edit this file to update the portfolio, highlight reel and on-screen résumé.
export type Palette = { from: string; via: string; to: string; accent: string };
const crimson: Palette = { from: '#24060b', via: '#80152b', to: '#09070a', accent: '#ff4960' };
const amber: Palette = { from: '#301308', via: '#81431a', to: '#0a0806', accent: '#ffc572' };
const ocean: Palette = { from: '#031731', via: '#125e92', to: '#020911', accent: '#66dcff' };
const violet: Palette = { from: '#100728', via: '#562a91', to: '#07060c', accent: '#c7a1ff' };
const jade: Palette = { from: '#03150f', via: '#0d6047', to: '#050a08', accent: '#60efba' };

export const profile = {
  fullName: 'Gowtham P',
  displayName: 'Gowtham P',
  firstName: 'GOWTHAM',
  seriesTag: 'THE SERIES',
  originalLabel: 'A GOWTHAM P ORIGINAL',
  role: 'Software Developer',
  tagline: ['Software Development', 'Machine Learning'],
  intro:
    'I’m Gowtham P, a final-year IT student. I’ve built a file-sharing app, an essential oil store and a salary prediction tool.',
  about:
    'I like starting with one question a user might ask. If I change the bottle size, what will I pay? If I send a file, how do I know it’s going to the right device?',
  location: 'Tamil Nadu, India',
  email: 'gowthamprakash40@gmail.com',
  links: { linkedin: 'https://www.linkedin.com/in/gowtham-gowthamm/', github: 'https://github.com/gowtham-codegp' },
  resumePdf: '/assets/Gowtham-P-Resume.pdf',
  portrait: {
    src: '/assets/portrait-720.webp',
    srcSet: '/assets/portrait-420.webp 420w, /assets/portrait-720.webp 720w, /assets/portrait-1100.webp 1100w',
    alt: 'Portrait of Gowtham P',
  },
  interests: ['Responsive interfaces', 'Machine learning', 'Java', 'SQL'],
  goal: 'I’m looking for an entry-level role in software development or AI/ML engineering.',
};
export const education = [
  {
    school: 'Erode Sengunthar Engineering College',
    degree: 'B.Tech in Information Technology',
    period: 'Expected 2027',
    score: 'CGPA 7.5',
  },
  { school: 'Saratha Higher Secondary School', degree: 'Higher Secondary Education', period: '2023', score: '72%' },
];

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: { value: string; label: string }[];
  github?: string;
  palette: Palette;
  motif: 'transfer' | 'oil' | 'model';
};
export const projects: Project[] = [
  {
    id: 'driftdrop',
    title: 'DriftDrop',
    year: 'Final year',
    genre: 'File sharing',
    logline: 'Send a file from a laptop to a phone or another laptop. Check the code on both screens before sending.',
    stack: ['JavaScript', 'Node.js', 'Cloudflare Tunnel'],
    build: [
      'I built DriftDrop as my final-year project. The sender picks a file and opens a room. The recipient joins from a second device using the room code.',
      'I added a confirmation step so both people can compare the six digits on their screens. The recipient then accepts the file and saves it.',
      'For phone testing, I used a temporary tunnel and a QR code so I could open the laptop’s local app on a second device.',
    ],
    features: ['Room-based pairing', 'Confirmation on both devices', 'Recipient-controlled downloads'],
    metrics: [
      { value: '2', label: 'devices per session' },
      { value: '6', label: 'digits to compare' },
      { value: 'QR', label: 'link for phone testing' },
    ],
    palette: ocean,
    motif: 'transfer',
  },
  {
    id: 'essencemarket',
    title: 'EssenceMarket',
    year: 'Web app',
    genre: 'E-commerce demo',
    logline: 'Compare essential oils, pick a bottle size and see the exact total before adding anything to the cart.',
    stack: ['JavaScript', 'Tailwind CSS', 'Chart.js', 'localStorage'],
    build: [
      'I built a searchable catalogue of ten oils with filters and sorting. Changing the size, quantity or extras recalculates the price on the product page.',
      'I used localStorage to keep the cart and wishlist across pages. The checkout is a simulation. An admin view lets users arrange dashboard widgets and review orders.',
      'I also worked on a separate Express and MongoDB API for profiles, addresses and wishlists. The browser demo runs on its own.',
    ],
    features: ['Price updates as you shop', 'Saved cart and wishlist', 'Simulated checkout', 'Configurable dashboard'],
    metrics: [
      { value: '10', label: 'oils in the catalogue' },
      { value: '3', label: 'bottle sizes in the demo' },
      { value: '₹350', label: '10 ml of lemon oil' },
    ],
    palette: amber,
    motif: 'oil',
  },
  {
    id: 'salary',
    title: 'Salary Prediction',
    year: 'Aug 2026',
    genre: 'Machine learning',
    logline: 'Get a salary estimate from a Python model through a React interface, without opening a notebook.',
    stack: ['Python', 'scikit-learn', 'FastAPI', 'React', 'Joblib'],
    build: [
      'I prepared the data with Pandas and NumPy, then trained and evaluated linear regression, random forest and gradient boosting regressors in scikit-learn.',
      'I saved the trained model with Joblib and exposed it through a FastAPI endpoint. The React app sends a request to the endpoint and displays the returned estimate.',
    ],
    features: ['Data preprocessing', 'Regression model evaluation', 'Model serialization', 'Prediction through a REST API'],
    metrics: [
      { value: '3', label: 'regressors evaluated' },
      { value: 'API', label: 'React to Python' },
      { value: 'Joblib', label: 'saved model' },
    ],
    palette: violet,
    motif: 'model',
  },
];

export const certifications = [
  { issuer: 'Parakh', name: 'Machine Learning' },
  { issuer: 'Infosys Springboard', name: 'Frontend Web Development' },
  { issuer: 'Anthropic', name: 'AI Fluency: Framework and Foundations' },
];
export const languages = ['Tamil · Native', 'English · Professional working proficiency'];
export type Skill = { name: string; mono: string; note?: string };
export const skillEvidence: Record<string, string[]> = {};
function category(id: string, title: string, subtitle: string, entries: [string, string, string][]) {
  return {
    id,
    title,
    subtitle,
    skills: entries.map(([name, mono, hint]) => {
      skillEvidence[name] = [hint];
      return { name, mono };
    }),
  };
}
export const skillCategories = [
  category('languages', 'Programming', 'Languages I work with', [
    ['Java', 'Jv', 'Programming fundamentals and problem solving'],
    ['Python', 'Py', 'Salary Prediction · training and inference'],
    ['JavaScript', 'JS', 'EssenceMarket · dynamic pricing and cart logic'],
    ['SQL', 'SQL', 'Relational database queries and coursework'],
  ]),
  category('frontend', 'Frontend', 'Building for different screens', [
    ['React', 'Re', 'Salary Prediction · prediction interface'],
    ['HTML5', 'H5', 'EssenceMarket · catalogue and product pages'],
    ['CSS3', 'C3', 'Expense Tracker · responsive layout'],
    ['Tailwind CSS', 'Tw', 'EssenceMarket · storefront styles'],
    ['Vite', 'Vi', 'Salary Prediction · development and builds'],
    ['React Router', 'Rr', 'Client-side navigation fundamentals'],
  ]),
  category('ml', 'Machine learning', 'Preparing data and evaluating models', [
    ['Pandas', 'Pd', 'Salary Prediction · data preparation'],
    ['NumPy', 'Np', 'Salary Prediction · numerical processing'],
    ['scikit-learn', 'Sk', 'Compared three regression models'],
    ['Joblib', 'Jb', 'Saved the model for the API'],
    ['Regression', 'Rg', 'Estimating a continuous salary value'],
    ['Classification', 'Cl', 'Supervised learning fundamentals'],
  ]),
  category('backend', 'APIs & data', 'Connecting the interface to data', [
    ['FastAPI', 'Fa', 'Salary Prediction · Python endpoint'],
    ['REST APIs', 'Api', 'Request and response between React and FastAPI'],
    ['Node.js', 'No', 'DriftDrop · local server'],
    ['Express', 'Ex', 'EssenceMarket · separate API project'],
    ['MongoDB', 'Mo', 'EssenceMarket · profile and wishlist API'],
    ['localStorage', 'Ls', 'Saved carts and wishlists in the browser'],
  ]),
  category('tools', 'Tools', 'Development and debugging', [
    ['Git', 'Gt', 'Project version control'],
    ['GitHub', 'Gh', 'Source repositories'],
    ['VS Code', 'VS', 'Editing and debugging web projects'],
    ['Jupyter', 'Ju', 'Python notebooks for model experiments'],
    ['Google Colab', 'Co', 'Cloud notebooks for machine learning'],
  ]),
];

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};
export type Season = { number: number; title: string; period: string; synopsis: string; episodes: Episode[] };
export const seasons: Season[] = [
  {
    number: 1,
    title: 'Foundations',
    period: '2023 – 2027',
    synopsis: 'How I got into information technology.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'School years',
        description: 'I finished higher secondary school at Saratha Higher Secondary School with 72%.',
        tags: ['Higher secondary'],
        runtime: '2023',
        palette: amber,
      },
      {
        code: 'S01 E02',
        title: 'Studying IT',
        description: 'At Erode Sengunthar Engineering College, I’ve focused on Java, databases and web development.',
        tags: ['B.Tech IT', 'CGPA 7.5'],
        runtime: 'Expected 2027',
        palette: crimson,
      },
    ],
  },
  {
    number: 2,
    title: 'First builds',
    period: '2025 – 2026',
    synopsis: 'From tracking daily expenses to serving predictions through an API.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'Expense Tracker',
        description: 'My responsive tracker groups daily expenses by category and turns the entries into visual reports.',
        tags: ['HTML', 'CSS', 'JavaScript'],
        runtime: 'Nov 2025',
        palette: jade,
      },
      {
        code: 'S02 E02',
        title: 'Salary Prediction',
        description: 'I connected a React form to a Python model so a user could request an estimate from a browser.',
        tags: ['Python', 'React', 'FastAPI'],
        runtime: 'Aug 2026',
        palette: violet,
      },
    ],
  },
  {
    number: 3,
    title: 'Product decisions',
    period: 'Selected work',
    synopsis: 'Two details that changed how I think about building an interface.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'A clear price',
        description: 'When someone changes bottle size in EssenceMarket, the unit price and order total update together.',
        tags: ['JavaScript', 'UI design'],
        runtime: 'EssenceMarket',
        palette: amber,
      },
      {
        code: 'S03 E02',
        title: 'The right device',
        description: 'In DriftDrop, both people see a code they can compare before transferring a file.',
        tags: ['File sharing', 'Pairing'],
        runtime: 'Final-year project',
        palette: ocean,
      },
    ],
  },
  {
    number: 4,
    title: 'Next steps',
    period: 'Class of 2027',
    synopsis: 'What I want to work on after graduation.',
    episodes: [
      {
        code: 'S04 E01',
        title: 'Joining a team',
        description: profile.goal + ' I’d like to work on features that connect an interface, an API and real data.',
        tags: ['Software development', 'AI/ML'],
        runtime: 'Next chapter',
        palette: crimson,
      },
    ],
  },
];
export const topPicks = [
  ...projects.map((p) => ({ label: 'Project', title: p.title, detail: p.genre, palette: p.palette })),
  { label: 'First build', title: 'Expense Tracker', detail: 'Daily spending by category', palette: jade },
  { label: 'Language', title: 'Python', detail: 'Data preparation and model training', palette: ocean },
  { label: 'Frontend', title: 'React', detail: 'Interfaces for model predictions', palette: violet },
  { label: 'API', title: 'FastAPI', detail: 'Serving a saved Python model', palette: crimson },
  { label: 'Browser', title: 'Local storage', detail: 'Saving a cart across visits', palette: amber },
  { label: 'Programming', title: 'Java', detail: 'Problem solving and core programming', palette: jade },
  { label: 'Study', title: 'B.Tech IT', detail: 'Erode Sengunthar Engineering College', palette: ocean },
];
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };
export const introSlides: IntroSlide[] = [
  {
    kicker: 'The lead',
    title: profile.displayName,
    lines: ['Final-year IT student at Erode Sengunthar Engineering College', 'Class of 2027 · Tamil Nadu, India'],
    chips: profile.interests,
  },
  ...projects.map((p) => ({ kicker: p.genre, title: p.title, lines: [p.logline], chips: p.stack })),
  { kicker: 'Learning', title: 'Certifications', lines: certifications.map((c) => c.name + ' · ' + c.issuer) },
  { kicker: 'Next chapter', title: 'Let’s talk', lines: [profile.goal, profile.email] },
];

export type ProfileId = 'gowtham' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'gowtham',
    name: 'Gowtham',
    blurb: 'The full series, in order',
    color: '#e5132b',
    order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Résumé and credentials first',
    color: '#4cc9ff',
    order: ['story', 'moments', 'skills', 'originals', 'about', 'journey', 'picks'],
  },
  {
    id: 'developer',
    name: 'Developer',
    blurb: 'Projects and skills first',
    color: '#46e3a8',
    order: ['originals', 'skills', 'journey', 'moments', 'about', 'picks', 'story'],
  },
  {
    id: 'creative',
    name: 'Creative',
    blurb: 'The story arc & highlights first',
    color: '#ffb547',
    order: ['journey', 'picks', 'originals', 'moments', 'about', 'skills', 'story'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'Education & interests', palette: violet },
  journey: {
    nav: 'Journey',
    card: 'My Journey',
    meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`,
    palette: amber,
  },
  originals: { nav: 'Originals', card: 'My Projects', meta: `${projects.length} featured projects`, palette: crimson },
  picks: { nav: 'Top Picks', card: 'Top Picks', meta: 'Projects & tools', palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  moments: { nav: 'Certificates', card: 'Certifications', meta: `${certifications.length} credentials`, palette: crimson },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Resume • View & download', palette: violet },
};
