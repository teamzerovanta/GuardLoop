import React, { useState } from 'react';
import { Search } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import StatusBadge from '../components/StatusBadge';
import DataTable from '../components/DataTable';
import {
  vulnerabilityFindings,
  plannedCveRecords,
  mitreMatrixMapping,
} from '../data/mockData';

const severityVariant = (sev) => {
  switch (sev) {
    case 'Critical':
      return 'danger';
    case 'High':
      return 'warning';
    case 'Medium':
      return 'cyan';
    default:
      return 'info';
  }
};

const Vulnerabilities = () => {
  const [search, setSearch] = useState('');
  const [severityFilter, setSeverityFilter] = useState('All');
  const [selectedFinding, setSelectedFinding] = useState(vulnerabilityFindings[0]);

  const filteredFindings = vulnerabilityFindings.filter((f) => {
    const matchSev = severityFilter === 'All' || f.severity === severityFilter;
    const q = search.toLowerCase();
    const matchText =
      f.title.toLowerCase().includes(q) ||
      f.id.toLowerCase().includes(q) ||
      f.target.toLowerCase().includes(q);
    return matchSev && matchText;
  });

  const findingColumns = [
    { key: 'id', header: 'ID' },
    { key: 'title', header: 'Finding' },
    { key: 'target', header: 'Target', render: (r) => <code className="code-inline">{r.target}</code> },
    {
      key: 'severity',
      header: 'Severity',
      render: (r) => <StatusBadge label={`${r.severity} (${r.cvss})`} variant={severityVariant(r.severity)} />,
    },
    { key: 'status', header: 'Status' },
  ];

  const cveColumns = [
    { key: 'cveId', header: 'CVE', render: (r) => <code className="code-inline">{r.cveId}</code> },
    { key: 'component', header: 'Component' },
    { key: 'cvss', header: 'CVSS' },
    { key: 'patchStatus', header: 'Patch / Backport Status' },
  ];

  const mitreColumns = [
    { key: 'tactic', header: 'Tactic' },
    { key: 'techniqueId', header: 'Technique', render: (r) => <code className="code-inline">{r.techniqueId}</code> },
    { key: 'techniqueName', header: 'Name' },
    { key: 'mappedActivity', header: 'Activity' },
    { key: 'findingRef', header: 'Ref' },
  ];

  return (
    <div className="page-container">
      <PageHeader
        title="Findings, CVE & ATT&CK"
        subtitle="Verified vulnerability findings, CVE backport correlation, and MITRE ATT&CK matrix alignment."
        statusLabel={`${vulnerabilityFindings.length} Verified Findings`}
        statusVariant="cyan"
      />

      <div className="panel-card">
        <div className="retrieval-bar" style={{ marginBottom: '0.85rem' }}>
          <div className="search-input-wrap">
            <Search size={15} />
            <input
              type="text"
              className="form-input"
              placeholder="Filter findings..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="category-pills" style={{ marginTop: 0 }}>
            {['All', 'Critical', 'High', 'Medium', 'Low'].map((sev) => (
              <button
                key={sev}
                type="button"
                className={`pill-filter ${severityFilter === sev ? 'active' : ''}`}
                onClick={() => setSeverityFilter(sev)}
              >
                {sev}
              </button>
            ))}
          </div>
        </div>

        <DataTable
          columns={findingColumns}
          data={filteredFindings}
          onRowClick={(row) => setSelectedFinding(row)}
        />
      </div>

      {selectedFinding && (
        <div className="panel-card">
          <div className="panel-header">
            <div>
              <span className="module-code">{selectedFinding.id}</span>
              <h3 className="panel-title" style={{ marginTop: '0.2rem' }}>{selectedFinding.title}</h3>
            </div>
            <StatusBadge
              label={`${selectedFinding.severity} • CVSS ${selectedFinding.cvss}`}
              variant={severityVariant(selectedFinding.severity)}
            />
          </div>

          <div className="two-col-layout">
            <div className="detail-block">
              <span className="detail-label">Evidence</span>
              <p className="detail-text">{selectedFinding.evidence}</p>
            </div>
            <div className="detail-block">
              <span className="detail-label">Remediation</span>
              <p className="detail-text">{selectedFinding.remediation}</p>
            </div>
          </div>
        </div>
      )}

      <div className="panel-card">
        <div className="panel-header">
          <div>
            <h3 className="panel-title">CVE &amp; Backport Correlation</h3>
            <p className="panel-subtitle">Planned NVD &amp; distro package verification module</p>
          </div>
          <StatusBadge label="Planned Module" variant="warning" />
        </div>
        <DataTable columns={cveColumns} data={plannedCveRecords} />
      </div>

      <div className="panel-card">
        <div className="panel-header">
          <div>
            <h3 className="panel-title">MITRE ATT&amp;CK Mapping</h3>
            <p className="panel-subtitle">Planned Enterprise ATT&amp;CK activity correlation</p>
          </div>
          <StatusBadge label="Planned Module" variant="warning" />
        </div>
        <DataTable columns={mitreColumns} data={mitreMatrixMapping} />
      </div>
    </div>
  );
};

export default Vulnerabilities;
