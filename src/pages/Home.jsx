import React, { useEffect, useRef, useState } from 'react';
import { useReveal } from '../hooks/useReveal.js';
import './Home.css';

const SERVICES = [
  {
    icon: '⬡',
    title: 'Full Stack Development',
    short: 'End-to-end web applications built for scale, performance, and maintainability.',
    longDesc: 'I architect and build complete web applications from database schema to pixel-perfect UI. Every layer is optimised for performance, security, and developer experience.',
    includes: [
      'React / Next.js frontend with TypeScript',
      'Node.js or Python backend APIs',
      'PostgreSQL / MongoDB database design',
      'Authentication, payments, real-time features',
      'CI/CD pipeline setup and cloud deployment',
    ],
    price: 'From $8,000',
  },
  {
    icon: '◈',
    title: 'API Design & Integration',
    short: 'RESTful and GraphQL APIs built for developer experience and reliability.',
    longDesc: 'Clean, documented, versioned APIs that teams love to work with. I follow OpenAPI standards and build with testing and monitoring from day one.',
    includes: [
      'REST or GraphQL API architecture',
      'Third-party integrations (Stripe, Twilio, etc.)',
      'API documentation with Swagger / Postman',
      'Rate limiting, caching, and error handling',
      'Webhook systems and event-driven design',
    ],
    price: 'From $4,500',
  },
  {
    icon: '◉',
    title: 'Performance & Audit',
    short: 'Deep technical audits with a clear action plan to fix what\'s slowing you down.',
    longDesc: 'I audit your existing codebase, infrastructure, and database queries to identify bottlenecks and security vulnerabilities — then fix them.',
    includes: [
      'Core Web Vitals and Lighthouse audit',
      'Database query analysis and indexing',
      'Bundle size and code-splitting review',
      'Security vulnerability assessment',
      'Written report with prioritised fixes',
    ],
    price: 'From $2,000',
  },
];

const MARQUEE_ITEMS = ['React', 'Node.js', 'TypeScript', 'PostgreSQL', 'Next.js', 'AWS', 'Docker', 'GraphQL', 'Redis', 'Prisma', 'Tailwind', 'Python'];

export default function Home({ setPage, openModal }) {
  const [count, setCount] = useState({ years: 0, projects: 0, clients: 0 });
  const statsRef = useRef(null);
  const statsAnimated = useRef(false);
  const servicesRef = useReveal();

  // Animated counter
  useEffect(() => {
    const targets = { years: 6, projects: 40, clients: 12 };
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !statsAnimated.current) {
        statsAnimated.current = true;
        const duration = 1500;
        const start = performance.now();
        const animate = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setCount({
            years: Math.floor(eased * targets.years),
            projects: Math.floor(eased * targets.projects),
            clients: Math.floor(eased * targets.clients),
          });
          if (progress < 1) requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);
      }
    }, { threshold: 0.5 });

    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="home">
      {/* Gradient orb */}
      <div className="home__orb" />

      {/* Hero */}
      <section className="section home__hero">
        <div className="home__hero-inner">
          <p className="eyebrow animate-fade-up" style={{ animationDelay: '0.1s' }}>
            Available for projects
          </p>
          <h1 className="display animate-fade-up" style={{ animationDelay: '0.2s' }}>
            Full Stack<br />
            <em>Developer</em><br />
            & Architect
          </h1>
          <div className="divider-gold animate-fade-up" style={{ animationDelay: '0.35s' }} />
          <p className="lead animate-fade-up" style={{ animationDelay: '0.45s' }}>
            I build scalable web products from idea to production — clean code,
            thoughtful architecture, and interfaces people remember.
          </p>
          <div className="home__actions animate-fade-up" style={{ animationDelay: '0.55s' }}>
            <button className="btn btn-gold" onClick={() => setPage('Projects')}>
              <span>View Projects</span>
            </button>
            <button className="btn" onClick={() => setPage('Contact')}>
              <span>Start a Project →</span>
            </button>
          </div>
        </div>

        <div className="home__hero-aside animate-fade-in" style={{ animationDelay: '0.6s' }}>
          <div className="home__card">
            <div className="home__card-label">Current Stack</div>
            <div className="home__card-stack">
              {['React', 'Node.js', 'TypeScript', 'PostgreSQL'].map(t => (
                <span key={t} className="home__stack-item">{t}</span>
              ))}
            </div>
            <div className="home__card-divider" />
            <div className="home__card-label">Status</div>
            <div className="home__card-status">
              <span className="home__status-dot" />
              <span>Open to new work</span>
            </div>
            <div className="home__card-divider" />
            <div className="home__card-label">Based in</div>
            <div className="home__card-location">Mumbai, India 🇮🇳</div>
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div className="home__marquee">
        <div className="home__marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i} className="home__marquee-item">
              {item}
              <span className="home__marquee-sep">◆</span>
            </span>
          ))}
        </div>
      </div>

      {/* Stats */}
      <section className="section home__stats-section" ref={statsRef}>
        <div className="home__stats">
          {[
            { num: count.years, suffix: '+', label: 'Years Experience' },
            { num: count.projects, suffix: '+', label: 'Projects Shipped' },
            { num: count.clients, suffix: '', label: 'Happy Clients' },
          ].map((s) => (
            <div key={s.label} className="home__stat reveal">
              <span className="home__stat-num">
                {s.num}<span className="home__stat-suffix">{s.suffix}</span>
              </span>
              <span className="home__stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="section home__services">
        <div className="reveal" ref={servicesRef}>
          <p className="eyebrow">What I Do</p>
          <h2 className="display-sm">Services</h2>
        </div>
        <div className="home__services-grid">
          {SERVICES.map((s, i) => (
            <div
              key={s.title}
              className="service-card reveal"
              style={{ transitionDelay: `${i * 0.12}s` }}
              data-hover
              onClick={() => openModal('service', s)}
            >
              <div className="service-card__icon">{s.icon}</div>
              <h3 className="service-card__title">{s.title}</h3>
              <p className="service-card__desc">{s.short}</p>
              <div className="service-card__footer">
                <span className="service-card__price">{s.price}</span>
                <span className="service-card__cta">Details →</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}