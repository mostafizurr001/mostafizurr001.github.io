import { motion } from 'motion/react';
import { profile, EMAIL, GITHUB, SCHOLAR, CURRENT_PROJECT } from '../content.js';
import { EASE } from './motion.jsx';

const words = profile.name.split(' ');

export default function Hero() {
  return (
    <section className="hero" id="top">
      <motion.p
        className="eyebrow mono"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
      >
        <span className="dot" aria-hidden="true" /> {profile.location}
      </motion.p>

      <h1 className="hero-name" aria-label={profile.name}>
        {words.map((w, i) => (
          <span className="mask" key={i} aria-hidden="true">
            <motion.span
              className={i === words.length - 1 ? 'italic' : undefined}
              initial={{ y: '110%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 1, ease: EASE, delay: 0.15 + i * 0.09 }}
            >
              {w}
            </motion.span>
          </span>
        ))}
      </h1>

      <motion.ul
        className="hero-roles"
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: 0.08, delayChildren: 0.55 } } }}
      >
        {profile.roles.map((r) => (
          <motion.li key={r} variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } } }}>
            {r}
          </motion.li>
        ))}
      </motion.ul>

      <motion.p
        className="hero-lede"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: EASE, delay: 0.8 }}
      >
        {profile.lede}
      </motion.p>

      <motion.div
        className="hero-actions"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: EASE, delay: 0.95 }}
      >
        <a className="btn btn-solid" href={`mailto:${EMAIL}`}>Email me</a>
        <a className="btn" href={GITHUB} target="_blank" rel="noopener">GitHub</a>
        <a className="btn" href={SCHOLAR} target="_blank" rel="noopener">Google Scholar</a>
        <a className="btn btn-quiet" href={CURRENT_PROJECT} target="_blank" rel="noopener">
          Current research project <span aria-hidden="true">→</span>
        </a>
      </motion.div>

      <motion.a
        href="#about"
        className="scroll-cue mono"
        aria-label="Scroll to About"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.4 }}
      >
        <span>Scroll</span>
        <span className="scroll-line" aria-hidden="true" />
      </motion.a>
    </section>
  );
}
