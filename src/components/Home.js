import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';
import profileImg from "../assets/profile.jpg";

const SKILLS = ['React.js','JavaScript','MySQL','HTML & CSS','GitHub',];

export default function Home() {
  return (
    <section className="home section" aria-label="Home">
      {/* Floating decoration orbs */}
      <div className="orb orb-1" aria-hidden="true" />
      <div className="orb orb-2" aria-hidden="true" />
      <div className="orb orb-3" aria-hidden="true" />

      <div className="container home__inner">
        <div className="home__text">
          <p className="home__index anim-float d1">DG7</p>

          <h1 className="home__name anim-float d2">
            Damiru<br />
            <span className="home__name-accent">Dias</span>
          </h1>

          <div className="home__badge-row anim-float d3">
            <span className="home__badge">IT Student</span>
          </div>

          <p className="home__bio anim-float d4">
           An IT undergraduate at ITUM with a strong interest in Internet of Things
          (IoT), Electronics and Cybersecurity. Enthusiastic about designing secure
          connected systems, exploring network security concepts, and developing
          innovative technology solutions.
          </p>

          <div className="home__actions anim-float d5">
            <Link to="/projects" className="btn-primary">View Projects →</Link>
            <Link to="/contact"  className="btn-outline">Get in Touch</Link>
          </div>
        </div>

        {/* Floating avatar card */}
        <div className="home__card-wrap anim-float d3">
          <div className="home__avatar-card float-card">
            <div className="avatar-ring" aria-hidden="true" />
            <div className="avatar-circle" role="img" aria-label="Portrait initials of Dias">
              <img src={profileImg} alt="Damiru Dias" className="avatar-image" />
            </div>
            <p className="avatar-name">Damiru Dias</p>
            <p className="avatar-sub">STUDENT</p>
            <div className="avatar-chips">
              {SKILLS.slice(0,6).map(s => <span key={s} className="chip">{s}</span>)}
            </div>
            {/* mini floating badges */}
            <div className="badge-float badge-float--1 float-card" aria-hidden="true">🔐 Cybersecurity </div>
            <div className="badge-float badge-float--2 float-card" aria-hidden="true">⚛️ IoT</div>
            <div className="badge-float badge-float--3 float-card" aria-hidden="true">🐍 Electronics</div>
          </div>
        </div>
      </div>

      {/* Skill ticker */}
      <div className="home__ticker" aria-label="Skills">
        <div className="home__ticker-track">
          {[...SKILLS,...SKILLS].map((s,i) => (
            <span key={i} className="ticker-item">
              <span className="ticker-dot" aria-hidden="true" />
              {s}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
