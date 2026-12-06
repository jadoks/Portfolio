import { useEffect } from "react";
import { sectionThemes } from "../data/sectionThemes";

const CURSOR_SVG =
  '<svg width="26" height="30" viewBox="-2 -2 16 23"><path d="M0 0v16l4-4 3 7 3-1-3-7h5z" fill="#fff" stroke="#020617" stroke-width="1.2" stroke-linejoin="round"/></svg>';

// Clicking an in-page link (#skills, #projects...) sweeps a colored panel across the
// screen with a cursor riding its edge. The page jumps while it covers the screen.
export default function PageTransition() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let busy = false;
    const EASE = "cubic-bezier(.76,0,.24,1)";

    const onClick = (e) => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest?.('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href").slice(1);
      const target = id && document.getElementById(id);
      if (!target) return;

      e.preventDefault();
      if (busy) return;
      const top = id === "home" ? 0 : Math.max(0, target.getBoundingClientRect().top + window.scrollY - 96);
      if (Math.abs(top - window.scrollY) < 80) return; // already there
      busy = true;

      const t = sectionThemes[id] || sectionThemes.home;
      const panel = document.createElement("div");
      panel.style.cssText = `position:fixed;inset:0;z-index:90;display:grid;place-items:center;background:linear-gradient(120deg,${t.panel},#020617 140%);transform:translateX(-100%);will-change:transform`;
      panel.innerHTML = `
        <span style="font:900 clamp(3rem,13vw,11rem)/1 Inter,system-ui,sans-serif;letter-spacing:-.04em;text-transform:uppercase;color:transparent;-webkit-text-stroke:2px ${t.accent}">${t.label}</span>
        <div style="position:absolute;right:-4px;top:50%">${CURSOR_SVG}
          <span style="position:absolute;left:18px;top:26px;padding:2px 8px;border-radius:6px;background:${t.accent};color:#020617;font:700 12px/1.4 'JetBrains Mono',monospace;white-space:nowrap">${t.label}</span>
        </div>`;
      document.body.appendChild(panel);

      panel
        .animate([{ transform: "translateX(-100%)" }, { transform: "translateX(0)" }], { duration: 520, easing: EASE, fill: "forwards" })
        .finished.then(() => {
          window.scrollTo({ top, behavior: "instant" });
          history.pushState(null, "", `#${id}`);
          setTimeout(() => {
            panel
              .animate([{ transform: "translateX(0)" }, { transform: "translateX(100%)" }], { duration: 520, easing: EASE, fill: "forwards" })
              .finished.then(() => {
                panel.remove();
                busy = false;
              });
          }, 140);
        });
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}