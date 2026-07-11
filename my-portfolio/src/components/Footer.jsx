import React from "react";
import { FiGithub, FiFacebook, FiLinkedin } from "react-icons/fi";
import { HiOutlineMail } from "react-icons/hi";
import { profile, navLinks } from "../data/portfolioData";

export default function Footer() {
  const emailHref = `mailto:${profile.email}`;
  const socialLinks = [
    { href: profile.socials.github, icon: FiGithub, label: "GitHub" },
    { href: profile.socials.facebook, icon: FiFacebook, label: "Facebook" },
    { href: profile.socials.linkedin, icon: FiLinkedin, label: "LinkedIn" },
    { href: emailHref, icon: HiOutlineMail, label: "Email" },
  ];

  return (
    <footer className="border-t border-white/10 bg-surface/40">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary font-mono text-sm font-bold text-white">
              JD
            </span>
            <span className="text-sm text-muted">
              {profile.fullName} — {profile.tagline}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {socialLinks.map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-muted hover:border-primary hover:text-text"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 border-t border-white/5 pt-6 text-xs text-muted sm:justify-start">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-text">
              {l.label}
            </a>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-muted sm:text-left">
          &copy; {new Date().getFullYear()} {profile.fullName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
