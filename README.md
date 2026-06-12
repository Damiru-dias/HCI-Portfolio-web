# K.M.G.D.G. Dias — HCI Portfolio
**Index: 23IT0468 | IS 2304 Human Computer Interaction | Semester III CA 02**

Personal portfolio website with an **Antigravity / Levitating 3D Cards** light theme.

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run development server (http://localhost:3000)
npm start

# Build for production
npm run build
```

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Particles.js        — Canvas-based floating particle background
│   ├── Navbar.js / .css    — Fixed glassmorphism navbar with mobile drawer
│   ├── Home.js / .css      — Hero with animated gradient name + levitating avatar card
│   ├── About.js / .css     — Bio, skill bars, info cards
│   ├── Academic.js / .css  — Qualifications timeline + certifications
│   ├── Projects.js / .css  — Filterable project cards (3 projects)
│   ├── Contact.js / .css   — Contact info + form with live validation
│   └── Footer.js / .css
├── App.js                  — React Router setup
├── index.js
└── index.css               — Global styles, CSS variables, animations
public/index.html
```

---

## 🌐 Deploy to Vercel (Recommended — Free)

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → Import Project
3. Select the repo → Leave defaults → **Deploy**
4. Your site will be live at `https://dias-portfolio.vercel.app`

## Deploy to Netlify

1. `npm run build`
2. Drag the `build/` folder to [app.netlify.com/drop](https://app.netlify.com/drop)

---

## ♿ HCI Principles Applied

| Principle | Implementation |
|-----------|---------------|
| **User-centred design** | Target: recruiters & lecturers — clear hierarchy, scannable sections |
| **Visibility of system status** | Active nav pills, form success/error alerts with ARIA live regions |
| **Error prevention** | Required fields marked *, HTML5 + JS validation, descriptive placeholders |
| **Consistency & standards** | CSS variables for uniform colour, typography, spacing throughout |
| **Aesthetic & minimal design** | Levitating cards, soft gradient orbs, one blue-violet accent ramp |
| **Accessibility** | Semantic HTML5, ARIA roles/labels/live, focus-visible, colour contrast ≥ 4.5:1 |
| **Feedback & response** | Hover animations on every card and button; contact form instant feedback |

---

## 🎨 Design Highlights

- **Antigravity theme** — Cards float with CSS `translateY` bobble animations
- **Particle canvas** — Live connected floating particles in the background
- **Glassmorphism navbar** — Blurred backdrop on scroll
- **Gradient name** — Animated gradient on hero name using CSS `background-clip`
- **Mini floating badges** — Skill tags orbit the avatar card

---

## 🔧 Personalisation

- **Profile photo** — In `Home.js`, replace the `<div className="avatar-circle">` with:
  ```jsx
  <img src="/photo.jpg" alt="K.M.G.D.G. Dias" style={{width:'100%',height:'100%',objectFit:'cover',borderRadius:'50%'}} />
  ```
  Place `photo.jpg` in the `public/` folder.
- **Projects** — Edit the `PROJECTS` array in `Projects.js`
- **Skills** — Edit the `skills` array in `About.js`
- **Certifications** — Edit the `certs` array in `Academic.js`
- **Deployed link** — Add it to the Report under Section 8

---

*Built for IS 2304 Human Computer Interaction, Semester III, June 2026.*
