import React from "react";
import { motion } from "framer-motion";
import { HiOutlineCode } from "react-icons/hi";
import { skillCategories, interests } from "../data/portfolioData";
import Reveal from "./Reveal";

function SkillBar({ name, level, delay }) {
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between text-sm">
        <span className="font-medium text-text">{name}</span>
        <span className="font-mono text-xs text-muted">{level}%</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-white/5">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay, ease: "easeOut" }}
          className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
        />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <Reveal>
        <span className="section-eyebrow">What I work with</span>
        <h2 className="section-title">
          <HiOutlineCode className="text-primary" /> Skills
        </h2>
        <p className="mb-10 max-w-2xl text-muted">
          A snapshot of the technologies and tools I use to design, build, and ship projects.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {skillCategories.map((category, i) => (
          <Reveal key={category.title} delay={i * 0.1}>
            <div className="card h-full p-6 transition-transform duration-300 hover:-translate-y-1">
              <h3 className="mb-5 text-sm font-semibold uppercase tracking-wide text-accent">
                {category.title}
              </h3>
              <div className="space-y-4">
                {category.skills.map((skill, j) => (
                  <SkillBar key={skill.name} {...skill} delay={j * 0.08} />
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.2} className="mt-8">
        <div className="card p-6">
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-accent">
            Interests
          </h3>
          <div className="flex flex-wrap gap-2">
            {interests.map((interest) => (
              <span key={interest} className="chip">
                {interest}
              </span>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
