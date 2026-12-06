import React, { useRef, useState, useCallback } from "react";
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from "framer-motion";
import { HiOutlineCode } from "react-icons/hi";
import { FaHtml5, FaReact, FaCss3Alt, FaNodeJs, FaDatabase, FaGitAlt, FaGithub, FaNetworkWired } from "react-icons/fa";
import { SiJavascript, SiTailwindcss, SiExpo, SiVite } from "react-icons/si";
import Reveal from "./Reveal";

// One key per skill. `level` matches the old skill bars; `quip` shows on press.
const KEYS = [
  { name: "React", level: 80, icon: FaReact, color: "#0891b2", quip: "Components all the way down. State? Managed." },
  { name: "JavaScript", level: 75, icon: SiJavascript, color: "#f59e0b", fg: "#111", quip: "undefined is not a function... but I fixed it." },
  { name: "HTML", level: 90, icon: FaHtml5, color: "#ea580c", quip: "The web's grandpa. Still holding everything up." },
  { name: "CSS", level: 85, icon: FaCss3Alt, color: "#2563eb", quip: "Centering a div since day one. Mostly." },
  { name: "Tailwind", level: 85, icon: SiTailwindcss, color: "#0d9488", quip: "Utility classes go brrr." },
  { name: "Expo", level: 65, icon: SiExpo, color: "#52525b", quip: "React Native, minus the native headaches." },
  { name: "Node.js", level: 55, icon: FaNodeJs, color: "#16a34a", quip: "JavaScript, but on the server. Still learning!" },
  { name: "Databases", level: 60, icon: FaDatabase, color: "#7c3aed", quip: "SELECT * FROM skills WHERE growing = true;" },
  { name: "Git", level: 70, icon: FaGitAlt, color: "#dc2626", quip: "commit early, commit often, fear no merge." },
  { name: "GitHub", level: 70, icon: FaGithub, color: "#3f3f46", quip: "Where my code lives and my green squares grow." },
  { name: "Vite", level: 75, icon: SiVite, color: "#9333ea", quip: "Hot reload so fast it feels illegal." },
  { name: "Networking", level: 65, icon: FaNetworkWired, color: "#db2777", quip: "It's always DNS. Or the cable." },
];

function Key({ k, active, onPress }) {
  const Icon = k.icon;
  return (
    <button
      type="button"
      className={`kc ${active ? "kc--down" : ""}`}
      style={{ "--kc": k.color, "--kc-fg": k.fg || "#fff" }}
      onPointerDown={() => onPress(k)}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onPress(k)}
      aria-label={`${k.name}, ${k.level}% proficiency`}
    >
      <span className="kc-face kc-n" />
      <span className="kc-face kc-s" />
      <span className="kc-face kc-e" />
      <span className="kc-face kc-w" />
      <span className="kc-top">
        <Icon />
      </span>
    </button>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const timer = useRef(null);
  const [active, setActive] = useState(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  // Board tilts and drifts as the section scrolls through the viewport.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rz = useSpring(useTransform(scrollYProgress, [0, 0.5, 1], [-60, -38, -15]), { stiffness: 80, damping: 20 });
  const rx = useSpring(useTransform(scrollYProgress, [0, 0.5, 1], [70, 58, 48]), { stiffness: 80, damping: 20 });
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);

  const press = useCallback((k) => {
    setActive(k);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setActive(null), 2600);
  }, []);

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    setMouse({ x: ((e.clientX - r.left) / r.width - 0.5) * 2, y: ((e.clientY - r.top) / r.height - 0.5) * 2 });
  };

  return (
    <section id="skills" ref={ref} className="mx-auto max-w-6xl px-4 pb-6 pt-24 sm:px-6">
      <Reveal>
        <span className="section-eyebrow">What I work with</span>
        <h2 className="section-title">
          <HiOutlineCode className="text-primary" /> <span>My <span className="title-accent">Skills.</span></span>
        </h2>
        <p className="mb-2 max-w-2xl text-muted">
          A snapshot of the technologies and tools I use to design, build, and ship projects.
        </p>
        <p className="font-mono text-xs text-primary">(hint: press a key)</p>
      </Reveal>

      <div
        className="kb-stage"
        onPointerMove={onMove}
        onPointerLeave={() => setMouse({ x: 0, y: 0 })}
      >
        <AnimatePresence mode="wait">
          {active && (
            <motion.div
              key={active.name}
              className="kb-tip"
              initial={{ opacity: 0, y: 10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              role="status"
            >
              <div className="flex items-center justify-between gap-6">
                <strong className="text-text">{active.name}</strong>
                <span className="font-mono text-xs text-muted">{active.level}%</span>
              </div>
              <div className="kb-tip-bar">
                <motion.i
                  initial={{ width: 0 }}
                  animate={{ width: `${active.level}%` }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  style={{ background: active.color }}
                />
              </div>
              <p>{active.quip}</p>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div className="kb-persp" style={{ y }}>
          <motion.div
            className="kb"
            style={{ rotateX: rx, rotateZ: rz, translateX: mouse.x * 10, translateZ: 0 }}
          >
            <div className="kb-base" />
            <div className="kb-grid">
              {KEYS.map((k) => (
                <Key key={k.name} k={k} active={active?.name === k.name} onPress={press} />
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}