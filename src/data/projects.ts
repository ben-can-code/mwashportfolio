// Projects data from Ujjwal's portfolio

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
  category: "mobile" | "web" | "blockchain" | "ai";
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
  }
];
