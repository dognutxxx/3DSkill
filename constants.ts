
import { Skill } from './types';

export const GLOBE_RADIUS = 2;

// Original hand-picked skills - SCALED UP COORDINATES by ~1.8x to ~2.0x
const BASE_SKILLS: Skill[] = [
  // --- FRONTEND ---
  {
    id: '1',
    name: 'React',
    level: 'Expert',
    description: 'Library หลักสำหรับการสร้าง UI เน้น Component-based และ Virtual DOM',
    position: [0, 0, 0],
    color: '#61dafb',
    abbr: 'RC',
    category: 'Frontend',
    exp: '5 Years'
  },
  {
    id: '2',
    name: 'Next.js',
    level: 'Expert',
    description: 'React Framework สำหรับ Production รองรับ SSR, SSG และ API Routes',
    position: [-3.0, 2.4, 1.0], // Expanded
    color: '#ffffff',
    abbr: 'NX',
    category: 'Frontend',
    exp: '4 Years'
  },
  {
    id: '3',
    name: 'TypeScript',
    level: 'Advanced',
    description: 'JavaScript with syntax for types.',
    position: [-5.0, 1.0, 2.0], // Expanded
    color: '#3178c6',
    abbr: 'TS',
    category: 'Language',
    exp: '4 Years'
  },
  {
    id: '4',
    name: 'Tailwind CSS',
    level: 'Expert',
    description: 'Utility-first CSS framework for rapid UI development.',
    position: [-2.0, -3.0, 3.0], // Expanded
    color: '#38bdf8',
    abbr: 'TW',
    category: 'Frontend',
    exp: '3 Years'
  },
  {
    id: '5',
    name: 'Vue.js',
    level: 'Intermediate',
    description: 'Progressive JavaScript Framework.',
    position: [-7.0, 4.0, -2.0], // Expanded
    color: '#42b883',
    abbr: 'VU',
    category: 'Frontend',
    exp: '2 Years'
  },
  {
    id: '6',
    name: 'Svelte',
    level: 'Beginner',
    description: 'Cybernetically enhanced web apps.',
    position: [-8.0, -2.0, 0], // Expanded
    color: '#ff3e00',
    abbr: 'SV',
    category: 'Frontend',
    exp: '1 Year'
  },
  {
    id: '7',
    name: 'Three.js',
    level: 'Intermediate',
    description: 'JavaScript 3D Library.',
    position: [-4.0, -5.0, 1.0], // Expanded
    color: '#ffffff',
    abbr: '3D',
    category: 'Creative',
    exp: '2 Years'
  },
  {
    id: '8',
    name: 'Framer Motion',
    level: 'Advanced',
    description: 'Production-ready animation library for React.',
    position: [-1.0, 5.0, 2.0], // Expanded
    color: '#ec4899',
    abbr: 'FM',
    category: 'Creative',
    exp: '3 Years'
  },
  {
    id: '9',
    name: 'Redux',
    level: 'Advanced',
    description: 'State container for JS apps.',
    position: [-6.0, 2.0, 3.0], // Expanded
    color: '#764abc',
    abbr: 'RD',
    category: 'Frontend',
    exp: '4 Years'
  },
  {
    id: '10',
    name: 'HTML5',
    level: 'Expert',
    description: 'Hypertext Markup Language.',
    position: [-9.0, 0, 0], // Expanded
    color: '#e34f26',
    abbr: 'H5',
    category: 'Frontend',
    exp: '6 Years'
  },

  // --- BACKEND & DB ---
  {
    id: '11',
    name: 'Node.js',
    level: 'Intermediate',
    description: 'JavaScript runtime built on Chrome V8 engine.',
    position: [5.0, -1.0, 2.0], // Expanded
    color: '#6cc24a',
    abbr: 'ND',
    category: 'Backend',
    exp: '3 Years'
  },
  {
    id: '12',
    name: 'PostgreSQL',
    level: 'Advanced',
    description: 'Open source relational database.',
    position: [6.0, 3.0, 1.0], // Expanded
    color: '#336791',
    abbr: 'PG',
    category: 'Database',
    exp: '3 Years'
  },
  {
    id: '13',
    name: 'MongoDB',
    level: 'Intermediate',
    description: 'NoSQL Database.',
    position: [3.0, -4.0, 3.0], // Expanded
    color: '#47a248',
    abbr: 'MG',
    category: 'Database',
    exp: '2 Years'
  },
  {
    id: '14',
    name: 'GraphQL',
    level: 'Intermediate',
    description: 'Query language for APIs.',
    position: [4.0, 5.0, -1.0], // Expanded
    color: '#e10098',
    abbr: 'QL',
    category: 'Backend',
    exp: '2 Years'
  },
  {
    id: '15',
    name: 'Go (Golang)',
    level: 'Beginner',
    description: 'Build simple, secure, scalable systems.',
    position: [8.0, 1.0, 0], // Expanded
    color: '#00add8',
    abbr: 'GO',
    category: 'Language',
    exp: '1 Year'
  },
  {
    id: '16',
    name: 'Python',
    level: 'Advanced',
    description: 'Programming language for AI/Data.',
    position: [3.0, 4.0, 1.0], // Expanded
    color: '#ffd343',
    abbr: 'PY',
    category: 'Data Science',
    exp: '4 Years'
  },
  {
    id: '17',
    name: 'Redis',
    level: 'Intermediate',
    description: 'In-memory data structure store.',
    position: [7.0, -3.0, -1.0], // Expanded
    color: '#dc382d',
    abbr: 'RE',
    category: 'Database',
    exp: '2 Years'
  },
  {
    id: '18',
    name: 'Prisma',
    level: 'Advanced',
    description: 'Next-generation Node.js and TypeScript ORM.',
    position: [4.0, 1.6, 4.0], // Expanded
    color: '#0c344b',
    abbr: 'PR',
    category: 'Backend',
    exp: '3 Years'
  },
  {
    id: '19',
    name: 'NestJS',
    level: 'Intermediate',
    description: 'Framework for building efficient Node.js apps.',
    position: [9.0, -1.0, 2.0], // Expanded
    color: '#e0234e',
    abbr: 'NS',
    category: 'Backend',
    exp: '2 Years'
  },

  // --- DEVOPS & TOOLS ---
  {
    id: '20',
    name: 'Docker',
    level: 'Intermediate',
    description: 'OS-level virtualization to deliver software in packages.',
    position: [0, 7.0, -2.0], // Expanded
    color: '#2496ed',
    abbr: 'DK',
    category: 'DevOps',
    exp: '2 Years'
  },
  {
    id: '21',
    name: 'Kubernetes',
    level: 'Beginner',
    description: 'Container orchestration system.',
    position: [2.0, 8.0, -3.0], // Expanded
    color: '#326ce5',
    abbr: 'K8',
    category: 'DevOps',
    exp: '1 Year'
  },
  {
    id: '22',
    name: 'AWS',
    level: 'Intermediate',
    description: 'Cloud computing services.',
    position: [-2.0, 7.0, -2.0], // Expanded
    color: '#ff9900',
    abbr: 'AW',
    category: 'DevOps',
    exp: '2 Years'
  },
  {
    id: '23',
    name: 'Git',
    level: 'Expert',
    description: 'Version control system.',
    position: [0, -7.0, 0], // Expanded
    color: '#f05032',
    abbr: 'GT',
    category: 'Tools',
    exp: '5 Years'
  },
  {
    id: '24',
    name: 'Figma',
    level: 'Advanced',
    description: 'Interface design tool.',
    position: [-4.0, -7.0, 2.0], // Expanded
    color: '#f24e1e',
    abbr: 'FG',
    category: 'Design',
    exp: '3 Years'
  },
  {
    id: '25',
    name: 'Linux',
    level: 'Intermediate',
    description: 'Open source operating system.',
    position: [4.0, -7.0, 0], // Expanded
    color: '#fcc624',
    abbr: 'LX',
    category: 'OS',
    exp: '3 Years'
  },
  {
    id: '26',
    name: 'Rust',
    level: 'Beginner',
    description: 'Language empowering everyone to build reliable software.',
    position: [10.0, 4.0, -4.0], // Expanded
    color: '#dea584',
    abbr: 'RU',
    category: 'Language',
    exp: '<1 Year'
  },
  {
    id: '27',
    name: 'Supabase',
    level: 'Intermediate',
    description: 'Open source Firebase alternative.',
    position: [7.0, 6.0, 2.0], // Expanded
    color: '#3ecf8e',
    abbr: 'SB',
    category: 'Backend',
    exp: '2 Years'
  },
  {
    id: '28',
    name: 'Vite',
    level: 'Expert',
    description: 'Next generation frontend tooling.',
    position: [-9.0, 3.0, -2.0], // Expanded
    color: '#646cff',
    abbr: 'VT',
    category: 'Tools',
    exp: '3 Years'
  },
  {
    id: '29',
    name: 'Jest',
    level: 'Intermediate',
    description: 'Delightful JavaScript Testing.',
    position: [-7.0, -4.0, 4.0], // Expanded
    color: '#c21325',
    abbr: 'JE',
    category: 'Testing',
    exp: '3 Years'
  },
  {
    id: '30',
    name: 'OpenAI API',
    level: 'Advanced',
    description: 'Integrating LLMs into applications.',
    position: [0, 10.0, 0], // Expanded
    color: '#10a37f',
    abbr: 'AI',
    category: 'AI',
    exp: '2 Years'
  }
];

