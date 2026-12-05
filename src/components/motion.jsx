import { useEffect, useRef, useState } from 'react';
import {
  motion, useMotionValue, useSpring, useTransform, useInView, animate, useReducedMotion,
} from 'motion/react';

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

export const stagger = (gap = 0.07, delayChildren = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren: gap, delayChildren } },
});

export const item = {
  hidden: { opacity: 0, y: 22, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.65, ease: EASE } },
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

/* Heading whose words rise into place one after another. */
function SplitHeading({ text }) {
  const words = text.split(' ');
  return (
    <motion.h2
      className="section-label"
      aria-label={text}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      variants={stagger(0.06)}
    >
      {words.map((w, i) => (
        <span className="mask" key={i} aria-hidden="true">
          <motion.span
            variants={{ hidden: { y: '105%' }, show: { y: '0%', transition: { duration: 0.8, ease: EASE } } }}
          >
            {w}
          </motion.span>
        </span>
      ))}
    </motion.h2>
  );
}

export function Section({ id, index, label, kicker, children }) {
  return (
    <section id={id} className="section">
      <div className="section-head">
        <Reveal className="section-index" y={8}>
          <span className="index-num">{String(index).padStart(2, '0')}</span>
          {kicker && <span className="index-kicker">{kicker}</span>}
        </Reveal>
        <SplitHeading text={label} />
        <motion.span
          className="section-rule"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: EASE, delay: 0.2 }}
        />
      </div>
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

/*
 * Card with a soft spotlight that follows the pointer, a gentle 3D tilt,
 * and a lift on hover. Tilt and spotlight are skipped for reduced-motion users
 * and on touch devices (no hover).
 */
export function SpotlightCard({ children, className = '', as = 'div', tilt = 2, variants, ...rest }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rx = useSpring(useTransform(py, [0, 1], [tilt, -tilt]), { stiffness: 220, damping: 22 });
  const ry = useSpring(useTransform(px, [0, 1], [-tilt, tilt]), { stiffness: 220, damping: 22 });

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty('--mx', `${x * 100}%`);
    el.style.setProperty('--my', `${y * 100}%`);
    if (!reduce) { px.set(x); py.set(y); }
  };
  const onLeave = () => { px.set(0.5); py.set(0.5); };

  const Tag = motion[as];
  return (
    <Tag
      ref={ref}
      className={`spot-card ${className}`}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={reduce ? undefined : { rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      whileHover={reduce ? undefined : { y: -4 }}
      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
      variants={variants}
      {...rest}
    >
      <span className="spot-glow" aria-hidden="true" />
      {children}
    </Tag>
  );
}

/* Number that counts up from 0 when it scrolls into view. */
export function CountUp({ to, duration = 1.4 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
  const reduce = useReducedMotion();
  const [val, setVal] = useState(reduce ? to : 0);
  useEffect(() => {
    if (!inView || reduce) return;
    const c = animate(0, to, { duration, ease: EASE, onUpdate: (v) => setVal(Math.round(v)) });
    return () => c.stop();
  }, [inView, to, duration, reduce]);
  return <span ref={ref}>{val}</span>;
}

/* Button content that drifts slightly toward the pointer. */
export function Magnetic({ children, strength = 0.25 }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const x = useSpring(0, { stiffness: 300, damping: 20 });
  const y = useSpring(0, { stiffness: 300, damping: 20 });
  if (reduce) return children;
  return (
    <motion.span
      ref={ref}
      className="magnetic"
      style={{ x, y }}
      onPointerMove={(e) => {
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => { x.set(0); y.set(0); }}
    >
      {children}
    </motion.span>
  );
}
