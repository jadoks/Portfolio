// Knowledge base + tiny intent matcher for the portfolio chatbot.
// Everything is answered from portfolioData.js (and the resume facts below), so edits
// to your portfolio data show up in the chatbot automatically. No server or API key.
import { profile, skillCategories, interests, experience, education, projects, certificates } from "./portfolioData.js";

const firstName = "Jade";
const nickname = profile.shortName; // "Jadok"
const allSkills = skillCategories.flatMap((c) => c.skills);
const skillLevel = (re) => allSkills.find((s) => re.test(s.name));
const projectsUsing = (re) => projects.filter((p) => p.tech.some((t) => re.test(t))).map((p) => p.title);
const list = (arr) => (arr.length <= 1 ? arr.join("") : `${arr.slice(0, -1).join(", ")} and ${arr[arr.length - 1]}`);
const year = (d) => new Date(d).getFullYear();
const capstone = projects.find((p) => /parse/i.test(p.title));
const link = (label, href) => ({ label, href });

// Skills that appear on the resume but have no % rating on the portfolio.
const resumeOnly = { typescript: "TypeScript" };

function skillReply(name, re, extra = "") {
  const lvl = skillLevel(re);
  const used = projectsUsing(re);
  const parts = [];
  if (lvl) parts.push(`${name} is rated about ${lvl.level}% on this portfolio's Skills keyboard.`);
  else parts.push(`${name} is listed among ${firstName}'s technical skills on the resume.`);
  if (used.length) parts.push(`It's used in ${list(used)}.`);
  if (extra) parts.push(extra);
  return { text: parts.join(" "), links: [link("See Skills", "#skills")], next: ["skills", "projects"] };
}

