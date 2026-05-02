# Aaditya Raj — Developer Portfolio

> Production-grade Full Stack + AI developer portfolio.
> Built with React (Vite) · Tailwind CSS · Framer Motion · OpenAI API

---

## Quick Start (Local Dev)

```bash
# 1. Install dependencies
npm install

# 2. Set up environment variables
cp .env.example .env
# → Open .env and paste your OpenAI API key

# 3. Add your photo
# Copy your photo to: public/avatar.jpg

# 4. Add your resume PDF
# Copy your resume to: public/Aaditya_Full_Stack_Resume.pdf

# 5. Start dev server
npm run dev
# → Opens at http://localhost:5173
```

---

## Folder Structure

```
portfolio/
├── public/
│   ├── avatar.jpg                  ← YOUR PHOTO (add this)
│   ├── Aaditya_Full_Stack_Resume.pdf ← YOUR RESUME (add this)
│   └── projects/                   ← Project screenshots (optional)
│       ├── ecommerce.png
│       ├── pact.png
│       └── aihub.png
│
├── src/
│   ├── data/
│   │   └── portfolio.js            ← ★ ALL YOUR DATA — edit this file
│   │
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx                ← Particle canvas + avatar
│   │   ├── FeaturedProjects.jsx    ← 3 main projects
│   │   ├── Lab.jsx                 ← 10 side projects + modals
│   │   ├── About.jsx               ← Timeline + skills
│   │   ├── Contact.jsx             ← Links + CTA banner
│   │   ├── ChatWidget.jsx          ← OpenAI-powered AI assistant
│   │   ├── CommandPalette.jsx      ← ⌘K search
│   │   └── Footer.jsx
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css                   ← Design system / CSS variables
│
├── .env.example
├── vercel.json
├── vite.config.js
├── tailwind.config.js
└── package.json
```

---

## ★ How to Customize

### 1. Update Your Info
Open `src/data/portfolio.js` — everything is in one place:
- `personal` → name, email, phone, links, bio, stats
- `experience` → your job at Techkay
- `education` → B.Tech details
- `certifications` → your 3 certs
- `skills` → all skill groups
- `featuredProjects` → 3 main projects (name, desc, tags, impacts, links)
- `labProjects` → 10 side projects
- `aiSystemPrompt` → what the AI chat knows about you

### 2. Add Your Photo
```
public/avatar.jpg
```
Recommended: square photo, at least 400×400px.
If the file is missing, initials "AR" show instead automatically.

### 3. Add Project Screenshots
In `src/data/portfolio.js`, each featured project has an `image` field (commented out):
```js
// image: "/projects/ecommerce.png",
```
Uncomment and add your screenshots to `public/projects/`.
Recommended: 1280×720px PNG.

### 4. Update GitHub / Live Links
In `featuredProjects`, update `github` and `live` fields with your real URLs:
```js
github: "https://github.com/Aaditya-Ajju/your-repo",
live: "https://your-project.vercel.app",
```

---

## AI Chat Widget

The floating `💬` button opens an AI assistant that knows everything about you.

**Setup:**
1. Go to https://platform.openai.com/api-keys
2. Create an API key
3. Either:
   - Put it in `.env` as `VITE_OPENAI_API_KEY=sk-...`
   - Or enter it live in the chat widget UI (good for demos)

**Recruiter experience:**
- Quick prompts: "What's his stack?", "Is he available?", etc.
- Answers questions about projects, skills, salary expectations
- Always ends with your email CTA

---

## Deploy to Vercel (Free)

```bash
# Option A — Vercel CLI
npm i -g vercel
vercel
# Follow prompts → it reads vercel.json automatically

# Option B — Vercel Dashboard
# 1. Push to GitHub
git init && git add . && git commit -m "init portfolio"
gh repo create aaditya-portfolio --public --push

# 2. Go to vercel.com → New Project → Import your repo
# 3. Add Environment Variables:
#    VITE_OPENAI_API_KEY = sk-your-key
# 4. Deploy → done ✓
```

Your portfolio will be live at `https://aaditya-portfolio.vercel.app`

---

## Custom Domain (Optional)

1. Buy domain (e.g. `aadityaraj.dev`) on Namecheap / Google Domains
2. In Vercel → Settings → Domains → Add your domain
3. Follow DNS instructions (takes ~10 mins)

Recommended domains:
- `aadityaraj.dev`
- `aaditya.engineer`
- `aadityaraj.me`

---

## Performance Checklist

- [x] Particle canvas uses `requestAnimationFrame` with cleanup
- [x] Images use `objectFit: cover` with fallback
- [x] No heavy 3D models — lightweight CSS + canvas only
- [x] Fonts preloaded via Google Fonts with `display=swap`
- [x] CSS variables for theme — no runtime JS theming overhead
- [x] Vite build output is tree-shaken and minified
- [x] Vercel edge network serves assets globally

---

## SEO / Meta Tags

Update `index.html` meta tags with your deployed URL:
```html
<meta property="og:url" content="https://aadityaraj.dev" />
<meta property="og:image" content="https://aadityaraj.dev/og-image.png" />
```
Add a 1200×630px OG image at `public/og-image.png` for LinkedIn shares.

---

## Tech Stack

| Layer | Tech |
|-------|------|
| Framework | React 18 + Vite |
| Styling | Tailwind CSS + CSS Variables |
| Animation | Framer Motion + CSS |
| 3D/Canvas | Vanilla Canvas API (lightweight) |
| AI | OpenAI GPT-3.5-turbo |
| Deploy | Vercel |

---

## Support

Built for Aaditya Raj — aadityarajwebdev@gmail.com