// Additional 100+ Skills to fill the cloud
const EXTRA_TECHS = [
  // Existing
  { n: 'Angular', c: 'Frontend', color: '#dd0031', a: 'NG' },
  { n: 'Java', c: 'Backend', color: '#5382a1', a: 'JV' },
  { n: 'C++', c: 'Language', color: '#00599c', a: 'C++' },
  { n: 'C#', c: 'Backend', color: '#239120', a: 'C#' },
  { n: 'PHP', c: 'Backend', color: '#777bb4', a: 'PHP' },
  { n: 'Ruby', c: 'Backend', color: '#cc342d', a: 'RB' },
  { n: 'Swift', c: 'Mobile', color: '#f05138', a: 'SW' },
  { n: 'Kotlin', c: 'Mobile', color: '#7f52ff', a: 'KT' },
  { n: 'Dart', c: 'Mobile', color: '#0175c2', a: 'DT' },
  { n: 'Flutter', c: 'Mobile', color: '#02569b', a: 'FL' },
  { n: 'Android', c: 'Mobile', color: '#3ddc84', a: 'AND' },
  { n: 'iOS', c: 'Mobile', color: '#000000', a: 'iOS' },
  { n: 'Azure', c: 'DevOps', color: '#0078d4', a: 'AZ' },
  { n: 'GCP', c: 'DevOps', color: '#4285f4', a: 'GCP' },
  { n: 'Firebase', c: 'Backend', color: '#ffca28', a: 'FB' },
  { n: 'Terraform', c: 'DevOps', color: '#623ce4', a: 'TF' },
  { n: 'Ansible', c: 'DevOps', color: '#ee0000', a: 'ANS' },
  { n: 'Jenkins', c: 'DevOps', color: '#d24939', a: 'JK' },
  { n: 'GitLab', c: 'DevOps', color: '#fc6d26', a: 'GL' },
  { n: 'Spring', c: 'Backend', color: '#6db33f', a: 'SP' },
  { n: 'Django', c: 'Backend', color: '#092e20', a: 'DJ' },
  { n: 'Flask', c: 'Backend', color: '#000000', a: 'FK' },
  { n: 'Laravel', c: 'Backend', color: '#ff2d20', a: 'LR' },
  { n: 'Symfony', c: 'Backend', color: '#000000', a: 'SF' },
  { n: 'Rails', c: 'Backend', color: '#cc0000', a: 'RL' },
  { n: 'jQuery', c: 'Frontend', color: '#0769ad', a: 'JQ' },
  { n: 'Bootstrap', c: 'Frontend', color: '#7952b3', a: 'BS' },
  { n: 'Sass', c: 'Frontend', color: '#cc6699', a: 'SS' },
  { n: 'Less', c: 'Frontend', color: '#1d365d', a: 'LS' },
  { n: 'Webpack', c: 'Tools', color: '#8dd6f9', a: 'WP' },
  { n: 'Babel', c: 'Tools', color: '#f9dc3e', a: 'BB' },
  { n: 'Nginx', c: 'DevOps', color: '#009639', a: 'NGX' },
  { n: 'Apache', c: 'DevOps', color: '#d22128', a: 'APC' },
  // Removed GraphQL here (duplicate of BASE_SKILLS)
  { n: 'Apollo', c: 'Tools', color: '#311c87', a: 'AP' },
  { n: 'Oracle', c: 'Database', color: '#f80000', a: 'OR' },
  { n: 'MySQL', c: 'Database', color: '#4479a1', a: 'SQL' },
  { n: 'SQLite', c: 'Database', color: '#003b57', a: 'LIT' },
  { n: 'Cassandra', c: 'Database', color: '#1287b1', a: 'CAS' },
  { n: 'DynamoDB', c: 'Database', color: '#4053d6', a: 'DDB' },
  { n: 'Elastic', c: 'Database', color: '#005571', a: 'ES' },
  { n: 'Kafka', c: 'Data Science', color: '#231f20', a: 'KF' },
  { n: 'RabbitMQ', c: 'Data Science', color: '#ff6600', a: 'RMQ' },
  { n: 'Pandas', c: 'Data Science', color: '#150458', a: 'PD' },
  { n: 'NumPy', c: 'Data Science', color: '#013243', a: 'NP' },
  { n: 'Scikit', c: 'Data Science', color: '#f7931e', a: 'SK' },
  { n: 'TensorFlow', c: 'AI', color: '#ff6f00', a: 'TF' },
  { n: 'PyTorch', c: 'AI', color: '#ee4c2c', a: 'PT' },
  { n: 'Keras', c: 'AI', color: '#d00000', a: 'KR' },
  { n: 'OpenCV', c: 'AI', color: '#5c3ee8', a: 'CV' },
  { n: 'Unity', c: 'Creative', color: '#000000', a: 'UNT' },
  { n: 'Unreal', c: 'Creative', color: '#0e1128', a: 'UE' },
  { n: 'Blender', c: 'Creative', color: '#e87d0d', a: 'BL' },
  { n: 'Maya', c: 'Creative', color: '#0696d7', a: 'MY' },
  { n: 'Arduino', c: 'Hardware', color: '#00979d', a: 'ARD' },
  { n: 'Raspberry', c: 'Hardware', color: '#c51a4a', a: 'RPi' },
  // Removed Linux here (duplicate of BASE_SKILLS)
  { n: 'Ubuntu', c: 'OS', color: '#e95420', a: 'UB' },
  { n: 'CentOS', c: 'OS', color: '#262577', a: 'CNT' },
  { n: 'Arch', c: 'OS', color: '#1793d1', a: 'ARC' },
  { n: 'Debian', c: 'OS', color: '#a80030', a: 'DEB' },
  { n: 'Fedora', c: 'OS', color: '#294172', a: 'FED' },
  { n: 'Windows', c: 'OS', color: '#0078d6', a: 'WIN' },
  { n: 'MacOS', c: 'OS', color: '#000000', a: 'MAC' },
  { n: 'Vim', c: 'Tools', color: '#019733', a: 'VIM' },
  { n: 'Emacs', c: 'Tools', color: '#7f5ab6', a: 'EM' },
  { n: 'VS Code', c: 'Tools', color: '#007acc', a: 'VSC' },
  { n: 'IntelliJ', c: 'Tools', color: '#000000', a: 'IJ' },
  { n: 'Postman', c: 'Tools', color: '#ff6c37', a: 'PM' },
  { n: 'Insomnia', c: 'Tools', color: '#5849be', a: 'INS' },
  { n: 'Swagger', c: 'Tools', color: '#85ea2d', a: 'SWG' },
  { n: 'Jira', c: 'Tools', color: '#0052cc', a: 'JR' },
  { n: 'Trello', c: 'Tools', color: '#0079bf', a: 'TR' },
  { n: 'Slack', c: 'Tools', color: '#4a154b', a: 'SLK' },
  { n: 'Discord', c: 'Tools', color: '#5865f2', a: 'DIS' },
  { n: 'Notion', c: 'Tools', color: '#000000', a: 'NOT' },
  { n: 'Framer', c: 'Design', color: '#0055ff', a: 'FR' },
  { n: 'Sketch', c: 'Design', color: '#f7b500', a: 'SKT' },
  { n: 'InVision', c: 'Design', color: '#ff3366', a: 'INV' },
  { n: 'Zeplin', c: 'Design', color: '#fbad26', a: 'ZEP' },
  { n: 'Adobe XD', c: 'Design', color: '#ff26be', a: 'XD' },
  { n: 'Photoshop', c: 'Design', color: '#31a8ff', a: 'PS' },
  { n: 'Illustrator', c: 'Design', color: '#ff9a00', a: 'AI' },
  { n: 'After Effects', c: 'Design', color: '#9999ff', a: 'AE' },
  { n: 'Premiere', c: 'Design', color: '#9999ff', a: 'PR' },
  { n: 'Solidity', c: 'Web3', color: '#363636', a: 'SOL' },
  { n: 'Web3.js', c: 'Web3', color: '#f16822', a: 'W3' },
  { n: 'Ethers.js', c: 'Web3', color: '#2535a0', a: 'ETH' },
  { n: 'Hardhat', c: 'Web3', color: '#fff100', a: 'HH' },
  { n: 'Truffle', c: 'Web3', color: '#5e464d', a: 'TRF' },
  { n: 'IPFS', c: 'Web3', color: '#65c2cb', a: 'IPFS' },
  // Removed Rust here (duplicate of BASE_SKILLS)
  { n: 'Elixir', c: 'Language', color: '#4e2a8e', a: 'EX' },
  { n: 'Haskell', c: 'Language', color: '#5e5086', a: 'HS' },
  { n: 'Clojure', c: 'Language', color: '#5881d8', a: 'CLJ' },
  { n: 'Scala', c: 'Language', color: '#dc322f', a: 'SC' },
  { n: 'Perl', c: 'Language', color: '#39457e', a: 'PL' },
  { n: 'Lua', c: 'Language', color: '#000080', a: 'LUA' },
  { n: 'R', c: 'Data Science', color: '#276dc3', a: 'R' },
  { n: 'Julia', c: 'Data Science', color: '#9558b2', a: 'JL' },
  { n: 'Matlab', c: 'Data Science', color: '#e16737', a: 'MAT' },
  { n: 'Bash', c: 'Tools', color: '#4eaa25', a: 'SH' },
  { n: 'Shell', c: 'Tools', color: '#89e051', a: 'ZSH' },
  { n: 'PowerShell', c: 'Tools', color: '#012456', a: 'PSH' },
  { n: 'SolidJS', c: 'Frontend', color: '#2c4f7c', a: 'SLD' },
  { n: 'Qwik', c: 'Frontend', color: '#18b6f6', a: 'QW' },
  { n: 'Astro', c: 'Frontend', color: '#ff5d01', a: 'AST' },
  { n: 'Remix', c: 'Frontend', color: '#000000', a: 'RMX' },
  { n: 'Gatsby', c: 'Frontend', color: '#663399', a: 'GTB' },
  { n: 'Nuxt', c: 'Frontend', color: '#00c58e', a: 'NUX' },
  { n: 'Bulma', c: 'Frontend', color: '#00d1b2', a: 'BUL' },
  { n: 'Material UI', c: 'Frontend', color: '#0081cb', a: 'MUI' },
  { n: 'Chakra', c: 'Frontend', color: '#319795', a: 'CHK' },
  { n: 'Ant Design', c: 'Frontend', color: '#0170fe', a: 'ANT' },
  
  // New Data Science Additions
  { n: 'Jupyter', c: 'Data Science', color: '#F37626', a: 'JUP' },
  { n: 'Spark', c: 'Data Science', color: '#E25A1C', a: 'SPK' },
  { n: 'Hadoop', c: 'Data Science', color: '#66CCFF', a: 'HDP' },
  { n: 'Tableau', c: 'Data Science', color: '#E97627', a: 'TBL' },
  { n: 'Power BI', c: 'Data Science', color: '#F2C811', a: 'PBI' },
  { n: 'Airflow', c: 'Data Science', color: '#017CEE', a: 'AIR' },

  // --- MODERN STACK (Often missing from W3Schools) ---
  { n: 'Bun', c: 'Backend', color: '#fbf0df', a: 'BUN' },
  { n: 'Deno', c: 'Backend', color: '#000000', a: 'DENO' },
  { n: 'tRPC', c: 'Backend', color: '#2596be', a: 'tRPC' },
  { n: 'Zod', c: 'Tools', color: '#3068b7', a: 'ZOD' },
  { n: 'Shadcn/UI', c: 'Frontend', color: '#000000', a: 'SCN' },
  { n: 'TanStack Query', c: 'Frontend', color: '#ff4154', a: 'TSQ' },
  { n: 'Zustand', c: 'Frontend', color: '#443e38', a: 'ZUS' },
  { n: 'Playwright', c: 'Testing', color: '#2ead33', a: 'PW' },
  { n: 'Cypress', c: 'Testing', color: '#17202c', a: 'CY' },
  { n: 'Vitest', c: 'Testing', color: '#729b1b', a: 'VIT' },
  { n: 'LangChain', c: 'AI', color: '#1c3c3c', a: 'LC' },
  { n: 'Hugging Face', c: 'AI', color: '#ffd21e', a: 'HF' },
  { n: 'Ollama', c: 'AI', color: '#000000', a: 'OL' },
  { n: 'Pinecone', c: 'Database', color: '#000000', a: 'PC' },
  { n: 'Neo4j', c: 'Database', color: '#008cc1', a: 'NEO' },
  { n: 'ArgoCD', c: 'DevOps', color: '#ef7b4d', a: 'ARGO' },
  { n: 'Prometheus', c: 'DevOps', color: '#e6522c', a: 'PROM' },
  { n: 'Grafana', c: 'DevOps', color: '#f46800', a: 'GRAF' },
];

