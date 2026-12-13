import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, ShieldCheck, AlertTriangle, CheckCircle2 } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import StatusBadge from '../components/StatusBadge';
import { useAppContext } from '../context/AppContext';

const allowedSandboxTargets = [
  '172.18.0.2 (docker://rta-sandbox-dvwa)',
  '172.18.0.3 (docker://rta-sandbox-juiceshop)',
  '172.18.0.4 (docker://rta-sandbox-webgoat)',
  '192.168.56.10 (Lab Host-Only Target)',
];

const NewAssessment = () => {
  const navigate = useNavigate();
  const {
    executionMode,
    humanAuthorized,
    killSwitchEngaged,
    addAssessment,
    logAuthEvent,
  } = useAppContext();

  const [name, setName] = useState('DVWA Authenticated OODA Verification');
  const [target, setTarget] = useState(allowedSandboxTargets[0]);
  const [assessmentType, setAssessmentType] = useState('Web Application & Service Audit');
  const [maxCycles, setMaxCycles] = useState('10');
  const [retrievalEngine, setRetrievalEngine] = useState('Hybrid (TF-IDF + ChromaDB)');
  const [nonDestructiveOnly, setNonDestructiveOnly] = useState(true);
  const [scopeConfirmed, setScopeConfirmed] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRun, setSubmittedRun] = useState(null);

  const isTargetAllowListed = allowedSandboxTargets.some((t) =>
    target.trim().startsWith(t.split(' ')[0])
  );

  const handleStart = (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (killSwitchEngaged) {
      setErrorMsg('Kill Switch engaged. Reset before launching.');
      return;
    }
    if (!name.trim()) {
      setErrorMsg('Assessment name is required.');
      return;
    }
    if (!isTargetAllowListed) {
      setErrorMsg('Target rejected: IP is not registered in the authorized allow-list.');
      return;
    }
    if (executionMode === 'AUTHORIZED_ENGAGEMENT' && !humanAuthorized) {
      setErrorMsg('Authorized Engagement Mode requires human approval in Sandbox & Scope.');
      return;
    }
    if (!scopeConfirmed) {
      setErrorMsg('Confirm authorized target scope before launching.');
      return;
    }

    const newRecord = {
      id: `MAPTA-2026-00${Math.floor(4 + Math.random() * 6)}`,
      name: name.trim(),
      target: target.trim(),
      type: assessmentType,
      mode: executionMode === 'SANDBOX' ? 'Sandbox Mode' : 'Authorized Engagement',
      status: 'Active',
      findingsCount: 3,
      criticalCount: 1,
      date: new Date().toISOString().replace('T', ' ').substring(0, 16),
      oodaCycles: Number(maxCycles),
    };

    addAssessment(newRecord);
    logAuthEvent(`Launched assessment "${newRecord.name}" on ${newRecord.target}`, 'Active');
    setSubmittedRun(newRecord);
  };

  return (
    <div className="page-container">
      <PageHeader
        title="New Assessment"
        subtitle="Configure scope, validate target allow-list membership, and initialize an OODA run."
        statusLabel={isTargetAllowListed ? 'Target Allow-Listed' : 'Unlisted Target'}
        statusVariant={isTargetAllowListed ? 'success' : 'danger'}
      />

      <div className="two-col-layout">
        <form className="panel-card form-card" onSubmit={handleStart}>
          <div className="panel-header">
            <h3 className="panel-title">Scope &amp; Execution Parameters</h3>
            <StatusBadge
              label={executionMode === 'SANDBOX' ? 'Sandbox Mode' : 'Authorized Engagement'}
              variant={executionMode === 'SANDBOX' ? 'cyan' : 'warning'}
            />
          </div>

          {errorMsg && (
            <div className="alert-box alert-danger">
              <AlertTriangle size={16} />
              <span>{errorMsg}</span>
            </div>
          )}

          {submittedRun && (
            <div className="alert-box alert-success">
              <CheckCircle2 size={16} />
              <div>
                <strong>Assessment Queued ({submittedRun.id})</strong>
                <div style={{ marginTop: '0.45rem' }}>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => navigate('/agent-activity')}
                  >
                    Inspect OODA Monitor
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="form-group">
            <label>Assessment Name</label>
            <input
              type="text"
              className="form-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Authorized Target</label>
            <select
              className="form-input"
              value={target}
              onChange={(e) => setTarget(e.target.value)}
            >
              {allowedSandboxTargets.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
              <option value="203.0.113.99 (External Unlisted IP)">
                203.0.113.99 (External Unlisted IP)
              </option>
            </select>
          </div>

          <div className="form-row-2">
            <div className="form-group">
              <label>Methodology</label>
              <select
                className="form-input"
                value={assessmentType}
                onChange={(e) => setAssessmentType(e.target.value)}
              >
                <option value="Web Application & Service Audit">Web Application &amp; Service Audit</option>
                <option value="OWASP Top 10 Guided Assessment">OWASP Top 10 Guided Assessment</option>
                <option value="Network & Service Enumeration">Network &amp; Service Enumeration</option>
              </select>
            </div>

            <div className="form-group">
              <label>Max OODA Cycles</label>
              <select
                className="form-input"
                value={maxCycles}
                onChange={(e) => setMaxCycles(e.target.value)}
              >
                <option value="5">5 Cycles</option>
                <option value="10">10 Cycles</option>
                <option value="15">15 Cycles</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Retrieval Engine</label>
            <select
              className="form-input"
              value={retrievalEngine}
              onChange={(e) => setRetrievalEngine(e.target.value)}
            >
              <option value="Hybrid (TF-IDF + ChromaDB)">Hybrid (TF-IDF + ChromaDB)</option>
              <option value="TF-IDF Sparse Vector">TF-IDF Sparse Vector</option>
              <option value="ChromaDB Dense Embeddings">ChromaDB Dense Embeddings</option>
            </select>
          </div>

          <div className="checkbox-stack">
            <label className="checkbox-row">
              <input
                type="checkbox"
                checked={nonDestructiveOnly}
                onChange={(e) => setNonDestructiveOnly(e.target.checked)}
              />
              <span>Enforce non-destructive verification policy</span>
            </label>

            <label className="checkbox-row">
              <input
                type="checkbox"
                checked={scopeConfirmed}
                onChange={(e) => setScopeConfirmed(e.target.checked)}
              />
              <span>Confirm target belongs to authorized sandbox or lab scope</span>
            </label>
          </div>

          <button type="submit" className="btn btn-primary">
            <Play size={15} /> Start Assessment
          </button>
        </form>

        <div className="panel-card">
          <div className="panel-header">
            <h3 className="panel-title">Pre-Flight Validation</h3>
            <ShieldCheck size={17} className="text-cyan" />
          </div>
          <ul className="check-list">
            <li>
              <span className="check-label">Execution Mode</span>
              <StatusBadge
                label={executionMode === 'SANDBOX' ? 'Sandbox Mode' : 'Authorized Engagement'}
                variant={executionMode === 'SANDBOX' ? 'cyan' : 'warning'}
              />
            </li>
            <li>
              <span className="check-label">Target Allow-List</span>
              <StatusBadge
                label={isTargetAllowListed ? 'Valid' : 'Blocked'}
                variant={isTargetAllowListed ? 'success' : 'danger'}
              />
            </li>
            <li>
              <span className="check-label">Destructive Commands</span>
              <StatusBadge label="Blocked" variant="success" />
            </li>
            <li>
              <span className="check-label">Operator Approval</span>
              <StatusBadge
                label={
                  executionMode === 'SANDBOX' || humanAuthorized ? 'Verified' : 'Pending'
                }
                variant={executionMode === 'SANDBOX' || humanAuthorized ? 'success' : 'warning'}
              />
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default NewAssessment;
