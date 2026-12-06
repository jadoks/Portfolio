import { useEffect } from "react";
import { sectionThemes, sectionOrder, sectionWords } from "../data/sectionThemes";

// 1) Fades the page background glow + accent color to the section you are in.
// 2) Adds a giant outlined word behind each section that slides as you scroll.
export default function SectionDecor() {
  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Giant background words
    const words = Object.entries(sectionWords)
      .map(([id, text]) => {
        const section = document.getElementById(id);
        if (!section) return null;
        const wrap = document.createElement("div");
        wrap.className = "section-bgword";
        wrap.setAttribute("aria-hidden", "true");
        const span = document.createElement("span");
        span.textContent = text;
        wrap.appendChild(span);
        section.appendChild(wrap);
        return { section, wrap, span };
      })
      .filter(Boolean);

    let current = "";
    const applyTheme = (id) => {
      if (id === current) return;
      current = id;
      const t = sectionThemes[id];
      root.style.setProperty("--glow-1", t.glow1);
      root.style.setProperty("--glow-2", t.glow2);
      root.style.setProperty("--accent", t.accent);
      root.dataset.section = id;
    };

    const update = () => {
      const vh = window.innerHeight;
      // Active section = the one crossing ~45% of the viewport height.
      let active = "home";
      for (const id of sectionOrder) {
        const el = document.getElementById(id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= vh * 0.45 && r.bottom > vh * 0.45) active = id;
      }
      applyTheme(active);

      if (!reduced) {
        words.forEach(({ section, span }) => {
          const r = section.getBoundingClientRect();
          if (r.bottom < -200 || r.top > vh + 200) return;
          const mid = r.top + r.height / 2 - vh / 2;
          span.style.transform = `translateX(${(-mid * 0.3).toFixed(1)}px)`;
        });
      }
    };

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        update();
      });
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      words.forEach(({ wrap }) => wrap.remove());
    };
  }, []);

  return null;
}