# Data-Driven Marketing — Live Analytics Demo
**Marqet Cloud Solutions Private Limited, Noida**
Qollabb Experiential Learning Project — *Data-Driven Marketing: Leveraging Analytics for Better Decision-Making*

This repository contains a working, interactive demo of the analytics console built for the project, plus every
project deliverable (task reports, final report, and final presentation).

---

## 🚀 Get a live public link in ~2 minutes

The demo (`index.html`) is a **single, dependency-free HTML file** — no build step, no npm install. Any of the
options below will give you a real public URL you can put on your resume, LinkedIn, or Qollabb submission.

### Option A — Netlify Drop (fastest, no account needed to preview)
1. Go to **https://app.netlify.com/drop**
2. Drag this whole folder (or just `index.html`) onto the page
3. Netlify gives you a live URL instantly (e.g. `random-name-123.netlify.app`)
4. *(Optional)* Sign up free to keep the link permanent and set a custom subdomain

### Option B — GitHub Pages (best if you want it tied to a GitHub repo)
```bash
# from inside this folder
git init
git add .
git commit -m "Data-driven marketing analytics demo"
git branch -M main
git remote add origin https://github.com/<your-username>/marqet-analytics-demo.git
git push -u origin main
```
Then in your GitHub repo: **Settings → Pages → Source: `main` branch, `/ (root)`** → Save.
Your live link will be `https://<your-username>.github.io/marqet-analytics-demo/`

### Option C — Vercel
```bash
npm i -g vercel
vercel --prod
```
(Run from this folder; Vercel auto-detects the static `index.html`.)

---

## 📁 What's in this folder

```
marqet-analytics-demo/
├── index.html              ← the live demo — open directly in any browser, or deploy as-is
├── react-source/
│   └── App.jsx              ← React + Tailwind + Recharts version of the same demo
│                               (for teams already running a React/Vite project)
├── docs/                    ← every project deliverable
│   ├── 1_Conduct_Market_Research.pdf
│   ├── 2_Gather_Data.pdf
│   ├── 3_Segment_Customers.pdf
│   ├── 4_Implement_Predictive_Analytics.pdf
│   ├── 5_Analyze_Campaign_Performance.pdf
│   ├── 6_Create_Reports_and_Dashboards.pdf
│   ├── Final_Project_Report_Marqet_Cloud_Solutions.docx
│   ├── Final_Presentation_Marqet_Cloud_Solutions.pptx
│   └── Final_Presentation_Marqet_Cloud_Solutions.pdf
└── README.md
```

## 🖥️ What the demo shows

Six tabs, all interactive, built on the project's mock analytics dataset:

| Tab | Demonstrates | Project Task |
|---|---|---|
| Overview | Pipeline summary, ROAS trend | — |
| Segments | Click a segment → live propensity/retention/CLV scorecard | Task 3 |
| Predictive Engine | Propensity vs. churn-risk by segment | Task 4 |
| Campaign Performance | CPC / CTR / ROAS by channel | Task 5 |
| Budget Simulator | Drag a slider → projected ROAS & CAC update live | Task 8 |
| Live Dashboard | Executive summary view | Task 9 |

All figures are illustrative (clearly labelled "mock dataset" in the UI) and computed client-side in plain
JavaScript — nothing is faked with static screenshots.

## 🔌 Connecting it to real data

To move from demo to production, replace the `SEGMENTS` / `CHANNELS` / `TREND` constants near the top of
`index.html` (or `App.jsx`) with a `fetch()` call to your actual data layer (see Task 2 — Gather Data in `docs/`
for the recommended GA4 / CRM / ad-platform integration approach).

## License / Use

Built for Marqet Cloud Solutions Private Limited as part of a Qollabb experiential learning project. Free to
reuse and adapt for coursework or portfolio purposes.
