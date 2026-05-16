const GEMINI_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent";

async function callGemini(apiKey, prompt) {
  const res = await fetch(`${GEMINI_URL}?key=${apiKey}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { temperature: 0.3, maxOutputTokens: 4096 },
    }),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err?.error?.message || `Gemini API error ${res.status}`);
  }
  const data = await res.json();
  return data.candidates?.[0]?.content?.parts?.[0]?.text || "";
}

export async function analyzeTranscript(apiKey, title, transcript) {
  const prompt = `You are an expert meeting analyst. Analyze this meeting transcript and return ONLY a valid JSON object — no markdown, no explanation, no backticks, no trailing commas.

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
  "meetingScore": 82
}

Meeting Title: ${title}

Transcript:
${transcript}`;

  const raw = await callGemini(apiKey, prompt);
  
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

export async function askQuestion(apiKey, title, transcript, analysis, history, question) {
  const historyText = history.map((m) => `${m.role === "user" ? "User" : "Assistant"}: ${m.content}`).join("\n");
  const prompt = `You are a meeting intelligence assistant. You have full context of this meeting.

Meeting: ${title}
Transcript: ${transcript}
Analysis: ${JSON.stringify(analysis)}

${historyText ? `Conversation so far:\n${historyText}\n` : ""}
User: ${question}

Answer concisely and helpfully. Reference specific people, decisions, or timestamps from the transcript when relevant.`;

  return await callGemini(apiKey, prompt);
}
