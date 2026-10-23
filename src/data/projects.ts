// Portfolio project showcase data.

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  technologies: string[];
  features: string[];
  image: string;
  demoUrl?: string;
  githubUrl?: string;
  category: "mobile" | "web" | "ai";
}

export const projects: Project[] = [
  {
    id: "START UP ",
    title: "Free and Open-Source Next.js Template for Startup & SaaS",
    description:
      "Startup is free Next.js template for startups and SaaS business websites comes with all the essential pages, components, and sections you need to launch a complete business website, built-with Next 16.x and Tailwind CSS..",
    longDescription:
  "This project is a modern, free, and open-source Next.js template designed for startups and SaaS businesses. It includes all essential pages, reusable components, and responsive sections required to launch a professional business website. Built with Next.js and Tailwind CSS, the template focuses on performance, clean UI design, and scalability. I customized and structured the project to ensure maintainable code, responsive layouts, and developer-friendly components suitable for real-world startup and SaaS use cases.",

      technologies: [
      "TypeScript",
      "React",
      "Vite",
      "Tailwind CSS",
      "shadcn/ui",
      "Aceternity UI",
      "Supabase",
      "REST APIs",
      "Prompt Engineering",
      "OpenAI (LLM-powered Roadmaps)"
    ],
    features: [
      "Goal-based roadmap generation for different tech stacks (web, AI, DSA, etc.)",
      "Step-by-step structured paths with milestones and checkpoints",
      "Clean, modern UI using shadcn/ui and Aceternity components",
      "Forms and inputs to capture user background and preferences",
      "Potential integration with Supabase for auth and persistence",
      "Responsive layout optimized for both desktop and mobile"
    ],
    image: "/images/projects/syncverse/syncverse.webp",
    demoUrl: "https://bentech1.netlify.app/",
    githubUrl: "",
    category: "ai"
  },
  {
    id: "MWASH PORTFOLIO",
    title: "Bernard Mwangi | HTML-CSS-JS  Site",
    description:
      "A passionate Full Stack Developer, ML Engineer and Data Analyst.",
    longDescription:
      "This personal portfolio website represents my professional journey as a Full Stack Developer, ML Engineer, and Data Analyst. It highlights my technical skills, real-world projects, work experience, and certifications in a clean and visually engaging manner. Built with a modern frontend stack, the site focuses on performance, responsiveness, and clarity, ensuring visitors can easily explore my background, achievements, and contact information. The portfolio serves as both a personal brand platform and a central hub for my professional work.",
    technologies: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6)",
      "CSS Variables",
      "Font Awesome",
      "Formspree"
    ],
    features: [
      "Dual-theme (light & dark) with preference saved in local storage",
      "Fully responsive layout for mobile, tablet, and desktop",
      "Smooth scroll-based animations and section transitions",
      "Typing effect in the hero section for dynamic introduction",
      "Functional contact form integrated via Formspree",
      "Interactive pixel grid and clean single-page navigation"
    ],
    image: "/images/projects/portfolio-v1/portfolio4.webp",
    demoUrl: "https://ben-can-code.github.io/portfolio-site/",
    githubUrl: "",
    category: "web"
  },
  {
    id: "community-dashboard",
    title: "COMMUNOR DASHBOARD",
    description:
      "Full-stack dashboard to monitor, analyze, and engage Coders Circle community members.",
    longDescription:
      "A full-stack Community Dashboard & Analytics Portal built for Coders Circle, designed to track member activity, engagement, and growth. The dashboard surfaces key metrics like total members, active users, new joins, and interaction counts, along with charts for engagement trends, retention, and activity heatmaps. It also includes leaderboards for top contributors, an announcements panel for events and updates, and real-time data updates using Supabase, making it a practical tool for managing a growing student-led tech community.",
    technologies: [
      "TypeScript",
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Supabase",
      "Supabase Realtime",
      "Chart.js / Recharts",
      "REST APIs"
    ],
    features: [
      "Dashboard overview with key community KPIs (members, activity, growth)",
      "Interactive charts for engagement trends, member growth, and retention",
      "Leaderboards highlighting most active and top-contributing members",
      "Announcements panel for hackathons, events, and important updates",
      "Real-time updates using Supabase Realtime without manual refresh",
      "Scalable architecture suitable for clubs, communities, and online forums"
    ],
    image: "/images/projects/community-dashboard/community.webp",
     demoUrl: "https://community-dashboard-beige.vercel.app/",
    githubUrl: "",
    category: "web"
  },
  {
    id: "student-result-analyzer",
    title: "Student Result Analyzer | Python Marks Analysis Tool",
    description:
      "Beginner-friendly Python tool to manage and analyze student marks using CSV and pandas.",
    longDescription:
      "Student Result Analyzer is a Python-based mini-project that manages and analyzes student marks stored in CSV files. It provides utilities to add and view student records, compute statistics like averages, toppers, and lowest scorers, and visualize marks using bar charts. Built using pandas and matplotlib, the project is designed as a beginner-friendly step into data analysis and Python scripting, with clear structure and potential extensions like PDF export or GUI.",
    technologies: [
      "Python",
      "pandas",
      "matplotlib",
      "CSV (File-based Storage)"
    ],
    features: [
      "Add and manage student mark records via a simple interface",
      "View complete dataset directly from CSV",
      "Analyze averages, toppers, and lowest scorers per subject",
      "Plot subject-wise marks using bar charts with matplotlib",
      "Search functionality by roll number",
      "Extendable base for future features like GUI or PDF reports"
    ],
    image:"/images/student-result-analyzer/result.webp",
    githubUrl: "",
    category: "ai"
  },
  {
    id: "akilix-ai",
    title: "AKILIX AI — Natural Language Programming Ecosystem",
    description:
      "An AI and NLP project exploring natural-language processing and language-based programming, with intelligent text interaction and chatbot capabilities.",
    longDescription:
      "AKILIX AI explores natural-language processing and language-based programming features, including intelligent text interaction and chatbot capabilities.",
    technologies: ["Python", "AI", "Natural Language Processing"],
    features: [
      "Natural-language processing experiments",
      "Language-based programming features",
      "Intelligent text interaction and chatbot capabilities"
    ],
    image: "",
    githubUrl: "https://github.com/ben-can-code/akilix",
    category: "ai"
  },
  {
    id: "benz-online-banking",
    title: "Benz Online Banking — Digital Banking System",
    description:
      "A digital banking application concept focused on banking interfaces and financial transaction workflows.",
    longDescription:
      "Benz Online Banking brings digital banking services into a web-based experience, with a focus on banking interfaces and financial transaction workflows.",
    technologies: ["Web App", "Digital Banking", "Financial Workflows"],
    features: [
      "Web-based banking experience",
      "Banking interface concept",
      "Financial transaction workflows"
    ],
    image: "",
    githubUrl: "https://github.com/ben-can-code/benz-online-banking",
    category: "web"
  },
  {
    id: "codealpha-flashcard-quiz",
    title: "CodeAlpha Flashcard Quiz — Mobile App",
    description:
      "A mobile flashcard and quiz app for practicing questions, testing knowledge, and self-assessment.",
    longDescription:
      "CodeAlpha Flashcard Quiz is a mobile learning application that helps users practise questions, test their knowledge, and improve through interactive flashcards and quizzes.",
    technologies: ["Mobile App", "Flashcards", "Quizzes"],
    features: [
      "Interactive flashcards",
      "Knowledge-check quizzes",
      "Self-assessment for independent learning"
    ],
    image: "",
    githubUrl: "https://github.com/ben-can-code/CodeAlpha_FlashcardQuizApp",
    category: "mobile"
  },
  {
    id: "quotespark",
    title: "QuoteSpark — Inspirational Quotes Mobile App",
    description:
      "A mobile app for discovering daily inspirational quotes and sharing positive messages.",
    longDescription:
      "QuoteSpark presents inspirational quotes in an engaging mobile experience, with a focus on daily motivation and shareable positive messages.",
    technologies: ["Mobile App", "React Native", "Expo"],
    features: [
      "Inspirational quotes in a mobile-friendly experience",
      "Daily motivation",
      "Shareable positive messages"
    ],
    image: "",
    githubUrl: "https://github.com/ben-can-code/CodeAlpha_QuoteSpark",
    category: "mobile"
  },
  {
    id: "gpt2-text-generator",
    title: "GPT-2 Text Generator",
    description:
      "A machine-learning project exploring automated text generation with the GPT-2 language model.",
    longDescription:
      "GPT-2 Text Generator explores generative AI by producing coherent text from an input prompt using the GPT-2 language model.",
    technologies: ["Python", "GPT-2", "Hugging Face Transformers"],
    features: [
      "Generates text from an input prompt",
      "Explores GPT-2 language model capabilities",
      "Demonstrates generative AI text output"
    ],
    image: "",
    githubUrl: "https://github.com/ben-can-code/gpt2-text-generator",
    category: "ai"
  },
  {
    id: "i-pato",
    title: "I-Pato — Mobile FinTech and Digital Payments",
    description:
      "A mobile finance app concept for convenient digital services, including planned payments, savings, linked accounts, and transaction verification.",
    longDescription:
      "I-Pato is a mobile finance application concept focused on digital financial services. Planned capabilities include payments, savings, linked accounts, and additional transaction verification.",
    technologies: ["React Native", "Expo", "Firebase", "JavaScript / TypeScript"],
    features: [
      "Planned digital payment capabilities",
      "Planned savings and linked-account features",
      "Additional transaction verification"
    ],
    image: "/images/projects/i-pato/onboarding.jfif",
    githubUrl: "https://github.com/ben-can-code/i-pato-",
    category: "mobile"
  },
  {
    id: "nexabank",
    title: "NexaBank — Spring Boot Banking Application",
    description:
      "A full-stack banking application with customer accounts, transfers, and transaction history.",
    longDescription:
      "NexaBank demonstrates full-stack banking workflows, including customer registration and authentication, role-based access, account management, transfers, and transaction history.",
    technologies: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "Spring Data JPA",
      "Hibernate",
      "H2 Database"
    ],
    features: [
      "Customer registration and authentication",
      "Role-based access and account management",
      "Transfers and transaction history"
    ],
    image: "/images/projects/javabanking/customer-dashboard.png",
    githubUrl: "https://github.com/ben-can-code/javabanking",
    category: "web"
  },
  {
    id: "jezz-bakery",
    title: "Jezz Bakery — Bakery Website",
    description:
      "A bakery website for showcasing products and helping customers browse the bakery's offerings.",
    longDescription:
      "Jezz Bakery establishes an online presence for a bakery, focusing on product presentation and straightforward customer browsing.",
    technologies: ["Website", "Product Showcase"],
    features: [
      "Bakery product presentation",
      "Online business presence",
      "Customer product browsing"
    ],
    image: "/images/projects/jezz-bakery/products.png",
    githubUrl: "https://github.com/ben-can-code/jezz-bakery",
    category: "web"
  },
  {
    id: "nlp-work",
    title: "NLP Work — Natural Language Processing Projects",
    description:
      "A collection of practical projects exploring computational approaches to text and language.",
    longDescription:
      "NLP Work brings together practical natural-language processing exercises and projects exploring computational approaches to text and language.",
    technologies: ["Python", "Natural Language Processing"],
    features: [
      "Practical NLP exercises",
      "Computational text and language exploration",
      "Foundational language-technology examples"
    ],
    image: "",
    githubUrl: "https://github.com/ben-can-code/NLP-WORK",
    category: "ai"
  },
  {
    id: "smart-kilimo",
    title: "Smart Kilimo — Intelligent Agricultural Ecosystem",
    description:
      "A private AI-enabled agricultural ecosystem connecting Kenyan farmers, buyers, and suppliers.",
    longDescription:
      "Smart Kilimo is a private agricultural marketplace concept combining crop trading, market insights, crop-price prediction, and AI-assisted plant disease identification to help farmers improve market access and make informed decisions.",
    technologies: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Python",
      "TensorFlow"
    ],
    features: [
      "Digital marketplace connecting farmers, buyers, and suppliers",
      "Agricultural market insights and crop-price prediction",
      "AI-assisted plant disease identification"
    ],
    image: "",
    category: "web"
  }
];

export const projectsWithImagesFirst = [...projects].sort(
  (first, second) => Number(Boolean(second.image)) - Number(Boolean(first.image)),
);
