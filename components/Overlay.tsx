
import React, { useState, useMemo } from 'react';
import { Skill } from '../types';
import { 
  X, Search, ExternalLink, Github, 
  Copy, Check, Sun, Moon, Sparkles, ChevronDown,
  Crown, Lock, BarChart3, Globe, Download, HelpCircle,
  Plus, CheckSquare, Square, Layers,
  Layout, Server, Database, Code2, Palette, Cloud, Wrench, 
  TestTube, Brain, Cpu, Smartphone, Terminal, PenTool,
  CreditCard, ChevronLeft, Loader2, ShieldCheck, User as UserIcon, LogOut
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Language, TRANSLATIONS } from '../translations';
import { SKILLS } from '../constants';
import { User } from 'firebase/auth'; // Import User type

type PackageManager = 'npx' | 'bunx' | 'pnpm';

interface OverlayProps {
  activeProject: Skill | null;
  onClose: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  categories: string[];
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  scenarios: string[];
  selectedScenario: string;
  onScenarioChange: (scenario: string) => void;
  onOpenHelp: () => void;
  lang: Language;
  setLang: (lang: Language) => void;
  isPro: boolean;
  onUnlockPro: () => void;
  onSaveCustomStack: (stack: string[]) => void;
  // New Auth Props
  user: User | null;
  onLoginClick: () => void;
  onLogoutClick: () => void;
}

// Database of real authors/repos for accuracy
const REPO_DB: Record<string, { author: string, repo: string }> = {
    'React': { author: 'facebook', repo: 'react' },
    'Next.js': { author: 'vercel', repo: 'next.js' },
    'TypeScript': { author: 'microsoft', repo: 'typescript' },
    'Tailwind CSS': { author: 'tailwindlabs', repo: 'tailwindcss' },
    'Vue.js': { author: 'vuejs', repo: 'core' },
    'Svelte': { author: 'sveltejs', repo: 'svelte' },
    'Three.js': { author: 'mrdoob', repo: 'three.js' },
    'Framer Motion': { author: 'framer', repo: 'motion' },
    'Redux': { author: 'reduxjs', repo: 'redux' },
    'HTML5': { author: 'whatwg', repo: 'html' },
    'Angular': { author: 'angular', repo: 'angular' },
    'SolidJS': { author: 'solidjs', repo: 'solid' },
    'Qwik': { author: 'BuilderIO', repo: 'qwik' },
    'Astro': { author: 'withastro', repo: 'astro' },
    'Remix': { author: 'remix-run', repo: 'remix' },
    'Gatsby': { author: 'gatsbyjs', repo: 'gatsby' },
    'Nuxt': { author: 'nuxt', repo: 'nuxt' },
    'Bulma': { author: 'jgthms', repo: 'bulma' },
    'Material UI': { author: 'mui', repo: 'material-ui' },
    'Chakra': { author: 'chakra-ui', repo: 'chakra-ui' },
    'Ant Design': { author: 'ant-design', repo: 'ant-design' },
    'jQuery': { author: 'jquery', repo: 'jquery' },
    'Bootstrap': { author: 'twbs', repo: 'bootstrap' },
    'Sass': { author: 'sass', repo: 'dart-sass' },
    'Less': { author: 'less', repo: 'less.js' },
    'Node.js': { author: 'nodejs', repo: 'node' },
    'NestJS': { author: 'nestjs', repo: 'nest' },
    'Express': { author: 'expressjs', repo: 'express' },
    'Fastify': { author: 'fastify', repo: 'fastify' },
    'GraphQL': { author: 'graphql', repo: 'graphql-js' },
    'Apollo': { author: 'apollographql', repo: 'apollo-client' },
    'Prisma': { author: 'prisma', repo: 'prisma' },
    'Supabase': { author: 'supabase', repo: 'supabase' },
    'Firebase': { author: 'firebase', repo: 'firebase-js-sdk' },
    'Spring': { author: 'spring-projects', repo: 'spring-framework' },
    'Django': { author: 'django', repo: 'django' },
    'Flask': { author: 'pallets', repo: 'flask' },
    'Laravel': { author: 'laravel', repo: 'laravel' },
    'Symfony': { author: 'symfony', repo: 'symfony' },
    'Rails': { author: 'rails', repo: 'rails' },
    'Go (Golang)': { author: 'golang', repo: 'go' },
    'Python': { author: 'python', repo: 'cpython' },
    'Rust': { author: 'rust-lang', repo: 'rust' },
    'Java': { author: 'openjdk', repo: 'jdk' },
    'C++': { author: 'isocpp', repo: 'CppCoreGuidelines' }, 
    'C#': { author: 'dotnet', repo: 'roslyn' },
    'PHP': { author: 'php', repo: 'php-src' },
    'Ruby': { author: 'ruby', repo: 'ruby' },
    'Swift': { author: 'apple', repo: 'swift' },
    'Kotlin': { author: 'JetBrains', repo: 'kotlin' },
    'Dart': { author: 'dart-lang', repo: 'sdk' },
    'Elixir': { author: 'elixir-lang', repo: 'elixir' },
    'Haskell': { author: 'haskell', repo: 'haskell-language-server' },
    'Clojure': { author: 'clojure', repo: 'clojure' },
    'Scala': { author: 'scala', repo: 'scala' },
    'Perl': { author: 'Perl', repo: 'perl5' },
    'Lua': { author: 'lua', repo: 'lua' },
    'Bash': { author: 'bminor', repo: 'bash' },
    'PowerShell': { author: 'PowerShell', repo: 'PowerShell' },
    'PostgreSQL': { author: 'postgres', repo: 'postgres' },
    'MongoDB': { author: 'mongodb', repo: 'mongo' },
    'Redis': { author: 'redis', repo: 'redis' },
    'MySQL': { author: 'mysql', repo: 'mysql-server' },
    'SQLite': { author: 'sqlite', repo: 'sqlite' },
    'Cassandra': { author: 'apache', repo: 'cassandra' },
    'Elastic': { author: 'elastic', repo: 'elasticsearch' },
    'Kafka': { author: 'apache', repo: 'kafka' },
    'RabbitMQ': { author: 'rabbitmq', repo: 'rabbitmq-server' },
    'Oracle': { author: 'oracle', repo: 'database' },
    'Docker': { author: 'docker', repo: 'cli' },
    'Kubernetes': { author: 'kubernetes', repo: 'kubernetes' },
    'AWS': { author: 'aws', repo: 'aws-sdk-js' },
    'Azure': { author: 'Azure', repo: 'azure-sdk-for-js' },
    'GCP': { author: 'GoogleCloudPlatform', repo: 'google-cloud-node' },
    'Git': { author: 'git', repo: 'git' },
    'Terraform': { author: 'hashicorp', repo: 'terraform' },
    'Ansible': { author: 'ansible', repo: 'ansible' },
    'Jenkins': { author: 'jenkinsci', repo: 'jenkins' },
    'GitLab': { author: 'gitlabhq', repo: 'gitlabhq' },
    'Nginx': { author: 'nginx', repo: 'nginx' },
    'Apache': { author: 'apache', repo: 'httpd' },
    'Webpack': { author: 'webpack', repo: 'webpack' },
    'Babel': { author: 'babel', repo: 'babel' },
    'Vite': { author: 'vitejs', repo: 'vite' },
    'Jest': { author: 'jestjs', repo: 'jest' },
    'VS Code': { author: 'microsoft', repo: 'vscode' },
    'Vim': { author: 'vim', repo: 'vim' },
    'Emacs': { author: 'emacs-mirror', repo: 'emacs' },
    'Postman': { author: 'postmanlabs', repo: 'postman-app-support' },
    'Linux': { author: 'torvalds', repo: 'linux' },
    'Ubuntu': { author: 'ubuntu', repo: 'ubuntu' },
    'Windows': { author: 'microsoft', repo: 'windows' },
    'MacOS': { author: 'apple', repo: 'macos' },
    'OpenAI API': { author: 'openai', repo: 'openai-node' },
    'Pandas': { author: 'pandas-dev', repo: 'pandas' },
    'NumPy': { author: 'numpy', repo: 'numpy' },
    'Scikit': { author: 'scikit-learn', repo: 'scikit-learn' },
    'TensorFlow': { author: 'tensorflow', repo: 'tensorflow' },
    'PyTorch': { author: 'pytorch', repo: 'pytorch' },
    'Keras': { author: 'keras-team', repo: 'keras' },
    'OpenCV': { author: 'opencv', repo: 'opencv' },
    'Julia': { author: 'JuliaLang', repo: 'julia' },
    'R': { author: 'r-lib', repo: 'devtools' },
    'Jupyter': { author: 'jupyter', repo: 'notebook' },
    'Spark': { author: 'apache', repo: 'spark' },
    'Hadoop': { author: 'apache', repo: 'hadoop' },
    'Airflow': { author: 'apache', repo: 'airflow' },
    'Flutter': { author: 'flutter', repo: 'flutter' },
    'Android': { author: 'android', repo: 'architecture-samples' },
    'iOS': { author: 'apple', repo: 'ios-samples' },
    'Solidity': { author: 'ethereum', repo: 'solidity' },
    'Web3.js': { author: 'ChainSafe', repo: 'web3.js' },
    'Ethers.js': { author: 'ethers-io', repo: 'ethers.js' },
    'Hardhat': { author: 'NomicFoundation', repo: 'hardhat' },
    'Truffle': { author: 'trufflesuite', repo: 'truffle' },
    'IPFS': { author: 'ipfs', repo: 'kubo' },
    'Figma': { author: 'figma', repo: 'plugin-api' },
    'Blender': { author: 'blender', repo: 'blender' },
    'Unity': { author: 'Unity-Technologies', repo: 'UnityCsReference' },
    'Unreal': { author: 'EpicGames', repo: 'UnrealEngine' },
    'Bun': { author: 'oven-sh', repo: 'bun' },
    'Deno': { author: 'denoland', repo: 'deno' },
    'tRPC': { author: 'trpc', repo: 'trpc' },
    'Zod': { author: 'colinhacks', repo: 'zod' },
    'Shadcn/UI': { author: 'shadcn-ui', repo: 'ui' },
    'TanStack Query': { author: 'TanStack', repo: 'query' },
    'Zustand': { author: 'pmndrs', repo: 'zustand' },
    'Playwright': { author: 'microsoft', repo: 'playwright' },
    'Cypress': { author: 'cypress-io', repo: 'cypress' },
    'Vitest': { author: 'vitest-dev', repo: 'vitest' },
    'LangChain': { author: 'langchain-ai', repo: 'langchain' },
    'Hugging Face': { author: 'huggingface', repo: 'transformers' },
    'Ollama': { author: 'ollama', repo: 'ollama' },
    'Pinecone': { author: 'pinecone-io', repo: 'pinecone-ts-client' },
    'Neo4j': { author: 'neo4j', repo: 'neo4j-javascript-driver' },
    'ArgoCD': { author: 'argoproj', repo: 'argo-cd' },
    'Prometheus': { author: 'prometheus', repo: 'prometheus' },
    'Grafana': { author: 'grafana', repo: 'grafana' },
};

