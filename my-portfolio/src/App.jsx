import React from "react";

import ScrollProgress from "./components/ScrollProgress.jsx";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Skills from "./components/Skills.jsx";
import Journey from "./components/Journey.jsx";
import Projects from "./components/Projects.jsx";
import Certificates from "./components/Certificates.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import PageBuilder from "./components/PageBuilder.jsx";
import SectionDecor from "./components/SectionDecor.jsx";
import PageTransition from "./components/PageTransition.jsx";
import Chatbot from "./components/Chatbot.jsx";

export default function App() {
  return (
    <>
      <PageBuilder />
      <SectionDecor />
      <PageTransition />
      <ScrollProgress />
      <Navbar />

      <main>
        <Hero />
        <Skills />
        <Journey />
        <Projects />
        <Certificates />
        <Contact />
      </main>

      <Footer />
      <Chatbot />
    </>
  );
}