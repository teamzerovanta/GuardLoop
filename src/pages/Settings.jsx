import React, { useState } from 'react';
import { Settings as SettingsIcon, Cpu, CheckCircle2 } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import StatusBadge from '../components/StatusBadge';

const Settings = () => {
  const [projectTitle, setProjectTitle] = useState('GuardLoop — AI-Based Red Team Agent for MAPTA Vulnerability Assessment');
  const [llmProvider, setLlmProvider] = useState('Local Ollama (qwen2.5-coder)');
  const [retrievalBackend, setRetrievalBackend] = useState('TF-IDF + ChromaDB Hybrid');
  const [backendUrl, setBackendUrl] = useState('http://127.0.0.1:8000/api/v1');
  const [autoTrace, setAutoTrace] = useState(true);
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="page-container">
      <PageHeader
        title="System Settings"
        subtitle="Configure platform preferences, LLM routing, and backend API bindings."
      />

      <form className="two-col-layout" onSubmit={handleSave}>
        <div className="panel-card">
          <div className="panel-header">
            <h3 className="panel-title">General Preferences</h3>
            <SettingsIcon size={17} className="text-cyan" />
          </div>

          {saved && (
            <div className="alert-box alert-success">
              <CheckCircle2 size={15} />
              <span>Settings saved.</span>
            </div>
          )}

          <div className="form-group">
            <label>Platform Title</label>
            <input
              type="text"
              className="form-input"
              value={projectTitle}
              onChange={(e) => setProjectTitle(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Python Backend API Endpoint</label>
            <input
              type="text"
              className="form-input"
              value={backendUrl}
              onChange={(e) => setBackendUrl(e.target.value)}
            />
          </div>

          <label className="checkbox-row">
            <input
              type="checkbox"
              checked={autoTrace}
              onChange={(e) => setAutoTrace(e.target.checked)}
            />
            <span>Display LLM decision rationale in OODA Monitor</span>
          </label>

          <div style={{ marginTop: '1rem' }}>
            <button type="submit" className="btn btn-primary btn-sm">
              Save Preferences
            </button>
          </div>
        </div>

        <div className="panel-card">
          <div className="panel-header">
            <h3 className="panel-title">LLM &amp; RAG Engine</h3>
            <Cpu size={17} className="text-cyan" />
          </div>

          <div className="form-group">
            <label>Reasoning Provider</label>
            <select
              className="form-input"
              value={llmProvider}
              onChange={(e) => setLlmProvider(e.target.value)}
            >
              <option value="Local Ollama (qwen2.5-coder)">Local Ollama (Offline)</option>
              <option value="Groq Inference API">Groq Inference API</option>
              <option value="Rule-Based Planner">Rule-Based Planner</option>
            </select>
          </div>

          <div className="form-group">
            <label>Retrieval Backend</label>
            <select
              className="form-input"
              value={retrievalBackend}
              onChange={(e) => setRetrievalBackend(e.target.value)}
            >
              <option value="TF-IDF + ChromaDB Hybrid">TF-IDF + ChromaDB Hybrid</option>
              <option value="TF-IDF Baseline">TF-IDF Baseline</option>
              <option value="ChromaDB Persistent">ChromaDB Persistent</option>
            </select>
          </div>

          <ul className="check-list">
            <li>
              <span className="check-label">FastAPI Orchestrator</span>
              <StatusBadge label="Planned" variant="warning" />
            </li>
            <li>
              <span className="check-label">Docker Sandbox Worker</span>
              <StatusBadge label="Planned" variant="warning" />
            </li>
            <li>
              <span className="check-label">Frontend Service Layer</span>
              <StatusBadge label="Ready" variant="success" />
            </li>
          </ul>
        </div>
      </form>
    </div>
  );
};

export default Settings;

