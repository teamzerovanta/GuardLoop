import React, { useState } from 'react';
import {
  Container,
  Play,
  Square,
  ShieldCheck,
  AlertTriangle,
  Network,
  UserCheck,
  Plus,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import StatusBadge from '../components/StatusBadge';
import DataTable from '../components/DataTable';
import { useAppContext } from '../context/AppContext';

const SandboxScope = () => {
  const {
    executionMode,
    setExecutionMode,
    humanAuthorized,
    setHumanAuthorized,
    sandboxRunning,
    setSandboxRunning,
    killSwitchEngaged,
    authHistory,
    logAuthEvent,
  } = useAppContext();

  const [allowList, setAllowList] = useState([
    { id: 'TGT-01', cidr: '172.18.0.2/32', label: 'rta-sandbox-dvwa', scopeType: 'Sandbox' },
    { id: 'TGT-02', cidr: '172.18.0.3/32', label: 'rta-sandbox-juiceshop', scopeType: 'Sandbox' },
    { id: 'TGT-03', cidr: '192.168.56.10/32', label: 'Ubuntu Lab Target', scopeType: 'Authorized Lab' },
  ]);
  const [newCidr, setNewCidr] = useState('');
  const [newLabel, setNewLabel] = useState('');
  const [authNote, setAuthNote] = useState('');

  const handleToggleSandbox = () => {
    if (killSwitchEngaged) return;
    const next = !sandboxRunning;
    setSandboxRunning(next);
    logAuthEvent(
      next ? 'Started Docker Sandbox Environment' : 'Stopped Docker Sandbox Environment',
      next ? 'Active' : 'Stopped'
    );
  };

  const handleModeSwitch = (targetMode) => {
    if (targetMode === 'SANDBOX') {
      setExecutionMode('SANDBOX');
      setHumanAuthorized(false);
      logAuthEvent('Switched to Default Sandbox Mode', 'Active');
    } else {
      setExecutionMode('AUTHORIZED_ENGAGEMENT');
      setHumanAuthorized(false);
      logAuthEvent('Requested Authorized Engagement Mode', 'Pending Approval');
    }
  };

  const handleApproveEngagement = () => {
    setHumanAuthorized(true);
    logAuthEvent(
      `Human Operator Approved Engagement Mode${authNote ? ` (${authNote})` : ''}`,
      'Approved'
    );
  };

  const handleAddTarget = (e) => {
    e.preventDefault();
    if (!newCidr.trim() || !newLabel.trim()) return;
    const item = {
      id: `TGT-0${allowList.length + 1}`,
      cidr: newCidr.trim(),
      label: newLabel.trim(),
      scopeType: executionMode === 'SANDBOX' ? 'Sandbox' : 'Authorized Lab',
    };
    setAllowList((prev) => [...prev, item]);
    logAuthEvent(`Added ${item.cidr} to target allow-list`, 'Allow-Listed');
    setNewCidr('');
    setNewLabel('');
  };

  const allowColumns = [
    { key: 'id', header: 'ID' },
    { key: 'cidr', header: 'IP / CIDR', render: (r) => <code className="code-inline">{r.cidr}</code> },
    { key: 'label', header: 'Target' },
    {
      key: 'scopeType',
      header: 'Tier',
      render: (r) => (
        <StatusBadge
          label={r.scopeType}
          variant={r.scopeType === 'Sandbox' ? 'cyan' : 'warning'}
        />
      ),
    },
  ];

  const historyColumns = [
    { key: 'timestamp', header: 'Timestamp' },
    { key: 'actor', header: 'Operator' },
    { key: 'action', header: 'Event' },
    {
      key: 'status',
      header: 'Status',
      render: (r) => <StatusBadge label={r.status} variant="info" />,
    },
  ];

  return (
    <div className="page-container">
      <PageHeader
        title="Sandbox & Scope Control"
        subtitle="Container isolation state, target allow-list management, and operator authorization gates."
        statusLabel={sandboxRunning && !killSwitchEngaged ? 'Container Running' : 'Stopped'}
        statusVariant={sandboxRunning && !killSwitchEngaged ? 'success' : 'danger'}
      />

      <div className="two-col-layout">
        <div className="panel-card">
          <div className="panel-header">
            <h3 className="panel-title">Docker Sandbox Isolation</h3>
            <Container size={18} className="text-cyan" />
          </div>

          <ul className="check-list">
            <li>
              <span className="check-label">Container Status</span>
              <StatusBadge
                label={killSwitchEngaged ? 'Halted' : sandboxRunning ? 'Running' : 'Stopped'}
                variant={sandboxRunning && !killSwitchEngaged ? 'success' : 'danger'}
              />
            </li>
            <li>
              <span className="check-label">Network Driver</span>
              <span className="mono-val">bridge (rta_isolated_net)</span>
            </li>
            <li>
              <span className="check-label">External Egress</span>
              <StatusBadge label="Blocked" variant="success" />
            </li>
            <li>
              <span className="check-label">Active Containers</span>
              <span className="mono-val">172.18.0.2, 172.18.0.3</span>
            </li>
          </ul>

          <div style={{ marginTop: '1rem' }}>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={handleToggleSandbox}
              disabled={killSwitchEngaged}
            >
              {sandboxRunning ? <Square size={14} /> : <Play size={14} />}
              {sandboxRunning ? 'Stop Sandbox' : 'Start Sandbox'}
            </button>
          </div>
        </div>

        <div className="panel-card">
          <div className="panel-header">
            <h3 className="panel-title">Execution Mode &amp; Approval Gate</h3>
            <UserCheck size={18} className="text-cyan" />
          </div>

          <div className="mode-selector-grid">
            <button
              type="button"
              className={`mode-card ${executionMode === 'SANDBOX' ? 'selected' : ''}`}
              onClick={() => handleModeSwitch('SANDBOX')}
            >
              <div className="mode-card-head">
                <ShieldCheck size={16} />
                <strong>Sandbox Mode (Default)</strong>
              </div>
              <p>Confines execution strictly to isolated local containers.</p>
            </button>

            <button
              type="button"
              className={`mode-card warning-mode ${executionMode === 'AUTHORIZED_ENGAGEMENT' ? 'selected' : ''}`}
              onClick={() => handleModeSwitch('AUTHORIZED_ENGAGEMENT')}
            >
              <div className="mode-card-head">
                <AlertTriangle size={16} />
                <strong>Authorized Engagement</strong>
              </div>
              <p>Requires explicit human sign-off for lab subnet targets.</p>
            </button>
          </div>

          {executionMode === 'AUTHORIZED_ENGAGEMENT' && (
            <div className="auth-gate-box">
              <div className="auth-gate-head">
                <AlertTriangle size={15} />
                <strong>Human Authorization Required</strong>
              </div>
              <div className="form-row-inline">
                <input
                  type="text"
                  className="form-input"
                  placeholder="Authorization reference ID..."
                  value={authNote}
                  onChange={(e) => setAuthNote(e.target.value)}
                />
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={handleApproveEngagement}
                >
                  {humanAuthorized ? 'Approved' : 'Sign Off'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="panel-card">
        <div className="panel-header">
          <h3 className="panel-title">Target Allow-List</h3>
          <Network size={16} className="text-cyan" />
        </div>

        <form className="inline-add-form" onSubmit={handleAddTarget}>
          <input
            type="text"
            className="form-input"
            placeholder="IP/CIDR (e.g., 172.18.0.5/32)"
            value={newCidr}
            onChange={(e) => setNewCidr(e.target.value)}
          />
          <input
            type="text"
            className="form-input"
            placeholder="Target Label"
            value={newLabel}
            onChange={(e) => setNewLabel(e.target.value)}
          />
          <button type="submit" className="btn btn-secondary btn-sm">
            <Plus size={14} /> Add Target
          </button>
        </form>

        <DataTable columns={allowColumns} data={allowList} />
      </div>

      <div className="panel-card">
        <div className="panel-header">
          <h3 className="panel-title">Authorization Audit Log</h3>
        </div>
        <DataTable columns={historyColumns} data={authHistory} />
      </div>
    </div>
  );
};

export default SandboxScope;
