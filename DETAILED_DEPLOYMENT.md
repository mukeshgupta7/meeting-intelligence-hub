# 📝 Detailed Free Deployment Steps — Microsoft AI Stack

Complete, copy-paste-ready instructions for deploying your Meeting Intelligence Hub **completely free**.

---

## 🎯 Choose Your Path

| Scenario | Platform | ⏱ Time |
|----------|----------|--------|
| **Want Azure native with auto-deploy** | Azure Static Web Apps | 15 min |
| **Want easiest, no Azure** | Netlify | 5 min |
| **Want fastest React optimization** | Vercel | 5 min |
| **Want traditional GitHub** | GitHub Pages | 15 min |
| **Want Docker containerized** | Azure Container Instances | 20 min |

---

# 🔵 PATH 1: Azure Static Web Apps (RECOMMENDED)

**Why:** Native Azure, auto-deploy, free tier is generous, works perfectly with your Azure OpenAI setup.

## Phase 1: Prepare Your Code (5 minutes)

### Step 1.1: Ensure Code is in GitHub

```bash
# Navigate to project
cd meeting-intelligence-hub/clean-project

# Check if git repo exists
git status

# If not a git repo, initialize it
git init
git add .
git commit -m "Initial commit - Meeting Intelligence Hub with Microsoft AI Stack"

# Add GitHub remote
git remote add origin https://github.com/YOUR_USERNAME/meeting-intelligence-hub.git
git branch -M main
git push -u origin main
```

**Expected result:** Your code is now at `github.com/YOUR_USERNAME/meeting-intelligence-hub`

### Step 1.2: Create `.gitignore` (if not exists)

Ensure `.env.local` is NOT committed:

```bash
# Check .gitignore
cat .gitignore

# Should include:
# .env
# .env.local
# node_modules/
```

---

## Phase 2: Create Azure Resources (5 minutes)

### Step 2.1: Login to Azure

```bash
# Open PowerShell/Terminal
az login

# Follow browser prompt to authenticate
# Shows: "You have logged in successfully"
```

### Step 2.2: Verify Resource Group Exists

```bash
# Check if resource group exists
az group show --name meeting-intelligence

# If it doesn't exist, create it:
az group create \
  --name meeting-intelligence \
  --location eastus
```

**Expected output:**
```
{
  "id": "/subscriptions/.../resourceGroups/meeting-intelligence",
  "location": "eastus",
  "name": "meeting-intelligence",
  "properties": {...},
  "type": "Microsoft.Resources/resourceGroups"
}
```

### Step 2.3: Create Static Web App

```bash
# Create the static web app
az staticwebapp create \
  --name meeting-intelligence-hub \
  --resource-group meeting-intelligence \
  --source https://github.com/YOUR_USERNAME/meeting-intelligence-hub \
  --branch main \
  --login-with-github \
  --location eastus

# This will:
# 1. Prompt to authorize GitHub (opens browser)
# 2. Create GitHub Actions workflow
# 3. Start first deployment
```

**Expected output:**
```
Creating an Azure Static Web Apps resource 'meeting-intelligence-hub' in resource group 'meeting-intelligence'...
Resource created successfully!
Hostname: meeting-intelligence-hub.azurestaticapps.net
{
  "hostname": "meeting-intelligence-hub.azurestaticapps.net",
  "id": "/subscriptions/.../staticSites/meeting-intelligence-hub",
  "name": "meeting-intelligence-hub",
  ...
}
```

**Save your hostname:** `meeting-intelligence-hub.azurestaticapps.net`

---

## Phase 3: Configure Environment Variables (5 minutes)

### Step 3.1: Get Your Azure OpenAI Credentials

