import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  HiOutlineHome,
  HiOutlineCode,
  HiOutlineBriefcase,
  HiOutlineAcademicCap,
  HiOutlineFolder,
  HiOutlineBadgeCheck,
  HiOutlineMail,
  HiOutlineMenu,
  HiOutlineX,
} from "react-icons/hi";
import { navLinks, profile } from "../data/portfolioData";

const icons = {
  home: HiOutlineHome,
  code: HiOutlineCode,
  briefcase: HiOutlineBriefcase,
  cap: HiOutlineAcademicCap,
  folder: HiOutlineFolder,
  award: HiOutlineBadgeCheck,
  mail: HiOutlineMail,
};

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <nav
        data-build="Navbar"
        data-build-order="9"
        className={`mx-auto mt-3 flex max-w-6xl items-center justify-between rounded-2xl border px-4 py-3 transition-all duration-300 sm:px-6 ${
          scrolled
            ? "border-white/10 bg-surface/80 shadow-lg backdrop-blur-xl"
            : "border-white/5 bg-surface/40 backdrop-blur-md"
        }`}
      >
        <a href="#home" className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary font-mono text-sm font-bold text-white">
            JD
          </span>
          <span className="hidden flex-col leading-tight sm:flex">
            <span className="text-sm font-semibold text-text">{profile.shortName}</span>
            <span className="text-[11px] text-muted">Web Developer</span>
          </span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const Icon = icons[link.icon];
            return (
              <a key={link.href} href={link.href} className="nav-link">
                <Icon className="text-base" />
                {link.label}
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <a href="#contact" className="hidden sm:inline-flex btn-primary !px-4 !py-2">
            Let's Talk
          </a>
          <button
            onClick={() => setMenuOpen((p) => !p)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-text lg:hidden"
            aria-label="Toggle menu"
          >
            {menuOpen ? <HiOutlineX size={20} /> : <HiOutlineMenu size={20} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-2 max-w-6xl rounded-2xl border border-white/10 bg-surface/95 p-3 backdrop-blur-xl lg:hidden"
          >
            {navLinks.map((link) => {
              const Icon = icons[link.icon];
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className="nav-link !text-base"
                >
                  <Icon className="text-lg" />
                  {link.label}
                </a>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}