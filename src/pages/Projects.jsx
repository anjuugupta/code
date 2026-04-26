import React, { useState } from 'react';
import { useReveal } from '../hooks/useReveal.js';
import './Projects.css';

const PROJECTS = [
  {
    tag: 'Fintech',
    title: 'PayFlow Dashboard',
    desc: 'Real-time financial analytics platform handling 50K+ daily transactions with live charts.',
    longDesc: 'A comprehensive financial analytics platform built for a Series A fintech startup. The system handles 50,000+ daily transactions with sub-100ms query response times, featuring WebSocket-powered live dashboards, customisable chart widgets, and a fraud detection alert system.',
    stack: ['React', 'Node.js', 'WebSockets', 'PostgreSQL', 'Redis', 'Chart.js'],
    highlights: [
      '50K+ daily transactions processed in real time',
      'Sub-100ms P95 API response time via Redis caching',
      'WebSocket live updates with automatic reconnection',
      'Role-based access control for 4 user types',
      'Fraud alert system with configurable thresholds',
    ],
    link: '#',
    year: '2024',
    featured: true,
  },
  {
    tag: 'SaaS',
    title: 'TeamSync',
    desc: 'Project management SaaS serving 8,000+ users with Slack and Notion integrations.',
    longDesc: 'A project management SaaS with drag-and-drop Kanban boards, real-time collaborative editing, and deep third-party integrations. Grew from 0 to 8,000 users in 14 months.',
    stack: ['Next.js', 'Prisma', 'TypeScript', 'Tailwind', 'AWS', 'Stripe'],
    highlights: [
      'Grew from 0 to 8,000 users in 14 months',
      'Real-time collaborative editing with CRDT',
      'Slack, Notion, GitHub, and Jira integrations',
      'Stripe billing with usage-based pricing',
      '99.9% uptime on AWS ECS with auto-scaling',
    ],
    link: '#',
    year: '2023',
    featured: true,
  },
  {
    tag: 'E-commerce',
    title: 'Artisan Market',
    desc: 'Multi-vendor marketplace with a custom storefront builder and Stripe Connect payouts.',
    longDesc: 'A multi-vendor e-commerce marketplace where artisans build their own branded storefronts. Features a drag-and-drop page builder, Stripe Connect for direct vendor payouts, and a Python recommendation engine.',
    stack: ['React', 'Python', 'FastAPI', 'Stripe Connect', 'MongoDB', 'Vercel'],
    highlights: [
      '28% uplift in repeat purchases from recommendations',
      'Stripe Connect multi-party payouts',
      'Drag-and-drop storefront builder with 40+ components',
      'Python ML recommendation engine (collaborative filtering)',
      '200+ vendors onboarded in first 3 months',
    ],
    link: '#',
    year: '2022',
    featured: false,
  },
  {
    tag: 'Open Source',
    title: 'FormKit CLI',
    desc: 'CLI tool for scaffolding React form components with Zod validation. 1,200+ GitHub stars.',
    longDesc: 'A developer tool that scaffolds production-ready React form components with TypeScript, Zod schema validation, and accessibility baked in. Published on npm and maintained actively.',
    stack: ['TypeScript', 'Node.js', 'Zod', 'React', 'npm'],
    highlights: [
      '1,200+ GitHub stars, 300+ active users',
      'Generates accessible, TypeScript-first form components',
      'Supports Zod, Yup, and Valibot validation schemas',
      'CLI with interactive prompts and dry-run mode',
      '98% test coverage with Vitest',
    ],
    link: 'https://github.com',
    year: '2022',
    featured: false,
  },
];

const FILTERS = ['All', 'Fintech', 'SaaS', 'E-commerce', 'Open Source'];

export default function Projects({ openModal }) {
  const [filter, setFilter] = useState('All');
  const headerRef = useReveal();

  const filtered = filter === 'All' ? PROJECTS : PROJECTS.filter(p => p.tag === filter);

  return (
    <div className="projects">
      <section className="section">
        <p className="eyebrow reveal" ref={headerRef}>Selected Work</p>
        <h2 className="display reveal" style={{ transitionDelay: '0.1s' }}>Projects.</h2>
        <p className="lead reveal" style={{ transitionDelay: '0.2s' }}>
          A selection of things I've built — click any card to see full details.
        </p>

        {/* Filters */}
        <div className="projects__filters reveal" style={{ transitionDelay: '0.25s' }}>
          {FILTERS.map(f => (
            <button
              key={f}
              className={`projects__filter${filter === f ? ' active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="projects__grid">
          {filtered.map((p, i) => (
            <article
              key={p.title}
              className={`project-card reveal${p.featured ? ' project-card--featured' : ''}`}
              style={{ transitionDelay: `${i * 0.08}s` }}
              onClick={() => openModal('project', p)}
              data-hover
            >
              {p.featured && <span className="project-card__featured-badge">Featured</span>}
              <div className="project-card__header">
                <span className="project-card__tag">{p.tag}</span>
                <span className="project-card__year">{p.year}</span>
              </div>
              <h3 className="project-card__title">{p.title}</h3>
              <p className="project-card__desc">{p.desc}</p>
              <div className="project-card__footer">
                <div className="project-card__stack">
                  {p.stack.slice(0, 3).map(s => (
                    <span key={s} className="tag">{s}</span>
                  ))}
                  {p.stack.length > 3 && (
                    <span className="tag">+{p.stack.length - 3}</span>
                  )}
                </div>
                <span className="project-card__arrow">→</span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}