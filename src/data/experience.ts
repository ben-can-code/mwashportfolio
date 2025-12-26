// ==============================
// Experience Data Types & Store
// ==============================

export interface Experience {
  id: string;
  company: string;
  role: string;
  duration: string;
  location: string;
  description: string;
  achievements: string[];
  technologies: string[];
  logo?: string;
  type:
    | "internship"
    | "part-time"
    | "full-time"
    | "contract"
    | "apprenticeship";
}

export const experienceData: Experience[] = [
  {
    id: "microsoft-geotek-intern",
    company: "Microsoft x Geotek",
    role: "Product Development & Testing Intern",
    duration: "Feb 2024 – Aug 2024",
    location: "Kenya · Remote",
    description:
      "Contributed to product development initiatives through design support, prototyping, testing, and performance optimization in a collaborative industry environment.",
    achievements: [
      "Assisted in product design, prototyping, and performance optimization",
      "Conducted product testing and quality assurance to meet technical standards",
      "Collaborated with cross-functional teams from Microsoft and Geotek",
      "Applied agile workflows for continuous product improvement",
      "Strengthened understanding of product lifecycle management",
    ],
    technologies: [
      "Product Development",
      "Product Testing",
      "Quality Assurance",
      "Agile Methodologies",
      "Project Management",
    ],
    type: "internship",
  },

  {
    id: "kasneb-it-consultant",
    company: "KASNEB",
    role: "IT Consultant / Examination Supervisor",
    duration: "Dec 2023",
    location: "Nairobi County, Kenya · On-site",
    description:
      "Provided IT consultancy and supervised computer-based examinations to ensure reliable ICT operations and examination integrity.",
    achievements: [
      "Supervised computer-based examinations and enforced compliance",
      "Monitored and troubleshot ICT systems during exams",
      "Provided real-time technical support to candidates and staff",
      "Maintained secure and efficient examination environments",
    ],
    technologies: [
      "ICT Support",
      "System Monitoring",
      "Technical Troubleshooting",
      "Exam Technologies",
      "Professional Communication",
    ],
    type: "contract",
  },

  {
    id: "power-learn-project",
    company: "Power Learn Project",
    role: "Software Development Trainee",
    duration: "Sep 2023 – Dec 2023",
    location: "Kenya · Remote",
    description:
      "Completed a 16-week intensive software development training program delivered in partnership with Emurgo Africa.",
    achievements: [
      "Completed structured technical and soft-skills training",
      "Worked on hands-on coding and problem-solving exercises",
      "Developed strong foundations for real-world software development",
      "Improved teamwork, communication, and professional readiness",
    ],
    technologies: [
      "Python",
      "Web Development",
      "Problem Solving",
      "Software Development Fundamentals",
    ],
    type: "internship",
  },

  {
    id: "kca-university-ict-officer",
    company: "KCA University",
    role: "ICT Officer",
    duration: "May 2023 – Dec 2023",
    location: "Nairobi County, Kenya · On-site",
    description:
      "Provided technical support and maintained ICT infrastructure to ensure smooth academic and administrative operations.",
    achievements: [
      "Provided technical support to staff and students",
      "Installed, configured, and maintained hardware and software",
      "Managed computer labs and user accounts",
      "Recognized for strong performance leading to consultancy opportunities",
    ],
    technologies: [
      "IT Support",
      "Systems Maintenance",
      "Network Operations",
      "ICT Infrastructure",
    ],
    type: "internship",
  },

  {
    id: "adanian-labs-team-leader",
    company: "Adanian Labs",
    role: "Team Leader (ICT Program)",
    duration: "Mar 2022 – Nov 2023",
    location: "Kenya · Remote",
    description:
      "Completed the ICT Program organized by Adanian Labs in partnership with Family Bank Foundation, focusing on digital skills and innovation.",
    achievements: [
      "Led and coordinated teams during ICT program activities",
      "Participated in hands-on digital and ICT skills training",
      "Received mentorship and exposure to emerging technologies",
      "Developed leadership, teamwork, and problem-solving skills",
    ],
    technologies: [
      "Software Development",
      "Leadership",
      "ICT Skills",
      "Team Coordination",
      "Innovation",
    ],
    type: "apprenticeship",
  },
];
