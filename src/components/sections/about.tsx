
"use client";

import { motion } from "framer-motion";
import { ANIMATION_VARIANTS } from "@/lib/constants";
import { educationData } from "@/data/achievements";
import {
  GraduationCap,
  MapPin,
  Calendar,
  Code2,
  BrainCircuit,
  MessageSquareText,
  Database,
  Headset,
  Smartphone,
  Laptop,
} from "lucide-react";
import { ScrollReveal, GradientText } from "@/components/animations";

const specializations = [
  {
    title: "Software Engineering",
    description:
      "Designing, developing, testing, and maintaining reliable and scalable software applications.",
    icon: Code2,
  },
  {
    title: "Artificial Intelligence",
    description:
      "Exploring intelligent systems, AI-powered applications, and emerging technologies.",
    icon: BrainCircuit,
  },
  {
    title: "Natural Language Processing (NLP)",
    description:
      "Exploring text processing, language technologies, chatbots, and human-computer interaction.",
    icon: MessageSquareText,
  },
  {
    title: "Machine Learning",
    description:
      "Building and evaluating predictive models, recognizing patterns, and developing data-driven solutions.",
    icon: BrainCircuit,
  },
  {
    title: "Data Science",
    description:
      "Applying data analysis, statistical techniques, and visualization to discover meaningful insights.",
    icon: Database,
  },
  {
    title: "ICT Support Officer",
    description:
      "Troubleshooting hardware and software, supporting users, configuring devices, and resolving network issues.",
    icon: Headset,
  },
  {
    title: "Mobile Development",
    description:
      "Building practical mobile applications using modern frameworks and technologies.",
    icon: Smartphone,
  },
  {
    title: "Full-Stack Development",
    description:
      "Developing complete web applications using frontend technologies, backend services, APIs, and databases.",
    icon: Laptop,
  },
];

const specializationTags = [
  "Software Engineering",
  "Artificial Intelligence",
  "Natural Language Processing",
  "Machine Learning",
  "Data Science",
  "ICT Support",
  "Mobile Development",
];

export function About() {
  return (
    <section id="about" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* Professional Header */}
        <ScrollReveal delay={0.1}>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={ANIMATION_VARIANTS.fadeUp}
            className="text-center mb-14"
          >
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
              Bernard Kung&apos;u
            </h2>

            <p className="text-primary text-base md:text-lg font-semibold mb-4">
              Software Engineer | Full-Stack Developer | ICT Support Officer
              | AI Enthusiast
            </p>

            <p className="text-muted-foreground text-lg leading-8 max-w-3xl mx-auto">
              Building innovative, secure, and scalable digital solutions
              through software engineering, artificial intelligence,
              data science, mobile development, and IT support.
            </p>
          </motion.div>
        </ScrollReveal>

        {/* Professional Profile and Education */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={ANIMATION_VARIANTS.fadeUp}
          transition={{ delay: 0.2 }}
          className="mb-20"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
            {/* Professional Introduction */}
            <div className="space-y-5">
              <h3 className="text-2xl font-bold mb-5">
                <GradientText>Professional Profile</GradientText>
              </h3>

              <p className="text-base md:text-lg leading-8 text-justify">
                Hi! I&apos;m Bernard Kung&apos;u, a Computer Science graduate
                from Mount Kenya University, Thika, Kenya, currently
                awaiting graduation. I am passionate about transforming
                ideas into practical, scalable, and user-friendly digital
                solutions that address real-world challenges. My interests
                include software engineering, artificial intelligence,
                data science, mobile application development, and ICT support.
              </p>

              <p className="text-base md:text-lg leading-8 text-justify">
                My technical experience includes hardware and software
                troubleshooting, user support, device configuration,
                network connectivity troubleshooting, and technical
                assistance. I also enjoy developing modern web and mobile
                applications that improve efficiency, accessibility, and
                the overall user experience.
              </p>

              <p className="text-base md:text-lg leading-8 text-justify">
                I contributed to the Benz Online Banking Management System
                through the Family Bank Foundation and Adanian Lab
                partnership, working on system features focused on usability,
                security, and efficient workflow management. This experience
                strengthened my understanding of financial technology and
                the importance of building reliable, secure, and
                user-centered software.
              </p>

              <p className="text-base md:text-lg leading-8 text-justify">
                My projects explore fintech, agricultural technology,
                natural language processing, and intelligent applications,
                including I-Pato, Smart Kilimo, and Akilix AI. I continue
                to expand my technical skills through practical projects
                involving programming, modern development frameworks,
                databases, and AI technologies.
              </p>

              <p className="text-base md:text-lg leading-8 text-justify">
                My professional goal is to combine software engineering,
                artificial intelligence, data-driven innovation, and ICT
                support to deliver reliable, secure, and impactful
                solutions that contribute to digital transformation in
                Kenya and across Africa.
              </p>
            </div>

            {/* Education Cards */}
            <div className="space-y-5">
              <h3 className="text-2xl font-bold mb-5">
                <GradientText>Education</GradientText>
              </h3>

              {educationData.map((edu, index) => (
                <motion.div
                  key={edu.id}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  variants={ANIMATION_VARIANTS.fadeUp}
                  transition={{ delay: index * 0.1 }}
                  className="p-6 rounded-xl border bg-card hover:shadow-lg hover:border-primary/40 transition-all"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-full bg-primary/10 text-primary shrink-0">
                      <GraduationCap className="h-6 w-6" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-lg leading-snug">
                        {edu.degree}
                      </h4>

                      <p className="text-primary font-medium mt-1">
                        {edu.institution}
                      </p>

                      <div className="flex flex-wrap gap-4 mt-3 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-4 w-4 shrink-0" />
                          2024–2027
                        </span>

                        <span className="flex items-center gap-1">
                          <MapPin className="h-4 w-4 shrink-0" />
                          {edu.location}
                        </span>
                      </div>

                      <div className="mt-5 pt-4 border-t">
                        <h5 className="text-sm font-semibold mb-3">
                          Area of Specialization
                        </h5>

                        <div className="flex flex-wrap gap-2">
                          {specializationTags.map((tag) => (
                            <span
                              key={tag}
                              className="text-xs px-3 py-1.5 rounded-full bg-primary/10 text-primary"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Areas of Specialization */}
        <div className="space-y-8">
          <ScrollReveal delay={0.1}>
            <div className="text-center">
              <h3 className="text-3xl md:text-4xl font-display font-bold mb-4">
                Areas of <GradientText>Specialization</GradientText>
              </h3>

              <p className="text-muted-foreground text-base md:text-lg leading-8 max-w-3xl mx-auto">
                My technical interests span software development,
                artificial intelligence, language technologies,
                data-driven solutions, mobile applications, and
                IT infrastructure support.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {specializations.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  variants={ANIMATION_VARIANTS.fadeUp}
                  transition={{ delay: (index % 4) * 0.08 }}
                  className="h-full p-5 rounded-xl border bg-card hover:shadow-lg hover:border-primary/40 transition-all"
                >
                  <div className="inline-flex p-3 rounded-lg bg-primary/10 text-primary mb-4">
                    <Icon className="h-6 w-6" />
                  </div>

                  <h4 className="font-semibold text-lg mb-3">
                    {item.title}
                  </h4>

                  <p className="text-sm text-muted-foreground leading-7 text-justify">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
