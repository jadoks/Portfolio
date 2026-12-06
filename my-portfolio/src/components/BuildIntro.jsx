import { useLayoutEffect } from "react";

const KEY = "build-intro-seen";
const COLORS = ["#67e8f9", "#f9a8d4", "#fde68a", "#a5b4fc", "#86efac"];
const CURSOR_SVG =
  '<svg width="22" height="26" viewBox="-2 -2 16 23"><path d="M0 0v16l4-4 3 7 3-1-3-7h5z" fill="currentColor" stroke="#020617" stroke-width="1.2" stroke-linejoin="round"/></svg>';

// "The arrows build the portfolio": cursors drag a selection box over each
// [data-build] element (like a design tool), then the element wipes in.
export default function BuildIntro() {
  useLayoutEffect(() => {
    try {
      if (sessionStorage.getItem(KEY)) return;
    } catch { /* storage unavailable */ }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const els = [...document.querySelectorAll("[data-build]")].sort(
      (a, b) => Number(a.dataset.buildOrder || 99) - Number(b.dataset.buildOrder || 99)
    );
    if (!els.length) return;

    const root = document.documentElement;
    root.classList.add("building");
    window.scrollTo(0, 0);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const overlay = document.createElement("div");
    overlay.style.cssText = "position:fixed;inset:0;z-index:100;pointer-events:none;overflow:hidden";
    document.body.appendChild(overlay);

    const timers = [];
    let finished = false;
    const wait = (ms, fn) => timers.push(setTimeout(fn, ms));

    // Cursors start bunched in the bottom-right corner.
    const home = () => ({ x: window.innerWidth * 0.78, y: window.innerHeight * 0.8 });
    const cursors = COLORS.map((color, i) => {
      const el = document.createElement("div");
      el.innerHTML = CURSOR_SVG;
      el.style.cssText = `position:absolute;left:0;top:0;color:${color};opacity:0;filter:drop-shadow(0 0 6px ${color});will-change:transform`;
      overlay.appendChild(el);
      const h = home();
      const c = { el, x: h.x + i * 14, y: h.y + (i % 2) * 16 };
      el.style.transform = `translate(${c.x}px,${c.y}px)`;
      el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400, delay: i * 80, fill: "forwards" });
      return c;
    });

    const moveTo = (c, x, y, duration, easing = "cubic-bezier(.65,0,.25,1)") => {
      const from = `translate(${c.x}px,${c.y}px)`;
      c.x = x;
      c.y = y;
      const to = `translate(${x}px,${y}px)`;
      c.el.style.transform = to;
      return c.el.animate([{ transform: from }, { transform: to }], { duration, easing });
    };

    const handleStyle =
      "position:absolute;width:7px;height:7px;background:#fff;border:1.5px solid #3b82f6;box-sizing:border-box;";

    const build = (el, i) => {
      if (finished) return;
      const r = el.getBoundingClientRect();
      const c = cursors[i % cursors.length];
      const label = el.dataset.build;

      // Selection box, hidden until the cursor arrives and starts dragging.
      const box = document.createElement("div");
      box.style.cssText = `position:absolute;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;border:1.5px solid #3b82f6;background:rgba(59,130,246,.08);transform-origin:top left;opacity:0`;
      ["-4px;top:-4px", "auto;right:-4px;top:-4px", "-4px;bottom:-4px;top:auto", "auto;right:-4px;bottom:-4px;top:auto"].forEach((pos) => {
        const hdl = document.createElement("i");
        hdl.style.cssText = `${handleStyle}left:${pos}`;
        box.appendChild(hdl);
      });
      const tag = document.createElement("span");
      tag.textContent = label;
      tag.style.cssText =
        "position:absolute;left:-1.5px;bottom:100%;margin-bottom:4px;padding:2px 7px;border-radius:4px;background:#3b82f6;color:#fff;font:600 11px/1.3 'JetBrains Mono',monospace;white-space:nowrap";
      box.appendChild(tag);
      overlay.insertBefore(box, cursors[0].el);

      // 1) fly to the top-left corner, 2) drag to the bottom-right while the box grows.
      moveTo(c, r.left, r.top, 420).finished.then(() => {
        if (finished) return;
        box.animate(
          [
            { opacity: 1, transform: "scale(0.02)" },
            { opacity: 1, transform: "scale(1)" },
          ],
          { duration: 480, easing: "cubic-bezier(.2,.8,.2,1)", fill: "forwards" }
        );
        moveTo(c, r.right, r.bottom, 480, "cubic-bezier(.2,.8,.2,1)").finished.then(() => {
          if (finished) return;
          el.classList.add("built");
          wait(450, () => {
            box.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 350, fill: "forwards" }).finished.then(() => box.remove());
          });
          // Drift off to a random spot so the cursors keep roaming.
          moveTo(c, Math.random() * window.innerWidth, Math.random() * window.innerHeight, 1400);
        });
      });
    };

    const finish = () => {
      if (finished) return;
      finished = true;
      timers.forEach(clearTimeout);
      els.forEach((el) => el.classList.add("built"));
      overlay.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 400, fill: "forwards" }).finished.then(() => overlay.remove());
      wait(900, () => {
        root.classList.remove("building");
        els.forEach((el) => el.classList.remove("built"));
      });
      document.body.style.overflow = prevOverflow;
      try { sessionStorage.setItem(KEY, "1"); } catch { /* ignore */ }
      window.removeEventListener("pointerdown", finish);
      window.removeEventListener("keydown", finish);
    };

    els.forEach((el, i) => wait(600 + i * 300, () => build(el, i)));
    wait(600 + els.length * 300 + 1800, finish); // natural end
    window.addEventListener("pointerdown", finish); // click or tap to skip
    window.addEventListener("keydown", finish);

    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener("pointerdown", finish);
      window.removeEventListener("keydown", finish);
      overlay.remove();
      root.classList.remove("building");
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  return null;
}