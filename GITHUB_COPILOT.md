# 🤖 GitHub Copilot Integration Guide

This project is built with **GitHub Copilot** for AI-assisted development. Learn how to use Copilot most effectively with the Microsoft AI Stack.

---

## Setup GitHub Copilot

### 1. Install in VS Code

1. Go to VS Code Extensions (Ctrl+Shift+X)
2. Search: **"GitHub Copilot"**
3. Click **"Install"** on the official extension by GitHub

### 2. Authorize Your Account

1. GitHub Copilot will prompt you to sign in
2. Authorize your GitHub account
3. You're ready to use it!

**Pricing:**
- Free for verified students and teachers
- $10/month for individuals
- $19/month per user for businesses

---

## Using Copilot with This Project

### Code Completion

Start typing and Copilot suggests completions:

```javascript
// Start typing:
async function analyzeTranscript

// Copilot suggests the full implementation
async function analyzeTranscript(config, title, transcript) {
  const systemPrompt = `You are an expert meeting analyst...`;
  const prompt = `Analyze this meeting transcript...`;
  // ... etc
}
```

### Comments for Code Generation

Write a comment describing what you want, and Copilot generates the code:

```javascript
// Extract sentiment from the meeting analysis using Azure Text Analytics
async function extractSentiment(transcript) {
  const textAnalyticsClient = new TextAnalyticsClient(
    process.env.REACT_APP_AZURE_TEXT_ANALYTICS_ENDPOINT,
    new AzureKeyCredential(process.env.REACT_APP_AZURE_TEXT_ANALYTICS_KEY)
  );
  
  const [result] = await textAnalyticsClient.analyzeSentiment([transcript], "en");
  return result.sentiment;
}
```

### Ask Questions (Copilot Chat)

Press `Ctrl+I` to open Copilot Chat inline, or use the Chat View:

```
You: How do I integrate Azure Speech Services for audio transcription?

Copilot: 
import * as sdk from "microsoft-cognitiveservices-speech-sdk";

const speechConfig = sdk.SpeechConfig.fromSubscription(
  process.env.REACT_APP_AZURE_SPEECH_KEY,
  process.env.REACT_APP_AZURE_SPEECH_REGION
);

const audioConfig = sdk.AudioConfig.fromDefaultMicrophoneInput();
const recognizer = new sdk.SpeechRecognizer(speechConfig, audioConfig);
recognizer.recognizeOnceAsync(result => {
  console.log(result.text);
});
```

---

## Copilot for Azure Integration

### Generate Azure Service Calls

Ask Copilot to generate Azure SDK calls:

```
You: Generate code to call Azure Text Analytics for key phrase extraction

Copilot generates:
import { TextAnalyticsClient, AzureKeyCredential } from "@azure/ai-text-analytics";

async function extractKeyPhrases(text) {
  const client = new TextAnalyticsClient(
    process.env.REACT_APP_AZURE_TEXT_ANALYTICS_ENDPOINT,
    new AzureKeyCredential(process.env.REACT_APP_AZURE_TEXT_ANALYTICS_KEY)
  );

  const [result] = await client.extractKeyPhrases([text], "en");
  return result.keyPhrases;
}
```

### Error Handling

Copilot helps add robust error handling:

```
You: Add error handling to the Azure API call

Copilot enhances the function with:
try {
  const result = await client.extractKeyPhrases([text], "en");
  return result.keyPhrases;
} catch (error) {
  if (error.code === "ServiceBusy") {
    throw new Error("Azure service is busy, retry in a moment");
  } else if (error.code === "InvalidParameter") {
    throw new Error("Invalid text input");
  } else {
    throw new Error(`Azure API error: ${error.message}`);
  }
}
```

---

## Copilot for Power Platform Integration

### Generate Power Automate Payloads

```
You: Generate a payload structure for sending meeting analysis to Power Automate

Copilot:
{
  "meetingTitle": "Q3 Roadmap Sync",
  "summary": "Team discussed Q3 priorities...",
  "actionItems": [
    {
      "task": "Fix authentication service",
      "owner": "Alex",
      "priority": "high",
      "deadline": "2024-01-20"
    }
  ],
  "sentiment": "positive",
  "riskFlags": ["API latency concerns"],
  "meetingScore": 82,
  "timestamp": "2024-01-15T10:30:00Z"
}
```

