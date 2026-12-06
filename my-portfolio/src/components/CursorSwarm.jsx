import React, { useEffect, useRef } from "react";

const COLORS = ["#67e8f9", "#f9a8d4", "#ffffff", "#a5b4fc", "#fde68a", "#86efac"];
const COUNT = 24;
const ARROW = [[0, 0], [0, 16], [4, 12], [7, 19], [10, 18], [7, 11], [12, 11]];

// A swarm of small cursor arrows that drift around and flock to your mouse.
export default function CursorSwarm() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let w = 0, h = 0, raf, last = performance.now();
    const mouse = { x: -1, y: -1, active: false, t: 0 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const arrows = Array.from({ length: COUNT }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: 0,
      vy: 0,
      color: COLORS[i % COLORS.length],
      s: 0.7 + Math.random() * 0.7,
      r: 50 + Math.random() * 170,
      phase: Math.random() * Math.PI * 2,
      speed: (0.4 + Math.random() * 0.6) * (Math.random() < 0.5 ? -1 : 1),
      ang: 0,
    }));

    const onMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
      mouse.t = performance.now();
    };
    const onLeave = () => (mouse.active = false);

    const frame = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const following = mouse.active && now - mouse.t < 2500;
      ctx.clearRect(0, 0, w, h);

      arrows.forEach((a, i) => {
        const t = now / 1000;
        let tx, ty;
        if (following) {
          const ang = a.phase + t * a.speed;
          tx = mouse.x + Math.cos(ang) * a.r;
          ty = mouse.y + Math.sin(ang) * a.r * 0.7;
        } else {
          // Idle: lazy wandering across the screen.
          tx = w * (0.5 + 0.42 * Math.sin(t * 0.13 * a.speed + a.phase * 3 + i));
          ty = h * (0.5 + 0.38 * Math.cos(t * 0.11 * a.speed + a.phase * 2));
        }
        const k = following ? 6 : 1.4;
        a.vx += (tx - a.x) * k * dt;
        a.vy += (ty - a.y) * k * dt;
        const damp = Math.pow(following ? 0.02 : 0.15, dt);
        a.vx *= damp;
        a.vy *= damp;
        a.x += a.vx * dt;
        a.y += a.vy * dt;

        const sp = Math.hypot(a.vx, a.vy);
        if (sp > 8) {
          const target = Math.atan2(a.vy, a.vx);
          let d = target - a.ang;
          d = Math.atan2(Math.sin(d), Math.cos(d));
          a.ang += d * Math.min(1, dt * 8);
        }

        ctx.save();
        ctx.translate(a.x, a.y);
        ctx.rotate(a.ang + (3 * Math.PI) / 4);
        ctx.scale(a.s, a.s);
        ctx.beginPath();
        ARROW.forEach(([px, py], j) => (j ? ctx.lineTo(px, py) : ctx.moveTo(px, py)));
        ctx.closePath();
        ctx.fillStyle = a.color;
        ctx.globalAlpha = 0.9;
        ctx.shadowColor = a.color;
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.strokeStyle = "rgba(2,6,23,0.8)";
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.restore();
      });
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="swarm pointer-events-none fixed inset-0 z-[60] h-full w-full"
    />
  );
}