import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  HiOutlineMail,
  HiOutlineLocationMarker,
  HiOutlineDownload,
  HiOutlineChevronDown,
} from "react-icons/hi";
import { FiGithub, FiFacebook, FiLinkedin } from "react-icons/fi";
import { profile } from "../data/portfolioData";

function useTypingEffect(words, { typingSpeed = 130, deletingSpeed = 70, pause = 4000 } = {}) {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex % words.length];
    let delay = isDeleting ? deletingSpeed : typingSpeed;

    if (!isDeleting && text === current) {
      delay = pause;
    } else if (isDeleting && text === "") {
      delay = 300;
    }

    const timer = setTimeout(() => {
      if (!isDeleting && text === current) {
        setIsDeleting(true);
        return;
      }
      if (isDeleting && text === "") {
        setIsDeleting(false);
        setWordIndex((i) => i + 1);
        return;
      }
      setText((prev) =>
        isDeleting ? current.substring(0, prev.length - 1) : current.substring(0, prev.length + 1)
      );
    }, delay);

    return () => clearTimeout(timer);
  }, [text, isDeleting, wordIndex, words, typingSpeed, deletingSpeed, pause]);

  return text;
}

export default function Hero() {
  const typedName = useTypingEffect([profile.fullName, profile.shortName]);

  const emailHref = `mailto:${profile.email}?subject=${encodeURIComponent("Hello Jade!")}`;

  const socialLinks = [
    { href: profile.socials.github, icon: FiGithub, label: "GitHub" },
    { href: profile.socials.facebook, icon: FiFacebook, label: "Facebook" },
    { href: profile.socials.linkedin, icon: FiLinkedin, label: "LinkedIn" },
    { href: emailHref, icon: HiOutlineMail, label: "Email" },
  ];

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16"
    >
      {/* Ambient glow blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden motion-reduce:hidden">
        <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-primary/20 blur-3xl animate-blob will-change-transform" />
        <div className="absolute top-1/3 -right-24 h-72 w-72 rounded-full bg-secondary/20 blur-3xl animate-blob [animation-delay:2s] will-change-transform" />
      </div>

      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-8">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <span className="section-eyebrow">Welcome to my portfolio</span>

          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-text sm:text-5xl">
            Hi, I'm{" "}
            <span className="bg-gradient-to-r from-accent via-primary to-secondary bg-clip-text text-transparent">
              {typedName}
            </span>
            <span className="ml-1 inline-block w-[2px] animate-pulse bg-accent align-middle" style={{ height: "0.85em" }} />
          </h1>

          <p className="mt-4 text-lg text-muted">{profile.tagline}</p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">{profile.bio}</p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(profile.location)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="chip"
            >
              <HiOutlineLocationMarker /> {profile.location}
            </a>
            <a href={emailHref} className="chip">
              <HiOutlineMail /> {profile.email}
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href="#contact" className="btn-primary">
              Contact Me
            </a>
            <a href={profile.resumeUrl} download className="btn-outline">
              <HiOutlineDownload /> Download CV
            </a>

            <div className="flex items-center gap-2 pl-2">
              {socialLinks.map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-muted transition-colors hover:border-primary hover:text-text"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative mx-auto"
        >
          <div className="relative h-64 w-64 sm:h-80 sm:w-80">
            <div className="absolute inset-0 animate-pulse rounded-full bg-gradient-to-br from-primary/40 to-secondary/30 blur-2xl" />
            <img
              src={profile.photo}
              alt={profile.fullName}
              className="relative h-full w-full rounded-full border-4 border-white/10 object-cover shadow-glow"
            />
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#skills"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted hover:text-text"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
        aria-label="Scroll down"
      >
        <HiOutlineChevronDown size={26} />
      </motion.a>
    </section>
  );
}
