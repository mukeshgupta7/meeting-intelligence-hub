# 🚀 Power Platform Integration Guide

This guide shows how to integrate the Meeting Intelligence Hub with Microsoft Power Platform to automate workflows, create dashboards, and extend functionality.

---

## Overview

**Power Platform** consists of:
- **Power Automate**: Workflow automation (ex: send summaries to Teams)
- **Power BI**: Analytics & dashboards (ex: track meeting metrics)
- **Power Apps**: Low-code business apps (ex: mobile meeting app)
- **Power Virtual Agents**: Chatbots (ex: meeting Q&A bot)

This project can integrate with all four.

---

## Part 1: Power Automate (Workflows)

### 1.1 Create a Cloud Flow

1. Go to [Power Automate](https://make.powerautomate.com)
2. Click **"Create"** → **"Cloud flow"** → **"Instant cloud flow"**
3. Choose **"HTTP request"** trigger
4. Click **"Create"**

### 1.2 Configure the HTTP Trigger

In the **"When an HTTP request is received"** card:

```json
{
  "type": "object",
  "properties": {
    "title": {
      "type": "string"
    },
    "summary": {
      "type": "string"
    },
    "actionItems": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "task": { "type": "string" },
          "owner": { "type": "string" },
          "priority": { "type": "string" }
        }
      }
    },
    "sentiment": {
      "type": "string"
    },
    "riskFlags": {
      "type": "array"
    }
  }
}
```

Click **"Save"** — this generates a **webhook URL**.

### 1.3 Add Workflow Actions

After HTTP trigger, add actions:

**Option A: Send to Teams Channel**
- Add action: **"Post a message (V3)"** 
- Channel: Select your channel
- Message format:
```
**Meeting:** @{triggerBody()?['title']}
**Sentiment:** @{triggerBody()?['sentiment']}
**Summary:** @{triggerBody()?['summary']}

**Action Items:**
@{triggerBody()?['actionItems']}

**Risks:** @{triggerBody()?['riskFlags']}
```

**Option B: Create Tasks in To Do**
- Add action: **"Create a task (V3)"**
- Title: `@{item()?['task']}`
- Assign to: `@{item()?['owner']}`
- Repeat for each action item

**Option C: Send Email Notification**
- Add action: **"Send an email (V2)"**
- Recipient: Meeting owner's email
- Subject: `New Meeting: @{triggerBody()?['title']}`

### 1.4 Get the Webhook URL

After saving the flow, click **"When an HTTP request is received"** to expand it.
Copy the **URL** from the HTTP trigger.

### 1.5 Add to Your Project

Save the webhook URL in `.env.local`:

```env
REACT_APP_POWER_AUTOMATE_WEBHOOK=https://prod-xxx.logic.azure.com/workflows/yyy/triggers/zzz/run
```

The project will automatically POST analysis results when analysis completes.

---

## Part 2: Power BI (Analytics Dashboard)

### 2.1 Create Power BI Workspace

1. Go to [Power BI](https://app.powerbi.com)
2. Click **"Workspaces"** → **"Create a workspace"**
3. Name it: `Meeting Intelligence Hub`
4. Click **"Save"**

### 2.2 Create a Dataset (Streaming)

1. In your workspace, click **"+ New"** → **"Streaming dataset"**
2. Choose **"API"** source
3. Configure columns:
   ```
   | Field          | Type      |
   |----------------|-----------|
   | meetingId      | Text      |
   | title          | Text      |
   | date           | DateTime  |
   | summary        | Text      |
   | sentiment      | Text      |
   | score          | Number    |
   | participants   | Number    |
   | actionItems    | Number    |
   | risks          | Number    |
   ```

4. Click **"Save"** and **"Next"**
5. Copy the **Push URL** (you'll need this)

### 2.3 Create Dashboard

1. Click **"+ New"** → **"Dashboard"**
2. Name it: `Meeting Analytics`
3. Click **"Create"**

### 2.4 Add Visualizations

From your streaming dataset, add:
- **Gauge**: Meeting score (0-100)
- **Column Chart**: Sentiment distribution (positive/neutral/mixed/concerning)
- **Card**: Average action items per meeting
- **Table**: Recent meetings with scores
- **Line Chart**: Score trends over time

### 2.5 Publish Results to Power BI

In `.env.local`, add your Power BI dataset ID:

```env
REACT_APP_POWER_BI_DATASET_ID=your-dataset-id-here
```

The app will push meeting data to Power BI when analysis completes.

**API Call (in azure-ai.js):**
```javascript
async function pushToPowerBI(config, analysis) {
  const datasetId = config.powerBi?.datasetId;
  if (!datasetId) return; // Skip if not configured

  const rows = [{
    meetingId: Date.now().toString(),
    title: analysis.title,
    date: new Date().toISOString(),
    summary: analysis.summary,
    sentiment: analysis.sentiment,
    score: analysis.meetingScore,
    participants: analysis.participants?.length || 0,
    actionItems: analysis.actionItems?.length || 0,
    risks: analysis.riskFlags?.length || 0
  }];

  // POST to Power BI REST API
  await fetch(
    `https://api.powerbi.com/v1.0/myorg/datasets/${datasetId}/rows?$format=json`,
    {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${bearerToken}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ rows })
    }
  );
}
```

---

## Part 3: Power Apps (Mobile/Desktop App)

### 3.1 Create a Canvas App

1. Go to [Power Apps](https://make.powerapps.com)
2. Click **"+ Create"** → **"Canvas app"** → **"Blank app"**
3. Choose **"Tablet"** layout
4. Click **"Create"**

### 3.2 Add Data Source

1. On the left, click **"Data"**
2. Click **"Add data"** → **"Web services"** → **"Custom connector**
3. Or connect to your Azure Function/API

### 3.3 Build UI

Add controls:
- **Text input** for transcript
- **Button** to analyze (calls your API)
- **Gallery** to display results
- **Forms** for action items

Example formula on button:
```powerapps
Set(analysisResult, 
  JSON(
    "https://your-api.azurewebsites.net/analyze",
    {
      transcript: TranscriptInput.Value,
      title: TitleInput.Value
    }
  )
)
```

### 3.4 Publish

1. Click **"File"** → **"Publish"**
2. Share with your team
3. Access from phones, tablets, or web

---

## Part 4: Advanced Automation Examples

### Example 1: Auto-create Jira Tickets for Action Items

In Power Automate:
1. Add trigger: HTTP request (from our app)
2. For each action item:
   - Add action: **"Create issue"** (Jira connector)
   - Summary: `@{item()?['task']}`
   - Assignee: `@{item()?['owner']}`
   - Priority: `@{item()?['priority']}`

### Example 2: Weekly Summary Email

In Power Automate:
1. Trigger: **"Recurrence"** (every Monday 9 AM)
2. Action: **"Get rows"** from Power BI dataset
3. Filter last 7 days
4. Action: **"Send email"** with summary table

### Example 3: Slack Notifications

In Power Automate:
1. From HTTP trigger
2. Add action: **"Post message"** (Slack)
3. Format: Meeting title + sentiment + top 3 action items

### Example 4: SharePoint Integration

In Power Automate:
1. From HTTP trigger
2. Add action: **"Create item"** (SharePoint list)
3. Create columns: Title, Summary, Participants, ActionItems
4. All meetings logged in SharePoint library

---

## Troubleshooting

### "Can't connect to Power Automate"
1. Check webhook URL is in `.env.local`
2. Verify URL is still active (Power Automate flow might be disabled)
3. Check CORS is configured if different domain

### "Data not appearing in Power BI"
1. Check dataset ID is correct in `.env.local`
2. Ensure Power BI dataset is in "Streaming" mode
3. Verify authentication token is valid

### "Power Apps form not loading"
1. Check data source is connected
2. Verify app has permissions to call your API
3. Test API endpoint directly in browser

---

## 📚 Resources

- [Power Automate Docs](https://docs.microsoft.com/power-automate/)
- [Power BI Docs](https://docs.microsoft.com/power-bi/)
- [Power Apps Docs](https://docs.microsoft.com/power-apps/)
- [Power Platform Connectors](https://docs.microsoft.com/connectors/)
