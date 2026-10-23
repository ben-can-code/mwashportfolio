"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Sprout } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { ShootingStars } from "@/components/ui/shooting-stars";
import { StarsBackground } from "@/components/ui/stars-background";

const achievements = [
  {
    icon: () => <Sprout className="h-7 w-7 text-green-400" aria-hidden="true" />,
    title: "Founder & Developer of Smart Kilimo",
    description:
      "Founded and developed Smart Kilimo, an AI-powered agricultural technology ecosystem designed to connect farmers, buyers, and suppliers. Its integrated vision brings together agricultural commerce, market insights, and intelligent tools to support informed decisions.",
    metric: "AI • Agriculture • Market Access",
  },
  {
    icon: () => (
      <Image
        src="https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg"
        alt="AWS Logo"
        width={28}
        height={28}
        className="object-contain"
      />
    ),
    title: "AWS Training & Certification Badge",
    description:
      "Earned a digital badge from Amazon Web Services Training and Certification, demonstrating foundational cloud knowledge and hands-on learning commitment.",
    metric: "Sep 18 – Oct 21",
  },
  {
    icon: () => (
      <Image
        src="https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg"
        alt="IBM Logo"
        width={24}
        height={24}
        className="object-contain brightness-125"
      />
    ),
    title: "IBM SkillsBuild Digital Credential",
    description:
      "Earned an IBM SkillsBuild digital credential in Artificial Intelligence Fundamentals, showcasing dedication to AI learning and professional skill development.",
    metric: "Artificial Intelligence Fundamentals",
  },
  {
    icon: () => (
      <Image
        src="https://upload.wikimedia.org/wikipedia/commons/0/0e/Cisco_academy_logo.svg"
        alt="Cisco Logo"
        width={28}
        height={28}
        className="object-contain"
      />
    ),
    title: "Introduction to Data Science",
    description:
      "Successfully completed the Introduction to Data Science course through Cisco Networking Academy, gaining foundational knowledge in data analysis and insights.",
    metric: "Cisco • May – Aug",
  },
  {
    icon: () => (
      <Image
        src="https://upload.wikimedia.org/wikipedia/commons/0/0e/Cisco_academy_logo.svg"
        alt="Cisco Logo"
        width={28}
        height={28}
        className="object-contain"
      />
    ),
    title: "Python Essentials 1",
    description:
      "Completed Python Essentials 1 through Cisco Networking Academy, building a strong foundation in Python programming and problem-solving.",
    metric: "Cisco • May – Aug",
  },
  {
    icon: () => (
      <Image
        src="https://upload.wikimedia.org/wikipedia/commons/0/0e/Cisco_academy_logo.svg"
        alt="Cisco Logo"
        width={28}
        height={28}
        className="object-contain"
      />
    ),
    title: "Artificial Intelligence Fundamentals",
    description:
      "Earned a Cisco digital badge in Artificial Intelligence Fundamentals, covering core AI concepts and real-world applications.",
    metric: "Cisco • May – Aug",
  },
  {
    icon: () => (
      <Image
        src="https://powerlearnproject.org/wp-content/uploads/2022/03/PLP-Logo.png"
        alt="Power Learn Project Logo"
        width={28}
        height={28}
        className="object-contain"
      />
    ),
    title: "Power Learn Project Certification",
    description:
      "Completed an intensive 8-month training program focused on software development, problem-solving, and practical technology skills.",
    metric: "Feb 2022 – Oct 2022",
  },
  {
    icon: () => (
      <Image
        src="https://adanianlabs.io/wp-content/uploads/2021/09/adanian-labs-logo.png"
        alt="Adanian Lab Logo"
        width={28}
        height={28}
        className="object-contain"
      />
    ),
    title: "Family Bank Foundation & Adanian Lab Program",
    description:
      "Earned a certification through the Family Bank Foundation in partnership with Adanian Lab, focused on digital skills, innovation, and real-world project experience.",
    metric: "May 2022 – Mar 2023",
  },
];


export function Achievements() {
  return (
    <section
      id="achievements"
      className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden bg-black text-white"
    >
      {/* 🌌 Starry Sky Background */}
      <ShootingStars />
      <StarsBackground />

      {/* Subtle vignette for focus */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.85),transparent_85%)] pointer-events-none" />

      {/* Header */}
      <div className="relative z-10 text-center mb-16 px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-6xl font-extrabold bg-clip-text text-transparent bg-gradient-to-b from-gray-200 via-white to-gray-400 drop-shadow-lg"
        >
          Achievements & Impact
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-gray-400 text-lg max-w-2xl mx-auto mt-4 leading-relaxed"
        >
          Showcasing milestones of innovation, collaboration, and real-world impact through
          technology and leadership.
        </motion.p>
      </div>

      {/* Cards Grid */}
      <div className="relative z-10 container mx-auto px-6 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        {achievements.map((achievement, index) => {
          const Icon = achievement.icon;
          return (
            <motion.div
              key={achievement.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="flex"
            >
              <Card
                className="
                  relative group
                  bg-gradient-to-b from-neutral-900/70 to-neutral-800/30
                  backdrop-blur-xl
                  border border-white/10
                  shadow-[0_0_25px_rgba(255,255,255,0.05)]
                  rounded-2xl
                  p-6
                  flex flex-col justify-between
                  w-full h-full
                  hover:scale-[1.04]
                  hover:border-white/20
                  transition-all duration-500
                  min-h-[360px]
                "
              >
                {/* Glow effect on hover */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08),transparent_60%)] transition-opacity duration-700" />

                <CardContent className="relative text-center z-10 flex flex-col items-center justify-between h-full">
                  <div className="mx-auto w-16 h-16 bg-gradient-to-tr from-gray-600/20 to-gray-300/10 rounded-full flex items-center justify-center mb-5 group-hover:from-white/20 transition-all duration-500">
                    <Icon />
                  </div>
                  <div>
                    <h3 className="font-bold text-2xl mb-2 text-transparent bg-clip-text bg-gradient-to-r from-gray-100 to-gray-400">
                      {achievement.metric}
                    </h3>
                    <p className="font-semibold text-lg mb-2 tracking-wide">
                      {achievement.title}
                    </p>
                    <p className="text-sm text-gray-400 leading-relaxed">
                      {achievement.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Light haze top & bottom */}
      <div className="absolute top-0 left-0 w-full h-40 bg-gradient-to-b from-black via-transparent to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-black via-transparent to-transparent pointer-events-none" />
    </section>
  );
}
