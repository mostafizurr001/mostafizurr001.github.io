import { useState } from 'react';
import { motion, AnimatePresence, LayoutGroup, useReducedMotion } from 'motion/react';
import {
  profile, education, publications, projects, researchNote, experience, skills, interests,
  EMAIL, GITHUB, SCHOLAR, CURRENT_PROJECT,
} from '../content.js';
import { Section, Reveal, StaggerList, item, EASE, ExternalLink, SpotlightCard, Magnetic } from './motion.jsx';

function Tags({ tags }) {
  return (
    <ul className="tags">
      {tags.map((t) => (
        <li key={t} className="tag">{t}</li>
      ))}
    </ul>
  );
}

/* ---------- About ---------- */
export function About() {
  return (
    <Section id="about" index={1} label="About">
      <SpotlightCard className="card about-card" tilt={1.5} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '0px 0px -10% 0px' }}>
        <p className="about-text">{profile.about}</p>
      </SpotlightCard>
    </Section>
  );
}

/* ---------- Education ---------- */
export function Education() {
  return (
    <Section id="education" index={2} label="Education">
      <StaggerList className="edu-grid" gap={0.12}>
        {education.map((e) => (
          <SpotlightCard key={e.degree} className="card edu-card" variants={item}>
            <span className="pill">{e.period}</span>
            <h3 className="h3">{e.degree}</h3>
            <p className="meta">{e.school}</p>
            <p className="muted">
              {e.body}{' '}
              {e.link && <ExternalLink href={e.link.href}>{e.link.label}</ExternalLink>}
            </p>
          </SpotlightCard>
        ))}
      </StaggerList>
    </Section>
  );
}

/* ---------- Publications ---------- */
function Publication({ p, index, defaultOpen }) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = `pub-${index}`;
  return (
    <SpotlightCard as="li" tilt={1} className={`card pub ${open ? 'is-open' : ''}`} variants={item}>
      <button className="pub-head" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen((v) => !v)}>
        <span className="pub-year">{p.year}</span>
        <span className="pub-main">
          <span className="pub-title">{p.title}</span>
          <span className="pub-venue">{p.venue}</span>
        </span>
        <motion.span className="pub-toggle" aria-hidden="true" animate={{ rotate: open ? 45 : 0 }} transition={{ duration: 0.35, ease: EASE }}>
          +
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            className="pub-panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <motion.div
              className="pub-panel-inner"
              initial={{ y: -8 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.45, ease: EASE }}
            >
              {p.body && <p className="muted">{p.body}</p>}
              <Tags tags={p.tags} />
              {p.href && (
                <div className="pub-link">
                  <ExternalLink href={p.href}>{p.linkLabel || 'View paper'}</ExternalLink>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </SpotlightCard>
  );
}

export function Publications() {
  return (
    <Section id="publications" index={3} label="Publications">
      <Reveal as="p" className="muted lead-note">
        Full list on my <ExternalLink href={SCHOLAR}>Google Scholar profile</ExternalLink>.
      </Reveal>
      <StaggerList as="ul" className="pubs">
        {publications.map((p, i) => (
          <Publication key={p.title} p={p} index={i} defaultOpen={i === 0} />
        ))}
      </StaggerList>
    </Section>
  );
}

/* ---------- Projects ---------- */
const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'featured', label: 'Featured' },
  { id: 'research', label: 'Research code & tools' },
];

function ProjectCard({ p, i }) {
  return (
    <SpotlightCard
      as="article"
      layout
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.55, ease: EASE, delay: Math.min(i, 6) * 0.05 } }}
      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
      className={`card project ${p.group === 'research' ? 'project-research' : ''}`}
    >
      <div className="card-top">
        <span className="card-kind">{p.group === 'featured' ? 'Project' : 'Open research'}</span>
        {p.href && (
          <a className="corner-link" href={p.href} target="_blank" rel="noopener" aria-label={`${p.title} repository`}>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M5 11L11 5M6 5h5v5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
          </a>
        )}
      </div>
      <h3 className="h3">{p.title}</h3>
      <p className="muted">{p.body}</p>
      <Tags tags={p.tags} />
      {p.status && (
        <p className="status">
          <span className="status-dot" aria-hidden="true" />
          {p.status}
        </p>
      )}
      {p.href && (
        <div className="card-foot">
          <ExternalLink href={p.href}>Repository</ExternalLink>
        </div>
      )}
    </SpotlightCard>
  );
}

