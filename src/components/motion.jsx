import { motion } from 'motion/react';

// One easing curve for the whole site keeps transitions feeling like a single system.
export const EASE = [0.22, 1, 0.36, 1];

export function Reveal({ children, delay = 0, y = 18, as = 'div', className, ...rest }) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.7, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

// Parent/child variants for staggered lists.
export const stagger = (gap = 0.07, delayChildren = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren: gap, delayChildren } },
});

export const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

export function StaggerList({ children, as = 'div', className, gap, ...rest }) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      variants={stagger(gap)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export function Section({ id, index, label, children }) {
  return (
    <section id={id} className="section">
      <Reveal className="section-head">
        <span className="section-index">{String(index).padStart(2, '0')}</span>
        <h2 className="section-label">{label}</h2>
        <motion.span
          className="section-rule"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: EASE, delay: 0.15 }}
        />
      </Reveal>
      <div className="section-body">{children}</div>
    </section>
  );
}

export function ExternalLink({ href, children, className = 'arrow-link' }) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener">
      <span>{children}</span>
      <svg className="arrow" viewBox="0 0 16 16" aria-hidden="true">
        <path d="M5 11L11 5M6 5h5v5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    </a>
  );
}
