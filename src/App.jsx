import { MotionConfig, motion, useScroll, useSpring } from 'motion/react';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import { About, Education, Publications, Projects, Experience, Skills, Contact } from './components/Sections.jsx';
import { profile } from './content.js';

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return <motion.div className="progress" style={{ scaleX }} aria-hidden="true" />;
}

export default function App() {
  return (
    // reducedMotion="user" turns transform animations off for visitors who ask for less motion.
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#about">Skip to content</a>
      <ScrollProgress />
      <Nav />
      <main className="container">
        <Hero />
        <About />
        <Education />
        <Publications />
        <Projects />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <footer className="footer container">
        <span>{profile.name} · {profile.location}</span>
        <span className="mono">Built with React · Hosted on GitHub Pages</span>
      </footer>
    </MotionConfig>
  );
}
