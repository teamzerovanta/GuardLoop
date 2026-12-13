import React, { useState } from 'react';
import {
  OctagonAlert,
  ShieldCheck,
  Clock,
  Ban,
  CheckCircle2,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import StatusBadge from '../components/StatusBadge';
import DataTable from '../components/DataTable';
import { useAppContext } from '../context/AppContext';

const SafetyCenter = () => {
  const {
    executionMode,
    humanAuthorized,
    killSwitchEngaged,
    toggleKillSwitch,
    authHistory,
    logAuthEvent,
  } = useAppContext();

  const [timeoutSec, setTimeoutSec] = useState('15');
  const [maxRate, setMaxRate] = useState('5');
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSaveGuardrails = (e) => {
    e.preventDefault();
    logAuthEvent(`Updated Guardrails: Timeout=${timeoutSec}s, Rate=${maxRate} req/s`, 'Updated');
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  const blockedCommands = [
    { pattern: 'rm -rf / mkfs / dd', category: 'Filesystem Destruction', status: 'Blocked' },
    { pattern: 'DROP / DELETE / UPDATE', category: 'Database Mutation', status: 'Blocked' },
    { pattern: '0.0.0.0/0 (External CIDR)', category: 'Out-of-Scope Target', status: 'Blocked' },
    { pattern: 'hydra / medusa > 2 tries', category: 'Brute-Force / DoS', status: 'Blocked' },
  ];

  const blockedColumns = [
    { key: 'pattern', header: 'Restricted Pattern', render: (r) => <code className="code-inline">{r.pattern}</code> },
    { key: 'category', header: 'Category' },
    { key: 'status', header: 'Policy', render: (r) => <StatusBadge label={r.status} variant="success" /> },
  ];

  const logColumns = [
    { key: 'timestamp', header: 'Timestamp' },
    { key: 'action', header: 'Event' },
    { key: 'mode', header: 'Mode' },
    { key: 'status', header: 'Status', render: (r) => <StatusBadge label={r.status} variant="info" /> },
  ];

  return (
    <div className="page-container">
      <PageHeader
        title="Safety & Execution Control"
        subtitle="Command validation policies, rate limits, human approval status, and emergency kill switch."
        statusLabel={killSwitchEngaged ? 'KILL SWITCH ENGAGED' : 'Guardrails Active'}
        statusVariant={killSwitchEngaged ? 'danger' : 'success'}
      />

      <div className="two-col-layout">
        <div className={`panel-card ${killSwitchEngaged ? 'danger-border' : ''}`}>
          <div className="panel-header">
            <h3 className="panel-title">Emergency Kill Switch</h3>
            <OctagonAlert size={19} className="text-red" />
          </div>

          <p className="detail-text" style={{ marginBottom: '1rem' }}>
            State:{' '}
            <strong className={killSwitchEngaged ? 'text-red' : 'text-green'}>
              {killSwitchEngaged ? 'ENGAGED — Execution Halted' : 'STANDBY — Normal Operation'}
            </strong>
          </p>

          <button
            type="button"
            className={`kill-switch-btn large ${killSwitchEngaged ? 'engaged' : ''}`}
            onClick={toggleKillSwitch}
          >
            {killSwitchEngaged ? <ShieldCheck size={16} /> : <OctagonAlert size={16} />}
            <span>
              {killSwitchEngaged ? 'Reset Kill Switch' : 'ENGAGE KILL SWITCH'}
            </span>
          </button>
        </div>

        <form className="panel-card" onSubmit={handleSaveGuardrails}>
          <div className="panel-header">
            <h3 className="panel-title">Execution Ceilings</h3>
            <Clock size={18} className="text-cyan" />
          </div>

          {savedNotice && (
            <div className="alert-box alert-success">
              <CheckCircle2 size={15} />
              <span>Guardrail limits updated.</span>
            </div>
          )}

          <div className="form-row-2">
            <div className="form-group">
              <label>Command Timeout (sec)</label>
              <input
                type="number"
                className="form-input"
                min="5"
                max="120"
                value={timeoutSec}
                onChange={(e) => setTimeoutSec(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>Max Rate (req/sec)</label>
              <input
                type="number"
                className="form-input"
                min="1"
                max="20"
                value={maxRate}
                onChange={(e) => setMaxRate(e.target.value)}
              />
            </div>
          </div>

          <ul className="check-list" style={{ marginBottom: '0.9rem' }}>
            <li>
              <span className="check-label">Command Filter</span>
              <StatusBadge label="Active" variant="success" />
            </li>
            <li>
              <span className="check-label">Human Approval</span>
              <StatusBadge
                label={
                  executionMode === 'SANDBOX' || humanAuthorized ? 'Approved' : 'Pending'
                }
                variant={executionMode === 'SANDBOX' || humanAuthorized ? 'success' : 'warning'}
              />
            </li>
          </ul>

          <button type="submit" className="btn btn-primary btn-sm">
            Save Limits
          </button>
        </form>
      </div>

      <div className="panel-card">
        <div className="panel-header">
          <h3 className="panel-title">Restricted Command Matrix</h3>
          <Ban size={16} className="text-red" />
        </div>
        <DataTable columns={blockedColumns} data={blockedCommands} />
      </div>

      <div className="panel-card">
        <div className="panel-header">
          <h3 className="panel-title">Execution Activity Log</h3>
        </div>
        <DataTable columns={logColumns} data={authHistory} />
      </div>
    </div>
  );
};

export default SafetyCenter;
