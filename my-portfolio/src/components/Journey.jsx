import React from "react";
import { HiOutlineBriefcase, HiOutlineAcademicCap } from "react-icons/hi";
import { experience, education } from "../data/portfolioData";
import Reveal from "./Reveal";

function TimelineBlock({ id, icon: Icon, eyebrow, title, items, renderItem }) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <Reveal>
        <span className="section-eyebrow">{eyebrow}</span>
        <h2 className="section-title">
          <Icon className="text-primary" /> <span>My <span className="title-accent">{title}.</span></span>
        </h2>
      </Reveal>

      <div className="relative mt-10 space-y-6 border-l border-white/10 pl-6 sm:pl-8">
        {items.map((item, i) => (
          <Reveal key={item.title} delay={i * 0.1}>
            <div className="relative">
              <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full bg-primary ring-4 ring-bg sm:-left-[39px]" />
              {renderItem(item)}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default function Journey() {
  return (
    <>
      <TimelineBlock
        id="experience"
        icon={HiOutlineBriefcase}
        eyebrow="Where I've grown"
        title="Experience"
        items={experience}
        renderItem={(item) => (
          <div className="card p-5 transition-transform duration-300 hover:-translate-y-1">
            <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
              <strong className="text-text">{item.title}</strong>
              <span className="rounded-full bg-primary/15 px-3 py-0.5 text-xs font-medium text-accent">
                {item.status}
              </span>
            </div>
            <p className="mb-2 text-xs text-muted">{item.period}</p>
            <p className="text-sm leading-relaxed text-muted">{item.desc}</p>
          </div>
        )}
      />

      <TimelineBlock
        id="education"
        icon={HiOutlineAcademicCap}
        eyebrow="My academic path"
        title="Education"
        items={education}
        renderItem={(item) => (
          <div className="card p-5 transition-transform duration-300 hover:-translate-y-1">
            <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
              <strong className="text-text">{item.title}</strong>
              <span className="rounded-full bg-primary/15 px-3 py-0.5 text-xs font-medium text-accent">
                {item.status}
              </span>
            </div>
            <p className="text-xs text-muted">{item.period}</p>
          </div>
        )}
      />
    </>
  );
}