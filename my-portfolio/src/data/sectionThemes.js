// One color theme per section. Used by SectionDecor (background glow, accent)
// and PageTransition (the wipe panel).
export const sectionThemes = {
  home:         { glow1: "rgba(100,116,139,0.14)", glow2: "rgba(71,85,105,0.10)",  accent: "#cbd5e1", panel: "#334155", label: "Home" },
  skills:       { glow1: "rgba(99,102,241,0.22)",  glow2: "rgba(139,92,246,0.15)", accent: "#a5b4fc", panel: "#4338ca", label: "Skills" },
  experience:   { glow1: "rgba(20,184,166,0.20)",  glow2: "rgba(14,165,233,0.13)", accent: "#5eead4", panel: "#0f766e", label: "Experience" },
  education:    { glow1: "rgba(59,130,246,0.22)",  glow2: "rgba(6,182,212,0.13)",  accent: "#93c5fd", panel: "#1d4ed8", label: "Education" },
  projects:     { glow1: "rgba(168,85,247,0.22)",  glow2: "rgba(236,72,153,0.14)", accent: "#d8b4fe", panel: "#7e22ce", label: "Projects" },
  certificates: { glow1: "rgba(245,158,11,0.18)",  glow2: "rgba(249,115,22,0.13)", accent: "#fcd34d", panel: "#b45309", label: "Certificates" },
  contact:      { glow1: "rgba(244,63,94,0.20)",   glow2: "rgba(168,85,247,0.13)", accent: "#fda4af", panel: "#be123c", label: "Contact" },
};

export const sectionOrder = ["home", "skills", "experience", "education", "projects", "certificates", "contact"];

// Giant outlined word behind each section (hero has its own).
export const sectionWords = {
  skills: "Skills",
  experience: "Experience",
  education: "Education",
  projects: "Work",
  certificates: "Proof",
  contact: "Hello",
};