export function Projects() {
  const [filter, setFilter] = useState('all');
  const shown = projects.filter((p) => filter === 'all' || p.group === filter);
  const count = (id) => (id === 'all' ? projects.length : projects.filter((p) => p.group === id).length);

  return (
    <Section id="projects" index={4} label="Projects">
      <Reveal className="filters" role="tablist" aria-label="Filter projects">
        <LayoutGroup id="filters">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              role="tab"
              aria-selected={filter === f.id}
              className={`filter ${filter === f.id ? 'is-active' : ''}`}
              onClick={() => setFilter(f.id)}
            >
              {filter === f.id && (
                <motion.span layoutId="filter-pill" className="filter-pill" transition={{ type: 'spring', stiffness: 400, damping: 36 }} />
              )}
              <span className="filter-text">
                {f.label} <span className="filter-count">{count(f.id)}</span>
              </span>
            </button>
          ))}
        </LayoutGroup>
      </Reveal>

      <AnimatePresence initial={false}>
        {filter !== 'featured' && (
          <motion.p
            key="note"
            className="research-note"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            <span>{researchNote}</span>
          </motion.p>
        )}
      </AnimatePresence>

      <motion.div layout className="grid">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((p, i) => (
            <ProjectCard key={p.title} p={p} i={i} />
          ))}
        </AnimatePresence>
      </motion.div>
    </Section>
  );
}

/* ---------- Experience ---------- */
export function Experience() {
  const [idx, setIdx] = useState(0);
  const job = experience[idx];
  return (
    <Section id="experience" index={5} label="Experience">
      <Reveal className="exp">
        <div className="exp-tabs" role="tablist" aria-label="Positions">
          {experience.map((e, i) => (
            <button
              key={e.role + e.period}
              role="tab"
              aria-selected={i === idx}
              aria-controls="exp-panel"
              className={`exp-tab ${i === idx ? 'is-active' : ''}`}
              onClick={() => setIdx(i)}
            >
              {i === idx && <motion.span layoutId="exp-marker" className="exp-marker" transition={{ type: 'spring', stiffness: 420, damping: 38 }} />}
              <span className="exp-tab-role">{e.role}</span>
              <span className="exp-tab-org">{e.period}</span>
            </button>
          ))}
        </div>
        <SpotlightCard className="card exp-panel" tilt={1} id="exp-panel" role="tabpanel">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: 16, filter: 'blur(4px)' }}
              animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, x: -10, filter: 'blur(4px)' }}
              transition={{ duration: 0.35, ease: EASE }}
            >
              <span className="pill">{job.period}</span>
              <h3 className="h3 exp-title">
                {job.role} <span className="at">· {job.org}</span>
              </h3>
              <ul className="points">
                {job.points.map((pt, i) => (
                  <motion.li
                    key={pt}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, ease: EASE, delay: 0.1 + i * 0.07 }}
                  >
                    {pt}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </SpotlightCard>
      </Reveal>
    </Section>
  );
}

/* ---------- Skills ---------- */
function Marquee() {
  const reduce = useReducedMotion();
  const all = skills.flatMap((g) => g.items);
  const row = [...all, ...all]; // duplicated so the loop is seamless
  return (
    <div className="marquee" aria-hidden="true">
      <motion.div
        className="marquee-track"
        animate={reduce ? undefined : { x: ['0%', '-50%'] }}
        transition={{ duration: 40, ease: 'linear', repeat: Infinity }}
      >
        {row.map((s, i) => (
          <span key={i} className="marquee-item">{s}</span>
        ))}
      </motion.div>
    </div>
  );
}

export function Skills() {
  return (
    <Section id="skills" index={6} label="Skills">
      <Reveal><Marquee /></Reveal>
      <StaggerList className="skill-grid" gap={0.06}>
        {skills.map((g) => (
          <SpotlightCard key={g.group} className="card skill-card" variants={item}>
            <h3 className="skill-group">{g.group}</h3>
            <ul className="tags">
              {g.items.map((s) => (
                <li key={s} className="tag tag-strong">{s}</li>
              ))}
            </ul>
          </SpotlightCard>
        ))}
      </StaggerList>

      <Reveal as="h3" className="subhead">Research interests</Reveal>
      <StaggerList as="ul" className="tags interests" gap={0.04}>
        {interests.map((t) => (
          <motion.li key={t} className="tag tag-accent" variants={item}>{t}</motion.li>
        ))}
      </StaggerList>
    </Section>
  );
}

/* ---------- Contact ---------- */
export function Contact() {
  return (
    <Section id="contact" index={7} label="Contact">
      <SpotlightCard className="card contact" tilt={1.5} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <p className="contact-kicker muted">Email</p>
        <a className="contact-email" href={`mailto:${EMAIL}`}>{EMAIL}</a>
        <div className="contact-links">
          <Magnetic><a className="btn btn-solid" href={`mailto:${EMAIL}`}>Email me</a></Magnetic>
          <Magnetic><a className="btn" href={GITHUB} target="_blank" rel="noopener">GitHub</a></Magnetic>
          <Magnetic><a className="btn" href={SCHOLAR} target="_blank" rel="noopener">Google Scholar</a></Magnetic>
          <Magnetic><a className="btn" href={CURRENT_PROJECT} target="_blank" rel="noopener">Research project</a></Magnetic>
        </div>
      </SpotlightCard>
    </Section>
  );
}