// Each intent: patterns are [regex, weight]; the highest total score wins.
const intents = [
  {
    id: "greet",
    patterns: [[/\b(hi|hello|hey|yo|sup|hola|good (morning|afternoon|evening))\b/, 2]],
    reply: () => ({ text: `Hi there! 👋 Ask me anything about ${firstName} (${nickname}) — background, skills, projects or how to get in touch.`, next: ["about", "capstone", "skills"] }),
  },
  {
    id: "thanks",
    patterns: [[/\b(thanks?|thank you|ty|salamat|appreciate)\b/, 3]],
    reply: () => ({ text: "You're welcome! Anything else you'd like to know?", next: ["projects", "contact"] }),
  },
  {
    id: "bye",
    patterns: [[/\b(bye|goodbye|see you|cya|gotta go)\b/, 3]],
    reply: () => ({ text: `Thanks for stopping by! If you'd like to reach ${firstName}, the Contact section is always open. 👋`, links: [link("Contact", "#contact")] }),
  },
  {
    id: "bot",
    patterns: [
      [/\b(who|what) are you\b/, 3],
      [/\bare you (a |an )?(bot|ai|real|human|robot|chatgpt|claude|person)\b/, 4],
      [/\bhow do you work\b/, 3],
    ],
    reply: () => ({
      text: `I'm a small assistant built into this portfolio. I answer from ${firstName}'s resume and portfolio content, so I'm not a live AI and can't answer things that aren't covered here. For anything else, just email.`,
      next: ["about", "contact"],
    }),
  },
  {
    id: "about",
    patterns: [
      [/\bwho(?: is|'s| s) (jade|he|she)\b/, 4],
      [/\b(introduce|yourself|background|summary|bio)\b/, 2],
      [/\b(about|tell me)\b/, 0.5],
      [/\bjade\b/, 0.5],
    ],
    reply: () => ({
      text: `${profile.fullName}, nicknamed "${nickname}", is a ${profile.yearLevel} BSIT student at Cebu Technological University – Argao Campus, graduating in ${profile.graduation}. Jade builds responsive, user-friendly web and mobile applications, and is the developer of the capstone project ParseIT Hub.`,
      links: [link("Download resume", profile.resumeUrl)],
      next: ["capstone", "skills", "education"],
    }),
  },
  {
    id: "education",
    patterns: [
      [/\b(education|school|college|university|ctu|cebu technological|degree|bsit|course|studying|study|graduat\w*|year level|4th|fourth|senior high|shs|high school|argao national|academic)\b/, 2],
    ],
    reply: () => ({
      text: [
        `🎓 ${education[0].title.split(",")[0]}`,
        `Cebu Technological University – Argao Campus, 2023–${profile.graduation} (currently ${profile.yearLevel}).`,
        "",
        `📘 Technical Vocational Livelihood (ICT Strand) – Computer System Servicing NC II`,
        "Argao National High School, 2021–2023.",
      ].join("\n"),
      links: [link("See Education", "#education")],
      next: ["capstone", "experience"],
    }),
  },
  {
    id: "skills",
    patterns: [
      [/\b(skills?|tech stack|stack|technolog\w*|tools?|languages?|frameworks?|good at|expertise|proficien\w*|what can|abilities)\b/, 2],
    ],
    reply: () => ({
      text: [
        "Here's the short version:",
        "• Languages: JavaScript, TypeScript, HTML, CSS",
        "• Frameworks: React, React Native (with Expo)",
        "• Tools: Git, GitHub, Visual Studio Code, Vite",
        "• Also: responsive design, UI development, mobile app development, API integration, networking basics",
        "",
        "Tip: press the keys on the Skills keyboard to see a rating for each.",
      ].join("\n"),
      links: [link("See Skills", "#skills")],
      next: ["projects", "capstone"],
    }),
  },
  // --- individual skills ---
  { id: "s-reactnative", patterns: [[/\b(react native|expo|mobile app\w*|mobile dev\w*)\b/, 4]], reply: () => skillReply("React Native + Expo", /expo|react native/i, "Mobile app development is also on the resume.") },
  { id: "s-react", patterns: [[/\breact(js)?\b/, 3]], reply: () => skillReply("React", /^react$/i) },
  { id: "s-js", patterns: [[/\b(javascript|js)\b/, 3]], reply: () => skillReply("JavaScript", /javascript/i) },
  { id: "s-ts", patterns: [[/\b(typescript|ts)\b/, 3]], reply: () => skillReply(resumeOnly.typescript, /^$/) },
  { id: "s-html", patterns: [[/\bhtml\b/, 3]], reply: () => skillReply("HTML", /^html$/i) },
  { id: "s-css", patterns: [[/\b(css|tailwind|styling|responsive)\b/, 3]], reply: () => skillReply("CSS / Tailwind", /css|tailwind/i, "Responsive design is a listed skill too.") },
  { id: "s-node", patterns: [[/\bnode(js|\.js)?\b/, 3], [/\b(backend|back end|back-end)\b/, 2]], reply: () => skillReply("Node.js", /node/i) },
  { id: "s-db", patterns: [[/\b(database|databases|sql|mysql|firebase)\b/, 3]], reply: () => skillReply("Databases", /database/i, "Projects use MySQL (StudyTrack, VroomEase) and Firebase (ParseIT Hub).") },
  { id: "s-git", patterns: [[/\b(git|github|version control)\b/, 3]], reply: () => skillReply("Git & GitHub", /git/i) },
  { id: "s-network", patterns: [[/\b(network\w*|cisco|troubleshoot\w*|ip address\w*)\b/, 3]], reply: () => {
      const cisco = certificates.filter((c) => /cisco/i.test(c.issuer)).map((c) => c.title);
      return skillReply("Networking", /network/i, `Networking is also one of Jade's interests.${cisco.length ? ` Certificate from Cisco Networking Academy: ${list(cisco)}.` : ""}`);
    } },
  { id: "s-ui", patterns: [[/\b(ui|ux|ui\/ux|design|interface)\b/, 2]], reply: () => ({ text: `UI/UX and UI development are part of Jade's focus: building clean, responsive, user-centered interfaces. This portfolio is a good example of that.`, links: [link("See Projects", "#projects")], next: ["projects", "skills"] }) },
  { id: "s-api", patterns: [[/\bapis?\b/, 3]], reply: () => ({ text: "API integration is listed on the resume under technical skills, and the capstone ParseIT Hub's stack includes Node.js and Firebase.", next: ["capstone", "skills"] }) },
  // --- projects ---
  {
    id: "capstone",
    patterns: [[/\b(capstone|thesis|parse ?it( hub)?|parseit|lms|learning management)\b/, 5]],
    reply: () => ({
      text: `ParseIT Hub is ${firstName}'s capstone project, and ${firstName} is its developer. It's an LMS (learning management system) platform with AI-powered tools, built with ${list(capstone.tech)}.`,
      links: [capstone.live && link("Open live site", capstone.live), link("See the project", "#projects"), capstone.github && link("GitHub repo", capstone.github)].filter(Boolean),
      next: ["projects", "skills"],
    }),
  },
  {
    id: "studytrack",
    patterns: [[/\bstudy ?track\b/, 5]],
    reply: () => {
      const p = projects.find((x) => /study/i.test(x.title));
      return { text: `${p.title}: ${p.desc} Built with ${list(p.tech)}.`, links: [link("See Projects", "#projects"), p.github && link("GitHub repo", p.github)].filter(Boolean), next: ["capstone", "projects"] };
    },
  },
  {
    id: "vroomease",
    patterns: [[/\bvroom ?ease\b/, 5]],
    reply: () => {
      const p = projects.find((x) => /vroom/i.test(x.title));
      return { text: `${p.title}: ${p.desc} Built with ${list(p.tech)}.`, links: [link("See Projects", "#projects"), p.github && link("GitHub repo", p.github)].filter(Boolean), next: ["capstone", "projects"] };
    },
  },
  {
    id: "projects",
    patterns: [[/\b(projects?|portfolio work|apps?|systems?|built|made|created|developed|examples?|showcase)\b/, 2]],
    reply: () => ({
      text: ["Jade's featured projects:", ...projects.map((p) => `• ${p.title}: ${p.desc}${p.role ? ` (${p.role})` : ""}`)].join("\n"),
      links: [link("See Projects", "#projects")],
      next: ["capstone", "skills"],
    }),
  },
  {
    id: "experience",
    patterns: [
      [/\b(work experience|experience|job|employment|tesda|data analytics|training|worked)\b/, 2],
    ],
    reply: () => {
      const e = experience[0];
      return {
        text: `${e.title} (${e.period}, ${e.status.toLowerCase()}): a 120-hour training covering preparing and analyzing datasets, summarizing information, building data visualizations and applying basic statistics.`,
        links: [link("See Experience", "#experience")],
        next: ["certificates", "skills"],
      };
    },
  },
  {
    id: "certificates",
    patterns: [[/\b(certificates?|certifications?|certified|certs?|credentials?|awards?|achievements?|psite|dict|asean)\b/, 3]],
    reply: () => ({
      text: [
        `${firstName} has ${certificates.length} certificates, including:`,
        ...certificates.slice(0, 6).map((c) => `• ${c.title.length > 70 ? c.title.slice(0, 67) + "…" : c.title} (${year(c.date)})`),
        "",
        "Open the Certificates section to preview each one.",
      ].join("\n"),
      links: [link("See Certificates", "#certificates")],
      next: ["experience", "education"],
    }),
  },
  {
    id: "interests",
    patterns: [[/\b(interests?|hobbies|hobby|free time|for fun|games?|gaming|like to do|enjoy)\b/, 3]],
    reply: () => ({ text: `Outside of coding for school, ${firstName}'s interests are ${list(interests.map((i) => i.toLowerCase()))}.`, next: ["skills", "projects"] }),
  },
  {
    id: "resume",
    patterns: [[/\b(resume|cv|curriculum|download)\b/, 4]],
    reply: () => ({ text: `You can download ${firstName}'s resume as a PDF here:`, links: [link("Download resume", profile.resumeUrl)], next: ["contact", "skills"] }),
  },
  {
    id: "location",
    patterns: [[/\b(where|location|located|based|live|lives|city|country|philippines|cebu|argao)\b/, 2]],
    reply: () => ({ text: `${firstName} is based in ${profile.location}.`, next: ["contact", "education"] }),
  },
  {
    id: "phone",
    patterns: [[/\b(phone|call|mobile number|contact number|cellphone|cp number)\b/, 4]],
    reply: () => ({ text: "For privacy I only share the email here. A phone number is on the downloadable resume.", links: [link("Email", `mailto:${profile.email}`), link("Download resume", profile.resumeUrl)], next: ["contact"] }),
  },
  {
    id: "hire",
    patterns: [[/\b(hire|hiring|available|availability|open to|opportunit\w*|freelance|collab\w*|interns?|internship|ojt|on the job|job offer|work with|recruit\w*)\b/, 3]],
    reply: () => ({
      text: `I don't have details on availability, so the best way to ask is to message ${firstName} directly. Email is the quickest.`,
      links: [link("Email Jade", `mailto:${profile.email}`), link("Contact section", "#contact")],
      next: ["resume", "projects"],
    }),
  },
  {
    id: "contact",
    patterns: [[/\b(contact|email|e-mail|reach|message|get in touch|socials?|github|linkedin|facebook|connect)\b/, 3]],
    reply: () => ({
      text: `You can reach ${firstName} at ${profile.email}, or use the contact form at the bottom of this page.`,
      links: [link("Email", `mailto:${profile.email}`), link("GitHub", profile.socials.github), link("LinkedIn", profile.socials.linkedin), link("Contact form", "#contact")],
      next: ["resume", "projects"],
    }),
  },
  {
    id: "site",
    patterns: [[/\b(this (site|website|portfolio|page)|how .*(built|made)|made with|built with|framework .*site)\b/, 4]],
    reply: () => ({ text: "This portfolio is built with React, Vite, Tailwind CSS and Framer Motion. The 3D skills keyboard, the arrow cursors that build each section, and this chatbot are all custom-made.", links: [link("See Skills", "#skills")], next: ["skills", "capstone"] }),
  },
  {
    id: "private",
    patterns: [[/\b(age|how old|birthday|born|girlfriend|boyfriend|married|single|salary|rate|address|religion|relationship)\b/, 4]],
    reply: () => ({ text: `I only share professional info, so I can't help with that one. I can tell you about ${firstName}'s skills, projects, education or contact details.`, next: ["skills", "projects", "contact"] }),
  },
];

const labels = {
  about: "Who is Jade?",
  capstone: "Capstone project",
  skills: "Skills",
  projects: "Projects",
  education: "Education",
  experience: "Experience",
  certificates: "Certificates",
  contact: "Contact",
  resume: "Download resume",
};
export const chipFor = (id) => ({ id, label: labels[id] || id });
export const startChips = ["about", "capstone", "skills", "projects", "education", "contact"].map(chipFor);
export const greeting = {
  text: `Hi! I'm ${firstName}'s (${nickname}'s) portfolio assistant. Ask me about ${firstName}'s background, skills and projects (including the ParseIT Hub capstone), or how to get in touch.`,
};

const normalize = (q) => q.toLowerCase().replace(/[^a-z0-9+#./'\s-]/g, " ").replace(/\s+/g, " ").trim();

// Questions about the name itself ("why Jadok?", "what's the nickname?").
const nicknameQuestion = /\bnick ?names?\b|\b(alias|aka|goes by|also known)\b|\bjadok\b.{0,14}\b(mean|stand|short|from)\b|\b(why|how).{0,25}\bjadok\b/;

const nicknameReply = () => ({
  text: `"${nickname}" is the nickname of ${profile.fullName}. You'll see it around this portfolio, and ${firstName} and ${nickname} are the same person.`,
  next: ["about", "capstone"],
});

export function getReply(query) {
  if (nicknameQuestion.test(normalize(query))) return nicknameReply();
  // Everywhere else the nickname means the same person, so answer from the same data.
  const q = normalize(query).replace(/\bjadok('s)?\b/g, "jade$1");
  // A chip click sends its id directly.
  let best = null;
  let bestScore = 0;
  for (const intent of intents) {
    let score = 0;
    for (const [re, w] of intent.patterns) if (re.test(q)) score += w;
    if (score > bestScore) {
      best = intent;
      bestScore = score;
    }
  }
  if (!best) {
    return {
      text: `I'm not sure about that one. I can answer questions about ${firstName}'s background, skills, projects, education, certificates and contact details. For anything else, email is best.`,
      links: [link("Email Jade", `mailto:${profile.email}`)],
      next: ["about", "skills", "projects"],
    };
  }
  return best.reply();
}

// Map a chip id to a natural question so chips and typed text share one code path.
export const chipQuestion = {
  about: "Who is Jade?",
  capstone: "Tell me about the capstone project ParseIT Hub",
  skills: "What are Jade's skills?",
  projects: "What projects has Jade built?",
  education: "Where does Jade study?",
  experience: "What is Jade's work experience?",
  certificates: "What certificates does Jade have?",
  contact: "How can I contact Jade?",
  resume: "Where can I download the resume?",
};