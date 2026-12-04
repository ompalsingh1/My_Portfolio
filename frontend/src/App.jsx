import { useState } from "react";
import "./App.css";
import Header from "./assets/header.jsx";
import Hero from "./assets/Hero.jsx";
import About from "./components/About.jsx";
import Skills from "./components/Skills.jsx";
import Experience from "./components/Experience.jsx";
import Projects from "./components/Projects.jsx";
import Contact from "./components/Contact.jsx";

function App() {
  return (
    <>
      <Header />

      <main>

        <Hero />

        <section id="about" className="section-light">
          <About />
        </section>

        <section id="skills" className="section-white">
          <Skills />
        </section>

        <section id="experience" className="section-light">
          <Experience />
        </section>

        <section id="projects" className="section-white">
          <Projects />
        </section>

        <section id="contact" className="section-dark">
          <Contact />
        </section>
      </main>
    </>
  );
}

export default App;
