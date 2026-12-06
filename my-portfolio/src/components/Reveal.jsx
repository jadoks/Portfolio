import React from "react";

// Plain wrapper: sections are now built in by PageBuilder (cursor-driven) instead of fading in.
export default function Reveal({ children, className = "" }) {
  return <div className={className}>{children}</div>;
}