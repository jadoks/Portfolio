import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HiOutlineChatAlt2, HiX, HiPaperAirplane } from "react-icons/hi";
import { profile } from "../data/portfolioData";
import { getReply, greeting, startChips, chipFor, chipQuestion } from "../data/chatbotKnowledge";

let uid = 0;
const nextId = () => ++uid;

function Links({ links, onNavigate }) {
  if (!links?.length) return null;
  return (
    <div className="chat-links">
      {links.map((l) => {
        const internal = l.href.startsWith("#");
        const external = /^https?:/.test(l.href);
        return (
          <a
            key={l.label + l.href}
            href={l.href}
            onClick={internal ? onNavigate : undefined}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            {...(l.href.endsWith(".pdf") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            {l.label}
          </a>
        );
      })}
    </div>
  );
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const [hint, setHint] = useState(false);
  const [messages, setMessages] = useState([]);
  const logRef = useRef(null);
  const inputRef = useRef(null);
  const timers = useRef([]);

  // First open: greet. Later opens keep the conversation.
  useEffect(() => {
    if (open && messages.length === 0) {
      setMessages([{ id: nextId(), from: "bot", ...greeting, chips: startChips }]);
    }
    if (open) setTimeout(() => inputRef.current?.focus(), 250);
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  // Keep the newest message in view.
  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing, open]);

  // One-time nudge after the intro, so visitors notice the chatbot.
  useEffect(() => {
    let seen = false;
    try { seen = !!sessionStorage.getItem("chat-hint"); } catch { /* storage unavailable */ }
    if (seen) return;
    const show = setTimeout(() => setHint(true), 9000);
    const hide = setTimeout(() => setHint(false), 17000);
    return () => { clearTimeout(show); clearTimeout(hide); };
  }, []);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const dismissHint = () => {
    setHint(false);
    try { sessionStorage.setItem("chat-hint", "1"); } catch { /* ignore */ }
  };

  const ask = (text) => {
    const q = text.trim();
    if (!q || typing) return;
    setInput("");
    // Chips on earlier messages are one-shot: strip them so only the newest set shows.
    setMessages((m) => [...m.map((x) => ({ ...x, chips: undefined })), { id: nextId(), from: "user", text: q }]);
    setTyping(true);
    const reply = getReply(q);
    const delay = 450 + Math.min(reply.text.length * 6, 700);
    timers.current.push(
      setTimeout(() => {
        setTyping(false);
        setMessages((m) => [
          ...m,
          { id: nextId(), from: "bot", text: reply.text, links: reply.links, chips: (reply.next || []).map(chipFor) },
        ]);
      }, delay)
    );
  };

  const onSubmit = (e) => {
    e.preventDefault();
    ask(input);
  };

  const onNavigate = () => {
    if (window.innerWidth < 640) setOpen(false); // get out of the way on phones
  };

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.section
            role="dialog"
            aria-label={`Chat with Jade's portfolio assistant`}
            className="chat-panel"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
          >
            <header className="chat-head">
              <img src={profile.photo} alt="" className="chat-avatar" />
              <div className="min-w-0 flex-1">
                <strong className="block truncate text-sm text-text">Ask about Jade</strong>
                <span className="chat-status">Portfolio assistant</span>
              </div>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close chat" className="chat-icon-btn">
                <HiX size={18} />
              </button>
            </header>

            <div ref={logRef} className="chat-log" role="log" aria-live="polite">
              {messages.map((m) => (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className={`chat-row ${m.from === "user" ? "chat-row--user" : ""}`}
                >
                  <div className={`chat-bubble ${m.from === "user" ? "chat-bubble--user" : ""}`}>
                    {m.text}
                    {m.from === "bot" && <Links links={m.links} onNavigate={onNavigate} />}
                  </div>
                  {m.chips?.length > 0 && (
                    <div className="chat-chips">
                      {m.chips.map((c) => (
                        <button key={c.id} type="button" onClick={() => ask(chipQuestion[c.id] || c.label)}>
                          {c.label}
                        </button>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
              {typing && (
                <div className="chat-row" aria-label="Assistant is typing">
                  <div className="chat-bubble chat-typing"><i /><i /><i /></div>
                </div>
              )}
            </div>

            <form onSubmit={onSubmit} className="chat-form">
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about skills, projects, capstone…"
                aria-label="Type your question"
                maxLength={200}
                autoComplete="off"
              />
              <button type="submit" disabled={!input.trim() || typing} aria-label="Send">
                <HiPaperAirplane size={18} style={{ transform: "rotate(90deg)" }} />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {hint && !open && (
          <motion.button
            type="button"
            className="chat-hint"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            onClick={() => { dismissHint(); setOpen(true); }}
          >
            Ask me about Jade 👋
          </motion.button>
        )}
      </AnimatePresence>

      <button
        type="button"
        className="chat-launcher"
        onClick={() => { dismissHint(); setOpen((o) => !o); }}
        aria-label={open ? "Close chat" : "Open chat assistant"}
        aria-expanded={open}
      >
        {open ? <HiX size={22} /> : <HiOutlineChatAlt2 size={24} />}
      </button>
    </>
  );
}