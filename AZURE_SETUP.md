# 🚀 Complete Azure Setup Guide

This guide walks you through setting up the Meeting Intelligence Hub with Microsoft AI Stack on Azure.

## ⏱ Time: ~15 minutes

---

## Step 1: Prerequisites

- **Azure Account**: Free tier available ($200 credits for 30 days)
  - [Create free Azure account](https://azure.microsoft.com/free)
- **Azure CLI**: [Install here](https://learn.microsoft.com/cli/azure/install-azure-cli)
- **Node.js 16+**: [Download](https://nodejs.org)
- **Git**: [Install](https://git-scm.com)

---

## Step 2: Login to Azure

```bash
# Login to your Azure account
az login

# Verify login
az account show
```

---

## Step 3: Create Resource Group

```bash
# Create a resource group (container for all resources)
az group create \
  --name meeting-intelligence \
  --location eastus

# Verify
az group show --name meeting-intelligence
```

---

## Step 4: Create Azure OpenAI Resource

```bash
# Create Azure Cognitive Services (OpenAI)
az cognitiveservices account create \
  --name meeting-openai-resource \
  --resource-group meeting-intelligence \
  --kind OpenAI \
  --sku s0 \
  --location eastus \
  --yes

# This will return JSON with your resource details
# Save the "id" value for later reference
```

---

## Step 5: Deploy GPT-4 Model

```bash
# Deploy GPT-4 model to your resource
az cognitiveservices account deployment create \
  --resource-group meeting-intelligence \
  --name meeting-openai-resource \
  --deployment-id gpt-4 \
  --model-name gpt-4 \
  --model-version 0613 \
  --model-format OpenAI \
  --sku-name Standard \
  --sku-capacity 1

# This creates a deployment named "gpt-4" that you'll reference in code
```

**Note:** If deployment fails, GPT-4 may not be available in your region. Try:
```bash
# Deploy GPT-3.5 Turbo instead (works in all regions, faster, cheaper)
az cognitiveservices account deployment create \
  --resource-group meeting-intelligence \
  --name meeting-openai-resource \
  --deployment-id gpt-35-turbo \
  --model-name gpt-35-turbo \
  --model-version 0613 \
  --model-format OpenAI \
  --sku-name Standard \
  --sku-capacity 1
```

---

## Step 6: Get Your Credentials

### Get Endpoint:
```bash
az cognitiveservices account show \
  --resource-group meeting-intelligence \
  --name meeting-openai-resource \
  --query properties.endpoint \
  --output tsv

# Output: https://meeting-openai-resource.openai.azure.com/
```

### Get API Key:
```bash
az cognitiveservices account keys list \
  --resource-group meeting-intelligence \
  --name meeting-openai-resource \
  --query key1 \
  --output tsv

# Output: abc123def456...
```

---

## Step 7: Configure Your Project

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/meeting-intelligence-hub.git
cd meeting-intelligence-hub

# 2. Install dependencies
npm install

# 3. Create .env.local with your credentials
cp .env.example .env.local
```

Edit `.env.local` with your Azure values:

```env
REACT_APP_AZURE_OPENAI_ENDPOINT=https://meeting-openai-resource.openai.azure.com/
REACT_APP_AZURE_OPENAI_KEY=your-api-key-here
REACT_APP_AZURE_DEPLOYMENT=gpt-4
```

---

## Step 8: Run Locally

```bash
# Start development server
npm start

# Opens http://localhost:3000 automatically
```

Test with the sample transcript or paste your own meeting recording.

---

## Step 9: Deploy to Production

### Option A: Azure Static Web Apps (Easiest)

```bash
# Create Static Web App connected to your GitHub repo
az staticwebapp create \
  --name meeting-intelligence \
  --resource-group meeting-intelligence \
  --source https://github.com/YOUR_USERNAME/meeting-intelligence-hub \
  --branch main \
  --login-with-github

# Set Azure credentials as app settings
az staticwebapp appsettings set \
  --name meeting-intelligence \
  --setting-names REACT_APP_AZURE_OPENAI_ENDPOINT REACT_APP_AZURE_OPENAI_KEY REACT_APP_AZURE_DEPLOYMENT

# Provide values when prompted
```

Your app will be live at: `https://<your-unique-name>.azurestaticapps.net`

### Option B: Azure App Service (With backend)

```bash
# Create App Service Plan
az appservice plan create \
  --name meeting-intelligence-plan \
  --resource-group meeting-intelligence \
  --is-linux \
  --sku F1  # Free tier

# Create web app
az webapp create \
  --resource-group meeting-intelligence \
  --plan meeting-intelligence-plan \
  --name meeting-intelligence-hub \
  --runtime "NODE|18-lts"

# Set configuration
az webapp config appsettings set \
  --resource-group meeting-intelligence \
  --name meeting-intelligence-hub \
  --settings REACT_APP_AZURE_OPENAI_ENDPOINT=https://... REACT_APP_AZURE_OPENAI_KEY=...

# Deploy
az webapp deployment source config-zip \
  --resource-group meeting-intelligence \
  --name meeting-intelligence-hub \
  --src ./build.zip
```

### Option C: Docker on Azure Container Instances

See [DOCKER.md](./DOCKER.md)

---

## Step 10: Monitor & Manage

### View Usage & Costs
```bash
# Check token usage
az monitor metrics list \
  --resource-group meeting-intelligence \
  --resource-type "Microsoft.CognitiveServices/accounts" \
  --resource meeting-openai-resource

# View costs
az cost management query create \
  --timeframe MonthToDate \
  --type UsageDetail
```

### Scale Your Deployment
```bash
# If you need more capacity, scale the deployment
az cognitiveservices account deployment update \
  --resource-group meeting-intelligence \
  --name meeting-openai-resource \
  --deployment-id gpt-4 \
  --sku-capacity 2  # Increase capacity
```

---

## Advanced: Add More AI Services

### Text Analytics (Sentiment, Entities)
```bash
az cognitiveservices account create \
  --name meeting-text-analytics \
  --resource-group meeting-intelligence \
  --kind TextAnalytics \
  --sku S0 \
  --location eastus \
  --yes
```

### Speech Services (Audio → Text)
```bash
az cognitiveservices account create \
  --name meeting-speech-service \
  --resource-group meeting-intelligence \
  --kind SpeechServices \
  --sku S0 \
  --location eastus \
  --yes
```

### Power Automate Integration
Create workflows in [Power Automate](https://make.powerautomate.com) to:
- Send meeting summaries to Slack/Teams
- Create tasks in Microsoft To Do
- Log to SharePoint
- Trigger other business processes

Then add the webhook URL to `.env.local`:
```env
REACT_APP_POWER_AUTOMATE_WEBHOOK=https://prod-xx.logic.azure.com/workflows/.../run
```

---

## Troubleshooting

### "Deployment failed" for GPT-4
**Solution:** GPT-4 has limited availability. Use GPT-3.5 Turbo instead (faster, cheaper):
```bash
az cognitiveservices account deployment create \
  --resource-group meeting-intelligence \
  --name meeting-openai-resource \
  --deployment-id gpt-35-turbo \
  --model-name gpt-35-turbo \
  --model-version 0613 \
  --sku-name Standard \
  --sku-capacity 1

# Update .env.local
REACT_APP_AZURE_DEPLOYMENT=gpt-35-turbo
```

### "API key not found"
**Solution:** Make sure you copied the key correctly:
```bash
# Get key again
az cognitiveservices account keys list \
  --resource-group meeting-intelligence \
  --name meeting-openai-resource \
  --output table
```

### "Endpoint format is wrong"
**Solution:** Endpoint must end with `/` and include region:
```
✅ Correct: https://meeting-openai-resource.openai.azure.com/
❌ Wrong: https://meeting-openai-resource.openai.azure.com
```

### "Rate limit exceeded"
**Solution:** You're hitting quota limits. Scale the deployment:
```bash
az cognitiveservices account deployment update \
  --resource-group meeting-intelligence \
  --name meeting-openai-resource \
  --deployment-id gpt-4 \
  --sku-capacity 2
```

---

## 💰 Cost Management

### Free Tier Details
- **Azure Account**: $200 credits for 30 days
- **Azure OpenAI**: Free tier lets you try with limited calls
- **Typical usage costs**:
  - 1,000 transcripts/month × 1,000 tokens avg = ~$1-3/month (GPT-3.5)
  - Same with GPT-4: ~$3-10/month

### How to Stay Within Budget
1. Set up **spending limits** in Azure Portal
2. Use **alert rules** for cost notifications
3. Use **GPT-3.5 Turbo** for development (90% faster, 10x cheaper than GPT-4)
4. Test with the **sample transcript** first

---

## Next Steps

- ✅ Configure Power Platform for automated workflows
- ✅ Add Azure Speech Services for audio input
- ✅ Deploy mobile app with React Native
- ✅ Create Power BI dashboards for analytics
- ✅ Integrate with Microsoft Teams or Outlook

---

## 📚 Resources

- [Azure OpenAI Documentation](https://learn.microsoft.com/azure/cognitive-services/openai/)
- [Azure CLI Reference](https://learn.microsoft.com/cli/azure/)
- [Pricing Calculator](https://azure.microsoft.com/pricing/calculator/)
- [Azure Free Account](https://azure.microsoft.com/free)
