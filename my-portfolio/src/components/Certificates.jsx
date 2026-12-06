import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HiOutlineBadgeCheck, HiOutlineX } from "react-icons/hi";
import { certificates } from "../data/portfolioData";
import Reveal from "./Reveal";

export default function Certificates() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="certificates" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <Reveal>
        <span className="section-eyebrow">Proof of learning</span>
        <h2 className="section-title">
          <HiOutlineBadgeCheck className="text-primary" /> <span>My <span className="title-accent">Certificates.</span></span>
        </h2>
        <p className="mb-10 max-w-2xl text-muted">
          Trainings and certifications I've completed. Click any card to preview it in full.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {certificates.map((cert, i) => (
          <Reveal key={cert.title} delay={i * 0.08}>
            <button
              type="button"
              onClick={() => setSelected(cert)}
              className="card group block h-full w-full overflow-hidden text-left transition-transform duration-300 hover:-translate-y-1"
              aria-label={`Preview ${cert.title} certificate`}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={cert.image}
                  alt={`${cert.title} certificate`}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="p-4">
                <strong className="line-clamp-2 text-sm text-text">{cert.title}</strong>
                <p className="mt-1 text-xs text-muted">{cert.issuer}</p>
                <p className="text-xs text-muted">{cert.date}</p>
              </div>
            </button>
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-bg/90 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[85vh] max-w-3xl overflow-hidden rounded-2xl border border-white/10 bg-surface"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-bg/70 text-text hover:bg-primary"
                aria-label="Close certificate preview"
              >
                <HiOutlineX size={18} />
              </button>
              <img
                src={selected.image}
                alt={`${selected.title} full preview`}
                className="max-h-[85vh] w-full object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}