**If you haven't set up Azure OpenAI yet:**
```bash
# Create Azure OpenAI resource
az cognitiveservices account create \
  --name meeting-openai-resource \
  --resource-group meeting-intelligence \
  --kind OpenAI \
  --sku s0 \
  --location eastus \
  --yes

# Deploy GPT-4 model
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

### Step 3.2: Retrieve Credentials

```bash
# Get endpoint
ENDPOINT=$(az cognitiveservices account show \
  --resource-group meeting-intelligence \
  --name meeting-openai-resource \
  --query properties.endpoint --output tsv)

echo "Endpoint: $ENDPOINT"

# Get API key
KEY=$(az cognitiveservices account keys list \
  --resource-group meeting-intelligence \
  --name meeting-openai-resource \
  --query key1 --output tsv)

echo "Key: $KEY"
```

**Copy these values somewhere safe:**
- Endpoint: `https://meeting-openai-resource.openai.azure.com/`
- Key: `abc123def456...`

### Step 3.3: Set Environment Variables in Azure

```bash
# Set environment variables for your Static Web App
az staticwebapp appsettings set \
  --name meeting-intelligence-hub \
  --setting-names \
    REACT_APP_AZURE_OPENAI_ENDPOINT \
    REACT_APP_AZURE_OPENAI_KEY \
    REACT_APP_AZURE_DEPLOYMENT

# When prompted, enter:
# REACT_APP_AZURE_OPENAI_ENDPOINT = https://meeting-openai-resource.openai.azure.com/
# REACT_APP_AZURE_OPENAI_KEY = abc123def456...
# REACT_APP_AZURE_DEPLOYMENT = gpt-4
```

