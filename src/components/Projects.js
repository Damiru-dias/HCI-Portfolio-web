import React, { useState } from 'react';
import './Projects.css';

const PROJECTS = [
  {
    id: 1,
    title: 'Personal Finance Tracker',
    desc: 'A web-based personal finance management system designed to help users track income, expenses, and savings efficiently through an intuitive dashboard and insightful financial analytics.',
    tags: ['React', 'Firebase' ,'PHP', 'MySQL', 'JavaScript'],
    github: 'https://github.com/nawodya2003/Personal-Finance-Tracker-.git',
    demo: '#',
    status: 'Completed',
    year: '2025',
    icon: '🔍',
    highlights: [
      'Income and expense tracking with categorized transactions',
      'Interactive dashboards with spending and savings visualizations',
      'Budget planning and financial goal management',
      'Monthly and yearly financial reports with trend analysis',
    ],
    color: '#dbeafe',
  },
  {
    id: 2,
    title: 'E-commerce Backend System',
    desc: ' A scalable backend solution for online stores, enabling efficient management of products, users, orders, and inventory through secure REST APIs.',
    tags: ['Java', 'MySQL', 'Maven', 'Spring Boot'],
    github: 'https://github.com/Rasanga086/E-commerce-backend-system.git',
    demo: '#',
    status: 'Completed',
    year: '2026',
    icon: '🎓',
    highlights: [
      'User registration and JWT authentication',
      'Product and category CRUD operations',
      'Inventory tracking and stock management',
      'MySQL database integration with Spring Boot',
    ],
    color: '#ede9fe',
  },
  {
    id: 3,
    title: 'North-Sea-Stock-Management-System',
    desc: 'A web base stock management system ',
    tags: ['Tailwind.css', 'React.js', 'HTML & CSS', 'Express.js' ,'MySQL'],
    github: 'https://github.com/nawodya2003/NSS-SMS.git',
    demo: '#',
    status: 'continue',
    year: '2026',
    icon: '🔐',
    highlights: [
      'Real-time stock monitering',
      'role base access',
      'demand forcasting',
      
    ],
    color: '#dcfce7',
  },
];

const FILTERS = ['All', 'React', 'MySQL', 'HTML & CSS'];

export default function Projects() {
  const [active, setActive] = useState('All');

  const visible = active === 'All'
    ? PROJECTS
    : PROJECTS.filter(p => p.tags.some(t => t.includes(active)));

  return (
    <section className="projects section" aria-labelledby="proj-h">
      <div className="orb orb-proj" aria-hidden="true" />
      <div className="container">

        <div className="anim-float d1">
          <span className="section-label">Projects</span>
          <h2 id="proj-h" className="page-title">Things I've Built</h2>
          <p className="page-sub">Real-world projects with clean code.</p>
        </div>

        <div className="proj-filters anim-float d2" role="group" aria-label="Filter by technology">
          {FILTERS.map(f => (
            <button
              key={f}
              className={`pf-btn${active === f ? ' on' : ''}`}
              onClick={() => setActive(f)}
              aria-pressed={active === f}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="proj-grid">
          {visible.map((p, i) => (
            <article
              key={p.id}
              className={`float-card proj-card anim-float d${i + 2}`}
              style={{ '--card-color': p.color }}
              aria-label={`Project: ${p.title}`}
            >
              <div className="proj-card__bar" aria-hidden="true" />

              <div className="proj-card__head">
                <span className="proj-icon" aria-hidden="true">{p.icon}</span>
                <div style={{ marginLeft: 'auto', display: 'flex', gap: '8px' }}>
                  <a href={p.github} target="_blank" rel="noopener noreferrer"
                     className="proj-link" aria-label={`${p.title} on GitHub`}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.419 2.865 8.166 6.839 9.489.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844a9.59 9.59 0 012.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12c0-5.523-4.477-10-10-10z" />
                    </svg>
                  </a>
                  <a href={p.demo} target="_blank" rel="noopener noreferrer"
                     className="proj-link" aria-label={`${p.title} live demo`}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/>
                      <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
                    </svg>
                  </a>
                </div>
              </div>

              <div className="proj-meta">
                <span className={`proj-status ${p.status === 'Live' ? 'live' : 'done'}`}>{p.status}</span>
                <span className="proj-year">{p.year}</span>
              </div>

              <h3 className="proj-title">{p.title}</h3>
              <p className="proj-desc">{p.desc}</p>

              <ul className="proj-highlights" aria-label="Features">
                {p.highlights.map((h, idx) => <li key={idx}>{h}</li>)}
              </ul>

              <div className="proj-tags" aria-label="Technologies">
                {p.tags.map(t => <span key={t} className="chip">{t}</span>)}
              </div>
            </article>
          ))}
        </div>

        {visible.length === 0 && (
          <p style={{ textAlign: 'center', color: 'var(--ink-muted)', padding: '3rem' }}>
            No projects match this filter.
          </p>
        )}
      </div>
    </section>
  );
}
