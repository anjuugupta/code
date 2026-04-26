import React, { useEffect, useRef, useState } from 'react';
import './Skills.css';

const SKILL_GROUPS = [
  {
    category: 'Frontend',
    skills: [
      { name: 'React / Next.js',      pct: 95 },
      { name: 'TypeScript',            pct: 90 },
      { name: 'CSS / Tailwind',        pct: 88 },
      { name: 'Testing (Vitest, RTL)', pct: 80 },
    ],
  },
  {
    category: 'Backend',
    skills: [
      { name: 'Node.js / Express', pct: 92 },
      { name: 'PostgreSQL',        pct: 85 },
      { name: 'Python / FastAPI',  pct: 75 },
      { name: 'GraphQL',           pct: 70 },
    ],
  },
  {
    category: 'Infrastructure',
    skills: [
      { name: 'AWS (EC2, S3, RDS)',  pct: 78 },
      { name: 'Docker / Kubernetes', pct: 72 },
      { name: 'CI/CD Pipelines',     pct: 80 },
      { name: 'Terraform',           pct: 60 },
    ],
  },
  {
    category: 'Tools & DX',
    skills: [
      { name: 'Git / GitHub',  pct: 95 },
      { name: 'Figma',         pct: 70 },
      { name: 'DataDog/Sentry',pct: 75 },
      { name: 'VS Code',       pct: 95 },
    ],
  },
];

const TOOLS = ['Git & GitHub','Figma','Postman','Jira','Notion','VS Code','DataDog','Sentry','Linear','Vercel'];

export default function Skills() {
  const [mounted, setMounted] = useState(false);
  const sectionRef = useRef(null);

  // Trigger bar animation on scroll into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setMounted(true); },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="section" ref={sectionRef}>
      <p className="eyebrow">Capabilities</p>
      <h2 className="display-sm">Skills.</h2>
      <p className="lead" style={{ marginTop: '0.5rem', marginBottom: '0' }}>
        Technologies I work with day-to-day, with honest proficiency levels.
      </p>
      <hr className="divider" />

      <div className="skills__groups">
        {SKILL_GROUPS.map(group => (
          <div key={group.category} className="skills__group">
            <p className="skills__category eyebrow">{group.category}</p>
            {group.skills.map(s => (
              <div key={s.name} className="skill">
                <div className="skill__header">
                  <span className="skill__name">{s.name}</span>
                  <span className="skill__pct">{s.pct}%</span>
                </div>
                <div className="skill__track">
                  <div
                    className="skill__fill"
                    style={{ width: mounted ? `${s.pct}%` : '0%' }}
                  />
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>

      <hr className="divider" />
      <p className="eyebrow" style={{ marginBottom: '0.75rem' }}>Tools & Workflow</p>
      <div className="skills__tools">
        {TOOLS.map(t => <span key={t} className="tag">{t}</span>)}
      </div>
    </div>
  );
}