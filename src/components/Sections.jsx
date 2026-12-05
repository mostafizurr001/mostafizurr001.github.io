import { useState } from 'react';
import { motion, AnimatePresence, LayoutGroup } from 'motion/react';
import {
  profile, education, publications, projects, researchNote, experience, skills, interests,
  EMAIL, GITHUB, SCHOLAR, CURRENT_PROJECT,
} from '../content.js';
import { Section, Reveal, StaggerList, item, EASE, ExternalLink } from './motion.jsx';

/* ---------- About ---------- */
export function About() {
  return (
    <Section id="about" index={1} label="About">
      <Reveal as="p" className="about-text">{profile.about}</Reveal>
    </Section>
  );
}

/* ---------- Education ---------- */
export function Education() {
  return (
    <Section id="education" index={2} label="Education">
      <StaggerList as="ol" className="timeline">
        {education.map((e) => (
          <motion.li key={e.degree} variants={item} className="timeline-item">
            <span className="timeline-period mono">{e.period}</span>
            <div>
              <h3 className="h3">{e.degree}</h3>
              <p className="meta">{e.school}</p>
              <p className="muted">
                {e.body}{' '}
                {e.link && <ExternalLink href={e.link.href}>{e.link.label}</ExternalLink>}
              </p>
            </div>
          </motion.li>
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
    <motion.li variants={item} className={`pub ${open ? 'is-open' : ''}`}>
      <button className="pub-head" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen((v) => !v)}>
        <span className="pub-year mono">{p.year}</span>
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
            <div className="pub-panel-inner">
              {p.body && <p className="muted">{p.body}</p>}
              <Tags tags={p.tags} />
              {p.href && (
                <div className="pub-link">
                  <ExternalLink href={p.href}>{p.linkLabel || 'View paper'}</ExternalLink>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.li>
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

function Tags({ tags }) {
  return (
    <ul className="tags">
      {tags.map((t) => (
        <li key={t} className="tag">{t}</li>
      ))}
    </ul>
  );
}

function ProjectCard({ p }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98, transition: { duration: 0.2 } }}
      transition={{ duration: 0.5, ease: EASE }}
      className={`card ${p.group === 'research' ? 'card-research' : ''}`}
    >
      <div className="card-top">
        <span className="card-kind mono">{p.group === 'featured' ? 'Project' : 'Open research'}</span>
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
    </motion.article>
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
                {f.label} <span className="mono filter-count">{count(f.id)}</span>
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
          {shown.map((p) => (
            <ProjectCard key={p.title} p={p} />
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
              <span className="exp-tab-org mono">{e.period}</span>
            </button>
          ))}
        </div>
        <div className="exp-panel" id="exp-panel" role="tabpanel">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.35, ease: EASE }}
            >
              <h3 className="h3">
                {job.role} <span className="at">— {job.org}</span>
              </h3>
              <p className="meta mono">{job.period}</p>
              <ul className="points">
                {job.points.map((pt, i) => (
                  <motion.li
                    key={pt}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, ease: EASE, delay: 0.08 + i * 0.06 }}
                  >
                    {pt}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </Reveal>
    </Section>
  );
}

/* ---------- Skills ---------- */
export function Skills() {
  return (
    <Section id="skills" index={6} label="Skills">
      <StaggerList as="dl" className="skills" gap={0.05}>
        {skills.map((g) => (
          <motion.div key={g.group} variants={item} className="skill-row">
            <dt className="mono">{g.group}</dt>
            <dd>
              {g.items.map((s, i) => (
                <span key={s} className="skill">
                  {s}
                  {i < g.items.length - 1 && <span className="sep" aria-hidden="true">/</span>}
                </span>
              ))}
            </dd>
          </motion.div>
        ))}
      </StaggerList>

      <Reveal as="h3" className="subhead">Research interests</Reveal>
      <Reveal delay={0.1}>
        <Tags tags={interests} />
      </Reveal>
    </Section>
  );
}

/* ---------- Contact ---------- */
export function Contact() {
  return (
    <Section id="contact" index={7} label="Contact">
      <Reveal className="contact">
        <p className="contact-kicker muted">Email</p>
        <a className="contact-email" href={`mailto:${EMAIL}`}>
          {EMAIL}
        </a>
        <div className="contact-links">
          <ExternalLink href={GITHUB}>GitHub</ExternalLink>
          <ExternalLink href={SCHOLAR}>Google Scholar</ExternalLink>
          <ExternalLink href={CURRENT_PROJECT}>Research project</ExternalLink>
        </div>
      </Reveal>
    </Section>
  );
}
