# ISL Research Website
**Indian Sign Language Recognition Using Deep Learning**

A clean, modern research paper showcase website built with React + Vite.

---

## 🚀 Quick Start

### Prerequisites
- [Node.js](https://nodejs.org/) version 18 or higher
- npm (comes with Node.js)

### 1. Install dependencies
```bash
npm install
```

### 2. Start development server
```bash
npm run dev
```

Open your browser at **http://localhost:5173**

### 3. Build for production
```bash
npm run build
```
The built files go to `dist/` folder — ready to deploy anywhere.

---

## ✏️ How to Customize

### Change your name, paper info, and content
Open **`src/data.js`** — everything is in one place:

- `TEAM` array → your name, professor's name, emails, bios, education
- `PAPER_INFO` → title, abstract, journal, DOI, results, methodology steps
- `ISL_SIGNS` → letters shown in the interactive demo
- `EXAMPLE_SENTENCES` → ISL phrase examples shown on homepage
- `IMPACT_STATS` → numbers shown in the stats banner

### Add your photo & professor's photo
1. Create a folder: `public/images/`
2. Add your photos:
   - `public/images/student.jpg`
   - `public/images/professor.jpg`
3. In `src/data.js`, find the TEAM array and update:
   ```js
   photo: "/images/student.jpg",   // for student
   photo: "/images/professor.jpg", // for professor
   ```
   (Remove the `//` comment prefix to enable it)

---

## 📁 Project Structure

```
isl-website/
├── public/
│   ├── favicon.svg
│   └── images/          ← add your photos here
├── src/
│   ├── components/
│   │   ├── Nav.jsx      ← navigation bar
│   │   ├── Footer.jsx   ← footer
│   │   └── SectionLabel.jsx
│   ├── pages/
│   │   ├── HomePage.jsx ← home page (hero, demo, abstract, methodology)
│   │   └── AboutPage.jsx← about page (team, publication, education)
│   ├── data.js          ← ⭐ EDIT THIS — all your content
│   ├── App.jsx          ← root component with page routing
│   ├── main.jsx         ← React entry point
│   └── index.css        ← global styles & fonts
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

---

## 🌐 Deploy for Free

### Vercel (recommended, easiest)
1. Go to [vercel.com](https://vercel.com) and sign up with GitHub
2. Push this project to a GitHub repository
3. Import the repo on Vercel → it auto-detects Vite and deploys

### Netlify
1. Run `npm run build`
2. Drag the `dist/` folder to [netlify.com/drop](https://app.netlify.com/drop)

### GitHub Pages
1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json scripts: `"deploy": "gh-pages -d dist"`
3. Run: `npm run build && npm run deploy`

---

## 🛠 Tech Stack
- **React 18** — UI framework
- **Vite 5** — build tool & dev server
- **Google Fonts** — Sora (headings) + Inter (body)
- No other external dependencies

---

## 📧 Contact
Update the email addresses in `src/data.js` → TEAM array.
