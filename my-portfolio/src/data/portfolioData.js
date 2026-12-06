// Centralized content for the portfolio.
// Search for "REPLACE_ME" to find placeholders you should fill in with your real links/files.

export const profile = {
  fullName: "Jade M. Lisondra",
  shortName: "Jadok",
  tagline: "4th-Year BSIT Student • Web Developer • UI/UX",
  yearLevel: "4th-year",
  graduation: "2027",
  bio:
    "I'm a BSIT student focused on building clean, responsive, and user-centered digital interfaces while continuously improving my skills in front-end and back-end technologies, and networking fundamentals.",
  location: "Argao, Cebu, Philippines",
  email: "jadelisondra101@gmail.com",
  photo: "/kini.webp",
  resumeUrl: "/Lisondra_Jade_Resume.pdf",
  socials: {
    github: "https://github.com/jadoks", // REPLACE_ME if different
    facebook: "https://www.facebook.com/bubujadokk",
    linkedin: "https://www.linkedin.com/in/jade-lisondra-0540a33b4/",
  },
};

export const skillCategories = [
  {
    title: "Frontend Development",
    skills: [
      { name: "React", level: 80 },
      { name: "JavaScript", level: 75 },
      { name: "HTML", level: 90 },
      { name: "CSS / Tailwind", level: 85 },
    ],
  },
  {
    title: "Backend & Mobile",
    skills: [
      { name: "React Native + Expo", level: 65 },
      { name: "Node.js", level: 55 },
      { name: "Databases", level: 60 },
    ],
  },
  {
    title: "Tools & Other Skills",
    skills: [
      { name: "Git & GitHub", level: 70 },
      { name: "Vite", level: 75 },
      { name: "Network Configuration", level: 65 },
      { name: "Time Management", level: 85 },
    ],
  },
];

export const interests = ["Web Design", "Online Games", "Networking"];

export const experience = [
  {
    title: "TESDA – Data Analytics NC III",
    period: "2026",
    status: "Completed",
    desc:
      "Completed a TESDA-registered 120-hour Data Analytics Level III training, building expertise in preparing and analyzing datasets, summarizing information, creating meaningful data visualizations, and applying statistical concepts to support informed decision-making while maintaining workplace quality and professional standards.",
  },
];

export const education = [
  {
    title:
      "Bachelor of Science in Information Technology, Cebu Technological University – Argao Campus",
    period: "S.Y. 2023–Present",
    status: "Ongoing",
  },
  {
    title:
      "Technical Vocational Livelihood (ICT Strand) – Computer System Servicing NC II, Argao National High School",
    period: "S.Y. 2021–2023",
    status: "Completed",
  },
];

export const projects = [
  {
    title: "StudyTrack",
    desc: "A class & schedule tracker for students.",
    image: "/StudyTrack.webp",
    tech: ["HTML", "JavaScript", "CSS", "PHP", "MySQL"],
    github: "https://github.com/jadoks/StudyTrack", // REPLACE_ME
    live: "", // REPLACE_ME: add live demo URL if deployed
  },
  {
    title: "VroomEase",
    desc: "A vehicle rental system.",
    image: "/VroomEase.webp",
    tech: ["HTML", "JavaScript", "CSS", "PHP", "MySQL"],
    github: "https://github.com/jadoks/VroomEase", // REPLACE_ME
    live: "",
  },
  {
    title: "ParseIT Hub",
    desc: "LMS platform with AI-powered tools.",
    role: "Capstone Project",
    image: "/ParseITHub.webp",
    tech: ["React Native + Expo", "Node.js", "Firebase"],
    github: "https://github.com/jadoks/ParseITHub", // REPLACE_ME
    live: "https://parse-it-hub.vercel.app/",
  },
];

export const certificates = [
  {
    title: "Introduction to Modern AI",
    issuer: "DICT-ITU DTC Initiative",
    date: "2026-03-31",
    image: "/Introduction_to_Modern_AI_certificate.webp",
  },
  {
    title: "PSITE7 Innovation Challenge 2026",
    issuer: "CEBU ICT STUDENT CONGRESS 2026",
    date: "2026-04-30",
    image: "/PSITE_2026_National_Student_Congress_certificate.webp",
  },
  {
    title: "Network Addressing and Basic Troubleshooting",
    issuer: "DICT-ITU DTC Initiative",
    date: "2026-05-25",
    image: "/Network_Addressing_and_Basic_Troubleshooting.webp",
  },
  {
    title: "AI Class for ASEAN Youth",
    issuer: "ASEAN Foundation",
    date: "2026-05-27",
    image: "/AI_Class.webp",
  },
  {
    title:
      "AI for Professional/Workers: Transforming Professional Excellence Through Strategic AI Awareness and Digital Competence",
    issuer: "DICT-ITU DTC Initiative",
    date: "2026-05-25",
    image: "/AI_Awareness.webp",
  },
  {
    title: "TESDA – Data Analytics NC III",
    issuer: "Call Center Academy",
    date: "2026-06-10",
    image: "/Data_Analystics_NC_III.webp",
  },
  {
    title: "Operating Systems Basics",
    issuer: "Cisco Networking Academy",
    date: "2026-09-10",
    image: "/Operating_Systems_Basics.jpg",
  },
];

export const navLinks = [
  { href: "#home", label: "Home", icon: "home" },
  { href: "#skills", label: "Skills", icon: "code" },
  { href: "#experience", label: "Experience", icon: "briefcase" },
  { href: "#education", label: "Education", icon: "cap" },
  { href: "#projects", label: "Projects", icon: "folder" },
  { href: "#certificates", label: "Certificates", icon: "award" },
  { href: "#contact", label: "Contact", icon: "mail" },
];