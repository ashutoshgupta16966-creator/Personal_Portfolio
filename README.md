# 🚀 Personal Portfolio Website

Welcome to the source code repository for my personal developer portfolio! This project serves as a showcase of my technical skills, academic background, and software engineering projects.

🌐 **Live Website:** [my-portfolio-3nnh.onrender.com](https://my-portfolio-3nnh.onrender.com)

---

## 👨‍💻 About Me

* **Name:** Ashutosh Gupta
* **Education:** B.Tech Computer Science and Engineering (2nd Year) at GL Bajaj Group of Institutions, Mathura
* **Focus:** Full-Stack Web Development, Software Engineering, and exploring Artificial Intelligence/Machine Learning & Data Analytics.

---

## 🛠️ Tech Stack

* **Frontend & Web Basics:** HTML5, CSS3, JavaScript, React, Tailwind CSS, Node.js
* **Programming & Data:** Python, C, Pandas, NumPy, Matplotlib
* **Development & Deployment Tools:** Git, GitHub, VS Code, Render

---

## ✨ Key Features

* **Responsive Design:** Fully optimized for both mobile and desktop viewing.
* **Project Showcase:** Highlights my key web applications and software projects with live demos and repository links.
* **Interactive UI:** Smooth navigation, clean layout, and modern styling built using React and Tailwind CSS.

---

## 📁 Project Structure

```text
Personal_Portfolio/
├── frontend/          # React + TypeScript + Vite portfolio app
│   ├── public/        # Static assets (profile photo, favicon, opengraph, robots.txt)
│   ├── src/           # Components, sections, hooks, styles
│   ├── components.json
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── tsconfig.json
│   └── vite.config.ts
├── backend/           # Reserved for future backend / API services (currently none)
├── .replit-artifact/  # Deployment artifact config
├── .gitignore
├── package.json       # Root convenience scripts forwarding to frontend/
└── README.md
```

---

## 💻 Local Development & Deployment

From the repository root:

```bash
npm run install:frontend
npm run dev
npm run typecheck
npm run build
npm run serve
```

Or directly inside `frontend/`:

```bash
cd frontend
npm ci
npm run dev
npm run build
```

For **Render Static Site** deployment:
- **Root Directory:** `frontend`
- **Build Command:** `npm ci && npm run build`
- **Publish Directory:** `dist`

*(Alternatively, with Root Directory empty: Build Command `npm --prefix frontend ci && npm --prefix frontend run build`, Publish Directory `frontend/dist`.)*

---

## 👤 Author

**Ashutosh Gupta**
B.Tech Computer Science Engineering, GL Bajaj Group of Institutions, Mathura 

- Connect with me on LinkedIn: https://www.linkedin.com/in/ashutosh-gupta-910148381

---

