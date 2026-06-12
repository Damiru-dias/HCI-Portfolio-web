import React from 'react';
import './Academic.css';

const qualifications = [
  {
    degree: 'National Diploma in Technology',
    field: 'Information Technology',
    institution: 'Institute of Technology, University of Moratuwa',
    period: '2024 – Present',
    status: 'Ongoing',
    modules: ['Human Computer Interaction','Database Management','Object-Oriented Programming','Computer Networks','Web Development','Operating Systems','Software Engineering'],
    icon: '🎓',
  },
  {
    degree: 'G.C.E. Advanced Level',
    field: 'Physical Science / Mathematics Stream',
    institution: 'St.Aloysius College,Galle',
    period: '2019 – 2022',
    status: 'Completed',
    modules: ['Combined Mathematics','Physics','Chemistry'],
    icon: '📘',
  },
  {
    degree: 'G.C.E. Ordinary Level',
    field: '9 Subjects',
    institution: 'St.Aloysius College,Galle',
    period: 'Completed 2018',
    status: 'Completed',
    modules: ['Mathematics','Science','ICT','English','Sinhala','History','Commerce','Drama','Buddhism'],
    icon: '📗',
  },
];

const certs = [
  { name: 'Responsive Web Design', provider: 'University', year: '2025', color: '#dbeafe' },
  { name: 'Video Editing ',  provider: 'DaVinci Resolve, Premiere Pro', year: '2026', color: '#ede9fe' },
  { name: 'Photo Editing', provider: 'Photoshop, Affinity', year: '2026', color: '#dcfce7' },
  { name: 'Git & GitHub Fundamentals', provider: 'University', year: '2026', color: '#fef3c7' },
  { name: 'LL.B Entrance Exam', provider: 'Open University', year: '2024', color: '#fef3c7' },
];

export default function Academic() {
  return (
    <section className="academic section" aria-labelledby="academic-h">
      <div className="orb orb-acad" aria-hidden="true" />
      <div className="container">

        <div className="anim-float d1">
          <span className="section-label">Academic</span>
          <h2 id="academic-h" className="page-title">Qualifications & Learning</h2>
          <p className="page-sub">My educational background and certifications.</p>
        </div>

        <div className="academic__timeline">
          {qualifications.map((q, i) => (
            <div key={i} className={`float-card acad-card anim-float d${i + 2}`}>
              <div className="acad-card__top">
                <div className="acad-icon" aria-hidden="true">{q.icon}</div>
                <div>
                  <span className={`acad-status ${q.status === 'Ongoing' ? 'acad-status--ongoing' : 'acad-status--done'}`}>
                    {q.status}
                  </span>
                  <p className="acad-period">{q.period}</p>
                </div>
              </div>
              <h3 className="acad-degree">{q.degree}</h3>
              <p className="acad-field">{q.field}</p>
              <p className="acad-inst">🏛 {q.institution}</p>
              <div className="acad-modules">
                {q.modules.map(m => <span key={m} className="chip">{m}</span>)}
              </div>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className="anim-float d5" style={{ marginTop: '3.5rem' }}>
          <span className="section-label">Skils</span>
          <h3 className="page-title" style={{ fontSize: '1.8rem', marginBottom: '1.5rem' }}>
            Additional Studying Skills
          </h3>
        </div>
        <div className="certs-grid">
          {certs.map((c, i) => (
            <div key={c.name} className={`float-card cert-card anim-float d${i + 2}`} style={{ '--cert-color': c.color }}>
              <div className="cert-badge" aria-hidden="true">✓</div>
              <p className="cert-name">{c.name}</p>
              <p className="cert-provider">{c.provider}</p>
              <p className="cert-year">{c.year}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