const VERSION_DB: Record<string, string> = {
    'React': '19.0.0',
    'Next.js': '15.1.0',
    'TypeScript': '5.7.0',
    'Tailwind CSS': '4.0.0',
    'Vue.js': '3.5.0',
    'Svelte': '5.0.0',
    'Three.js': '0.170.0',
    'Framer Motion': '11.11.0',
    'Redux': '5.0.0',
    'Node.js': '22.11.0',
    'PostgreSQL': '17.0',
    'Docker': '27.3.0',
    'Python': '3.13.0',
    'Go (Golang)': '1.23.0',
    'Rust': '1.82.0',
    'Angular': '19.0.0',
    'Sass': '1.80.0',
    'Prisma': '6.0.0',
    'GraphQL': '16.9.0',
    'NestJS': '10.4.0',
    'Kubernetes': '1.31.0',
    'TensorFlow': '2.18.0',
    'PyTorch': '2.5.0',
    'Flutter': '3.24.0',
    'Solidity': '0.8.28',
    'Bun': '1.1.27',
    'Deno': '1.46.0',
};

const DOCS_DB: Record<string, string> = {
  'React': 'https://react.dev',
  'Next.js': 'https://nextjs.org/docs',
  'TypeScript': 'https://www.typescriptlang.org/docs/',
  'Tailwind CSS': 'https://tailwindcss.com/docs',
  'Vue.js': 'https://vuejs.org/guide/introduction.html',
  'Svelte': 'https://svelte.dev/docs',
  'Three.js': 'https://threejs.org/docs/',
  'Framer Motion': 'https://www.framer.com/motion/',
  'Redux': 'https://redux.js.org/introduction/getting-started',
  'Node.js': 'https://nodejs.org/en/docs/',
  'PostgreSQL': 'https://www.postgresql.org/docs/',
  'MongoDB': 'https://www.mongodb.com/docs/',
  'GraphQL': 'https://graphql.org/learn/',
  'Docker': 'https://docs.docker.com/',
  'Kubernetes': 'https://kubernetes.io/docs/home/',
  'AWS': 'https://docs.aws.amazon.com/',
  'Git': 'https://git-scm.com/doc',
  'Figma': 'https://help.figma.com/',
  'Supabase': 'https://supabase.com/docs',
  'Firebase': 'https://firebase.google.com/docs',
  'Prisma': 'https://www.prisma.io/docs',
  'NestJS': 'https://docs.nestjs.com/',
  'Flutter': 'https://docs.flutter.dev/',
  'Python': 'https://docs.python.org/3/',
  'Go (Golang)': 'https://go.dev/doc/',
  'Rust': 'https://www.rust-lang.org/learn',
  'Solidity': 'https://docs.soliditylang.org/',
  'OpenAI API': 'https://platform.openai.com/docs/introduction',
  'Bun': 'https://bun.sh/docs',
  'Deno': 'https://docs.deno.com/',
  'tRPC': 'https://trpc.io/docs',
  'Zod': 'https://zod.dev/',
  'Shadcn/UI': 'https://ui.shadcn.com/docs',
  'TanStack Query': 'https://tanstack.com/query/latest/docs/framework/react/overview',
  'Zustand': 'https://docs.pmnd.rs/zustand/getting-started/introduction',
  'Playwright': 'https://playwright.dev/docs/intro',
  'Cypress': 'https://docs.cypress.io/guides/overview/why-cypress',
  'Vitest': 'https://vitest.dev/guide/',
  'LangChain': 'https://js.langchain.com/docs/get_started/introduction',
  'Hugging Face': 'https://huggingface.co/docs',
  'Ollama': 'https://github.com/ollama/ollama/tree/main/docs',
  'Pinecone': 'https://docs.pinecone.io/',
  'ArgoCD': 'https://argo-cd.readthedocs.io/en/stable/',
  'Prometheus': 'https://prometheus.io/docs/introduction/overview/',
  'Grafana': 'https://grafana.com/docs/grafana/latest/',
  'Angular': 'https://angular.io/docs',
  'Astro': 'https://docs.astro.build/en/getting-started/',
  'Remix': 'https://remix.run/docs/en/main',
  'Gatsby': 'https://www.gatsbyjs.com/docs/',
  'Nuxt': 'https://nuxt.com/docs/getting-started/introduction',
  'SolidJS': 'https://www.solidjs.com/guides/getting-started',
  'Qwik': 'https://qwik.builder.io/docs/getting-started/',
  'Elixir': 'https://elixir-lang.org/docs.html',
  'Haskell': 'https://www.haskell.org/documentation/',
  'Clojure': 'https://clojure.org/guides/getting_started',
  'Scala': 'https://docs.scala-lang.org/',
  'Java': 'https://docs.oracle.com/en/java/',
  'Kotlin': 'https://kotlinlang.org/docs/home.html',
  'Swift': 'https://www.swift.org/documentation/',
  'Dart': 'https://dart.dev/guides',
  'Express': 'https://expressjs.com/',
  'Fastify': 'https://fastify.dev/docs/latest/',
  'Spring': 'https://spring.io/guides',
  'Django': 'https://docs.djangoproject.com/en/stable/',
  'Flask': 'https://flask.palletsprojects.com/',
  'Laravel': 'https://laravel.com/docs',
  'Rails': 'https://guides.rubyonrails.org/',
  'PyTorch': 'https://pytorch.org/docs/stable/index.html',
  'TensorFlow': 'https://www.tensorflow.org/learn',
  'Keras': 'https://keras.io/guides/',
  'OpenCV': 'https://docs.opencv.org/4.x/',
  'Jupyter': 'https://jupyter.org/documentation',
  'Pandas': 'https://pandas.pydata.org/docs/',
  'NumPy': 'https://numpy.org/doc/',
  'Scikit': 'https://scikit-learn.org/stable/user_guide.html',
};

