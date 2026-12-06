import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import { HiOutlineMail, HiOutlineUser, HiOutlineChatAlt2, HiOutlineLocationMarker } from "react-icons/hi";
import { profile } from "../data/portfolioData";
import Reveal from "./Reveal";

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Please enter a valid email.";
    if (!form.message.trim()) next.message = "Please enter a message.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      // EmailJS isn't configured yet — fall back to opening the user's mail client.
      const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
      const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      return;
    }

    try {
      setStatus("sending");
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        { from_name: form.name, from_email: form.email, message: form.message },
        { publicKey: PUBLIC_KEY }
      );
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="mx-auto max-w-4xl px-4 py-24 sm:px-6">
      <Reveal>
        <span className="section-eyebrow">Get in touch</span>
        <h2 className="section-title">
          <HiOutlineMail className="text-primary" /> <span>Contact <span className="title-accent">Me.</span></span>
        </h2>
        <p className="mb-10 max-w-2xl text-muted">
          Have a project, an opportunity, or just want to say hi? Send me a message below.
        </p>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="card grid grid-cols-1 gap-8 p-6 sm:p-8 md:grid-cols-5">
          <div className="md:col-span-2">
            <div className="space-y-4 text-sm text-muted">
              <a href={`mailto:${profile.email}`} className="flex items-center gap-3 hover:text-text">
                <HiOutlineMail className="text-primary" /> {profile.email}
              </a>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(profile.location)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 hover:text-text"
              >
                <HiOutlineLocationMarker className="text-primary" /> {profile.location}
              </a>
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-4 md:col-span-3">
            <div>
              <label className="mb-1.5 flex items-center gap-2 text-xs font-medium text-muted">
                <HiOutlineUser /> Name
              </label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-text outline-none focus:border-primary"
                placeholder="Your name"
              />
              {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name}</p>}
            </div>

            <div>
              <label className="mb-1.5 flex items-center gap-2 text-xs font-medium text-muted">
                <HiOutlineMail /> Email
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-text outline-none focus:border-primary"
                placeholder="you@example.com"
              />
              {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}
            </div>

            <div>
              <label className="mb-1.5 flex items-center gap-2 text-xs font-medium text-muted">
                <HiOutlineChatAlt2 /> Message
              </label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={4}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-text outline-none focus:border-primary"
                placeholder="Tell me a bit about your project..."
              />
              {errors.message && <p className="mt-1 text-xs text-red-400">{errors.message}</p>}
            </div>

            <button type="submit" disabled={status === "sending"} className="btn-primary w-full justify-center sm:w-auto disabled:opacity-60">
              {status === "sending" ? "Sending..." : "Send Message"}
            </button>

            {status === "success" && (
              <p className="text-sm text-emerald-400">Message sent! I'll get back to you soon.</p>
            )}
            {status === "error" && (
              <p className="text-sm text-red-400">Something went wrong. Please try again or email me directly.</p>
            )}
          </form>
        </div>
      </Reveal>
    </section>
  );
}