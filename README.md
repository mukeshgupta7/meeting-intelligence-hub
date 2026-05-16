# 🧠 Meeting Intelligence Hub

> AI-powered meeting analyst — instant summaries, action items, risk detection & live Q&A from any transcript.

**Hackathon Theme: AI at Work · Productivity & Teamwork Reimagined**

---

## 🚀 Live Demo

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/meeting-intelligence-hub)
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/YOUR_USERNAME/meeting-intelligence-hub)

---

## ✨ Features

| Feature | Description |
|---|---|
| 📋 **Executive Summary** | 3-4 sentence AI-generated summary of the entire meeting |
| ✅ **Action Items** | Auto-extracted tasks with owner, deadline, priority, category |
| 👥 **Participant Analysis** | Per-person contribution count and task load |
| ⚠️ **Risk Detection** | Flags blockers, compliance issues, and missed commitments |
| 💬 **AI Q&A Assistant** | Ask anything about the meeting — grounded in the transcript |
| 🎯 **Meeting Score** | 0–100 health score based on clarity, decisions, follow-through |

---

## 🆓 Free AI Model Setup (No credit card needed)

This project uses **Google Gemini 1.5 Flash** — completely free.

### Step 1: Get your free Gemini API key
1. Go to [https://aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey)
2. Sign in with any Google account
3. Click **"Create API key"**
4. Copy the key (starts with `AIza…`)

### Free tier limits
- ✅ **1,500 requests/day** free
- ✅ No credit card required
- ✅ No billing setup needed
- ✅ Resets every 24 hours

---

## 🛠️ Local Development

```bash
# 1. Clone the repo
git clone https://github.com/YOUR_USERNAME/meeting-intelligence-hub.git
cd meeting-intelligence-hub

# 2. Install dependencies
npm install

# 3. Start dev server
npm start
# Opens http://localhost:3000

# 4. Paste your Gemini API key in the UI (stored in localStorage)
```

**No `.env` file needed** — the API key is entered directly in the UI and saved to `localStorage`.

---

## ☁️ Deploy for Free (Vercel — Recommended)

### Option A: One-click deploy
Click the **Deploy with Vercel** button above.

### Option B: Manual deploy via CLI
```bash
# Install Vercel CLI
npm i -g vercel

# Build and deploy
npm run build
vercel --prod

# Follow prompts — your live URL will be printed at the end
# e.g. https://meeting-intelligence-hub.vercel.app
```

### Option C: Netlify drag-and-drop
```bash
# Build the project
npm run build

# Go to https://app.netlify.com/drop
# Drag and drop the /build folder
# Get a live URL instantly — no account needed
```

---

## ☁️ Other Free Hosting Options

| Platform | Command | Notes |
|---|---|---|
| **Vercel** | `vercel --prod` | Best DX, instant deploys |
| **Netlify** | Drag `/build` folder | No CLI needed |
| **GitHub Pages** | `npm run build && gh-pages -d build` | Needs `gh-pages` package |
| **Render** | Connect GitHub repo | Auto-deploys on push |

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────┐
│                   React Frontend                     │
│                                                     │
│  ┌──────────┐    ┌────────────┐    ┌─────────────┐  │
│  │ Transcript│───▶│  gemini.js │───▶│ Results UI  │  │
│  │  Input   │    │  (API layer)│    │  Dashboard  │  │
│  └──────────┘    └────────────┘    └─────────────┘  │
│                        │                  │          │
│                        ▼                  ▼          │
│               ┌──────────────┐   ┌──────────────┐   │
│               │ Gemini 1.5   │   │  AI Chat Q&A │   │
│               │ Flash API    │   │  (follow-ups)│   │
│               └──────────────┘   └──────────────┘   │
└─────────────────────────────────────────────────────┘
```

**Data flow:**
1. User pastes transcript → `analyzeTranscript()` sends structured prompt to Gemini
2. Gemini returns JSON → parsed into 6 result categories
3. Dashboard renders tabs: Summary / Actions / Participants / Risks / Chat
4. Chat tab uses conversation history + full transcript context for Q&A

---

## 📁 Project Structure

```
meeting-intelligence-hub/
├── public/
│   └── index.html          # HTML shell with Google Fonts
├── src/
│   ├── App.js              # Main UI — all screens and tabs
│   ├── App.css             # Complete stylesheet
│   ├── gemini.js           # Gemini API integration (analyzeTranscript, askQuestion)
│   ├── data.js             # Sample transcript + persona colors
│   └── index.js            # React entry point
├── .env.example            # API key reference (not used in app)
├── .gitignore
├── package.json
└── README.md
```

---

## 🎯 Evaluation Criteria Coverage

| Criterion | Weight | How this project scores |
|---|---|---|
| **AI Integration & Intelligence Design** | 25% | Gemini API with structured JSON extraction + conversational Q&A grounded in transcript |
| **System Architecture & Engineering Quality** | 25% | Clean pipeline: ingestion → NLP → structured output → retrieval. Error handling, state machine, modular API layer |
| **Communication, Presentation & UX** | 15% | Tabbed results dashboard, speaker avatars, priority badges, score ring, responsive design |
| **Prototype Readiness & Scalability** | 15% | Deployable in 2 minutes, clear path to add auth, DB, team workspaces |
| **Problem Depth & Product Clarity** | 10% | Solves real pain (meeting overload), outputs map 1:1 to how teams work |
| **Market Understanding & Product Fit** | 10% | Competes with Otter.ai / Fireflies / Notion AI — differentiated by hackable, open-source approach |

---

## 🔧 Customisation

**Swap AI models:** Edit `src/gemini.js` — change the model string:
```js
// Current (free):
const GEMINI_URL = "...models/gemini-1.5-flash:generateContent";

// Upgrade to (also free up to limits):
const GEMINI_URL = "...models/gemini-1.5-pro:generateContent";
```

**Add more output fields:** Edit the JSON prompt in `analyzeTranscript()` and the results UI in `App.js`.

---

## 📄 License

MIT — use freely for your hackathon and beyond.