const INSTALL_DB: Record<string, Partial<Record<PackageManager, string>>> = {
    'React': { npx: 'npm create vite@latest my-app -- --template react', bunx: 'bun create vite my-app --template react', pnpm: 'pnpm create vite my-app --template react' },
    'Vue.js': { npx: 'npm create vite@latest my-app -- --template vue', bunx: 'bun create vite my-app --template vue', pnpm: 'pnpm create vite my-app --template vue' },
    'Svelte': { npx: 'npm create vite@latest my-app -- --template svelte', bunx: 'bun create vite my-app --template svelte', pnpm: 'pnpm create vite my-app --template svelte' },
    'Next.js': { npx: 'npx create-next-app@latest my-app', bunx: 'bun create next-app my-app', pnpm: 'pnpm create next-app my-app' },
    'Nuxt': { npx: 'npx nuxi@latest init my-app', bunx: 'bunx nuxi@latest init my-app', pnpm: 'pnpm dlx nuxi@latest init my-app' },
    'Astro': { npx: 'npm create astro@latest', bunx: 'bun create astro', pnpm: 'pnpm create astro@latest' },
    'Remix': { npx: 'npx create-remix@latest', bunx: 'bun create remix', pnpm: 'pnpm create remix@latest' },
    'Angular': { npx: 'npx @angular/cli new my-app', bunx: 'bunx @angular/cli new my-app', pnpm: 'pnpm dlx @angular/cli new my-app' },
    'NestJS': { npx: 'npx @nestjs/cli new my-project', bunx: 'bunx @nestjs/cli new my-project', pnpm: 'pnpm dlx @nestjs/cli new my-project' },
    'Gatsby': { npx: 'npx gatsby new my-gatsby-site', bunx: 'bunx gatsby new my-gatsby-site', pnpm: 'pnpm dlx gatsby new my-gatsby-site' },
    'Tailwind CSS': { npx: 'npm install -D tailwindcss postcss autoprefixer', bunx: 'bun add -d tailwindcss postcss autoprefixer', pnpm: 'pnpm add -D tailwindcss postcss autoprefixer' },
    'Redux': { npx: 'npm install @reduxjs/toolkit react-redux', bunx: 'bun add @reduxjs/toolkit react-redux', pnpm: 'pnpm add @reduxjs/toolkit react-redux' },
    'Three.js': { npx: 'npm install three @types/three', bunx: 'bun add three @types/three', pnpm: 'pnpm add three @types/three' },
    'Framer Motion': { npx: 'npm install framer-motion', bunx: 'bun add framer-motion', pnpm: 'pnpm add framer-motion' },
    'TypeScript': { npx: 'npm install typescript --save-dev', bunx: 'bun add -d typescript', pnpm: 'pnpm add -D typescript' },
    'Express': { npx: 'npm install express', bunx: 'bun add express', pnpm: 'pnpm add express' },
    'Prisma': { npx: 'npx prisma init', bunx: 'bunx prisma init', pnpm: 'pnpm dlx prisma init' },
    'Vite': { npx: 'npm create vite@latest', bunx: 'bun create vite', pnpm: 'pnpm create vite' },
    'Jupyter': { npx: 'pip install jupyterlab', bunx: 'pip install jupyterlab', pnpm: 'pip install jupyterlab' },
    'Spark': { npx: 'pip install pyspark', bunx: 'pip install pyspark', pnpm: 'pip install pyspark' },
    'Airflow': { npx: 'pip install apache-airflow', bunx: 'pip install apache-airflow', pnpm: 'pip install apache-airflow' },
    'Go (Golang)': { npx: 'go mod init my-project', bunx: 'go mod init my-project', pnpm: 'go mod init my-project' },
    'Python': { npx: 'python -m venv venv', bunx: 'pip install', pnpm: 'pip install' },
    'Docker': { npx: 'docker run hello-world', bunx: 'docker run hello-world', pnpm: 'docker run hello-world' },
    'Git': { npx: 'git init', bunx: 'git clone [url]', pnpm: 'git status' },
    'Flutter': { npx: 'flutter create my_app', bunx: 'flutter pub get', pnpm: 'flutter run' },
    'Rust': { npx: 'cargo new my-project', bunx: 'cargo build', pnpm: 'cargo run' },
    'C#': { npx: 'dotnet new console', bunx: 'dotnet new console', pnpm: 'dotnet new console' },
    'Bun': { npx: 'curl -fsSL https://bun.sh/install | bash', bunx: 'curl -fsSL https://bun.sh/install | bash', pnpm: 'curl -fsSL https://bun.sh/install | bash' },
    'Deno': { npx: 'curl -fsSL https://deno.land/x/install/install.sh | sh', bunx: 'curl -fsSL https://deno.land/x/install/install.sh | sh', pnpm: 'curl -fsSL https://deno.land/x/install/install.sh | sh' },
    'tRPC': { npx: 'npm install @trpc/server @trpc/client', bunx: 'bun add @trpc/server @trpc/client', pnpm: 'pnpm add @trpc/server @trpc/client' },
    'Zod': { npx: 'npm install zod', bunx: 'bun add zod', pnpm: 'pnpm add zod' },
    'Shadcn/UI': { npx: 'npx shadcn-ui@latest init', bunx: 'bunx shadcn-ui@latest init', pnpm: 'pnpm dlx shadcn-ui@latest init' },
    'TanStack Query': { npx: 'npm i @tanstack/react-query', bunx: 'bun add @tanstack/react-query', pnpm: 'pnpm add @tanstack/react-query' },
    'Zustand': { npx: 'npm install zustand', bunx: 'bun add zustand', pnpm: 'pnpm add zustand' },
    'Playwright': { npx: 'npm init playwright@latest', bunx: 'bun init playwright@latest', pnpm: 'pnpm create playwright' },
    'Cypress': { npx: 'npm install cypress --save-dev', bunx: 'bun add cypress --dev', pnpm: 'pnpm add -D cypress' },
    'Vitest': { npx: 'npm install -D vitest', bunx: 'bun add -d vitest', pnpm: 'pnpm add -D vitest' },
    'LangChain': { npx: 'npm install langchain', bunx: 'bun add langchain', pnpm: 'pnpm add langchain' },
    'Hugging Face': { npx: 'npm install @huggingface/inference', bunx: 'bun add @huggingface/inference', pnpm: 'pnpm add @huggingface/inference' },
    'OpenAI API': { npx: 'npm install openai', bunx: 'bun add openai', pnpm: 'pnpm add openai' },
    'Supabase': { npx: 'npm install @supabase/supabase-js', bunx: 'bun add @supabase/supabase-js', pnpm: 'pnpm add @supabase/supabase-js' },
    'Firebase': { npx: 'npm install firebase', bunx: 'bun add firebase', pnpm: 'pnpm add firebase' },
    'PostgreSQL': { npx: 'docker run --name some-postgres -e POSTGRES_PASSWORD=mysecretpassword -d postgres', bunx: 'docker run --name some-postgres -e POSTGRES_PASSWORD=mysecretpassword -d postgres', pnpm: 'docker run --name some-postgres -e POSTGRES_PASSWORD=mysecretpassword -d postgres' },
    'MongoDB': { npx: 'npm install mongodb', bunx: 'bun add mongodb', pnpm: 'pnpm add mongodb' },
    'Redis': { npx: 'docker run --name some-redis -d redis', bunx: 'docker run --name some-redis -d redis', pnpm: 'docker run --name some-redis -d redis' },
    'Ollama': { npx: 'curl -fsSL https://ollama.com/install.sh | sh', bunx: 'curl -fsSL https://ollama.com/install.sh | sh', pnpm: 'curl -fsSL https://ollama.com/install.sh | sh' },
    'PyTorch': { npx: 'pip3 install torch torchvision', bunx: 'pip3 install torch torchvision', pnpm: 'pip3 install torch torchvision' },
    'TensorFlow': { npx: 'pip install tensorflow', bunx: 'pip install tensorflow', pnpm: 'pip install tensorflow' },
    'Pandas': { npx: 'pip install pandas', bunx: 'pip install pandas', pnpm: 'pip install pandas' },
    'NumPy': { npx: 'pip install numpy', bunx: 'pip install numpy', pnpm: 'pip install numpy' },
    'Scikit': { npx: 'pip install scikit-learn', bunx: 'pip install scikit-learn', pnpm: 'pip install scikit-learn' },
    'Keras': { npx: 'pip install keras', bunx: 'pip install keras', pnpm: 'pip install keras' },
    'OpenCV': { npx: 'pip install opencv-python', bunx: 'pip install opencv-python', pnpm: 'pip install opencv-python' },
};

