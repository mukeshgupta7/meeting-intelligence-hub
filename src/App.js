import { useState, useRef, useEffect } from "react";
import { analyzeTranscript, askQuestion } from "./azure-ai";
import { SAMPLE_TRANSCRIPT, PERSONAS } from "./data";
import "./App.css";

const AZURE_ENDPOINT = process.env.REACT_APP_AZURE_OPENAI_ENDPOINT;
const AZURE_API_KEY = process.env.REACT_APP_AZURE_OPENAI_KEY;
const AZURE_DEPLOYMENT = process.env.REACT_APP_AZURE_DEPLOYMENT || "gpt-4";

function Avatar({ name, size = 36 }) {
  const p = PERSONAS.find((x) => x.name === name) || {
    color: "#6B7280", bg: "#F3F4F6", initials: name?.[0] || "?",
  };
  return (
    <div className="avatar" style={{
      width: size, height: size, background: p.bg, color: p.color,
      fontSize: size * 0.36, border: `2px solid ${p.color}33`,
    }}>
      {p.initials}
    </div>
  );
}

function Badge({ level }) {
  const map = {
    high: { bg: "#FEF2F2", color: "#DC2626" },
    medium: { bg: "#FFFBEB", color: "#D97706" },
    low: { bg: "#F0FDF4", color: "#16A34A" },
  };
  const s = map[level] || map.low;
  return (
    <span className="badge" style={{ background: s.bg, color: s.color }}>
      {level}
    </span>
  );
}

function ScoreRing({ score }) {
  const r = 28, c = 2 * Math.PI * r;
  const filled = (score / 100) * c;
  const color = score >= 75 ? "#16A34A" : score >= 50 ? "#D97706" : "#DC2626";
  return (
    <svg width="72" height="72" viewBox="0 0 72 72">
      <circle cx="36" cy="36" r={r} fill="none" stroke="#E5E7EB" strokeWidth="6" />
      <circle cx="36" cy="36" r={r} fill="none" stroke={color} strokeWidth="6"
        strokeDasharray={`${filled} ${c}`} strokeLinecap="round"
        transform="rotate(-90 36 36)" style={{ transition: "stroke-dasharray 1s ease" }} />
      <text x="36" y="41" textAnchor="middle" fontSize="16" fontWeight="800" fill={color}>{score}</text>
    </svg>
  );
}

