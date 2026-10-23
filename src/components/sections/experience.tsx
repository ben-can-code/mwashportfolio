"use client";

import { motion } from "framer-motion";
import { experienceData } from "@/data/experience";
import { ANIMATION_VARIANTS } from "@/lib/constants";
import { Calendar, MapPin, Building2 } from "lucide-react";

export function Experience() {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-4xl">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={ANIMATION_VARIANTS.fadeUp}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Work <span className="gradient-text">Experience</span>
          </h2>
        </motion.div>

        {/* Experience Timeline */}
        <div className="relative">
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 h-full w-0.5 bg-border" />

          {experienceData.map((exp, index) => (
            <motion.div
              key={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={ANIMATION_VARIANTS.fadeUp}
              transition={{ delay: index * 0.2 }}
              className={`relative flex items-center justify-between mb-8 ${
                index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background" />

              <div className="ml-8 md:ml-0 md:w-5/12 p-6 rounded-xl border bg-card hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-semibold">{exp.role}</h3>

                <p className="text-primary font-medium flex items-center gap-1">
                  <Building2 className="h-4 w-4" />
                  {exp.company}
                </p>

                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground my-4">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {exp.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {exp.location}
                  </span>
                </div>

                {exp.description && (
                  <p className="text-muted-foreground mb-4">
                    {exp.description}
                  </p>
                )}

                {exp.achievements.length > 0 && (
                  <ul className="mb-4 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
                    {exp.achievements.map((achievement) => (
                      <li key={achievement}>{achievement}</li>
                    ))}
                  </ul>
                )}

                {exp.technologies?.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="hidden md:block md:w-5/12" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