// Category Icon Mapping
const CATEGORY_ICONS: Record<string, any> = {
  'Frontend': Layout,
  'Backend': Server,
  'Database': Database,
  'Language': Code2,
  'DevOps': Cloud,
  'Mobile': Smartphone,
  'Tools': Wrench,
  'Design': PenTool,
  'AI': Brain,
  'Testing': TestTube,
  'Web3': Globe,
  'Data Science': BarChart3,
  'OS': Terminal,
  'Creative': Palette,
  'Hardware': Cpu
};

export const Overlay: React.FC<OverlayProps> = ({ 
    activeProject: activeSkill, 
    onClose,
    searchQuery,
    onSearchChange,
    categories,
    selectedCategory,
    onCategoryChange,
    theme,
    toggleTheme,
    scenarios,
    selectedScenario,
    onScenarioChange,
    onOpenHelp,
    lang,
    setLang,
    isPro,
    onUnlockPro,
    onSaveCustomStack,
    user,
    onLoginClick,
    onLogoutClick
}) => {
  const [copied, setCopied] = useState(false);
  const [activePm, setActivePm] = useState<PackageManager>('npx');
  const [showScenarioMenu, setShowScenarioMenu] = useState(false);
  const [showPricing, setShowPricing] = useState(false);
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  
  // Custom Stack States
  const [showCustomStackBuilder, setShowCustomStackBuilder] = useState(false);
  const [customStackSelection, setCustomStackSelection] = useState<string[]>([]);
  const [customStackSearch, setCustomStackSearch] = useState('');
  const [customStackCategory, setCustomStackCategory] = useState<string | null>(null);

  // Payment States
  const [paymentStep, setPaymentStep] = useState<'plan' | 'checkout' | 'processing' | 'success'>('plan');

  const isDark = theme === 'dark';
  const t = TRANSLATIONS[lang];

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const toggleCustomSkill = (skillName: string) => {
    setCustomStackSelection(prev => 
        prev.includes(skillName) 
        ? prev.filter(n => n !== skillName)
        : [...prev, skillName]
    );
  };

  const handleSaveCustomStack = () => {
    // Require Login for Custom Stack
    if (!user) {
        setShowCustomStackBuilder(false);
        onLoginClick();
        return;
    }

    if (!isPro) {
        setShowCustomStackBuilder(false);
        setShowPricing(true);
    } else {
        // If pro, save and preview (This triggers the camera move in App/Scene)
        onSaveCustomStack(customStackSelection);
        setShowCustomStackBuilder(false);
    }
  };

  // Payment Logic
  const handleCheckoutStart = () => {
    if (!user) {
        setShowPricing(false);
        onLoginClick();
        return;
    }
    setPaymentStep('checkout');
  };

  const handlePay = () => {
    setPaymentStep('processing');
    // Simulate Stripe API call (Callback check)
    setTimeout(() => {
        onUnlockPro(); // Unlock pro status
        
        // Immediately redirect to Stack Builder as requested
        setShowPricing(false); 
        setShowCustomStackBuilder(true);
        
        // Reset payment flow state after transition
        setTimeout(() => {
            setPaymentStep('plan'); 
        }, 500);
    }, 2000);
  };

  const closePricingModal = () => {
      setShowPricing(false);
      // Reset state after a delay for smooth closing
      setTimeout(() => {
          setPaymentStep('plan');
      }, 500);
  };

  const repoInfo = useMemo(() => {
    if (!activeSkill) return { author: 'registry', repo: 'unknown' };
    if (REPO_DB[activeSkill.name]) return REPO_DB[activeSkill.name];
    const key = Object.keys(REPO_DB).find(k => activeSkill.name.includes(k));
    if (key) return REPO_DB[key];
    return { author: 'registry', repo: activeSkill.name.toLowerCase().replace(/[^a-z0-9]/g, '-') };
  }, [activeSkill]);

  const version = useMemo(() => {
    if (!activeSkill) return '0.0.0';
    return VERSION_DB[activeSkill.name] || 'latest';
  }, [activeSkill]);

  const getDocLink = () => {
    if (!activeSkill) return '#';
    return DOCS_DB[activeSkill.name] || `https://www.google.com/search?q=${encodeURIComponent(activeSkill.name + ' documentation')}`;
  };

  const getInstallCommand = () => {
    if (!activeSkill) return '';
    const specificCommands = INSTALL_DB[activeSkill.name];
    if (specificCommands && specificCommands[activePm]) return specificCommands[activePm]!;
    const packageName = repoInfo.repo === 'unknown' ? activeSkill.name.toLowerCase().replace(/\s+/g, '-') : repoInfo.repo;
    const isLikelyJSPackage = activeSkill.category === 'Frontend' || activeSkill.category === 'Backend' || activeSkill.category === 'Tools';
    if (isLikelyJSPackage) {
        switch (activePm) {
            case 'bunx': return `bun add ${packageName}`;
            case 'pnpm': return `pnpm add ${packageName}`;
            default: return `npm install ${packageName}`;
        }
    }
    return `# Refer to official docs for ${activeSkill.name}`;
  };

  const textColor = isDark ? 'text-white' : 'text-slate-900';
  const subTextColor = isDark ? 'text-gray-400' : 'text-slate-500';
  const borderColor = isDark ? 'border-white/10' : 'border-black/10';
  const inputBg = isDark ? 'bg-white/5 focus:bg-white/10' : 'bg-white/60 focus:bg-white border-black/5';
  const inputText = isDark ? 'text-gray-300 placeholder-gray-500' : 'text-slate-800 placeholder-slate-400';
  const modalBg = isDark ? 'bg-[#050505]/95' : 'bg-white/95';

  return (
    <div className="absolute inset-0 pointer-events-none flex flex-col justify-between z-50 p-6 md:p-12">
      {/* Top Section */}
      <div className={`
        flex flex-col gap-6 w-full pointer-events-auto transition-all duration-300 ease-out
        ${activeSkill ? 'opacity-0 pointer-events-none md:opacity-100 md:pointer-events-auto md:pr-[460px]' : 'opacity-100'}
      `}>
        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 w-full">
          <div>
            <div className="flex items-center gap-3">
                <h1 className={`text-3xl font-bold tracking-tighter ${textColor}`}>MY<span className="text-cyan-500">.STACK</span></h1>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase border ${isDark ? 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400' : 'bg-cyan-100 border-cyan-200 text-cyan-600'}`}>
                    Beta
                </span>
            </div>
            <p className={`${subTextColor} text-xs mt-1 uppercase tracking-widest`}>{t.subtitle}</p>
          </div>

          <div className="flex items-center gap-4 w-full md:w-auto">
             {/* Search Bar */}
            <div id="tour-search-bar" className="relative group w-full md:w-64">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search size={16} className={`${isDark ? 'text-gray-400' : 'text-slate-400'} group-focus-within:text-cyan-500 transition-colors`} />
                </div>
                <input 
                    type="text" 
                    placeholder={t.searchPlaceholder}
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    className={`block w-full pl-10 pr-3 py-2 border rounded-full leading-5 focus:outline-none focus:ring-1 focus:ring-cyan-500 focus:border-cyan-500 sm:text-sm backdrop-blur-md transition-all ${borderColor} ${inputBg} ${inputText}`}
                />
            </div>
            
            <div className="flex gap-2 items-center">
                {/* Help Button */}
                <button 
                    onClick={onOpenHelp}
                    title="Start Tour"
                    className={`p-2 rounded-full border transition-all hover:scale-105 active:scale-95 backdrop-blur-md ${isDark ? 'bg-white/5 border-white/10 text-cyan-400 hover:bg-white/10' : 'bg-white border-black/10 text-cyan-600 hover:bg-slate-50 shadow-sm'}`}
                >
                    <HelpCircle size={20} />
                </button>

                 {/* Language Toggle */}
                 <div className="relative z-[60]">
                    <button 
                        onClick={() => setShowLangMenu(!showLangMenu)}
                        title="Change Language"
                        className={`p-2 rounded-full border transition-all hover:scale-105 active:scale-95 backdrop-blur-md ${isDark ? 'bg-white/5 border-white/10 text-green-400 hover:bg-white/10' : 'bg-white border-black/10 text-green-600 hover:bg-slate-50 shadow-sm'}`}
                    >
                        <Globe size={20} />
                    </button>
                    <AnimatePresence>
                        {showLangMenu && (
                            <motion.div
                                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                className={`absolute top-full right-0 mt-2 w-32 rounded-xl shadow-xl border p-1 backdrop-blur-xl ${isDark ? 'bg-[#0d1117]/90 border-white/10' : 'bg-white/95 border-black/5'}`}
                            >
                                {(['en', 'th', 'ko', 'zh'] as Language[]).map((l) => (
                                    <button
                                        key={l}
                                        onClick={() => { setLang(l); setShowLangMenu(false); }}
                                        className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors flex items-center justify-between ${lang === l ? 'bg-cyan-500/20 text-cyan-500 font-bold' : isDark ? 'text-gray-300 hover:bg-white/10' : 'text-slate-700 hover:bg-slate-100'}`}
                                    >
                                        {l === 'en' ? 'English' : l === 'th' ? 'ไทย' : l === 'ko' ? '한국어' : '中文'}
                                        {lang === l && <Check size={14} />}
                                    </button>
                                ))}
                            </motion.div>
                        )}
                    </AnimatePresence>
                 </div>

                {/* Theme Toggle */}
                <button 
                    onClick={toggleTheme}
                    className={`p-2 rounded-full border transition-all hover:scale-105 active:scale-95 backdrop-blur-md ${isDark ? 'bg-white/5 border-white/10 text-yellow-400 hover:bg-white/10' : 'bg-white border-black/10 text-slate-700 hover:bg-slate-50 shadow-sm'}`}
                >
                    {isDark ? <Sun size={20} /> : <Moon size={20} />}
                </button>

                 {/* AUTH BUTTONS */}
                 {user ? (
                    <div className="relative z-[60]">
                         <button onClick={() => setShowUserMenu(!showUserMenu)} className="flex items-center gap-2 pl-1 pr-3 py-1 rounded-full border bg-white/5 border-white/10 hover:bg-white/10 transition-all">
                             {user.photoURL ? (
                                 <img src={user.photoURL} alt="User" className="w-8 h-8 rounded-full border border-white/20" />
                             ) : (
                                 <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold text-xs">
                                     {user.email?.charAt(0).toUpperCase() || 'U'}
                                 </div>
                             )}
                             <span className={`text-xs font-bold max-w-[80px] truncate hidden md:block ${textColor}`}>
                                 {user.displayName || user.email?.split('@')[0]}
                             </span>
                             <ChevronDown size={14} className={textColor} />
                         </button>
                         <AnimatePresence>
                            {showUserMenu && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                    className={`absolute top-full right-0 mt-2 w-48 rounded-xl shadow-xl border p-1 backdrop-blur-xl ${isDark ? 'bg-[#0d1117]/90 border-white/10' : 'bg-white/95 border-black/5'}`}
                                >
                                    <div className={`px-3 py-2 text-xs border-b mb-1 ${isDark ? 'border-white/10 text-gray-400' : 'border-black/5 text-slate-500'}`}>
                                        Signed in as <br/> <strong className={textColor}>{user.email}</strong>
                                    </div>
                                    <button
                                        onClick={() => { setShowPricing(true); setShowUserMenu(false); }}
                                        className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors flex items-center gap-2 ${isDark ? 'text-yellow-400 hover:bg-white/10' : 'text-orange-600 hover:bg-slate-100'}`}
                                    >
                                        <Crown size={14} /> Upgrade Plan
                                    </button>
                                    <button
                                        onClick={() => { onLogoutClick(); setShowUserMenu(false); }}
                                        className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors flex items-center gap-2 text-red-500 ${isDark ? 'hover:bg-white/10' : 'hover:bg-slate-100'}`}
                                    >
                                        <LogOut size={14} /> Sign Out
                                    </button>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                ) : (
                    <button 
                        onClick={onLoginClick}
                        className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold shadow-lg transition-all hover:scale-105 active:scale-95 bg-white text-black hover:bg-gray-200`}
                    >
                        <UserIcon size={14} /> Sign In
                    </button>
                )}
            </div>
          </div>

          <div className={`hidden md:block transition-opacity duration-300 ${activeSkill ? 'opacity-0 w-0 overflow-hidden' : 'opacity-100'}`}>
               <div className="text-right">
                  <p className={`${textColor} font-bold`}>Full Stack Developer</p>
                  <p className={`${subTextColor} text-xs`}>Based in Bangkok</p>
               </div>
          </div>
        </header>

        {/* --- STACK SELECTOR --- */}
        <div className="relative z-50">
           <button 
                id="tour-stack-builder"
                onClick={() => setShowScenarioMenu(!showScenarioMenu)}
                className={`
                    flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold border transition-all duration-300 hover:scale-105
                    ${selectedScenario 
                        ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white border-transparent shadow-lg shadow-cyan-500/25' 
                        : isDark 
                            ? 'bg-white/5 text-gray-300 border-white/10 hover:bg-white/10' 
                            : 'bg-white text-slate-700 border-black/10 hover:bg-slate-50 shadow-sm'
                    }
                `}
           >
                <Sparkles size={16} className={selectedScenario ? 'text-white' : 'text-yellow-500'} />
                {selectedScenario || t.stackBuilder}
                <ChevronDown size={14} className={`transition-transform duration-300 ${showScenarioMenu ? 'rotate-180' : ''}`} />
           </button>

           <AnimatePresence>
            {showScenarioMenu && (
                <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className={`absolute top-full left-0 mt-2 w-72 rounded-xl shadow-2xl border p-2 backdrop-blur-2xl ${isDark ? 'bg-[#0d1117]/90 border-white/10' : 'bg-white/95 border-black/5'}`}
                >
                    <div className={`px-2 py-2 text-xs font-bold uppercase tracking-wider ${subTextColor}`}>{t.suggestedStacks}</div>
                    <div className="space-y-1 max-h-64 overflow-y-auto custom-scrollbar">
                         {/* --- Create Custom Stack Button --- */}
                         <button
                             onClick={() => { setShowScenarioMenu(false); setShowCustomStackBuilder(true); }}
                             className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors flex items-center gap-2 font-bold mb-2 ${isDark ? 'bg-cyan-500/10 text-cyan-400 hover:bg-cyan-500/20' : 'bg-cyan-50 text-cyan-600 hover:bg-cyan-100'}`}
                        >
                            <Plus size={16} />
                            {t.create_custom_stack}
                        </button>
                        
                        {scenarios.map(sc => {
                             // Logic: If user is not logged in, only allow 'Modern Web App (Fullstack)'.
                             // Otherwise, everything is unlocked.
                             const isAllowed = user || sc === 'Modern Web App (Fullstack)';
                             const isLocked = !isAllowed;

                             return (
                                 <button
                                    key={sc}
                                    onClick={() => {
                                        if (isLocked) {
                                            setShowScenarioMenu(false);
                                            onLoginClick(); // Trigger login modal
                                        } else {
                                            onScenarioChange(sc);
                                            setShowScenarioMenu(false);
                                        }
                                    }}
                                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors flex items-center justify-between 
                                        ${selectedScenario === sc ? 'bg-cyan-500/20 text-cyan-500' : isDark ? 'hover:bg-white/10 text-gray-300' : 'hover:bg-slate-100 text-slate-700'}
                                        ${isLocked ? 'cursor-pointer' : ''} 
                                    `}
                                 >
                                    <span className={`flex items-center gap-2 ${isLocked ? 'opacity-50' : ''}`}>
                                        {sc}
                                        {isLocked && <Lock size={12} className="text-yellow-500" />}
                                    </span>
                                    {selectedScenario === sc && !isLocked && <Check size={14} />}
                                 </button>
                             );
                        })}
                    </div>
                </motion.div>
            )}
           </AnimatePresence>
        </div>

        {/* Category Filters */}
        <div className="w-full overflow-x-auto no-scrollbar pb-2 mask-gradient-right">
            <div className="flex items-center gap-2">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => onCategoryChange(cat)}
                        className={`
                            whitespace-nowrap px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border transition-all duration-300 hover:scale-105
                            ${selectedCategory === cat 
                                ? 'bg-cyan-500 text-white border-cyan-500 shadow-md' 
                                : isDark 
                                    ? 'bg-black/20 text-gray-400 border-white/10 hover:border-white/30 hover:text-white backdrop-blur-sm'
                                    : 'bg-white/50 text-slate-500 border-black/5 hover:border-black/20 hover:text-slate-900 backdrop-blur-sm'
                            }
                        `}
                    >
                        {cat}
                    </button>
                ))}
            </div>
        </div>
      </div>

      {/* Footer Instructions */}
      <footer className={`flex justify-between items-end pointer-events-auto ${subTextColor}`}>
        <p className="text-xs md:text-sm uppercase tracking-widest">
            {activeSkill ? t.footerViewing : t.footerSelect}
        </p>
      </footer>

      {/* --- CUSTOM STACK BUILDER MODAL (TRY BEFORE BUY) --- */}
      <AnimatePresence>
        {showCustomStackBuilder && (
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm pointer-events-auto"
                onClick={() => setShowCustomStackBuilder(false)}
            >
                 <motion.div
                    initial={{ scale: 0.9, y: 20 }}
                    animate={{ scale: 1, y: 0 }}
                    exit={{ scale: 0.9, y: 20 }}
                    className={`w-full max-w-2xl h-[80vh] flex flex-col rounded-2xl shadow-2xl overflow-hidden border ${isDark ? 'bg-[#0a0a0a] border-white/10' : 'bg-white border-slate-200'}`}
                    onClick={e => e.stopPropagation()}
                >
                    {/* Header */}
                    <div className={`p-6 border-b ${borderColor} flex justify-between items-center`}>
                        <div>
                            <h2 className={`text-2xl font-bold flex items-center gap-2 ${textColor}`}>
                                <Layers className="text-cyan-500" /> {t.custom_stack_title}
                            </h2>
                            <p className={`text-sm ${subTextColor}`}>{t.custom_stack_desc}</p>
                        </div>
                        <button onClick={() => setShowCustomStackBuilder(false)} className={`p-2 rounded-full ${isDark ? 'bg-white/5 hover:bg-white/10' : 'bg-black/5 hover:bg-black/10'}`}>
                            <X size={20} className={textColor} />
                        </button>
                    </div>

                    {/* Search & Filters */}
                    <div className={`p-4 border-b ${borderColor} bg-opacity-50 ${isDark ? 'bg-black/20' : 'bg-slate-50'}`}>
                        
                        {/* Category Icons Filter */}
                        <div className="flex gap-2 overflow-x-auto p-2 pt-8 mb-1 no-scrollbar items-center">
                             <button
                                onClick={() => setCustomStackCategory(null)}
                                className={`shrink-0 px-3 py-1.5 rounded-lg border text-[10px] font-bold uppercase tracking-wider transition-all ${
                                    customStackCategory === null
                                    ? 'bg-cyan-500 text-white border-cyan-500 shadow-lg shadow-cyan-500/20' 
                                    : isDark ? 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10' : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'
                                }`}
                            >
                                ALL
                            </button>
                            <div className={`w-px h-6 mx-1 ${isDark ? 'bg-white/10' : 'bg-black/10'}`}></div>
                            {Object.entries(CATEGORY_ICONS).map(([cat, Icon]) => (
                                <div key={cat} className="relative group shrink-0">
                                    <button
                                        onClick={() => setCustomStackCategory(customStackCategory === cat ? null : cat)}
                                        className={`p-2 rounded-lg border transition-all ${
                                            customStackCategory === cat 
                                            ? 'bg-cyan-500 text-white border-cyan-500 shadow-lg shadow-cyan-500/20' 
                                            : isDark ? 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10' : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'
                                        }`}
                                    >
                                        <Icon size={16} />
                                    </button>
                                    {/* Tooltip */}
                                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 text-[10px] font-bold text-white bg-black rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-20">
                                        {cat}
                                        {/* Little triangle arrow */}
                                        <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-black"></div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="relative mb-3">
                             <Search className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${subTextColor}`} />
                             <input 
                                type="text"
                                placeholder={t.searchPlaceholder}
                                value={customStackSearch}
                                onChange={(e) => setCustomStackSearch(e.target.value)}
                                className={`w-full pl-10 pr-4 py-2 rounded-lg border text-sm ${isDark ? 'bg-black/50 border-white/10 text-white placeholder-gray-500' : 'bg-white border-slate-200 text-slate-800'}`}
                             />
                        </div>

                        <div className="flex justify-between items-center">
                            <span className={`text-xs font-bold uppercase tracking-wider ${subTextColor}`}>
                                {t.selected}: <span className="text-cyan-500">{customStackSelection.length}</span>
                            </span>
                            <button 
                                onClick={() => setCustomStackSelection([])}
                                className={`text-xs hover:underline ${isDark ? 'text-gray-400 hover:text-white' : 'text-slate-500 hover:text-slate-800'}`}
                            >
                                Clear All
                            </button>
                        </div>
                    </div>

                    {/* Skills Grid */}
                    <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                            {SKILLS
                                .filter(s => {
                                    const matchSearch = s.name.toLowerCase().includes(customStackSearch.toLowerCase());
                                    const matchCat = customStackCategory ? s.category === customStackCategory : true;
                                    return matchSearch && matchCat;
                                })
                                .map(skill => (
                                <button
                                    key={skill.id}
                                    onClick={() => toggleCustomSkill(skill.name)}
                                    className={`
                                        group relative p-3 rounded-lg border text-left transition-all duration-200
                                        ${customStackSelection.includes(skill.name)
                                            ? 'bg-cyan-500/10 border-cyan-500/50' 
                                            : isDark ? 'bg-white/5 border-white/5 hover:border-white/20' : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                                        }
                                    `}
                                >
                                    <div className="flex items-center justify-between mb-1">
                                        <span className={`font-bold text-sm ${customStackSelection.includes(skill.name) ? 'text-cyan-500' : textColor}`}>
                                            {skill.name}
                                        </span>
                                        {customStackSelection.includes(skill.name) 
                                            ? <CheckSquare size={16} className="text-cyan-500" />
                                            : <Square size={16} className={`text-gray-500 group-hover:text-gray-400`} />
                                        }
                                    </div>
                                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-black/20 text-gray-500">
                                        {skill.category}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Footer / CTA */}
                    <div className={`p-6 border-t ${borderColor} ${isDark ? 'bg-[#0d1117]' : 'bg-slate-50'}`}>
                        <div className="flex items-center justify-between gap-4">
                            <div className="flex items-center gap-2 text-yellow-500 text-xs font-medium">
                                {!isPro && (
                                    <>
                                        <Lock size={14} />
                                        <span>{t.pro_feature_lock}</span>
                                    </>
                                )}
                            </div>
                            <button 
                                onClick={handleSaveCustomStack}
                                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-bold shadow-lg transition-all hover:scale-105 ${
                                    isPro 
                                    ? 'bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white shadow-cyan-500/20' 
                                    : 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white shadow-yellow-500/20'
                                }`}
                            >
                                {isPro ? <Sparkles size={16} /> : <Lock size={16} />}
                                {t.save_and_preview}
                            </button>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        )}
      </AnimatePresence>

      {/* --- PRICING MODAL (Monetization Feature) with STRIPE FLOW --- */}
      <AnimatePresence>
        {showPricing && (
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm pointer-events-auto"
                onClick={closePricingModal}
            >
                <motion.div
                    initial={{ scale: 0.9, y: 20 }}
                    animate={{ scale: 1, y: 0 }}
                    exit={{ scale: 0.9, y: 20 }}
                    className={`w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden border ${isDark ? 'bg-[#0a0a0a] border-white/10' : 'bg-white border-slate-200'}`}
                    onClick={e => e.stopPropagation()}
                >
                    {/* --- STEP 1: PLAN SELECTION --- */}
                    {paymentStep === 'plan' && (
                        <div className="p-8 text-center relative">
                            <button onClick={closePricingModal} className={`absolute top-4 right-4 p-2 rounded-full ${isDark ? 'bg-white/5 hover:bg-white/10' : 'bg-black/5 hover:bg-black/10'}`}>
                                <X size={20} className={textColor} />
                            </button>
                            <h2 className={`text-3xl font-bold mb-2 ${textColor}`}>{t.pricing_title}</h2>
                            <p className={`mb-8 ${subTextColor}`}>{t.pricing_desc}</p>

                            <div className="grid md:grid-cols-2 gap-4 text-left">
                                {/* FREE PLAN */}
                                <div className={`p-6 rounded-xl border ${isDark ? 'bg-white/5 border-white/5' : 'bg-slate-50 border-slate-100'}`}>
                                    <h3 className={`text-xl font-bold mb-1 ${textColor}`}>{t.plan_starter}</h3>
                                    <p className={`text-2xl font-bold mb-4 ${textColor}`}>{t.plan_free}</p>
                                    <ul className={`space-y-3 mb-6 text-sm ${subTextColor}`}>
                                        <li className="flex gap-2"><Check size={16} className="text-green-500" /> 1 Public Portfolio</li>
                                        <li className="flex gap-2"><Check size={16} className="text-green-500" /> 20 Skills Limit</li>
                                        <li className="flex gap-2"><Check size={16} className="text-green-500" /> Standard Theme</li>
                                    </ul>
                                    <button className={`w-full py-2 rounded-lg font-bold border ${isDark ? 'border-white/20 text-white hover:bg-white/10' : 'border-slate-300 text-slate-700 hover:bg-slate-100'}`}>
                                        {t.btn_current}
                                    </button>
                                </div>

                                {/* PRO PLAN */}
                                <div className="p-6 rounded-xl border border-yellow-500/30 bg-gradient-to-br from-yellow-500/10 to-orange-500/5 relative overflow-hidden">
                                    <div className="absolute top-0 right-0 bg-yellow-500 text-white text-[10px] font-bold px-3 py-1 rounded-bl-xl">POPULAR</div>
                                    <h3 className={`text-xl font-bold mb-1 ${textColor}`}>{t.plan_pro}</h3>
                                    <div className="flex items-baseline gap-1 mb-4">
                                        <p className={`text-2xl font-bold ${textColor}`}>$9</p>
                                        <p className="text-xs text-gray-500">/mo</p>
                                    </div>
                                    <ul className={`space-y-3 mb-6 text-sm ${textColor}`}>
                                        <li className="flex gap-2"><Globe size={16} className="text-yellow-500" /> Custom Domain</li>
                                        <li className="flex gap-2"><Github size={16} className="text-yellow-500" /> Auto-sync from GitHub</li>
                                        <li className="flex gap-2"><BarChart3 size={16} className="text-yellow-500" /> Visitor Analytics</li>
                                        <li className="flex gap-2"><Crown size={16} className="text-yellow-500" /> Unlimited Skills & Themes</li>
                                    </ul>
                                    <button 
                                        onClick={handleCheckoutStart}
                                        className="w-full py-2 rounded-lg font-bold bg-gradient-to-r from-yellow-500 to-orange-500 text-white hover:shadow-lg hover:shadow-orange-500/20 transition-all transform hover:scale-[1.02]"
                                    >
                                        {t.btn_upgrade}
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* --- STEP 2: CHECKOUT UI (Stripe-like) --- */}
                    {(paymentStep === 'checkout' || paymentStep === 'processing') && (
                        <div className="flex flex-col h-full">
                            <div className={`p-4 border-b flex items-center justify-between ${borderColor} ${isDark ? 'bg-white/5' : 'bg-slate-50'}`}>
                                <button onClick={() => setPaymentStep('plan')} className={`flex items-center gap-1 text-xs font-bold ${subTextColor} hover:${textColor}`}>
                                    <ChevronLeft size={16} /> Back
                                </button>
                                <div className="flex items-center gap-2 text-xs font-bold text-green-500">
                                    <ShieldCheck size={16} /> Secure Checkout
                                </div>
                            </div>
                            
                            <div className="flex flex-col md:flex-row h-full">
                                {/* Order Summary */}
                                <div className={`p-6 md:w-1/2 border-r ${borderColor}`}>
                                    <h3 className={`text-sm font-bold uppercase tracking-wider mb-4 ${subTextColor}`}>Order Summary</h3>
                                    <div className="flex items-start gap-4 mb-4">
                                        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center text-white">
                                            <Crown size={20} />
                                        </div>
                                        <div>
                                            <h4 className={`font-bold ${textColor}`}>Pro Developer Plan</h4>
                                            <p className="text-xs text-gray-500">Billed Monthly</p>
                                        </div>
                                        <div className={`ml-auto font-bold ${textColor}`}>$9.00</div>
                                    </div>
                                    <div className={`border-t pt-4 mt-4 flex justify-between items-center ${borderColor}`}>
                                        <span className={`font-bold ${textColor}`}>Total due today</span>
                                        <span className={`text-xl font-bold ${textColor}`}>$9.00</span>
                                    </div>
                                </div>

                                {/* Payment Details (Mock Stripe Elements) */}
                                <div className="p-6 md:w-1/2 relative">
                                    <h3 className={`text-sm font-bold uppercase tracking-wider mb-4 ${subTextColor}`}>Payment Details</h3>
                                    
                                    <div className="space-y-4">
                                        <div>
                                            <label className={`block text-xs font-bold mb-1 ${subTextColor}`}>Card Information</label>
                                            <div className={`border rounded-lg overflow-hidden flex items-center px-3 py-2 ${isDark ? 'bg-black border-white/20' : 'bg-white border-slate-300'}`}>
                                                <CreditCard size={16} className="text-gray-500 mr-2" />
                                                <input 
                                                    type="text" 
                                                    placeholder="0000 0000 0000 0000" 
                                                    className={`w-full bg-transparent outline-none text-sm font-mono ${textColor}`}
                                                    defaultValue="4242 4242 4242 4242"
                                                />
                                            </div>
                                            <div className="flex gap-2 mt-2">
                                                <div className={`w-1/2 border rounded-lg px-3 py-2 ${isDark ? 'bg-black border-white/20' : 'bg-white border-slate-300'}`}>
                                                    <input 
                                                        type="text" 
                                                        placeholder="MM / YY" 
                                                        className={`w-full bg-transparent outline-none text-sm font-mono ${textColor}`}
                                                        defaultValue="12 / 25"
                                                    />
                                                </div>
                                                <div className={`w-1/2 border rounded-lg px-3 py-2 ${isDark ? 'bg-black border-white/20' : 'bg-white border-slate-300'}`}>
                                                    <input 
                                                        type="text" 
                                                        placeholder="CVC" 
                                                        className={`w-full bg-transparent outline-none text-sm font-mono ${textColor}`}
                                                        defaultValue="123"
                                                    />
                                                </div>
                                            </div>
                                        </div>

                                        <div>
                                            <label className={`block text-xs font-bold mb-1 ${subTextColor}`}>Cardholder Name</label>
                                            <div className={`border rounded-lg px-3 py-2 ${isDark ? 'bg-black border-white/20' : 'bg-white border-slate-300'}`}>
                                                <input 
                                                    type="text" 
                                                    placeholder="Name on card" 
                                                    className={`w-full bg-transparent outline-none text-sm ${textColor}`}
                                                    defaultValue="John Doe"
                                                />
                                            </div>
                                        </div>

                                        <button 
                                            onClick={handlePay}
                                            disabled={paymentStep === 'processing'}
                                            className={`w-full py-3 rounded-lg font-bold text-white shadow-lg transition-all flex items-center justify-center gap-2 mt-4
                                                ${paymentStep === 'processing' 
                                                    ? 'bg-gray-600 cursor-not-allowed' 
                                                    : 'bg-cyan-600 hover:bg-cyan-500 hover:shadow-cyan-500/25'
                                                }`}
                                        >
                                            {paymentStep === 'processing' ? (
                                                <>
                                                    <Loader2 size={18} className="animate-spin" /> Processing...
                                                </>
                                            ) : (
                                                `Pay $9.00`
                                            )}
                                        </button>
                                        <p className="text-[10px] text-center text-gray-500 mt-2">
                                            Powered by <span className="font-bold text-gray-400">Stripe</span>
                                        </p>
                                    </div>
                                    
                                    {/* Overlay blocker during processing */}
                                    {paymentStep === 'processing' && (
                                        <div className="absolute inset-0 bg-black/50 backdrop-blur-[1px] rounded-lg z-10 flex items-center justify-center">
                                            {/* Loader is already in button, just blocking interaction */}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* --- STEP 3: SUCCESS STATE --- */}
                    {paymentStep === 'success' && (
                        <div className="p-12 text-center flex flex-col items-center justify-center h-full">
                            <motion.div 
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className="w-20 h-20 rounded-full bg-green-500 flex items-center justify-center text-white mb-6 shadow-xl shadow-green-500/30"
                            >
                                <Check size={40} strokeWidth={3} />
                            </motion.div>
                            <h2 className={`text-3xl font-bold mb-2 ${textColor}`}>Payment Successful!</h2>
                            <p className={`mb-8 ${subTextColor}`}>Welcome to My.Stack Pro. Your account has been upgraded.</p>
                            <button 
                                onClick={closePricingModal}
                                className="px-8 py-3 bg-white text-black font-bold rounded-full hover:bg-gray-200 transition-colors"
                            >
                                Start Creating
                            </button>
                        </div>
                    )}
                </motion.div>
            </motion.div>
        )}
      </AnimatePresence>

      {/* Skill Detail Modal */}
      <AnimatePresence>
        {activeSkill && (
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 50 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className={`absolute top-0 right-0 h-full w-full md:w-[450px] border-l p-6 md:p-8 shadow-2xl overflow-y-auto pointer-events-auto z-[100] flex flex-col ${modalBg} backdrop-blur-2xl ${borderColor}`}
          >
              <button 
                onClick={onClose}
                className={`absolute top-6 right-6 transition-colors rounded-full p-2 z-30 ${isDark ? 'text-white/50 hover:text-white bg-white/5 hover:bg-white/10' : 'text-slate-400 hover:text-slate-700 bg-black/5 hover:bg-black/10'}`}
              >
                <X size={24} />
              </button>

              <div className="mt-8 relative flex-grow">
                {/* Background Glow */}
                <div 
                    className="absolute -top-20 -left-20 w-64 h-64 rounded-full blur-[100px] opacity-10 pointer-events-none"
                    style={{ backgroundColor: activeSkill.color }}
                />

                {/* Header Section */}
                <div className="flex items-center gap-4 mb-6 relative z-10">
                    <div 
                        className="w-16 h-16 rounded-xl flex items-center justify-center text-2xl font-bold text-black shadow-lg" 
                        style={{ backgroundColor: activeSkill.color }}
                    >
                        {activeSkill.abbr}
                    </div>
                    <div>
                        <h2 className={`text-3xl font-bold leading-none ${textColor}`}>{activeSkill.name}</h2>
                        <span className="text-cyan-500 text-sm font-medium">{activeSkill.category}</span>
                    </div>
                </div>

                <p className={`text-sm leading-relaxed mb-6 font-light border-b pb-6 ${subTextColor} ${borderColor}`}>
                  {activeSkill.description}
                </p>

                {/* --- MONETIZATION: EDUCATION / AFFILIATE LINK --- */}
                <a 
                    href={`https://www.udemy.com/courses/search/?q=${activeSkill.name}`} 
                    target="_blank" 
                    rel="noreferrer"
                    className="mb-6 group relative w-full p-4 rounded-xl border border-blue-500/30 bg-blue-500/5 hover:bg-blue-500/10 transition-all flex items-center justify-between overflow-hidden"
                >
                    <div className="absolute top-0 left-0 w-1 h-full bg-blue-500"></div>
                    <div>
                        <p className={`text-xs font-bold uppercase tracking-wider text-blue-500 mb-1`}>{t.learn_more} {activeSkill.name}</p>
                        <p className={`text-sm font-semibold ${textColor}`}>{t.master_skill}</p>
                    </div>
                    <ExternalLink size={16} className="text-blue-500 group-hover:translate-x-1 transition-transform" />
                </a>

                {/* --- LOCKED ANALYTICS FEATURE (Upsell) --- */}
                <div className={`mb-6 p-4 rounded-xl border border-dashed flex flex-col items-center text-center gap-2 ${isDark ? 'border-white/10 bg-white/5' : 'border-black/10 bg-black/5'}`}>
                    {isPro ? (
                        <div className="w-full">
                            <div className="flex items-center gap-2 mb-2 text-green-500 font-bold justify-center">
                                <Check size={16} /> Data Unlocked
                            </div>
                            <div className="h-32 bg-gradient-to-t from-cyan-500/20 to-transparent rounded flex items-end justify-center pb-2">
                                <span className="text-xs text-cyan-500">Search Trend Visualization</span>
                            </div>
                        </div>
                    ) : (
                        <>
                            <div className="p-2 rounded-full bg-yellow-500/20 text-yellow-500">
                                <Lock size={16} />
                            </div>
                            <div>
                                <p className={`text-sm font-bold ${textColor}`}>{t.recruiter_insights}</p>
                                <p className={`text-xs ${subTextColor}`}>See how many companies searched for {activeSkill.name}</p>
                            </div>
                            <button 
                                onClick={() => setShowPricing(true)}
                                className="text-xs font-bold text-yellow-500 hover:text-yellow-400 mt-1"
                            >
                                {t.unlock_data}
                            </button>
                        </>
                    )}
                </div>

                {/* --- CARD 1: package.json --- */}
                <div className={`border rounded-xl overflow-hidden mb-4 font-mono text-sm shadow-md ${borderColor} ${isDark ? 'bg-[#0d1117]' : 'bg-white'}`}>
                   <div className={`flex items-center justify-between px-4 py-3 border-b ${borderColor} ${isDark ? 'bg-white/5' : 'bg-slate-50'}`}>
                    <span className={`font-bold ${subTextColor}`}>package.json</span>
                  </div>
                  <div className={`p-4 ${isDark ? 'bg-[#0d1117]' : 'bg-white'}`}>
                     <div className="space-y-1 mb-4 font-mono leading-relaxed">
                         <p className={isDark ? 'text-gray-300' : 'text-slate-600'}>
                             <span className="text-blue-500">"name"</span>: <span className="text-green-500">"{repoInfo.repo}"</span>,
                         </p>
                         <p className={isDark ? 'text-gray-300' : 'text-slate-600'}>
                             <span className="text-blue-500">"repository"</span>: <span className="text-green-500">"{repoInfo.author}/{repoInfo.repo}"</span>,
                         </p>
                         <p className={isDark ? 'text-gray-300' : 'text-slate-600'}>
                             <span className="text-blue-500">"version"</span>: <span className="text-green-500">"{version}"</span>,
                         </p>
                         <p className={isDark ? 'text-gray-300' : 'text-slate-600'}>
                             <span className="text-blue-500">"license"</span>: <span className="text-green-500">"MIT"</span>
                         </p>
                     </div>
                     <a 
                        href={`https://github.com/${repoInfo.author}/${repoInfo.repo}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`w-full border py-2.5 rounded-lg flex items-center justify-center gap-2 transition-all group mt-2 ${isDark ? 'bg-[#21262d] hover:bg-[#30363d] border-white/10 text-white' : 'bg-slate-50 hover:bg-slate-100 border-black/10 text-slate-700'}`}
                     >
                        <Github size={16} className={`${isDark ? 'text-gray-400 group-hover:text-white' : 'text-slate-500 group-hover:text-slate-800'}`} />
                        <span className="text-xs font-bold text-green-500">$ gh browse</span>
                     </a>
                  </div>
                </div>

                {/* --- CARD 2: Installation --- */}
                <div className={`border rounded-xl overflow-hidden mb-4 font-mono text-sm shadow-md ${borderColor} ${isDark ? 'bg-[#0d1117]' : 'bg-white'}`}>
                    <div className={`flex items-center justify-between px-4 py-3 border-b ${borderColor} ${isDark ? 'bg-white/5' : 'bg-slate-50'}`}>
                        <span className={`flex items-center gap-2 font-bold ${subTextColor}`}>
                            <span className="text-gray-400">$</span> {t.project_setup}
                        </span>
                        <a 
                            href={getDocLink()}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-500 hover:text-blue-400 flex items-center gap-1 text-xs"
                        >
                            Doc <ExternalLink size={12} />
                        </a>
                    </div>
                    <div className={`p-4 ${isDark ? 'bg-[#0d1117]' : 'bg-white'}`}>
                        <div className="flex gap-2 mb-3">
                             {(['npx', 'bunx', 'pnpm'] as PackageManager[]).map((pm) => (
                                 <button
                                    key={pm}
                                    onClick={() => setActivePm(pm)}
                                    className={`
                                        px-3 py-1 rounded-md text-xs font-medium transition-colors
                                        ${activePm === pm 
                                            ? (isDark ? 'bg-white/10 text-white' : 'bg-slate-200 text-slate-900')
                                            : (isDark ? 'bg-transparent text-gray-500 hover:text-gray-300' : 'bg-transparent text-slate-400 hover:text-slate-600')
                                        }
                                    `}
                                 >
                                     {pm}
                                 </button>
                             ))}
                        </div>
                        <div className={`rounded-lg p-3 flex justify-between items-center border group ${isDark ? 'bg-black border-white/10' : 'bg-slate-900 border-black/10'}`}>
                            <code className="text-green-400 text-xs md:text-sm truncate mr-2 font-mono">
                                {getInstallCommand()}
                            </code>
                            <button 
                                onClick={() => handleCopy(getInstallCommand())}
                                className="text-gray-500 hover:text-white transition-colors"
                            >
                                {copied ? <Check size={16} className="text-green-500" /> : <Copy size={16} />}
                            </button>
                        </div>
                    </div>
                </div>

              </div>

              {/* Simple Close Button at bottom */}
              <div className="mt-auto pt-4 pb-4">
                  <button 
                      onClick={onClose}
                      className={`w-full bg-transparent py-3 rounded-xl font-bold text-xs transition-colors border border-dashed ${isDark ? 'text-white/40 hover:bg-white/5 hover:text-white border-white/10 hover:border-white/30' : 'text-slate-400 hover:bg-black/5 hover:text-slate-700 border-black/10 hover:border-black/30'}`}
                  >
                      {t.close_terminal}
                  </button>
              </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
