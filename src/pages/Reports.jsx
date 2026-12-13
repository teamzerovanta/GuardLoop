import React, { useState } from 'react';
import { FileText, Download, CheckCircle2, Printer } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import StatusBadge from '../components/StatusBadge';
import {
  vulnerabilityFindings,
  oodaCyclesData,
  mitreMatrixMapping,
  plannedCveRecords,
} from '../data/mockData';
import { useAppContext } from '../context/AppContext';

const Reports = () => {
  const { assessments, executionMode } = useAppContext();
  const [selectedId, setSelectedId] = useState(assessments[0]?.id || 'MAPTA-2026-001');
  const [exportNotice, setExportNotice] = useState(false);

  const activeReport = assessments.find((a) => a.id === selectedId) || assessments[0];
  const modeLabel = executionMode === 'SANDBOX' ? 'Sandbox Mode' : 'Authorized Engagement';

  const handleRealDownload = () => {
    const markdownContent = [
      `# GuardLoop — Vulnerability Assessment Report`,
      `**Report ID:** ${activeReport.id}  `,
      `**Assessment:** ${activeReport.name}  `,
      `**Date:** ${activeReport.date}  `,
      `**Execution Mode:** ${modeLabel}  `,
      ``,
      `## 1. Executive Summary`,
      `Target \`${activeReport.target}\` was evaluated across **${activeReport.oodaCycles}** OODA cycles under non-destructive execution constraints, identifying **${vulnerabilityFindings.length}** findings (2 Critical, 1 High, 1 Medium, 1 Low).`,
      ``,
      `## 2. Scope & Isolation`,
      `- **Target:** ${activeReport.target}`,
      `- **Methodology:** ${activeReport.type}`,
      `- **Network Boundary:** Docker isolated bridge (\`rta_isolated_net\`)`,
      ``,
      `## 3. OODA Timeline`,
      ...oodaCyclesData.map(
        (c) => `- **Cycle #${c.cycle} (${c.phase}):** \`${c.proposedAction}\` — ${c.observation}`
      ),
      ``,
      `## 4. Findings & Remediation`,
      ...vulnerabilityFindings.map(
        (f) =>
          `### ${f.id}: ${f.title} [${f.severity} — CVSS ${f.cvss}]\n- **Evidence:** ${f.evidence}\n- **Remediation:** ${f.remediation}`
      ),
      ``,
      `## 5. MITRE ATT&CK Mapping`,
      ...mitreMatrixMapping.map(
        (m) => `- **${m.techniqueId}** — ${m.techniqueName} (${m.findingRef})`
      ),
      ``,
      `## 6. CVE Correlation`,
      ...plannedCveRecords.map(
        (c) => `- **${c.cveId}** (${c.component}) — ${c.patchStatus}`
      ),
    ].join('\n');

    const blob = new Blob([markdownContent], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${activeReport.id}-GuardLoop-Report.md`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setExportNotice(true);
    setTimeout(() => setExportNotice(false), 3500);
  };

  return (
    <div className="page-container">
      <PageHeader
        title="Assessment Reports"
        subtitle="Structured vulnerability assessment report with OODA trace, evidence, and remediation."
        actions={
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <select
              className="form-input"
              style={{ width: '230px' }}
              value={selectedId}
              onChange={(e) => setSelectedId(e.target.value)}
            >
              {assessments.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.id} — {a.name}
                </option>
              ))}
            </select>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => window.print()}>
              <Printer size={14} /> Save PDF
            </button>
            <button type="button" className="btn btn-primary btn-sm" onClick={handleRealDownload}>
              <Download size={14} /> Export .MD
            </button>
          </div>
        }
      />

      {exportNotice && (
        <div className="alert-box alert-success">
          <CheckCircle2 size={16} />
          <span>Downloaded <code>{activeReport.id}-GuardLoop-Report.md</code> to your device.</span>
        </div>
      )}

      <div className="panel-card report-document">
        <div className="report-banner">
          <div>
            <span className="module-code">{activeReport.id}</span>
            <h2>{activeReport.name}</h2>
            <p className="panel-subtitle">
              Date: {activeReport.date} | Mode: {modeLabel}
            </p>
          </div>
          <FileText size={26} className="text-cyan" />
        </div>

        <div className="report-section">
          <h3>1. Executive Summary</h3>
          <p className="detail-text">
            Target <code className="code-inline">{activeReport.target}</code> was evaluated across{' '}
            <strong>{activeReport.oodaCycles}</strong> OODA cycles under non-destructive execution constraints, identifying{' '}
            <strong>{vulnerabilityFindings.length}</strong> findings (2 Critical, 1 High, 1 Medium, 1 Low).
          </p>
        </div>

        <div className="report-section">
          <h3>2. Scope &amp; Isolation</h3>
          <ul className="report-bullets">
            <li><strong>Target:</strong> {activeReport.target}</li>
            <li><strong>Methodology:</strong> {activeReport.type}</li>
            <li><strong>Network Boundary:</strong> Docker isolated bridge (<code>rta_isolated_net</code>)</li>
          </ul>
        </div>

        <div className="report-section">
          <h3>3. OODA Timeline</h3>
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Cycle</th>
                  <th>Phase</th>
                  <th>Action</th>
                  <th>Observation</th>
                </tr>
              </thead>
              <tbody>
                {oodaCyclesData.map((c) => (
                  <tr key={c.cycle}>
                    <td>#{c.cycle}</td>
                    <td><strong>{c.phase}</strong></td>
                    <td><code className="code-inline">{c.proposedAction}</code></td>
                    <td>{c.observation}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="report-section">
          <h3>4. Findings &amp; Remediation</h3>
          {vulnerabilityFindings.map((f) => (
            <div key={f.id} className="report-finding-box">
              <div className="report-finding-head">
                <strong>{f.id}: {f.title}</strong>
                <StatusBadge
                  label={`${f.severity} (${f.cvss})`}
                  variant={f.severity === 'Critical' ? 'danger' : f.severity === 'High' ? 'warning' : 'cyan'}
                />
              </div>
              <p><strong>Evidence:</strong> {f.evidence}</p>
              <p><strong>Remediation:</strong> {f.remediation}</p>
            </div>
          ))}
        </div>

        <div className="two-col-layout">
          <div className="report-section">
            <h3>5. MITRE ATT&amp;CK</h3>
            <ul className="report-bullets">
              {mitreMatrixMapping.map((m) => (
                <li key={m.techniqueId}>
                  <strong>{m.techniqueId}</strong> — {m.techniqueName} ({m.findingRef})
                </li>
              ))}
            </ul>
          </div>
          <div className="report-section">
            <h3>6. CVE Correlation</h3>
            <ul className="report-bullets">
              {plannedCveRecords.map((c) => (
                <li key={c.cveId}>
                  <strong>{c.cveId}</strong> ({c.component}) — {c.patchStatus}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;