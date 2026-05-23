# 🚀 Free Deployment Guide — Microsoft AI Stack

Deploy your Meeting Intelligence Hub **completely free** to the cloud using Azure services!

---

## 📋 Free Options (Choose One)

| Platform | Cost | Effort | URL Pattern | Best For |
|----------|------|--------|-------------|----------|
| **Azure Static Web Apps** (Recommended) | ✅ FREE (100 GB/month) | Easy | `*.azurestaticapps.net` | Full auto-deploy with GitHub |
| **Azure Container Instances** | ✅ FREE (1 month) | Medium | Custom | Docker containerized |
| **Netlify** | ✅ FREE | Very Easy | `*.netlify.app` | Fastest setup, no Azure needed |
| **Vercel** | ✅ FREE | Very Easy | `*.vercel.app` | Best for React apps |
| **GitHub Pages** | ✅ FREE | Easy | `*.github.io` | GitHub-native |

---

## Option 1: Azure Static Web Apps ⭐ (RECOMMENDED)

**Pros:** Native Azure integration, auto-deploys, free tier generous, CI/CD built-in
**Time:** 10 minutes

### Step 1: Create GitHub Repository

```bash
# If not already on GitHub:
git add .
git commit -m "Initial commit - Microsoft AI Stack"
git push origin main
# Your repo: github.com/YOUR_USERNAME/meeting-intelligence-hub
```

### Step 2: Create Static Web App

```bash
# Login to Azure
az login

# Create Static Web App
az staticwebapp create \
  --name meeting-intelligence-hub \
  --resource-group meeting-intelligence \
  --source https://github.com/YOUR_USERNAME/meeting-intelligence-hub \
  --branch main \
  --login-with-github \
  --location eastus

# This will:
# 1. Prompt you to authorize GitHub
# 2. Create GitHub Actions workflow
# 3. Deploy automatically
```

### Step 3: Configure Environment Variables

```bash
# Set Azure credentials in Static Web App
az staticwebapp appsettings set \
  --name meeting-intelligence-hub \
  --setting-names \
    REACT_APP_AZURE_OPENAI_ENDPOINT \
    REACT_APP_AZURE_OPENAI_KEY \
    REACT_APP_AZURE_DEPLOYMENT

# When prompted, enter your values:
# REACT_APP_AZURE_OPENAI_ENDPOINT: https://meeting-openai-resource.openai.azure.com/
# REACT_APP_AZURE_OPENAI_KEY: your-api-key-here
# REACT_APP_AZURE_DEPLOYMENT: gpt-4
```

### Step 4: Verify Deployment

```bash
# Get your app URL
az staticwebapp show \
  --name meeting-intelligence-hub \
  --resource-group meeting-intelligence \
  --query "defaultHostname" \
  --output tsv

# Output: https://meeting-intelligence-hub.azurestaticapps.net
# Open it in browser!
```

### ✅ Done!

Your app is now live and auto-deploys on every GitHub push!

---

## Option 2: Azure Container Instances

**Pros:** Works with Docker, simple deployment
**Time:** 15 minutes

### Step 1: Build Docker Image

```bash
# From project root
docker build -t meeting-intelligence:latest .

# Tag for Azure
docker tag meeting-intelligence:latest myregistry.azurecr.io/meeting-intelligence:latest
```

### Step 2: Create Container Registry

```bash
# Create registry
az acr create \
  --resource-group meeting-intelligence \
  --name myregistry \
  --sku Basic

# Build in registry
az acr build \
  --registry myregistry \
  --image meeting-intelligence:latest \
  .
```

### Step 3: Deploy Container

```bash
# Create container instance
az container create \
  --resource-group meeting-intelligence \
  --name meeting-intelligence-hub \
  --image myregistry.azurecr.io/meeting-intelligence:latest \
  --cpu 1 \
  --memory 1 \
  --registry-login-server myregistry.azurecr.io \
  --registry-username <username> \
  --registry-password <password> \
  --port 3000 \
  --environment-variables \
    REACT_APP_AZURE_OPENAI_ENDPOINT=https://meeting-openai-resource.openai.azure.com/ \
    REACT_APP_AZURE_OPENAI_KEY=your-key \
    REACT_APP_AZURE_DEPLOYMENT=gpt-4 \
  --dns-name-label meeting-intelligence-hub

# Get URL
az container show \
  --resource-group meeting-intelligence \
  --name meeting-intelligence-hub \
  --query ipAddress.fqdn \
  --output tsv

# Output: http://meeting-intelligence-hub.eastus.azurecontainer.io:3000
```

