import { useLayoutEffect } from "react";

const COLORS = ["#67e8f9", "#f9a8d4", "#fde68a", "#a5b4fc", "#86efac"];
const CURSOR_SVG =
  '<svg width="22" height="26" viewBox="-2 -2 16 23"><path d="M0 0v16l4-4 3 7 3-1-3-7h5z" fill="currentColor" stroke="#020617" stroke-width="1.2" stroke-linejoin="round"/></svg>';

// Elements outside the hero are tagged automatically so no markup changes are needed.
const AUTO_TARGETS = [
  ["main section:not(#home) .section-eyebrow", "Label"],
  ["main section:not(#home) .section-title", "Heading"],
  ["main section:not(#home) p.max-w-2xl", "Text"],
  ["main section:not(#home) .kb-stage", "Keyboard"],
  ["main section:not(#home) .card", "Card"],
];

// The cursors build the portfolio: each [data-build] element is hidden until
// it scrolls into view, then an arrow drags a selection box over it and it wipes in.
export default function PageBuilder() {
  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Auto-tag, skipping anything nested inside another target (e.g. cards inside a card).
    const tagged = new Set(document.querySelectorAll("[data-build]"));
    let n = 0;
    AUTO_TARGETS.forEach(([sel, label]) => {
      document.querySelectorAll(sel).forEach((el) => {
        if (tagged.has(el) || el.closest("[data-build]")) return;
        el.dataset.build = label;
        el.dataset.buildOrder = String(50 + n++);
        tagged.add(el);
      });
    });
    const els = [...tagged];
    if (!els.length) return;

    const root = document.documentElement;
    root.classList.add("pb");
    window.scrollTo(0, 0);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden"; // locked only during the opening sequence

    const overlay = document.createElement("div");
    overlay.style.cssText = "position:fixed;inset:0;z-index:100;pointer-events:none;overflow:hidden";
    document.body.appendChild(overlay);

    const timers = [];
    const wait = (ms, fn) => timers.push(setTimeout(fn, ms));
    let alive = true;

    const cursors = COLORS.map((color, i) => {
      const el = document.createElement("div");
      el.innerHTML = CURSOR_SVG;
      el.style.cssText = `position:absolute;left:0;top:0;color:${color};opacity:0;filter:drop-shadow(0 0 6px ${color});will-change:transform`;
      overlay.appendChild(el);
      const c = { el, x: window.innerWidth * 0.78 + i * 14, y: window.innerHeight * 0.8 + (i % 2) * 16, busy: false };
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
      c.anim = c.el.animate([{ transform: from }, { transform: to }], { duration, easing });
      return c.anim;
    };

    const reveal = (el) => {
      el.dataset.built = "1";
      wait(1000, () => el.dataset.done = "1"); // drop clip-path once the wipe has finished
    };

    const handle =
      "position:absolute;width:7px;height:7px;background:#fff;border:1.5px solid #3b82f6;box-sizing:border-box;";

    const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    const FLY = 420, DRAG = 480, HOLD = 450, FADE = 350;

    // Every frame re-reads the element's live rect, so the box and cursor stay
    // glued to it even while the page is scrolling or resizing.
    const build = (el, c) => {
      let r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      if (r.bottom < 0 || r.top > vh) return reveal(el); // already scrolled past: just show it
      c.busy = true;

      // Start from wherever the cursor visually is, then take over from any wander animation.
      const cb = c.el.getBoundingClientRect();
      const start = { x: cb.left, y: cb.top };
      c.anim?.cancel();

      const box = document.createElement("div");
      box.style.cssText =
        "position:absolute;left:0;top:0;border:1.5px solid #3b82f6;background:rgba(59,130,246,.08);opacity:0;will-change:transform,width,height";
      ["-4px;top:-4px", "auto;right:-4px;top:-4px", "-4px;bottom:-4px;top:auto", "auto;right:-4px;bottom:-4px;top:auto"].forEach((pos) => {
        const h = document.createElement("i");
        h.style.cssText = `${handle}left:${pos}`;
        box.appendChild(h);
      });
      const tag = document.createElement("span");
      tag.textContent = el.dataset.build;
      tag.style.cssText =
        "position:absolute;left:-1.5px;bottom:100%;margin-bottom:4px;padding:2px 7px;border-radius:4px;background:#3b82f6;color:#fff;font:600 11px/1.3 'JetBrains Mono',monospace;white-space:nowrap";
      box.appendChild(tag);
      overlay.insertBefore(box, cursors[0].el);

      const t0 = performance.now();
      let revealed = false;
      const place = (x, y) => {
        c.x = x;
        c.y = y;
        c.el.style.transform = `translate(${x}px,${y}px)`;
      };
      const finish = () => {
        box.remove();
        c.busy = false;
      };

      const tick = (now) => {
        if (!alive) return box.remove();
        r = el.getBoundingClientRect();
        const t = now - t0;

        // Scrolled out of view mid-build: show the element and stop.
        if (r.bottom < -40 || r.top > vh + 40) {
          if (!revealed) reveal(el);
          return finish();
        }

        if (t < FLY) {
          // 1) fly to the element's top-left corner
          const p = ease(t / FLY);
          place(start.x + (r.left - start.x) * p, start.y + (r.top - start.y) * p);
        } else if (t < FLY + DRAG) {
          // 2) drag to the bottom-right corner while the box grows
          const p = ease((t - FLY) / DRAG);
          box.style.opacity = 1;
          box.style.transform = `translate(${r.left}px,${r.top}px)`;
          box.style.width = `${r.width * p}px`;
          box.style.height = `${r.height * p}px`;
          place(r.left + r.width * p, r.top + r.height * p);
        } else {
          // 3) element wipes in; box stays on it, then fades
          if (!revealed) {
            revealed = true;
            reveal(el);
          }
          box.style.transform = `translate(${r.left}px,${r.top}px)`;
          box.style.width = `${r.width}px`;
          box.style.height = `${r.height}px`;
          place(r.right, r.bottom);
          const h = t - FLY - DRAG;
          if (h > HOLD) box.style.opacity = Math.max(0, 1 - (h - HOLD) / FADE);
          if (h > HOLD + FADE) return finish();
        }
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    // Queue: elements enter as they scroll into view; lowest order goes first.
    const queue = [];
    let rr = 0;
    // Plain scroll check (IntersectionObserver treats clip-path-hidden elements as invisible).
    const pending = new Set(els);
    const check = () => {
      const vh = window.innerHeight;
      pending.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < vh * 0.92 && r.bottom > 0) {
          pending.delete(el);
          queue.push(el);
        }
      });
    };
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        check();
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    check();

    const pump = () => {
      if (!queue.length) return;
      queue.sort((a, b) => Number(a.dataset.buildOrder || 99) - Number(b.dataset.buildOrder || 99));
      const free = cursors.filter((c) => !c.busy);
      if (!free.length) return;
      const c = free[rr++ % free.length];
      build(queue.shift(), c);
    };
    wait(600, () => timers.push(setInterval(pump, 260)));

    // Idle cursors wander the screen by themselves (they never follow the mouse).
    const wander = setInterval(() => {
      cursors.forEach((c, i) => {
        if (c.busy || Math.random() < 0.35) return;
        moveTo(c, 40 + Math.random() * (window.innerWidth - 80), 40 + Math.random() * (window.innerHeight - 80), 2200 + i * 200, "ease-in-out");
      });
    }, 2600);

    // Opening sequence: unlock scrolling when the hero is built, or on click / key to skip.
    const unlock = () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("pointerdown", skip);
      window.removeEventListener("keydown", skip);
    };
    const skip = () => {
      queue.splice(0).forEach(reveal);
      els.filter((el) => Number(el.dataset.buildOrder) < 50).forEach((el) => !el.dataset.built && reveal(el));
      unlock();
    };
    const heroCount = els.filter((el) => Number(el.dataset.buildOrder) < 50).length;
    wait(600 + heroCount * 260 + 1800, unlock);
    window.addEventListener("pointerdown", skip);
    window.addEventListener("keydown", skip);

    return () => {
      alive = false;
      timers.forEach((t) => (clearTimeout(t), clearInterval(t)));
      clearInterval(wander);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("pointerdown", skip);
      window.removeEventListener("keydown", skip);
      overlay.remove();
      root.classList.remove("pb");
      els.forEach((el) => {
        delete el.dataset.built;
        delete el.dataset.done;
      });
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  return null;
}