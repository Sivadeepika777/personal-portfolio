# Sivadeepika M — Personal Portfolio (Pure HTML, CSS & JavaScript)

A zero-dependency static developer portfolio built with semantic HTML5, modern CSS, and vanilla JavaScript.

## Included Files
- `index.html` — Semantic HTML5 markup, SEO metadata, OpenGraph tags, SVG favicon, and modals
- `style.css` — Dark/light theme tokens, glassmorphism cards, purple-blue gradients, responsive grids, scroll reveal animations, and print styles
- `script.js` — Theme toggle, scrollspy navigation, mobile menu, typing animation, project filtering, detail modal, resume preview/download, contact form validation, and back-to-top button
- `assets/images/` — Portfolio artwork images
- `vercel.json` — Direct Vercel static hosting configuration (no build step)

## Deploy on Vercel (Zero Build Step)
1. Push these files to a GitHub repository (or drag-and-drop the extracted ZIP folder into Vercel).
2. Set **Framework Preset** to `Other`.
3. Leave **Build Command** empty and **Output Directory** as `.` (project root).
4. Click **Deploy**.

## Customization
- Update project repository links by setting `githubUrl` inside `PROJECTS_DATA` in `script.js`.
- Connect the contact form to a backend endpoint or email service (Formspree, EmailJS, or Resend) to deliver messages automatically.
- Update resume text inside `RESUME_PLAIN_TEXT` in `script.js` and the Resume Preview modal in `index.html`.