### ✅ Done!

Your containerized app is running!

---

## Option 3: Netlify (Easiest, No Azure Infrastructure Needed)

**Pros:** Simplest setup, automatic SSL, global CDN
**Time:** 5 minutes

### Step 1: Build Project

```bash
npm run build
# Creates /build folder
```

### Step 2: Deploy to Netlify

**Option A: Drag & Drop (Easiest)**
1. Go to [app.netlify.com/drop](https://app.netlify.com/drop)
2. Drag `/build` folder into drop zone
3. Get live URL instantly!

**Option B: Connect GitHub**
1. Go to [app.netlify.com](https://app.netlify.com)
2. Click "New site from Git"
3. Connect GitHub repo
4. Auto-deploys on every push

### Step 3: Set Environment Variables

In Netlify dashboard:
1. Site settings → Environment
2. Add variables:
   ```
   REACT_APP_AZURE_OPENAI_ENDPOINT=https://...
   REACT_APP_AZURE_OPENAI_KEY=...
   REACT_APP_AZURE_DEPLOYMENT=gpt-4
   ```
3. Site auto-redeploys

### ✅ Done!

Your app is live at `https://your-site.netlify.app`

---

## Option 4: Vercel (Best for React)

**Pros:** Optimized for React, best performance, automatic optimizations
**Time:** 5 minutes

### Step 1: Install Vercel CLI

```bash
npm i -g vercel
```

### Step 2: Deploy

```bash
# From project root
vercel --prod

# Follow prompts:
# - Which scope? (your username)
# - Project name? (meeting-intelligence-hub)
# - Detected as React? (Yes)
```

### Step 3: Set Environment Variables

```bash
# Option A: Via CLI
vercel env add REACT_APP_AZURE_OPENAI_ENDPOINT
vercel env add REACT_APP_AZURE_OPENAI_KEY
vercel env add REACT_APP_AZURE_DEPLOYMENT

# Option B: Vercel Dashboard
# Project Settings → Environment Variables
# Add your Azure credentials
```

### Step 4: Redeploy

```bash
vercel --prod
```

### ✅ Done!

Your app is live at `https://meeting-intelligence-hub.vercel.app`

---

## Option 5: GitHub Pages

**Pros:** Free, tied to GitHub, no external dependencies
**Time:** 10 minutes
**Note:** Only works for static sites (no backend), requires API calls from frontend

### Step 1: Update package.json

```json
{
  "homepage": "https://YOUR_USERNAME.github.io/meeting-intelligence-hub",
  "scripts": {
    "deploy": "npm run build && gh-pages -d build"
  },
  "devDependencies": {
    "gh-pages": "^5.0.0"
  }
}
```

### Step 2: Install gh-pages

```bash
npm install --save-dev gh-pages
```

### Step 3: Deploy

```bash
npm run deploy
```

### Step 4: Enable GitHub Pages

1. GitHub repo → Settings → Pages
2. Branch: `gh-pages`
3. Folder: `/ (root)`
4. Save

### ✅ Done!

Your app is live at `https://YOUR_USERNAME.github.io/meeting-intelligence-hub`

---

## 💰 Free Tier Details

### Azure Static Web Apps
- ✅ 100 GB bandwidth/month
- ✅ Unlimited deployments
- ✅ Free SSL
- ✅ Auto-deploy from GitHub
- ✅ Custom domain support

### Azure Container Instances
- ✅ 4 GB compute/month free
- ✅ Great for testing
- ✅ After free tier: ~$0.50/hour

### Netlify
- ✅ 100 GB bandwidth/month
- ✅ Unlimited deployments
- ✅ Free SSL
- ✅ Global CDN

### Vercel
- ✅ 100 GB bandwidth/month
- ✅ Unlimited deployments
- ✅ Free SSL
- ✅ Global edge network

### GitHub Pages
- ✅ 1 GB storage limit
- ✅ Truly unlimited bandwidth
- ✅ Free SSL
- ✅ Static sites only

---

## 🎯 Recommended Path

**Best Option: Azure Static Web Apps**

Why?
1. ✅ Completely free tier (100 GB/month is huge)
2. ✅ Native Azure integration (your OpenAI is already on Azure)
3. ✅ Auto-deploy from GitHub (push = live)
4. ✅ Scales easily to paid tier
5. ✅ Can add backend later (Azure Functions)

---

## 🚀 Quick Deployment Checklist

### Pre-deployment
- [ ] Git repository on GitHub
- [ ] `.env` variables configured
- [ ] Tested locally with `npm start`
- [ ] Built with `npm run build`

### Deployment Command
- [ ] Run appropriate deploy command (see your chosen option)
- [ ] Verify environment variables set in cloud
- [ ] Check deployment logs for errors

### Post-deployment
- [ ] Test app in browser
- [ ] Test sample transcript
- [ ] Check console for errors (F12)
- [ ] Verify API calls work
- [ ] Share URL with team

---

## 🔒 Security Checklist

- [ ] Never commit `.env` files (use `.gitignore`)
- [ ] Use platform's environment variable system
- [ ] Rotate API keys regularly
- [ ] Enable custom domain (if using)
- [ ] Monitor usage in Azure Portal

---

## 📊 Performance Tips

**After Deployment:**

1. **Monitor Costs**
   ```bash
   az cost management query create \
     --timeframe MonthToDate \
     --type UsageDetail
   ```

2. **Set Spending Limit**
   - Azure Portal → Subscriptions → Spending limit
   - Set to $0 to stop when free credits end

3. **Check Usage**
   ```bash
   az staticwebapp stats \
     --name meeting-intelligence-hub \
     --resource-group meeting-intelligence
   ```

---

## 🆘 Troubleshooting

### "Deployment failed"
```bash
# Check build logs
az staticwebapp show \
  --name meeting-intelligence-hub \
  --resource-group meeting-intelligence
```

### "App loads but crashes"
- Check browser console (F12)
- Verify environment variables are set
- Check Azure Portal for errors

### "Too slow"
- Use Netlify/Vercel (faster CDN)
- Or enable caching in Static Web Apps

### "Out of free tier"
- Check Azure usage
- Consider upgrading to paid tier
- Or use Netlify (more generous free tier)

---

## 📚 Comparison Table

| Feature | Azure SWA | Container | Netlify | Vercel | GitHub Pages |
|---------|-----------|-----------|---------|--------|--------------|
| **Ease** | 🟢 Easy | 🟡 Medium | 🟢 Easy | 🟢 Easy | 🟡 Medium |
| **Cost** | ✅ FREE | ✅ FREE (1mo) | ✅ FREE | ✅ FREE | ✅ FREE |
| **Auto-deploy** | ✅ Yes | ❌ No | ✅ Yes | ✅ Yes | ✅ Yes |
| **Backend** | ✅ Functions | ✅ Yes | ❌ No | ⚠️ Serverless | ❌ No |
| **Custom domain** | ✅ Yes | ✅ Yes | ✅ Yes | ✅ Yes | ✅ Yes |
| **Performance** | ⭐⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ |

---

## ✅ Next Steps After Deployment

1. **Share Live URL** with your team
2. **Monitor Usage** in cloud dashboard
3. **Add Custom Domain** (optional)
4. **Integrate Power Platform** (optional)
5. **Scale to Backend** when ready

---

## 🎓 Resources

- [Azure Static Web Apps Docs](https://docs.microsoft.com/azure/static-web-apps/)
- [Netlify Deploy Docs](https://docs.netlify.com/)
- [Vercel Deploy Guide](https://vercel.com/docs)
- [GitHub Pages Guide](https://pages.github.com/)

---

**Choose your platform above and deploy in minutes!** 🚀
