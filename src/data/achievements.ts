// Leadership and achievements data test

export interface Achievement {
  id: string;
  title: string;
  organization: string;
  description: string;
  impact: string[];
  
}

export const achievementsData: Achievement[] = [
  {
    id: "smart-kilimo",
    title: "Founder & Developer",
    organization: "Smart Kilimo",
    description:
      "Founded and developed Smart Kilimo, an AI-powered agricultural technology ecosystem designed to connect farmers, buyers, and agricultural suppliers. Its vision combines agricultural commerce, data-driven insights, and accessible technology to help farmers make informed decisions and strengthen connections across the agricultural value chain in Kenya and beyond.",
    impact: [
      "Designed an integrated ecosystem for agricultural trade and market information",
      "Designed to incorporate AI, machine learning, NLP, crop disease detection, and market-price prediction",
      "Modular architecture supports specialized agricultural applications and training modules",
      "Aims to make agricultural tools and data-driven insights more accessible to farmers",
    ],
  },
];

// Education data
export interface Education {
  id: string;
  institution: string;
  degree: string;
  duration: string;
  location: string;
  
}

export const educationData: Education[] = [
  {
    id: "mku",
    institution: "Mount Kenya University",
    degree: "Bachelor of Science in Computer Science",
    duration: "2024 - 2028",
    location: "Thika, Kenya",
  },
];