export default function App() {
  const [screen, setScreen] = useState("home"); // home | loading | results
  const [transcript, setTranscript] = useState("");
  const [useSample, setUseSample] = useState(false);
  const [meetingTitle, setMeetingTitle] = useState("");
  const [results, setResults] = useState(null);
  const [activeTab, setActiveTab] = useState("summary");
  const [error, setError] = useState("");
  const [loadingMsg, setLoadingMsg] = useState(0);
  const [chatInput, setChatInput] = useState("");
  const [chatHistory, setChatHistory] = useState([]);
  const [chatLoading, setChatLoading] = useState(false);
  const chatEndRef = useRef(null);

  const LOADING_MSGS = [
    "🔍 Parsing transcript…",
    "🧠 Identifying speakers and roles…",
    "✅ Extracting action items…",
    "⚠️  Flagging risks…",
    "📋 Building executive summary…",
  ];

  useEffect(() => {
    if (screen !== "loading") return;
    const iv = setInterval(() => setLoadingMsg((m) => (m + 1) % LOADING_MSGS.length), 1800);
    return () => clearInterval(iv);
  }, [screen]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory]);

  const loadSample = () => {
    setUseSample(true);
    setTranscript(SAMPLE_TRANSCRIPT);
    setMeetingTitle("Q3 Product Roadmap Sync");
  };

  const analyze = async () => {
    if (!AZURE_ENDPOINT || !AZURE_API_KEY) { setError("Azure OpenAI not configured. Please set REACT_APP_AZURE_OPENAI_ENDPOINT and REACT_APP_AZURE_OPENAI_KEY."); return; }
    const text = useSample ? SAMPLE_TRANSCRIPT : transcript;
    if (!text.trim()) { setError("Please paste a transcript or use the sample."); return; }
    setError("");
    setScreen("loading");
    try {
      const data = await analyzeTranscript({ endpoint: AZURE_ENDPOINT, apiKey: AZURE_API_KEY, deployment: AZURE_DEPLOYMENT }, meetingTitle || "Team Meeting", text);
      setResults(data);
      setScreen("results");
      setActiveTab("summary");
      setChatHistory([]);
    } catch (e) {
      setError(e.message || "Analysis failed. Check your API key and try again.");
      setScreen("home");
    }
  };

  const sendChat = async () => {
    if (!chatInput.trim() || chatLoading) return;
    const msg = chatInput.trim();
    setChatInput("");
    setChatHistory((h) => [...h, { role: "user", content: msg }]);
    setChatLoading(true);
    const text = useSample ? SAMPLE_TRANSCRIPT : transcript;
    try {
      const reply = await askQuestion({ endpoint: AZURE_ENDPOINT, apiKey: AZURE_API_KEY, deployment: AZURE_DEPLOYMENT }, meetingTitle, text, results, chatHistory, msg);
      setChatHistory((h) => [...h, { role: "assistant", content: reply }]);
    } catch {
      setChatHistory((h) => [...h, { role: "assistant", content: "Sorry, couldn't process that. Please try again." }]);
    }
    setChatLoading(false);
  };

  const TABS = [
    { id: "summary", label: "📋 Summary" },
    { id: "actions", label: "✅ Actions" },
    { id: "participants", label: "👥 Team" },
    { id: "risks", label: "⚠️ Risks" },
    { id: "chat", label: "💬 Ask AI" },
  ];

  if (screen === "loading") return (
    <div className="loader-screen">
      <div className="loader-card">
        <div className="loader-brain">🧠</div>
        <h2>Analyzing your meeting</h2>
        <p className="loader-msg">{LOADING_MSGS[loadingMsg]}</p>
        <div className="spinner" />
        <div className="loader-tags">
          {["AI Extraction", "NLP Pipeline", "Action Mapping", "Risk Analysis"].map((t) => (
            <span key={t} className="loader-tag">{t}</span>
          ))}
        </div>
      </div>
    </div>
  );

  if (screen === "results" && results) {
    const sentColor = { positive: "#16A34A", neutral: "#6B7280", mixed: "#D97706", concerning: "#DC2626" };
    return (
      <div className="app">
        <header className="results-header">
          <div className="results-header-left">
            <h1 className="results-title">{meetingTitle || "Team Meeting"}</h1>
            <div className="results-meta">
              <span>{results.participants?.length} participants</span>
              <span className="dot">·</span>
              <span>{results.actionItems?.length} action items</span>
              <span className="dot">·</span>
              <span style={{ color: sentColor[results.sentiment] || "#6B7280", fontWeight: 600 }}>
                {results.sentiment} sentiment
              </span>
            </div>
          </div>
          <div className="results-header-right">
            <div className="score-wrap">
              <ScoreRing score={results.meetingScore || 70} />
              <span className="score-label">score</span>
            </div>
            <button className="btn-ghost" onClick={() => { setScreen("home"); setResults(null); setUseSample(false); setTranscript(""); }}>
              + New Meeting
            </button>
          </div>
        </header>

        <nav className="tabs">
          {TABS.map((t) => (
            <button key={t.id} className={`tab ${activeTab === t.id ? "tab-active" : ""}`}
              onClick={() => setActiveTab(t.id)}>{t.label}</button>
          ))}
        </nav>

        <main className="results-body">
          {activeTab === "summary" && (
            <div className="tab-content">
              <div className="card">
                <h3 className="card-title">Executive Summary</h3>
                <p className="body-text">{results.summary}</p>
              </div>
              <div>
                <h3 className="section-title">Key Decisions</h3>
                {results.keyDecisions?.map((d, i) => (
                  <div key={i} className="decision-row">
                    <div className="decision-num">{i + 1}</div>
                    <p className="body-text">{d}</p>
                  </div>
                ))}
              </div>
              <div>
                <h3 className="section-title">Follow-up Questions</h3>
                {results.followUpQuestions?.map((q, i) => (
                  <div key={i} className="followup-card">💭 {q}</div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "actions" && (
            <div className="tab-content">
              {results.actionItems?.map((item) => (
                <div key={item.id} className="action-card">
                  <Avatar name={item.owner} size={40} />
                  <div className="action-body">
                    <div className="action-top">
                      <span className="action-task">{item.task}</span>
                      <Badge level={item.priority} />
                    </div>
                    <div className="action-meta">
                      <span>👤 {item.owner}</span>
                      <span>📅 {item.deadline}</span>
                      <span className="cat-tag">{item.category}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "participants" && (
            <div className="participant-grid">
              {results.participants?.map((p) => (
                <div key={p.name} className="participant-card">
                  <div className="participant-header">
                    <Avatar name={p.name} size={44} />
                    <div>
                      <p className="p-name">{p.name}</p>
                      <p className="p-role">{p.role}</p>
                    </div>
                  </div>
                  <div className="p-stats">
                    <div className="p-stat">
                      <span className="stat-num" style={{ color: "#7C3AED" }}>{p.contributions}</span>
                      <span className="stat-lbl">contributions</span>
                    </div>
                    <div className="p-stat">
                      <span className="stat-num" style={{ color: "#0369A1" }}>{p.tasksAssigned}</span>
                      <span className="stat-lbl">tasks</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "risks" && (
            <div className="tab-content">
              {(!results.riskFlags || results.riskFlags.length === 0) ? (
                <div className="empty-state">✅<p>No risks identified in this meeting.</p></div>
              ) : results.riskFlags.map((r, i) => (
                <div key={i} className="risk-card">⚠️ <span>{r}</span></div>
              ))}
            </div>
          )}

          {activeTab === "chat" && (
            <div className="chat-wrap">
              <div className="chat-messages">
                {chatHistory.length === 0 && (
                  <div className="chat-empty">
                    <div style={{ fontSize: 36 }}>💬</div>
                    <p>Ask anything about this meeting</p>
                    <div className="chat-suggestions">
                      {["Who owns the Figma designs?", "What are the top risks?", "Summarize Sarah's action items"].map((q) => (
                        <button key={q} className="chat-suggestion" onClick={() => setChatInput(q)}>{q}</button>
                      ))}
                    </div>
                  </div>
                )}
                {chatHistory.map((m, i) => (
                  <div key={i} className={`chat-bubble-wrap ${m.role === "user" ? "user" : "ai"}`}>
                    {m.role === "assistant" && <div className="ai-dot">🧠</div>}
                    <div className={`chat-bubble ${m.role}`}>{m.content}</div>
                  </div>
                ))}
                {chatLoading && (
                  <div className="chat-bubble-wrap ai">
                    <div className="ai-dot">🧠</div>
                    <div className="chat-bubble ai thinking">Thinking…</div>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>
              <div className="chat-input-row">
                <input value={chatInput} onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && sendChat()}
                  placeholder="Ask about this meeting…" className="chat-input" />
                <button onClick={sendChat} disabled={chatLoading || !chatInput.trim()} className="btn-send">
                  Send ↗
                </button>
              </div>
            </div>
          )}
        </main>
      </div>
    );
  }

  return (
    <div className="app home">
      <div className="home-hero">
        <div className="hero-badge">AI at Work · Hackathon 2025</div>
        <h1 className="hero-title">Meeting Intelligence<br /><span className="hero-accent">Hub</span></h1>
        <p className="hero-sub">
          Drop any meeting transcript. Get instant AI-powered summaries, action items,
          risk flags, and a live Q&A assistant — in seconds.
        </p>
        <div className="feature-pills">
          {["📋 Executive Summary", "✅ Auto Action Items", "👥 Speaker Analysis", "⚠️ Risk Detection", "💬 AI Q&A"].map((f) => (
            <span key={f} className="pill">{f}</span>
          ))}
        </div>
      </div>

      <div className="home-form">
        {/* Meeting Title */}
        <div className="field">
          <label className="label">Meeting Title</label>
          <input value={meetingTitle} onChange={(e) => setMeetingTitle(e.target.value)}
            placeholder="e.g. Q3 Planning Sync" className="input" />
        </div>

        {/* Transcript */}
        <div className="field">
          <div className="label-row">
            <label className="label">Meeting Transcript</label>
            <button className="sample-btn" onClick={loadSample}>Use sample →</button>
          </div>
          <textarea value={transcript}
            onChange={(e) => { setTranscript(e.target.value); setUseSample(false); }}
            placeholder={`Paste transcript here…\n\nFormat:\n[09:02] Sarah (PM): Let's discuss the Q3 roadmap.`}
            className="textarea" />
          {useSample && <p className="success-hint">✓ Sample loaded — 4 participants, Q3 planning meeting</p>}
        </div>

        {error && <p className="error">{error}</p>}

        <button onClick={analyze} className="btn-primary"
          disabled={!transcript.trim() && !useSample}>
          🚀 Analyze Meeting
        </button>

        <p className="footer-note">
          Powered by Google Gemini 1.5 Flash · Free forever · No data stored on servers
        </p>
      </div>
    </div>
  );
}
