# 🧠 Meeting Intelligence Hub — Microsoft AI Stack Edition

> AI-powered meeting analyst built on **Microsoft AI Stack** — Azure OpenAI, Cognitive Services, Power Platform ready.
> Instant summaries, action items, risk detection & live Q&A from any transcript.

**Powered by:** Azure OpenAI (GPT-4) | Azure Cognitive Services | GitHub Copilot | Power Platform Ready
**Theme:** AI at Work · Productivity & Teamwork Reimagined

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

## ☁️ Microsoft AI Stack Setup

This project uses **Azure OpenAI (GPT-4)** and is ready for enterprise deployment with Microsoft AI Services.

### Prerequisites
- Azure subscription (free tier available: $200 credits for 30 days)
- Azure CLI installed: [Install Guide](https://learn.microsoft.com/cli/azure/install-azure-cli)

### Step 1: Create Azure OpenAI Resource

```bash
# Login to Azure
az login

# Create a resource group
az group create --name meeting-intelligence --location eastus

# Create Azure OpenAI resource
az cognitiveservices account create \
  --name meeting-openai-resource \
  --resource-group meeting-intelligence \
  --kind OpenAI \
  --sku s0 \
  --location eastus \
  --yes
 (includes Azure SDK packages)
npm install

# 3. Create .env.local with your Azure credentials
cp .env.example .env.local
# Edit .env.local with your Azure OpenAI endpoint and key

# 4. Start dev server
npm start
# Opens http://localhost:3000
```

**Environment variables required** — set your Azure OpenAI credentials in `.env.local` before running
# Deploy GPT-4 model to your resource
az cognitiveservices account deployment create \
  --name meeting-openai-resource \
  --resource-group meeting-intelligence \
  --deployment-id gpt-4 \
  --model-name gpt-4 \
  --model-version 0613 \
  --model-format OpenAI \
  --sku-name Standard \
  --sku-capacity 1
```

### Step 3: Get API Key

```bash
# Retrieve your API key
az cognitiveservices account keys list \
  --name meeting-openai-resource \
  --resource-group meeting-intelligence \
  --query key1 --output tsv
```

### Step 4: Configure Environment

Copy `.env.example` to `.env.local` and fill in your Azure credentials:

```bash
cp .env.example .env.local
```

Edit `.env.local`:
```env
REACT_APP_AZURE_OPENAI_ENDPOINT=https://<your-resource>.openai.azure.com/
REACT_APP_AZURE_OPENAI_KEY=<your-api-key>
REACT_APP_AZURE_DEPLOYMENT=gpt-4
```

### Pricing & Limits
- **Free Tier:** $200 credits for 30 days (great for development/testing)
- **Pay-as-you-go:** ~$0.03 per 1K tokens (input) | ~$0.06 per 1K tokens (output)
- **Enterprise:** Contact Azure sales for custom pricing
- [Azure OpenAI Pricing](https://azure.microsoft.com/pricing/details/cognitive-services/openai-service/)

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

## 🚀 Deploy Free to the Cloud

Choose your platform and deploy in minutes with **complete step-by-step copy-paste commands**:

👉 **[See DETAILED_DEPLOYMENT.md](./DETAILED_DEPLOYMENT.md) for full instructions**

| Platform | ⏱ Time | Best For | Free Tier |
|----------|--------|----------|-----------|
| **Azure Static Web Apps** ⭐ | 15 min | Native Azure, auto-deploy | 100 GB/mo |
| **Netlify** | 5 min | Easiest setup, global CDN | 100 GB/mo |
| **Vercel** | 5 min | Optimized for React | 100 GB/mo |
| **GitHub Pages** | 15 min | Static site, pure GitHub | Unlimited |
| **Azure Container Instances** | 20 min | Containerized, Docker | $50 credit |

---

## ☁️ Quick Paths (Choose One)

### 🟦 Azure Static Web Apps (Recommended)
```bash
az staticwebapp create \
  --name meeting-intelligence-hub \
  --resource-group meeting-intelligence \
  --source https://github.com/YOUR_USERNAME/meeting-intelligence-hub \
  --branch main \
  --login-with-github
```
→ [Full guide in DETAILED_DEPLOYMENT.md](./DETAILED_DEPLOYMENT.md#-path-1-azure-static-web-apps-recommended)

### 🟠 Netlify (Easiest - 5 min)
1. Build: `npm run build`
2. Drop `/build` folder at [app.netlify.com/drop](https://app.netlify.com/drop)
3. Done! Live URL instant ✅

→ [Full guide in DETAILED_DEPLOYMENT.md](./DETAILED_DEPLOYMENT.md#-path-2-netlify-easiest---5-minutes)

### 🔴 Vercel (Best React)
```bash
npm i -g vercel
vercel --prod
```

→ [Full guide in DETAILED_DEPLOYMENT.md](./DETAILED_DEPLOYMENT.md#-path-3-vercel-5-minutes)

---

## 🎯 Recommended: Start with Azure Static Web Apps

**Why?**
- ✅ Completely free (100 GB/month bandwidth)
- ✅ Native integration with your Azure OpenAI
- ✅ Auto-deploys on GitHub push
- ✅ Scales to backend later (Azure Functions)
- ✅ 15 minutes to live

**Get started:** [DETAILED_DEPLOYMENT.md - Azure Static Web Apps](./DETAILED_DEPLOYMENT.md#-path-1-azure-static-web-apps-recommended)

--- — Microsoft AI Stack

```
┌────────────────────────────────────────────────────────────────────┐
│                     React Frontend (SPA)                           │
│                                                                    │
│  ┌──────────┐    ┌───────────┐    ┌─────────────┐                │
│  │Transcript│───▶│ azure-ai  │───▶│ Results UI  │                │
│  │  Input   │    │  (Service)│    │ Dashboard   │                │
│  └──────────┘    └───────────┘    └─────────────┘                │
│                        │                  │                       │
│                        ▼                  ▼                       │
│      ┌─────────────────────────────────────────┐                 │
│      │     Azure OpenAI REST API (GPT-4)       │                 │
│      │   gpt-4 deployment in East US region    │                 │
│      └─────────────────────────────────────────┘                 │
│                        │                                          │
│      ┌────────────────────────────────────────┐                  │
│      │  Microsoft AI Services (Optional)       │                  │
│      │  • Text Analytics (Sentiment, Entities)│                  │
│      │  • Speech Services (Transcription)     │                  │
│      │  • Document Intelligence (OCR)        │                  │
│      └────────────────────────────────────────┘                  │
│                        │                                          │
│      ┌────────────────────────────────────────┐                  │
│      │  Power Platform (Optional)              │                  │
│      │  • Power Automate (Workflows)          │                  │
│      │  • Power BI (Analytics Dashboard)      │                  │
│      │  • Power Apps (Mobile/Desktop Apps)    │                  │
│      └────────────────────────────────────────┘                  │
└────────────────────────────────────────────────────────────────────┘
```
    # HTML shell with Google Fonts
├── src/
│   ├── App.js                  # Main UI — all screens and tabs (Azure OpenAI)
│   ├── App.css                 # Complete stylesheet
│   ├── azure-ai.js             # Azure OpenAI + Cognitive Services integration
│   │                            # (analyzeTranscript, askQuestion, service config)
│   ├── data.js                 # Sample transcript + persona colors
│   └── index.js                # React entry point
├── .env.example                # Azure credentials reference
├── .env.local                  # Your actual Azure credentials (git ignored)
├── .gitignore
├── package.json                # Dependencies: @azure/openai, @azure/identity, etc.
└── README.md
```

### Microsoft AI SDKs Included
- `@azure/openai` — Azure OpenAI API client
- `@azure/identity` — Azure authentication (DefaultAzureCredential)
- `@azure/ai-text-analytics` — Sentiment, entity extraction, key phrases
- `@azure/ai-language-conversations` — Conversational analysis
- `@azure/cognitiveservices-speech` — Speech-to-text, text-to-speech
## 📁 Project Structure

```
meeting-intelligence-hub/
├── public/
│   └── index.html          # HTML shell with Google Fonts
├── src/
│   ├── App.js      & Extensions

### Swap Azure Deployment
Edit `.env.local` to use different Azure OpenAI deployments:
```env
# Current (GPT-4):
REACT_APP_AZURE_DEPLOYMENT=gpt-4

# Or GPT-4 Turbo:
REACT_APP_AZURE_DEPLOYMENT=gpt-4-turbo

# Or GPT-35-Turbo (cheaper):
REACT_APP_AZURE_DEPLOYMENT=gpt-35-turbo
```

### � Security & Best Practices

- **Never commit `.env.local`** — use `.env.example` as template
- **Rotate API keys regularly** via Azure Portal
- **Use Azure Key Vault** for production deployments:
  ```bash
  az keyvault secret set --vault-name my-vault --name azure-openai-key --value <key>
  ```
- **Enable managed identities** instead of key-based auth for Azure services
- **Monitor costs** with Azure Cost Management:
  ```bash
  az cost management query create --query-definition '{...}'
  ```

---

## 📊 Monitoring & Analytics

Monitor your Azure OpenAI usage:
```bash
# View token usage and costs
az monitor metrics list \
  --resource-group meeting-intelligence \
  --resource-namespace Microsoft.CognitiveServices \
  --resource-type accounts
```

---

## 🚀 Production Deployment

### Option 1: Azure Static Web Apps (Recommended)
```bash
# Create Static Web App
az staticwebapp create \
  --name meeting-intelligence \
  --resource-group meeting-intelligence \
  --source https://github.com/YOUR_USERNAME/meeting-intelligence-hub \
  --branch main \
  --login-with-github

# Set environment variables
az staticwebapp appsettings set \
  --name meeting-intelligence \
  --setting-names REACT_APP_AZURE_OPENAI_ENDPOINT REACT_APP_AZURE_OPENAI_KEY
```

### Option 2: Azure Container Instances
```bash
# Build Docker image
docker build -t meeting-intelligence:latest .

# Push to Azure Container Registry
az acr build --registry myregistry --image meeting-intelligence:latest .

# Deploy
az container create \
  --resource-group meeting-intelligence \
  --name meeting-intelligence \
  --image myregistry.azurecr.io/meeting-intelligence:latest \
  --environment-variables REACT_APP_AZURE_OPENAI_ENDPOINT=<value>
```

---

## 📄 License

MIT — use freely for your hackathon and beyond.

---

## 🤝 Contributing

Built with **GitHub Copilot** — AI-assisted development for faster iteration.

PRs welcome! Areas for contribution:
- [ ] Azure Speech Services integration (audio → text)
- [ ] Power BI dashboard template
- [ ] Mobile app (React Native)
- [ ] Meeting scheduler integration (Outlook/Teams)
- [ ] Multi-language support (Azure Translator)
import { TextAnalyticsClient, AzureKeyCredential } from "@azure/ai-text-analytics";

// In analyzeTranscript()
const textAnalyticsClient = new TextAnalyticsClient(
  process.env.REACT_APP_AZURE_TEXT_ANALYTICS_ENDPOINT,
  new AzureKeyCredential(process.env.REACT_APP_AZURE_TEXT_ANALYTICS_KEY)
);
```

### Send Insights to Power Automate
Configure Power Automate webhook in `.env.local`:
```env
REACT_APP_POWER_AUTOMATE_WEBHOOK=https://prod-xx.logic.azure.com/workflows/.../triggers/.../run
```

Then post analysis results:
```javascript
fetch(process.env.REACT_APP_POWER_AUTOMATE_WEBHOOK, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ analysis: results })
});
```

### Export to Power BI
Use Power BI REST API to push meeting analytics:
```javascript
// POST to Power BI Dataset Push API
fetch(`https://api.powerbi.com/v1.0/myorg/datasets/${datasetId}/tables/meetings/rows`, {
  method: "POST",
  headers: {
    "Authorization": `Bearer ${powerBiToken}`,
    "Content-Type": "application/json"
  },
  body: JSON.stringify({ rows: [meetingAnalysis] })
});
```

### Add more output fields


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
