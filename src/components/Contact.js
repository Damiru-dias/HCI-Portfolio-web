import React, { useState } from 'react';
import './Contact.css';
import profileImg from "../assets/profile.jpg";

const INFO = [
  { icon: '✉️', label: 'Email',    value: '23it0468@itum.mrt.ac.lk',        href: 'mailto:23it0468@itum.ac.lk' },
  { icon: '📍', label: 'Location', value: 'Galle, Sri Lanka',             href: null },
  
  { icon: '🔗', label: 'LinkedIn', value: 'linkedin.com/in/Damiru_Dias',   href: 'https://www.linkedin.com/in/damiru-dias-47a48840a?utm_source=share_via&utm_content=profile&utm_medium=member_ios ' },
  { icon: '🐙', label: 'GitHub',   value: 'github.com/Damiru-dias',      href: 'https://github.com/Damiru-dias' },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle');

  const change = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const submit = e => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) { setStatus('error'); return; }
    setStatus('success');
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section className="contact section" aria-labelledby="contact-h">
      <div className="orb orb-contact" aria-hidden="true" />
      <div className="container">

        <div className="anim-float d1">
          <span className="section-label">Contact</span>
          <h2 id="contact-h" className="page-title">Let's Connect</h2>
          <p className="page-sub">Open to internship opportunities, collaborations, and conversations about IoT and cybersecurity.</p>
        </div>

        <div className="contact__grid">
          {/* Info card */}
          <div className="float-card contact__info anim-float d2">
            <div className="contact__info-top">
              <div className="contact__avatar">
                <img src={profileImg} alt="Damiru Dias" className="about__avatar-img" />
              </div>
              <div>
                <h3>Damiru Dias</h3>
                <p>IT Student </p>
              </div>
            </div>
            <p className="contact__blurb">
              Currently seeking internship opportunities where I can apply my skills in
              web development and cybersecurity. Let's build something secure together!
            </p>
            <ul className="contact__list" role="list">
              {INFO.map(({ icon, label, value, href }) => (
                <li key={label} className="contact__item">
                  <span className="contact__item-icon" aria-hidden="true">{icon}</span>
                  <div>
                    <p className="contact__item-label">{label}</p>
                    {href
                      ? <a href={href} className="contact__item-val link" target="_blank" rel="noopener noreferrer">{value}</a>
                      : <p className="contact__item-val">{value}</p>
                    }
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Form card */}
          <div className="float-card contact__form-card anim-float d3">
            <h3 className="contact__form-title">Send a Message</h3>

            {status === 'success' && (
              <div className="form-feedback form-feedback--ok" role="alert" aria-live="polite">
                ✅ Message sent! I'll get back to you soon.
              </div>
            )}
            {status === 'error' && (
              <div className="form-feedback form-feedback--err" role="alert" aria-live="polite">
                ⚠️ Please fill in name, email and message.
              </div>
            )}

            <form onSubmit={submit} aria-label="Contact form" noValidate>
              <div className="form-row">
                <div className="fg">
                  <label htmlFor="name">Name <span aria-label="required">*</span></label>
                  <input id="name" name="name" type="text" value={form.name} onChange={change}
                    placeholder="Your full name" autoComplete="name" required aria-required="true" />
                </div>
                <div className="fg">
                  <label htmlFor="email">Email <span aria-label="required">*</span></label>
                  <input id="email" name="email" type="email" value={form.email} onChange={change}
                    placeholder="you@email.com" autoComplete="email" required aria-required="true" />
                </div>
              </div>
              <div className="fg">
                <label htmlFor="subject">Subject</label>
                <input id="subject" name="subject" type="text" value={form.subject} onChange={change}
                  placeholder="Internship enquiry, project collaboration…" />
              </div>
              <div className="fg">
                <label htmlFor="message">Message <span aria-label="required">*</span></label>
                <textarea id="message" name="message" value={form.message} onChange={change}
                  rows={5} placeholder="Tell me about your opportunity or project…"
                  required aria-required="true" />
              </div>
              <button type="submit" className="btn-primary" style={{ marginTop: '0.5rem' }}>
                Send Message →
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
