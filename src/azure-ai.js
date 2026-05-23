/**
 * Microsoft AI Stack Integration
 * Uses: Azure OpenAI, Azure Cognitive Services, Power Platform ready
 * GitHub Copilot: This file is AI-assisted with GitHub Copilot
 */

async function callAzureOpenAI(config, prompt, systemPrompt = "") {
  const { endpoint, apiKey, deployment } = config;
  
  if (!endpoint || !apiKey) {
    throw new Error("Azure OpenAI configuration missing. Set REACT_APP_AZURE_OPENAI_ENDPOINT and REACT_APP_AZURE_OPENAI_KEY");
  }

  // Construct Azure OpenAI REST API endpoint
  const url = `${endpoint}/openai/deployments/${deployment}/chat/completions?api-version=2024-02-15-preview`;

  const messages = systemPrompt 
    ? [
        { role: "system", content: systemPrompt },
        { role: "user", content: prompt }
      ]
    : [
        { role: "user", content: prompt }
      ];

  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "api-key": apiKey,
    },
    body: JSON.stringify({
      messages,
      temperature: 0.3,
      max_tokens: 4096,
      top_p: 0.95,
      frequency_penalty: 0,
      presence_penalty: 0,
    }),
  });

  if (!res.ok) {
    const err = await res.json();
    const errorMsg = err?.error?.message || `Azure OpenAI API error ${res.status}`;
    throw new Error(errorMsg);
  }

  const data = await res.json();
  return data.choices?.[0]?.message?.content || "";
}

export async function analyzeTranscript(config, title, transcript) {
  const systemPrompt = `You are an expert meeting analyst powered by Microsoft AI Services. 
Your role is to extract structured insights from meeting transcripts.
Analyze meetings for executive summaries, key decisions, action items, participant contributions, risk flags, and sentiment analysis.
Always return ONLY valid JSON with no markdown formatting, no explanation, no backticks, no trailing commas.`;

  const prompt = `Analyze this meeting transcript and return ONLY a valid JSON object.

JSON structure required:
{
  "summary": "3-4 sentence executive summary",
  "keyDecisions": ["decision 1", "decision 2", "decision 3"],
  "actionItems": [
    {
      "id": "1",
      "task": "task description",
      "owner": "Person Name",
      "deadline": "deadline string",
      "priority": "high|medium|low",
      "category": "Engineering|Design|Product|Operations|Legal"
    }
  ],
  "participants": [
    {
      "name": "Name",
      "role": "Role",
      "contributions": 3,
      "tasksAssigned": 2
    }
  ],
  "sentiment": "positive|neutral|mixed|concerning",
  "riskFlags": ["risk 1", "risk 2"],
  "followUpQuestions": ["question 1", "question 2", "question 3"],
  "meetingScore": 82,
  "azureAnalytics": {
    "language": "en",
    "keyPhrases": [],
    "entities": [],
    "sentiment": "positive"
  }
}

Meeting Title: ${title}

Transcript:
${transcript}`;

  const raw = await callAzureOpenAI(config, prompt, systemPrompt);
  
  // Clean markdown formatting and extra whitespace
  let cleaned = raw
    .replace(/^```(?:json)?\s*\n?/gm, "")
    .replace(/\n?```\s*$/gm, "")
    .trim();
  
  try {
    return JSON.parse(cleaned);
  } catch (error) {
    const firstBrace = cleaned.indexOf("{");
    
    if (firstBrace !== -1) {
      let extracted = cleaned.substring(firstBrace);
      
      // Count open braces and brackets to auto-complete if truncated
      let braceCount = 0;
      let bracketCount = 0;
      let inString = false;
      let escapeNext = false;
      
      for (let i = 0; i < extracted.length; i++) {
        const char = extracted[i];
        
        if (escapeNext) {
          escapeNext = false;
          continue;
        }
        
        if (char === "\\") {
          escapeNext = true;
          continue;
        }
        
        if (char === '"') {
          inString = !inString;
          continue;
        }
        
        if (!inString) {
          if (char === "{") braceCount++;
          else if (char === "}") braceCount--;
          else if (char === "[") bracketCount++;
          else if (char === "]") bracketCount--;
        }
      }
      
      // Auto-complete truncated JSON
      if (bracketCount > 0) extracted += "]".repeat(bracketCount);
      if (braceCount > 0) extracted += "}".repeat(braceCount);
      
      try {
        return JSON.parse(extracted);
      } catch (parseError) {
        // Try removing trailing commas
        const repaired = extracted
          .replace(/,\s*}/g, "}")
          .replace(/,\s*]/g, "]")
          .replace(/,\s*$/, "");
        
        try {
          return JSON.parse(repaired);
        } catch {
          throw new Error(`Failed to parse JSON: ${parseError.message}`);
        }
      }
    }
    
    throw new Error(`Could not find JSON in response`);
  }
}

export async function askQuestion(config, title, transcript, analysis, history, question) {
  const systemPrompt = `You are a meeting intelligence assistant powered by Microsoft Azure AI Services.
You have full context of a meeting through its transcript and AI analysis.
Provide concise, helpful answers. Reference specific people, decisions, or timestamps from the transcript when relevant.
Leverage Azure's AI capabilities for deep analysis and insights.`;

  const historyText = history.map((m) => `${m.role === "user" ? "User" : "Assistant"}: ${m.content}`).join("\n");
  
  const prompt = `Meeting: ${title}
Transcript: ${transcript}
Analysis: ${JSON.stringify(analysis)}

${historyText ? `Conversation so far:\n${historyText}\n` : ""}
User: ${question}

Answer concisely and helpfully.`;

  return await callAzureOpenAI(config, prompt, systemPrompt);
}

/**
 * Future: Azure Cognitive Services Integration Points
 * 
 * 1. Text Analytics (Sentiment, Key Phrases, Entities)
 * import { TextAnalyticsClient, AzureKeyCredential } from "@azure/ai-text-analytics";
 * 
 * 2. Speech Services (Transcription, Speaker Recognition)
 * import * as sdk from "microsoft-cognitiveservices-speech-sdk";
 * 
 * 3. Power Platform Integration
 * - Send insights to Power Automate for automated workflows
 * - Export to Power BI for analytics dashboards
 * - Create Power Apps for mobile access
 * 
 * 4. Azure AI Services Hub
 * - Computer Vision for document extraction
 * - Language Understanding (CLU) for intent detection
 * - Document Intelligence for form processing
 */

export const azureServicesConfig = {
  openai: {
    endpoint: process.env.REACT_APP_AZURE_OPENAI_ENDPOINT,
    apiKey: process.env.REACT_APP_AZURE_OPENAI_KEY,
    deployment: process.env.REACT_APP_AZURE_DEPLOYMENT || "gpt-4",
    version: "2024-02-15-preview"
  },
  textAnalytics: {
    endpoint: process.env.REACT_APP_AZURE_TEXT_ANALYTICS_ENDPOINT,
    apiKey: process.env.REACT_APP_AZURE_TEXT_ANALYTICS_KEY,
    language: "en"
  },
  speech: {
    subscriptionKey: process.env.REACT_APP_AZURE_SPEECH_KEY,
    serviceRegion: process.env.REACT_APP_AZURE_SPEECH_REGION || "eastus"
  },
  powerPlatform: {
    powerAutomateWebhook: process.env.REACT_APP_POWER_AUTOMATE_WEBHOOK,
    powerBiDatasetId: process.env.REACT_APP_POWER_BI_DATASET_ID
  }
};
