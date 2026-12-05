import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { profile, publications, projects, experience, EMAIL, GITHUB, SCHOLAR, CURRENT_PROJECT } from '../content.js';
import { EASE, CountUp, Magnetic } from './motion.jsx';

const words = profile.name.split(' ');

// Counts come straight from content.js, so they stay correct as entries are added.
const stats = [
  { n: publications.length, label: 'Publications' },
  { n: projects.length, label: 'Projects & research repos' },
  { n: experience.length, label: 'Industry roles' },
];

function Backdrop() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 120]);
  const drift = (dx, dy, dur) =>
    reduce ? {} : { animate: { x: [0, dx, 0], y: [0, dy, 0] }, transition: { duration: dur, repeat: Infinity, ease: 'easeInOut' } };
  return (
    <motion.div className="backdrop" aria-hidden="true" style={reduce ? undefined : { y }}>
      <div className="dot-grid" />
      <motion.span className="blob blob-a" {...drift(40, 30, 18)} />
      <motion.span className="blob blob-b" {...drift(-50, 20, 22)} />
      <motion.span className="blob blob-c" {...drift(30, -40, 26)} />
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section className="hero" id="top">
      <Backdrop />

      <motion.p
        className="eyebrow"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
      >
        <span className="dot" aria-hidden="true" /> {profile.location}
      </motion.p>

      <h1 className="hero-name" aria-label={profile.name}>
        {words.map((w, i) => (
          <span className="mask" key={i} aria-hidden="true">
            <motion.span
              className={i === words.length - 1 ? 'accent' : undefined}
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
          <motion.li key={r} variants={{ hidden: { opacity: 0, y: 8, filter: 'blur(4px)' }, show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.6, ease: EASE } } }}>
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
        <Magnetic><a className="btn btn-solid" href={`mailto:${EMAIL}`}>Email me</a></Magnetic>
        <Magnetic><a className="btn" href={GITHUB} target="_blank" rel="noopener">GitHub</a></Magnetic>
        <Magnetic><a className="btn" href={SCHOLAR} target="_blank" rel="noopener">Google Scholar</a></Magnetic>
        <a className="btn btn-quiet" href={CURRENT_PROJECT} target="_blank" rel="noopener">
          Current research project <span aria-hidden="true">→</span>
        </a>
      </motion.div>

      <motion.dl
        className="stats"
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: 0.1, delayChildren: 1.15 } } }}
      >
        {stats.map((s) => (
          <motion.div key={s.label} className="stat" variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } }}>
            <dt className="stat-label">{s.label}</dt>
            <dd className="stat-num"><CountUp to={s.n} /></dd>
          </motion.div>
        ))}
      </motion.dl>
    </section>
  );
}
