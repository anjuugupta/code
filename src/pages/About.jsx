import React from 'react';
import { useReveal } from '../hooks/useReveal.js';
import './About.css';

const TIMELINE = [
  { year: '2023 – present', role: 'Senior Full Stack Engineer', company: 'Fintech Startup', location: 'Mumbai', desc: 'Leading development of a real-time payments platform serving 50K+ daily users.' },
  { year: '2021 – 2023', role: 'Full Stack Developer', company: 'Product Agency', location: 'Remote', desc: 'Built 12+ client products across SaaS, e-commerce, and B2B tools.' },
  { year: '2019 – 2021', role: 'Frontend Developer', company: 'SaaS Startup', location: 'Pune', desc: 'Owned the frontend of a project management tool used by 5,000+ teams.' },
  { year: '2017 – 2019', role: 'BSc Computer Science', company: 'University of Mumbai', location: 'Mumbai', desc: 'Graduated with First Class Honours. Final project: distributed messaging system.' },
];

const VALUES = [
  { title: 'Craft over shortcuts', desc: 'I write code for the next developer, not just the next deadline.' },
  { title: 'Performance is a feature', desc: 'Every millisecond matters. I obsess over Core Web Vitals and database query times.' },
  { title: 'Honest communication', desc: 'No surprises. I flag blockers early and under-promise, over-deliver.' },
];

export default function About() {
  const timelineRef = useReveal(0.1);
  const valuesRef = useReveal(0.1);

  return (
    <div className="about">
      <section className="section about__intro">
        <div className="about__intro-grid">
          <div>
            <p className="eyebrow reveal" >About</p>
            <h2 className="display reveal" style={{ transitionDelay: '0.1s' }}>
              Crafting software<br /><em>with purpose.</em>
            </h2>
            <div className="divider-gold reveal" style={{ transitionDelay: '0.2s' }} />
            <p className="lead reveal" style={{ transitionDelay: '0.25s' }}>
              I'm Alex Morgan, a full stack developer with 6+ years building
              web applications for startups and scale-ups across fintech, edtech, and SaaS.
            </p>
            <p className="about__body reveal" style={{ transitionDelay: '0.3s' }}>
              My approach is pragmatic: I choose the right tool for the job, write
              code that teams can maintain, and care deeply about performance and
              user experience. I've shipped products used by hundreds of thousands
              of people.
            </p>
            <p className="about__body reveal" style={{ transitionDelay: '0.35s' }}>
              When I'm not coding, I'm contributing to open source, reading about
              distributed systems, or exploring Mumbai's food scene.
            </p>
          </div>
          <div className="about__photo-block reveal" style={{ transitionDelay: '0.2s' }}>
            <div className="about__photo">
              <div className="about__photo-initials">AM</div>
            </div>
            <div className="about__photo-caption">Alex Morgan · Full Stack Dev</div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section about__values">
        <p className="eyebrow reveal" ref={valuesRef}>Principles</p>
        <h3 className="display-sm reveal" style={{ transitionDelay: '0.1s' }}>How I work</h3>
        <div className="about__values-grid">
          {VALUES.map((v, i) => (
            <div key={v.title} className="value-card reveal" style={{ transitionDelay: `${0.1 + i * 0.1}s` }}>
              <span className="value-card__num">0{i + 1}</span>
              <h4 className="value-card__title">{v.title}</h4>
              <p className="value-card__desc">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="section about__timeline">
        <p className="eyebrow reveal" ref={timelineRef}>History</p>
        <h3 className="display-sm reveal" style={{ transitionDelay: '0.1s' }}>Experience</h3>
        <div className="timeline">
          {TIMELINE.map((item, i) => (
            <div key={i} className="timeline__item reveal" style={{ transitionDelay: `${i * 0.1}s` }}>
              <div className="timeline__left">
                <div className="timeline__dot" />
                {i < TIMELINE.length - 1 && <div className="timeline__line" />}
              </div>
              <div className="timeline__content">
                <div className="timeline__meta">
                  <span className="timeline__year">{item.year}</span>
                  <span className="timeline__loc">{item.location}</span>
                </div>
                <h4 className="timeline__role">{item.role}</h4>
                <div className="timeline__company">{item.company}</div>
                <p className="timeline__desc">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}