### Generate Power BI Push Code

```
You: Show me how to push meeting metrics to a Power BI dataset

Copilot generates the complete function with retry logic and error handling
```

---

## Tips for Better Copilot Results

### 1. Be Specific in Comments
❌ Bad:
```javascript
// Process the data
```

✅ Good:
```javascript
// Extract action items from transcript with owner names and deadlines,
// validate priority levels (high/medium/low), and return array sorted by priority
```

### 2. Show the Data Structure
```javascript
// Transform raw Gemini output:
// { candidates: [{ content: { parts: [{ text: "..." }] } }] }
// Into: { summary, actionItems, participants, risks, sentiment, score }

async function parseGeminiResponse(rawResponse) {
  // Copilot now understands the transformation needed
}
```

### 3. Ask for Refactoring
```
You: Refactor this function to use async/await instead of promises

Copilot rewrites the function
```

### 4. Request Tests
```
You: Write unit tests for the analyzeTranscript function

Copilot generates Jest tests
```

---

## Copilot Labs Features (Beta)

Open Copilot Chat and try these commands:

- `/explain` — Explain selected code
- `/fix` — Fix errors in code
- `/tests` — Generate tests
- `/doc` — Generate documentation

Example:
```
You: /explain this Azure OpenAI API call

Copilot explains:
This code makes a POST request to Azure OpenAI's chat completions endpoint.
It sends a system prompt and user prompt, sets temperature to 0.3 for more
deterministic responses, and extracts the first choice's message content.
```

---

## Keyboard Shortcuts

| Action | Shortcut |
|--------|----------|
| Inline code completion | Tab (to accept) / Escape (to reject) |
| Open Copilot Chat | Ctrl+I |
| Quick Chat | Ctrl+Shift+I |
| Show Copilot suggestions in editor | Alt+\ |

---

## Best Practices

1. **Review Copilot Suggestions** — Always check the generated code
2. **Test Thoroughly** — Copilot is helpful but not perfect
3. **Use with Azure Docs** — Combine Copilot with official Azure docs
4. **Iterative Refinement** — Ask Copilot to improve suggestions
5. **Comment-Driven Development** — Comments guide Copilot better

---

## Copilot for Documentation

Ask Copilot to generate docs:

```
You: Generate a README section for Azure OpenAI configuration

Copilot generates complete, formatted documentation
```

---

## Advanced: Train Copilot on Your Codebase

1. Copilot learns from your project's code patterns
2. The more consistent your code, the better suggestions
3. Use `.github/copilot-instructions.md` to guide Copilot behavior:

Create `.github/copilot-instructions.md`:
```markdown
# Copilot Instructions for Meeting Intelligence Hub

## Project Context
- React SPA using Azure OpenAI
- All AI calls use azure-ai.js service layer
- Environment variables prefixed with REACT_APP_

## Coding Standards
- Use async/await, not promises
- Always include error handling
- Add JSDoc comments for public functions
- Use TypeScript for new files if possible

## When suggesting Azure APIs
- Prefer REST API over SDK for browser code
- Always use try/catch
- Validate config before API calls
```

---

## Troubleshooting Copilot

### "Copilot not showing suggestions"
1. Make sure extension is installed and enabled
2. Try restarting VS Code
3. Check GitHub.com status

### "Suggestions are wrong"
1. Add more context in comments
2. Show Copilot the data structure
3. Ask Copilot to `/explain` similar code first

### "I'm running out of requests"
1. You get 40 suggestions/month on free tier
2. 10,000+ on paid tier ($10/month)
3. Upgrade if needed

---

## Resources

- [GitHub Copilot Docs](https://docs.github.com/copilot)
- [Copilot Tips & Tricks](https://github.blog/2023-06-20-how-to-write-better-prompts-for-github-copilot/)
- [VS Code Copilot Setup](https://code.visualstudio.com/docs/copilot/overview)