**Alternative: Use Azure Portal**
1. Go to [portal.azure.com](https://portal.azure.com)
2. Search "Static Web Apps"
3. Click "meeting-intelligence-hub"
4. Left sidebar → Configuration
5. Click "+ Add" for each variable:
   - `REACT_APP_AZURE_OPENAI_ENDPOINT`
   - `REACT_APP_AZURE_OPENAI_KEY`
   - `REACT_APP_AZURE_DEPLOYMENT`
6. Click Save

**Expected result:** All 3 variables show in Configuration

---

## Phase 4: Verify Deployment (5 minutes)

### Step 4.1: Check Deployment Status

```bash
# Get Static Web App details
az staticwebapp show \
  --name meeting-intelligence-hub \
  --resource-group meeting-intelligence \
  --query "defaultHostname" --output tsv

# Output: meeting-intelligence-hub.azurestaticapps.net
```

### Step 4.2: Check GitHub Actions

1. Go to your GitHub repo
2. Click "Actions" tab
3. See build status
4. Wait for green checkmark ✅

### Step 4.3: Visit Your Live App

**Open browser:**
```
https://meeting-intelligence-hub.azurestaticapps.net
```

### Step 4.4: Test Functionality

1. Click **"Try with Sample"**
2. Wait for analysis (shows loading spinner)
3. Verify results appear
4. Try chat tab
5. Test with your own transcript

---

## Phase 5: Auto-Deploy Setup (Optional - 2 minutes)

Your app now auto-deploys on every Git push!

```bash
# Make a change to code
echo "# Updated!" >> README.md

# Commit and push
git add README.md
git commit -m "Update readme"
git push

# GitHub Actions automatically:
# 1. Detects push
# 2. Builds app
# 3. Deploys to Azure
# 4. Your live site updates
```

**Check:** GitHub Actions tab shows new build in progress ✅

---

# 🟠 PATH 2: Netlify (EASIEST - 5 minutes)

**Why:** Simplest possible setup, no cloud setup needed, global CDN.

## Step 1: Build Your Project

```bash
# Navigate to project
cd meeting-intelligence-hub/clean-project

# Install dependencies (if not done)
npm install

# Build for production
npm run build

# Creates /build folder ready for deployment
```

**Expected:** `/build` folder now exists with `index.html` inside

## Step 2: Deploy via Netlify Drop (Easiest)

### Option A: Drag & Drop (30 seconds)

1. **Open** [app.netlify.com/drop](https://app.netlify.com/drop)
2. **Drag** your `/build` folder onto the page
3. **Wait** for upload to complete (shows progress bar)
4. **Get** your live URL instantly! 🎉

**Your URL:** `https://[random-name].netlify.app`

### Option B: Connect GitHub (Auto-Deploy)

1. **Go to** [app.netlify.com](https://app.netlify.com)
2. **Click** "New site from Git"
3. **Choose** GitHub
4. **Authorize** GitHub access
5. **Select** your repo: `meeting-intelligence-hub`
6. **Build settings:**
   - Build command: `npm run build`
   - Publish directory: `build`
7. **Click** "Deploy site"

**Netlify auto-deploys on every GitHub push!**

## Step 3: Set Environment Variables

In Netlify dashboard:

1. **Click** your site name
2. **Go to** "Site settings" → "Build & deploy" → "Environment"
3. **Click** "Edit variables"
4. **Add three variables:**
   ```
   REACT_APP_AZURE_OPENAI_ENDPOINT = https://meeting-openai-resource.openai.azure.com/
   REACT_APP_AZURE_OPENAI_KEY = your-api-key
   REACT_APP_AZURE_DEPLOYMENT = gpt-4
   ```
5. **Click** "Save"
6. **Redeploy:** Site settings → Deploys → "Trigger deploy"

## Step 4: Test Your Live Site

```
https://[your-site].netlify.app
```

1. Click "Try with Sample"
2. Verify results appear
3. Test chat feature

---

# 🔴 PATH 3: Vercel (5 minutes)

**Why:** Optimized for React, fastest performance, best DX.

## Step 1: Install Vercel CLI

```bash
# Install globally
npm i -g vercel

# Verify installation
vercel --version
# Output: Vercel CLI 32.0.0 (or similar)
```

## Step 2: Deploy

```bash
# From project root
cd meeting-intelligence-hub/clean-project

# Deploy to production
vercel --prod

# You'll be asked:
# ? Set up and deploy "..." from "..."? (Y/n) → Y
# ? Which scope do you want to deploy to? → your username
# ? Link to existing project? (y/N) → N
# ? What's your project's name? → meeting-intelligence-hub
# ? In which directory is your code located? → . (current)
# ? Want to modify these settings? (y/N) → N
```

**Expected output:**
```
Vercel CLI 32.0.0
Production Deployment
...
✓ Deployed to https://meeting-intelligence-hub.vercel.app [in 45s]
```

**Save your URL:** `https://meeting-intelligence-hub.vercel.app`

## Step 3: Set Environment Variables

### Option A: Via CLI

```bash
vercel env add REACT_APP_AZURE_OPENAI_ENDPOINT
# Enter: https://meeting-openai-resource.openai.azure.com/

vercel env add REACT_APP_AZURE_OPENAI_KEY
# Enter: your-api-key

vercel env add REACT_APP_AZURE_DEPLOYMENT
# Enter: gpt-4

# Verify variables
vercel env ls
```

### Option B: Via Vercel Dashboard

1. **Go to** [vercel.com/dashboard](https://vercel.com/dashboard)
2. **Click** your project
3. **Settings** → **Environment Variables**
4. **Add** three variables:
   - `REACT_APP_AZURE_OPENAI_ENDPOINT`
   - `REACT_APP_AZURE_OPENAI_KEY`
   - `REACT_APP_AZURE_DEPLOYMENT`

## Step 4: Redeploy

```bash
vercel --prod
```

Environment variables now active. Test your live site!

---

# ⚫ PATH 4: GitHub Pages (15 minutes)

**Why:** Completely free, tied to GitHub, no external dependencies.

## Step 1: Update package.json

Edit `package.json`:

```json
{
  "name": "meeting-intelligence-hub",
  "version": "2.0.0-azure",
  "homepage": "https://YOUR_USERNAME.github.io/meeting-intelligence-hub",
  "private": true,
  "dependencies": {
    // ... existing dependencies
  },
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build",
    "test": "react-scripts test",
    "deploy": "npm run build && gh-pages -d build"
  },
  "devDependencies": {
    "gh-pages": "^5.0.0"
  }
}
```

**Change:** `YOUR_USERNAME` to your actual GitHub username

## Step 2: Install gh-pages

```bash
npm install --save-dev gh-pages
```

## Step 3: Deploy

```bash
npm run deploy

# This runs:
# 1. npm run build (creates optimized /build folder)
# 2. gh-pages -d build (uploads /build to gh-pages branch)
```

**Expected output:**
```
> gh-pages -d build

> meeting-intelligence-hub@2.0.0-azure deploy
> npm run build && gh-pages -d build
...
Published ✓
```

## Step 4: Enable GitHub Pages

1. **Go to** GitHub repo
2. **Settings** → **Pages**
3. **Source:** Select `gh-pages` branch
4. **Folder:** Select `/ (root)`
5. **Click** Save

**Your site is now live at:**
```
https://YOUR_USERNAME.github.io/meeting-intelligence-hub
```

## Step 5: Set Environment Variables

**Note:** GitHub Pages only serves static files. For environment variables to work, you need to set them **before building**:

```bash
# Set variables before building
export REACT_APP_AZURE_OPENAI_ENDPOINT=https://meeting-openai-resource.openai.azure.com/
export REACT_APP_AZURE_OPENAI_KEY=your-key
export REACT_APP_AZURE_DEPLOYMENT=gpt-4

# Then deploy
npm run deploy
```

**Or use GitHub Actions Secrets:**

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install
      - run: npm run build
        env:
          REACT_APP_AZURE_OPENAI_ENDPOINT: ${{ secrets.AZURE_ENDPOINT }}
          REACT_APP_AZURE_OPENAI_KEY: ${{ secrets.AZURE_KEY }}
          REACT_APP_AZURE_DEPLOYMENT: gpt-4
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./build
```

Then add secrets in GitHub repo → Settings → Secrets → New repository secret

---

# 🟣 PATH 5: Azure Container Instances (20 minutes)

**Why:** Docker-based, more control, works with any container.

## Phase 1: Create Azure Container Registry

```bash
# Create container registry
az acr create \
  --resource-group meeting-intelligence \
  --name mycontainerregistry \
  --sku Basic

# Get login server
az acr show \
  --resource-group meeting-intelligence \
  --name mycontainerregistry \
  --query loginServer --output tsv

# Output: mycontainerregistry.azurecr.io
```

## Phase 2: Build and Push Docker Image

```bash
# Navigate to project
cd meeting-intelligence-hub/clean-project

# Build image
docker build -t meeting-intelligence:latest .

# Tag for registry
docker tag meeting-intelligence:latest \
  mycontainerregistry.azurecr.io/meeting-intelligence:latest

# Login to registry
az acr login --name mycontainerregistry

# Push image
docker push mycontainerregistry.azurecr.io/meeting-intelligence:latest

# Verify
az acr repository show-tags \
  --name mycontainerregistry \
  --repository meeting-intelligence
```

## Phase 3: Deploy Container

```bash
# Get registry credentials
USERNAME=$(az acr credential show \
  --resource-group meeting-intelligence \
  --name mycontainerregistry \
  --query username --output tsv)

PASSWORD=$(az acr credential show \
  --resource-group meeting-intelligence \
  --name mycontainerregistry \
  --query "passwords[0].value" --output tsv)

# Create container instance
az container create \
  --resource-group meeting-intelligence \
  --name meeting-intelligence-hub \
  --image mycontainerregistry.azurecr.io/meeting-intelligence:latest \
  --cpu 1 \
  --memory 1 \
  --registry-login-server mycontainerregistry.azurecr.io \
  --registry-username "$USERNAME" \
  --registry-password "$PASSWORD" \
  --port 3000 \
  --environment-variables \
    REACT_APP_AZURE_OPENAI_ENDPOINT=https://meeting-openai-resource.openai.azure.com/ \
    REACT_APP_AZURE_OPENAI_KEY=your-key \
    REACT_APP_AZURE_DEPLOYMENT=gpt-4 \
  --dns-name-label meeting-intelligence-hub
```

## Phase 4: Get Your URL

```bash
# Get public IP/URL
az container show \
  --resource-group meeting-intelligence \
  --name meeting-intelligence-hub \
  --query ipAddress.fqdn --output tsv

# Output: meeting-intelligence-hub.eastus.azurecontainer.io
# Access at: http://meeting-intelligence-hub.eastus.azurecontainer.io:3000
```

---

# ✅ Post-Deployment Checklist

After deploying via any method:

- [ ] Visited live URL in browser
- [ ] Clicked "Try with Sample"
- [ ] Results appeared correctly
- [ ] No console errors (F12)
- [ ] Chat feature works
- [ ] Shared URL with team

---

# 🔒 Security Best Practices

After deployment:

```bash
# 1. Never commit .env.local
git rm --cached .env.local

# 2. Rotate your API key regularly
az cognitiveservices account keys regenerate \
  --resource-group meeting-intelligence \
  --name meeting-openai-resource \
  --key-name key1

# 3. Update in deployed app with new key
# (varies by platform - see docs)

# 4. Set spending limit
# Azure Portal → Subscriptions → Spending limit → Set to $0
```

---

# 💰 Cost Monitoring

```bash
# Check your usage
az cost management query create \
  --timeframe MonthToDate \
  --type UsageDetail

# View in portal
# portal.azure.com → Cost Management → Cost analysis
```

---

# 🆘 Troubleshooting by Platform

## Azure Static Web Apps

**Issue:** Deployment fails
```bash
# Check build logs
az staticwebapp show \
  --name meeting-intelligence-hub \
  --resource-group meeting-intelligence \
  --query 'buildDetails'
```

**Issue:** App shows error after deployment
- Check environment variables are set
- Verify API key is correct
- Check browser console (F12)

## Netlify

**Issue:** Variables not working
- Redeploy after setting environment variables
- Netlify → Deploys → Trigger deploy

**Issue:** Too many redirects
- Check build command is correct
- Verify publish directory is `build`

## Vercel

**Issue:** Environment variables not loading
```bash
# Check variables
vercel env ls

# Redeploy to use new variables
vercel --prod
```

## GitHub Pages

**Issue:** Site shows 404
- Verify `homepage` field in package.json
- Check gh-pages branch exists

**Issue:** Variables not working
- Use GitHub Actions secrets
- Rebuild with `npm run deploy`

---

# 📊 Performance After Deployment

Test your live site:

```bash
# Check page load time (Chrome DevTools)
# Network tab → measure time to First Contentful Paint

# Expected:
# Page load: <2 seconds
# Sample analysis: <5 seconds
# Chat response: <3 seconds
```

---

# 🎉 You're Live!

Your Meeting Intelligence Hub is now deployed and accessible to anyone with the link!

**Next steps:**
1. ✅ Share URL with team
2. ✅ Monitor usage and costs
3. ✅ Integrate Power Platform (optional)
4. ✅ Add custom domain (optional)
5. ✅ Scale to backend when ready

---

## 📚 Reference

| Task | Platform | Docs |
|------|----------|------|
| Static Web Apps | Azure | [docs.microsoft.com/azure/static-web-apps](https://docs.microsoft.com/azure/static-web-apps) |
| Netlify | Netlify | [docs.netlify.com](https://docs.netlify.com) |
| Vercel | Vercel | [vercel.com/docs](https://vercel.com/docs) |
| GitHub Pages | GitHub | [pages.github.com](https://pages.github.com) |
| Container Instances | Azure | [docs.microsoft.com/azure/container-instances](https://docs.microsoft.com/azure/container-instances) |

---

**Ready to deploy? Pick your path above and follow the steps!** 🚀