// Helper for deterministic random based on index
function pseudoRandom(seed: number) {
    const x = Math.sin(seed * 9999) * 10000;
    return x - Math.floor(x);
}

// Generate the complete skills list
export const SKILLS: Skill[] = [
    ...BASE_SKILLS,
    ...EXTRA_TECHS.map((tech, i) => {
        const id = `generated-${i}`;
        
        // Distribution Logic:
        // Expanded to 10 - 30 to reduce overlap with base skills (0-10) and each other
        
        const idx = i + 100; // Offset seed
        const r = 12 + pseudoRandom(idx) * 18; // Radius 12-30 (was 4-12)
        const theta = pseudoRandom(idx * 2) * Math.PI * 2; // Angle around Y
        const phi = Math.acos(2 * pseudoRandom(idx * 3) - 1); // Angle from Y (Spherical)
        
        // Convert spherical to cartesian
        const x = r * Math.sin(phi) * Math.cos(theta);
        const y = r * Math.sin(phi) * Math.sin(theta);
        const z = r * Math.cos(phi);

        return {
            id,
            name: tech.n,
            level: ['Beginner', 'Intermediate', 'Advanced'][Math.floor(pseudoRandom(idx * 4) * 3)],
            description: `Experience with ${tech.n} in various projects.`,
            position: [x, y, z] as [number, number, number],
            color: tech.color,
            abbr: tech.a,
            category: tech.c,
            exp: `${Math.floor(pseudoRandom(idx * 5) * 5) + 1} Years`
        };
    })
];

