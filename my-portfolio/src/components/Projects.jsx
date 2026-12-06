import React from "react";
import { HiOutlineFolder } from "react-icons/hi";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import { projects } from "../data/portfolioData";
import Reveal from "./Reveal";

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <Reveal>
        <span className="section-eyebrow">Things I've built</span>
        <h2 className="section-title">
          <HiOutlineFolder className="text-primary" /> <span>Featured <span className="title-accent">Projects.</span></span>
        </h2>
        <p className="mb-10 max-w-2xl text-muted">
          A selection of academic and personal projects I've designed and developed.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((proj, i) => (
          <Reveal key={proj.title} delay={i * 0.1}>
            <article className="card group relative h-full overflow-hidden transition-transform duration-300 hover:-translate-y-1">
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={proj.image}
                  alt={`${proj.title} preview`}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center gap-3 bg-bg/70 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                  {proj.github && (
                    <a
                      href={proj.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-text hover:bg-primary"
                      aria-label={`${proj.title} GitHub repository`}
                    >
                      <FiGithub />
                    </a>
                  )}
                  {proj.live && (
                    <a
                      href={proj.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-text hover:bg-primary"
                      aria-label={`${proj.title} live demo`}
                    >
                      <FiExternalLink />
                    </a>
                  )}
                </div>
              </div>

              <div className="p-5">
                <strong className="text-lg text-text">
                  {proj.live ? (
                    <a
                      href={proj.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="after:absolute after:inset-0 after:content-['']"
                      aria-label={`Open ${proj.title} live site`}
                    >
                      {proj.title}
                    </a>
                  ) : (
                    proj.title
                  )}
                </strong>
                {proj.role && (
                  <span className="ml-2 rounded-full border border-white/15 px-2 py-0.5 align-middle text-[11px] font-semibold uppercase tracking-wide text-primary">
                    {proj.role}
                  </span>
                )}
                <p className="mt-1.5 text-sm text-muted">{proj.desc}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {proj.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-accent"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}