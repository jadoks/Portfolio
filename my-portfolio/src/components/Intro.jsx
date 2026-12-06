import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const KEY = "intro-seen";

// Short black intro with twinkling sparkles, then it lifts away.
export default function Intro() {
  const [show, setShow] = useState(() => {
    try {
      if (sessionStorage.getItem(KEY)) return false;
    } catch { /* storage unavailable */ }
    return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });
  const [pct, setPct] = useState(0);

  const sparks = useMemo(
    () =>
      Array.from({ length: 28 }, () => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: 8 + Math.random() * 14,
        delay: Math.random() * 1.2,
        color: ["#fff", "#67e8f9", "#f9a8d4", "#a5b4fc"][Math.floor(Math.random() * 4)],
      })),
    []
  );

  useEffect(() => {
    if (!show) return;
    document.body.style.overflow = "hidden";
    const start = performance.now();
    const id = setInterval(() => {
      const p = Math.min(100, Math.round(((performance.now() - start) / 1800) * 100));
      setPct(p);
      if (p >= 100) {
        clearInterval(id);
        setTimeout(() => {
          try { sessionStorage.setItem(KEY, "1"); } catch { /* ignore */ }
          document.body.style.overflow = "";
          setShow(false);
        }, 250);
      }
    }, 30);
    return () => {
      clearInterval(id);
      document.body.style.overflow = "";
    };
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] grid place-items-center bg-black"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          {sparks.map((s, i) => (
            <motion.span
              key={i}
              className="absolute font-bold leading-none"
              style={{ left: `${s.left}%`, top: `${s.top}%`, fontSize: s.size, color: s.color }}
              animate={{ opacity: [0, 1, 0], scale: [0.6, 1.2, 0.6], rotate: [0, 90] }}
              transition={{ duration: 1.4, delay: s.delay, repeat: Infinity }}
            >
              +
            </motion.span>
          ))}
          <div className="relative text-center">
            <p className="font-mono text-xs uppercase tracking-[0.4em] text-primary">Loading portfolio</p>
            <p className="mt-2 text-6xl font-black tracking-tight text-text sm:text-8xl">{pct}%</p>
            <div className="mx-auto mt-4 h-[3px] w-48 overflow-hidden rounded bg-white/10">
              <div className="h-full bg-accent" style={{ width: `${pct}%` }} />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}