// --- SCENARIO / PROJECT STACKS ---
// Maps a "Use Case" to a list of Skill Names (Exact Match)
export const SCENARIOS: Record<string, string[]> = {
    'Modern Web App (Fullstack)': [
        'React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 
        'PostgreSQL', 'Prisma', 'Docker', 'Git', 'Vite', 'VS Code',
        'Shadcn/UI', 'TanStack Query', 'Zustand'
    ],
    'AI & Data Science': [
        'Python', 'Pandas', 'NumPy', 'TensorFlow', 'PyTorch', 'Jupyter', 
        'Scikit', 'OpenCV', 'OpenAI API', 'Matlab', 'R', 'Tableau',
        'LangChain', 'Hugging Face', 'Pinecone', 'Ollama'
    ],
    'Mobile Application': [
        'Flutter', 'Android', 'iOS', 'Swift', 'Kotlin', 'Dart', 'Firebase', 
        'React', 'Figma'
    ],
    'DevOps & Infrastructure': [
        'Docker', 'Kubernetes', 'AWS', 'Linux', 'Terraform', 'Jenkins', 
        'Nginx', 'Git', 'Ansible', 'Bash', 'GCP', 'Azure',
        'ArgoCD', 'Prometheus', 'Grafana'
    ],
    '3D & Creative Web': [
        'Three.js', 'React', 'Blender', 'Framer Motion', 'Unity', 'Unreal', 
        'Figma', 'Adobe XD', 'Photoshop', 'Illustrator', 'Maya'
    ],
    'Blockchain & Web3': [
        'Solidity', 'Web3.js', 'Ethers.js', 'Rust', 'Hardhat', 'Truffle', 
        'IPFS', 'Go (Golang)'
    ],
    'IoT & Robotics': [
        'C++', 'Python', 'Arduino', 'Raspberry', 'Linux', 'C#', 'Rust'
    ],
    'Enterprise Backend': [
        'Java', 'Spring', 'C#', 'Oracle', 'Kafka', 'Redis', 'Docker', 
        'Kubernetes', 'Postman', 'Swagger', 'Elastic'
    ]
};
