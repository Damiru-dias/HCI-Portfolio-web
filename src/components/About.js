import React from 'react';
import './About.css';
import profileImg from "../assets/profile.jpg";

const skills = [
  { name: 'React.js',      },
  { name: 'JavaScript',     },
  { name: 'MySQL',         },
  { name: 'HTML',          },
  { name: 'CSS',     },
  { name: 'Git & GitHub',   },
  { name: 'Networking',     },
  { name: 'Cybersecurity',  },
  
];

const interests = ['Ethical Hacking','Network Security',,'Web Development','Open Source',];

export default function About() {
  return (
    <section className="about section" aria-labelledby="about-h">
      <div className="orb orb-about" aria-hidden="true" />
      <div className="container">

        <div className="anim-float d1">
          <span className="section-label">About Me</span>
          <h2 id="about-h" className="page-title">The Person Behind the Code</h2>
          <p className="page-sub">Student, builder, and aspiring cybersecurity professional.</p>
        </div>

        <div className="about__grid">
          {/* Bio card */}
          <article className="float-card about__bio-card anim-float d2">
            <div className="about__bio-header">
              <div className="about__avatar">
                <img src={profileImg} alt="Damiru Dias" className="about__avatar-img" />
                </div>
              <div>
                <h3>Damiru Dias</h3>
                <p>DG7@OFFICIAL</p>
              </div>
            </div>
            <p className="about__bio-text">
              I'm a second-year IT student at the Institute of Technology, University of Moratuwa, with a strong passion for Internet of Things (IoT), Electronics, and Cybersecurity. I am fascinated by how connected devices, electronic systems, and digital networks interact to solve real-world problems. My journey into technology began with a curiosity about embedded systems and network communication, which gradually evolved into a deep interest in IoT development, electronics, and securing modern digital infrastructures. I enjoy exploring innovative technologies, building smart solutions, and learning how to protect systems from emerging cyber threats.

            </p>
            
            <div className="about__interests">
              {interests.map(i => <span key={i} className="chip">{i}</span>)}
            </div>
          </article>

          {/* Skills card */}
          <aside className="float-card about__skills-card anim-float d3" aria-label="Technical skills">
            <h3 className="about__skills-title">Technical Skills</h3>
            <ul className="skill-list" role="list">
              {skills.map(({ name, pct }) => (
                <li key={name} className="skill-item">
                  <div className="skill-header">
                    <span>{name}</span>
                    
                  </div>
                  
                </li>
              ))}
            </ul>
          </aside>
        </div>

        {/* Info cards row */}
        <div className="about__cards-row">
          {[
            { icon: '🎯', title: 'Career Goal', desc: 'Electronics and Automation Engineer .' },
            { icon: '📍', title: 'Based In', desc: 'Galle, Sri Lanka.' },
            { icon: '🏫', title: 'University', desc: 'Institute of Technology, University of Moratuwa' },
            { icon: '💡', title: 'Currently Learning', desc: 'studying cybersecurity and IoT' },
          ].map((c, i) => (
            <div key={c.title} className={`float-card about__info-card anim-float d${i + 3}`}>
              <span className="info-icon" aria-hidden="true">{c.icon}</span>
              <p className="info-title">{c.title}</p>
              <p className="info-desc">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
