# ⚡ Quick Start Checklist

Get the Meeting Intelligence Hub running with Azure in 15 minutes!

---

## 📋 Pre-requisites ✅

- [ ] Azure account (free tier at [azure.microsoft.com/free](https://azure.microsoft.com/free))
- [ ] Azure CLI installed ([install link](https://learn.microsoft.com/cli/azure/install-azure-cli))
- [ ] Node.js 16+ installed ([nodejs.org](https://nodejs.org))
- [ ] Git installed ([git-scm.com](https://git-scm.com))

---

## 🚀 Setup (15 minutes)

### Step 1: Azure Setup (5 min)
- [ ] Open terminal/PowerShell
- [ ] Run: `az login`
- [ ] Create resource group:
  ```bash
  az group create --name meeting-intelligence --location eastus
  ```
- [ ] Create Azure OpenAI resource:
  ```bash
  az cognitiveservices account create \
    --name meeting-openai-resource \
    --resource-group meeting-intelligence \
    --kind OpenAI \
    --sku s0 \
    --location eastus \
    --yes
  ```
- [ ] Deploy GPT-4:
  ```bash
  az cognitiveservices account deployment create \
    --resource-group meeting-intelligence \
    --name meeting-openai-resource \
    --deployment-id gpt-4 \
    --model-name gpt-4 \
    --model-version 0613 \
    --model-format OpenAI \
    --sku-name Standard \
    --sku-capacity 1
  ```

### Step 2: Get Credentials (2 min)
- [ ] Get endpoint:
  ```bash
  az cognitiveservices account show \
    --resource-group meeting-intelligence \
    --name meeting-openai-resource \
    --query properties.endpoint --output tsv
  ```
  Copy the output (starts with `https://`)

- [ ] Get API key:
  ```bash
  az cognitiveservices account keys list \
    --resource-group meeting-intelligence \
    --name meeting-openai-resource \
    --query key1 --output tsv
  ```
  Copy the output (long string of characters)

### Step 3: Configure Project (2 min)
- [ ] Clone/navigate to project:
  ```bash
  cd meeting-intelligence-hub/clean-project
  ```
- [ ] Copy env template:
  ```bash
  cp .env.example .env.local
  ```
- [ ] Edit `.env.local` and paste your credentials:
  ```env
  REACT_APP_AZURE_OPENAI_ENDPOINT=https://meeting-openai-resource.openai.azure.com/
  REACT_APP_AZURE_OPENAI_KEY=<paste-key-here>
  REACT_APP_AZURE_DEPLOYMENT=gpt-4
  ```

### Step 4: Install & Run (3 min)
- [ ] Install dependencies:
  ```bash
  npm install
  ```
- [ ] Start dev server:
  ```bash
  npm start
  ```
- [ ] Wait for browser to open at `http://localhost:3000`

### Step 5: Test! (3 min)
- [ ] Click "Try with Sample" button
- [ ] Wait for analysis to complete
- [ ] Review results:
  - [ ] Summary tab
  - [ ] Action items tab
  - [ ] Participants tab
  - [ ] Risks tab
  - [ ] Chat with AI

---

## ✅ Verification

- [ ] Received no error messages
- [ ] Meeting analysis completed successfully
- [ ] Can see summary, action items, participants
- [ ] Chat feature works
- [ ] All tabs display correctly

---

## 🎉 Success!

Your Meeting Intelligence Hub is now running with **Azure OpenAI**! 🚀

---

## 📚 Next Steps

After confirming it works:

### Option A: Deploy for FREE
See [DETAILED_DEPLOYMENT.md](./DETAILED_DEPLOYMENT.md) for step-by-step copy-paste commands

**Quick overview:**
- **Azure Static Web Apps** ⭐ (15 min) - Native Azure, auto-deploy
- **Netlify** (5 min) - Easiest, drag & drop
- **Vercel** (5 min) - Best for React
- **GitHub Pages** (15 min) - Pure GitHub
- **Azure Container Instances** (20 min) - Docker-based

### Option B: Integrate Power Platform
See [POWER_PLATFORM.md](./POWER_PLATFORM.md) for workflows, dashboards, and apps

### Option C: Advanced AI/ML Features
See [AI_ML_ROADMAP.md](./AI_ML_ROADMAP.md) for sentiment, emotion, predictions

### Option D: Use GitHub Copilot
See [GITHUB_COPILOT.md](./GITHUB_COPILOT.md) for AI-assisted development

### Option E: Add More Azure Services
- Text Analytics (sentiment analysis)
- Speech Services (audio input)
- Computer Vision (slide extraction)

---

## ⚠️ Troubleshooting

### "API key not found"
- Verify you pasted the full API key in `.env.local`
- Make sure no extra spaces or quotes

### "Endpoint format is wrong"
- Endpoint MUST end with `/` and include region
- ✅ Correct: `https://meeting-openai-resource.openai.azure.com/`
- ❌ Wrong: `https://meeting-openai-resource.openai.azure.com`

### "Deployment not found"
- Did you run the deployment command?
- Check: `az cognitiveservices account deployment list --resource-group meeting-intelligence --name meeting-openai-resource`

### "npm install failed"
- Delete `node_modules/` folder
- Delete `package-lock.json`
- Run `npm install` again

### Still stuck?
See [AZURE_SETUP.md](./AZURE_SETUP.md#troubleshooting) for detailed troubleshooting

---

## 💰 Cost Check

- Azure free tier: $200 credits
- This project: ~$1-5/month at typical usage
- **You're protected by free tier for first 30 days!**

Set spending limit in Azure Portal to be safe.

---

## 📞 Support

- Azure: [portal.azure.com](https://portal.azure.com)
- Docs: [AZURE_SETUP.md](./AZURE_SETUP.md)
- Issues: Check GitHub issues or create new one

---

## 🎓 Learning Resources

| Topic | Link |
|-------|------|
| Azure OpenAI | [learn.microsoft.com/azure/cognitive-services/openai/](https://learn.microsoft.com/azure/cognitive-services/openai/) |
| Azure CLI | [learn.microsoft.com/cli/azure/](https://learn.microsoft.com/cli/azure/) |
| Power Platform | [powerapps.microsoft.com](https://powerapps.microsoft.com) |
| GitHub Copilot | [github.com/features/copilot](https://github.com/features/copilot) |

---

**That's it! You're ready to analyze meetings with Microsoft AI Stack!** 🎉
