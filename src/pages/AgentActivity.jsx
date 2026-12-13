import React, { useState, useEffect } from 'react';
import {
  Eye,
  Compass,
  BrainCircuit,
  Terminal,
  ShieldCheck,
  BookOpen,
  Play,
  Pause,
  RotateCcw,
  CheckCircle2,
  ArrowRight,
  Activity,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import StatusBadge from '../components/StatusBadge';
import { oodaCyclesData } from '../data/mockData';
import { useAppContext } from '../context/AppContext';

const phaseMeta = {
  Observe: { icon: Eye, color: '#38bdf8', step: 1, metric: '2 Ports Enumerated' },
  Orient: { icon: Compass, color: '#a78bfa', step: 2, metric: '4 Routes Mapped' },
  Decide: { icon: BrainCircuit, color: '#f59e0b', step: 3, metric: '0.96 Confidence' },
  Act: { icon: Terminal, color: '#10b981', step: 4, metric: 'FND-001 Logged' },
};

const AgentActivity = () => {
  const { killSwitchEngaged, executionMode } = useAppContext();
  const [selectedCycleIndex, setSelectedCycleIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);

  useEffect(() => {
    if (!isAutoPlaying || killSwitchEngaged) return;
    const timer = setInterval(() => {
      setSelectedCycleIndex((prev) => (prev + 1) % oodaCyclesData.length);
    }, 2600);
    return () => clearInterval(timer);
  }, [isAutoPlaying, killSwitchEngaged]);

  const currentStep = oodaCyclesData[selectedCycleIndex];
  const activeMeta = phaseMeta[currentStep.phase] || phaseMeta.Observe;
  const progressPercent = ((selectedCycleIndex + 1) / oodaCyclesData.length) * 100;

  return (
    <div className="page-container">
      <PageHeader
        title="OODA Agent Monitor"
        subtitle="Interactive Observe-Orient-Decide-Act planning loop, RAG vector similarity, and execution telemetry."
        statusLabel={killSwitchEngaged ? 'Agent Halted' : isAutoPlaying ? 'Auto-Cycling' : 'Loop Ready'}
        statusVariant={killSwitchEngaged ? 'danger' : 'success'}
        actions={
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => {
                setIsAutoPlaying(false);
                setSelectedCycleIndex(0);
              }}
            >
              <RotateCcw size={14} /> Reset
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              disabled={killSwitchEngaged}
              onClick={() => setIsAutoPlaying((prev) => !prev)}
            >
              {isAutoPlaying ? <Pause size={14} /> : <Play size={14} />}
              {isAutoPlaying ? 'Pause Loop' : 'Auto-Run Loop'}
            </button>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              disabled={killSwitchEngaged}
              onClick={() => {
                setIsAutoPlaying(false);
                setSelectedCycleIndex((prev) => (prev + 1) % oodaCyclesData.length);
              }}
            >
              <ArrowRight size={14} /> Next Phase
            </button>
          </div>
        }
      />

      {/* Visual OODA Progress Bar */}
      <div className="panel-card" style={{ padding: '0.85rem 1.15rem' }}>
        <div className="ooda-progress-header">
          <span className="mono-val">
            <Activity size={13} style={{ verticalAlign: 'middle', marginRight: '6px' }} />
            ACTIVE STAGE: <strong>{currentStep.phase.toUpperCase()}</strong> ({selectedCycleIndex + 1} / {oodaCyclesData.length})
          </span>
          <span className="mono-val text-cyan">{Math.round(progressPercent)}% Loop Complete</span>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${progressPercent}%` }} />
        </div>
      </div>

      {/* Visual 4-Stage OODA Pipeline Cards */}
      <div className="ooda-pipeline">
        {oodaCyclesData.map((item, index) => {
          const meta = phaseMeta[item.phase] || phaseMeta.Observe;
          const Icon = meta.icon;
          const isActive = index === selectedCycleIndex;
          const isCompleted = index < selectedCycleIndex;

          return (
            <button
              key={item.cycle}
              type="button"
              className={`ooda-stage-card ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}
              onClick={() => {
                setIsAutoPlaying(false);
                setSelectedCycleIndex(index);
              }}
            >
              <div className="ooda-stage-top">
                <span>CYCLE 0{item.cycle}</span>
                {isCompleted ? (
                  <span className="text-green" style={{ display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
                    <CheckCircle2 size={12} /> Done
                  </span>
                ) : (
                  <span>{item.timestamp}</span>
                )}
              </div>

              <div className="ooda-stage-title" style={{ color: isActive ? meta.color : undefined }}>
                <Icon size={18} />
                <span>{item.phase.toUpperCase()}</span>
              </div>

              <div className="ooda-metric-chip">{meta.metric}</div>
              <p className="ooda-stage-cmd">{item.proposedAction}</p>
            </button>
          );
        })}
      </div>

      {/* Main Split Workspace */}
      <div className="two-col-layout">
        {/* Left Column: Decision Telemetry & Visual RAG Gauges */}
        <div className="side-stack">
          <div className="panel-card">
            <div className="panel-header">
              <h3 className="panel-title">
                Cycle #{currentStep.cycle} — {currentStep.phase} Reasoning
              </h3>
              <StatusBadge
                label={executionMode === 'SANDBOX' ? 'Sandbox' : 'Auth-Gated'}
                variant="cyan"
              />
            </div>

            <div className="detail-block">
              <span className="detail-label">Environment Observation</span>
              <p className="detail-text">{currentStep.observation}</p>
            </div>

            <div className="detail-block">
              <span className="detail-label">LLM Decision Rationale</span>
              <p className="detail-text">{currentStep.decisionRationale}</p>
            </div>

            <div className="detail-block">
              <span className="detail-label">Policy Guardrail Check</span>
              <div className="safety-pass-box">
                <ShieldCheck size={16} />
                <span>{currentStep.safetyValidation}</span>
              </div>
            </div>
          </div>

          <div className="panel-card">
            <div className="panel-header">
              <h3 className="panel-title">RAG Knowledge Retrieval Scores</h3>
              <BookOpen size={16} className="text-cyan" />
            </div>

            <div className="retrieved-list">
              {currentStep.retrievedTechniques.map((tech) => (
                <div key={tech.id} className="retrieved-item">
                  <div className="retrieved-top">
                    <strong>{tech.id}: {tech.title}</strong>
                    <StatusBadge label={tech.mitre} variant="info" />
                  </div>

                  {/* Visual Similarity Gauges */}
                  <div className="gauge-grid">
                    <div className="gauge-row">
                      <div className="gauge-labels">
                        <span>TF-IDF Lexical</span>
                        <strong>{Math.round(tech.tfidf * 100)}%</strong>
                      </div>
                      <div className="mini-bar-track">
                        <div
                          className="mini-bar-fill"
                          style={{ width: `${tech.tfidf * 100}%`, backgroundColor: '#38bdf8' }}
                        />
                      </div>
                    </div>

                    <div className="gauge-row">
                      <div className="gauge-labels">
                        <span>ChromaDB Vector</span>
                        <strong>{Math.round(tech.chroma * 100)}%</strong>
                      </div>
                      <div className="mini-bar-track">
                        <div
                          className="mini-bar-fill"
                          style={{ width: `${tech.chroma * 100}%`, backgroundColor: '#10b981' }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Live Execution Console & Step Timeline */}
        <div className="side-stack">
          <div className="panel-card">
            <div className="panel-header">
              <h3 className="panel-title">Execution Console</h3>
              <StatusBadge label="Isolated Stdout" variant="success" />
            </div>

            <div className="detail-block">
              <span className="detail-label">Dispatched Command</span>
              <pre className="terminal-box command-box">
                <code>$ {currentStep.proposedAction}</code>
              </pre>
            </div>

            <div className="detail-block">
              <span className="detail-label">Captured Output</span>
              <pre className="terminal-box output-box">
                <code>
                  {killSwitchEngaged
                    ? '[HALTED] Emergency Kill Switch active.'
                    : currentStep.simulatedOutput}
                </code>
              </pre>
            </div>
          </div>

          <div className="panel-card">
            <div className="panel-header">
              <h3 className="panel-title">OODA Execution Timeline</h3>
            </div>
            <div className="timeline-list">
              {oodaCyclesData.map((entry, idx) => (
                <div
                  key={entry.cycle}
                  className={`timeline-item ${idx === selectedCycleIndex ? 'active' : ''}`}
                  onClick={() => {
                    setIsAutoPlaying(false);
                    setSelectedCycleIndex(idx);
                  }}
                >
                  <div className="timeline-head">
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                      <span className="step-pill">0{entry.cycle}</span>
                      <strong>{entry.phase}</strong>
                    </span>
                    <span className="mono-val">{entry.timestamp}</span>
                  </div>
                  <p className="panel-subtitle" style={{ marginTop: '0.25rem' }}>{entry.observation}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AgentActivity;
