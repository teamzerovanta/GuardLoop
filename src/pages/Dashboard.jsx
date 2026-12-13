import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Activity,
  ShieldAlert,
  Flame,
  Cpu,
  PlusCircle,
  ArrowUpRight,
  Container,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from 'recharts';
import PageHeader from '../components/PageHeader';
import StatCard from '../components/StatCard';
import DataTable from '../components/DataTable';
import StatusBadge from '../components/StatusBadge';
import { useAppContext } from '../context/AppContext';
import {
  assessmentTrendData,
  severityDistributionData,
} from '../data/mockData';

const workflowStages = [
  {
    step: '01',
    name: 'Scope & Sandbox',
    detail: 'Allow-list validation & isolated Docker bridge network.',
    route: '/sandbox-scope',
  },
  {
    step: '02',
    name: 'RAG Retrieval',
    detail: 'TF-IDF & ChromaDB technique ranking with MITRE mapping.',
    route: '/knowledge-base',
  },
  {
    step: '03',
    name: 'OODA Planning',
    detail: 'Iterative Observe-Orient-Decide-Act execution loop.',
    route: '/agent-activity',
  },
  {
    step: '04',
    name: 'Findings & Report',
    detail: 'CVSS classification, evidence trace & structured reporting.',
    route: '/reports',
  },
];

const Dashboard = () => {
  const navigate = useNavigate();
  const { assessments, executionMode, sandboxRunning, killSwitchEngaged } = useAppContext();
  const [chartTab, setChartTab] = useState('progression');

  const totalFindings = assessments.reduce((sum, a) => sum + a.findingsCount, 0);
  const totalCritical = assessments.reduce((sum, a) => sum + a.criticalCount, 0);

  const columns = [
    { key: 'id', header: 'ID' },
    { key: 'name', header: 'Assessment' },
    {
      key: 'target',
      header: 'Target',
      render: (row) => <code className="code-inline">{row.target}</code>,
    },
    {
      key: 'mode',
      header: 'Mode',
      render: (row) => (
        <StatusBadge
          label={row.mode}
          variant={row.mode === 'Sandbox Mode' ? 'cyan' : 'warning'}
        />
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (row) => (
        <StatusBadge
          label={row.status}
          variant={row.status === 'Completed' ? 'success' : 'info'}
        />
      ),
    },
    {
      key: 'findingsCount',
      header: 'Findings',
      render: (row) => (
        <span>
          <strong>{row.findingsCount}</strong> ({row.criticalCount} Critical)
        </span>
      ),
    },
  ];

  return (
    <div className="page-container">
      <PageHeader
        title="Command Overview"
        subtitle="MAPTA vulnerability assessment telemetry, OODA loop coverage, and isolation posture."
        statusLabel={executionMode === 'SANDBOX' ? 'Sandbox Mode' : 'Authorized Engagement'}
        statusVariant={executionMode === 'SANDBOX' ? 'cyan' : 'warning'}
        actions={
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => navigate('/new-assessment')}
          >
            <PlusCircle size={15} /> New Assessment
          </button>
        }
      />

      <div className="stats-grid">
        <StatCard
          title="Assessments"
          value={assessments.length}
          subtitle="Active & completed runs"
          icon={Activity}
          accent="cyan"
        />
        <StatCard
          title="Findings"
          value={totalFindings}
          subtitle="Across 42 OODA cycles"
          icon={ShieldAlert}
          accent="blue"
        />
        <StatCard
          title="Critical Risk"
          value={totalCritical}
          subtitle="CVSS >= 9.0"
          icon={Flame}
          accent="danger"
        />
        <StatCard
          title="Sandbox Isolation"
          value={killSwitchEngaged ? 'HALTED' : sandboxRunning ? 'ACTIVE' : 'STOPPED'}
          subtitle="rta_isolated_net"
          icon={Container}
          accent={killSwitchEngaged ? 'danger' : 'success'}
        />
      </div>

      {/* Compact 4-Stage MAPTA Architecture Pipeline */}
      <div className="panel-card">
        <div className="panel-header">
          <div>
            <h3 className="panel-title">MAPTA Execution Pipeline</h3>
            <p className="panel-subtitle">End-to-end controlled assessment workflow</p>
          </div>
        </div>
        <div className="pipeline-strip">
          {workflowStages.map((stage) => (
            <div
              key={stage.step}
              className="pipeline-node"
              onClick={() => navigate(stage.route)}
            >
              <div className="pipeline-node-head">
                <span>STAGE {stage.step}</span>
                <ArrowUpRight size={14} />
              </div>
              <h4>{stage.name}</h4>
              <p>{stage.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Unified Telemetry Chart with Segmented Toggle */}
      <div className="panel-card">
        <div className="panel-header">
          <div>
            <h3 className="panel-title">Assessment Telemetry</h3>
            <p className="panel-subtitle">
              {chartTab === 'progression'
                ? 'Scope coverage and cumulative findings across OODA iterations'
                : 'Verified findings grouped by CVSS v3.1 severity rating'}
            </p>
          </div>
          <div className="segmented-tabs">
            <button
              type="button"
              className={`seg-tab ${chartTab === 'progression' ? 'active' : ''}`}
              onClick={() => setChartTab('progression')}
            >
              OODA Progression
            </button>
            <button
              type="button"
              className={`seg-tab ${chartTab === 'severity' ? 'active' : ''}`}
              onClick={() => setChartTab('severity')}
            >
              Severity Breakdown
            </button>
          </div>
        </div>

        <ResponsiveContainer width="100%" height={235}>
          {chartTab === 'progression' ? (
            <AreaChart data={assessmentTrendData}>
              <defs>
                <linearGradient id="cyanGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.28} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1c2536" />
              <XAxis dataKey="cycle" stroke="#64748b" fontSize={11} />
              <YAxis stroke="#64748b" fontSize={11} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0c111d',
                  borderColor: '#1c2536',
                  color: '#f1f5f9',
                }}
              />
              <Area
                type="monotone"
                dataKey="coverage"
                name="Coverage (%)"
                stroke="#10b981"
                fillOpacity={1}
                fill="url(#cyanGrad)"
                strokeWidth={2}
              />
              <Area
                type="monotone"
                dataKey="findings"
                name="Findings"
                stroke="#38bdf8"
                fillOpacity={0.12}
                fill="#38bdf8"
                strokeWidth={2}
              />
            </AreaChart>
          ) : (
            <BarChart data={severityDistributionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1c2536" />
              <XAxis dataKey="name" stroke="#64748b" fontSize={11} />
              <YAxis stroke="#64748b" fontSize={11} allowDecimals={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0c111d',
                  borderColor: '#1c2536',
                  color: '#f1f5f9',
                }}
              />
              <Bar dataKey="count" name="Findings" radius={[4, 4, 0, 0]} barSize={46} />
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>

      {/* Recent Assessments Table */}
      <div className="panel-card">
        <div className="panel-header">
          <div>
            <h3 className="panel-title">Recent Assessments</h3>
          </div>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => navigate('/agent-activity')}
          >
            <Cpu size={14} /> OODA Monitor
          </button>
        </div>
        <DataTable
          columns={columns}
          data={assessments}
          onRowClick={() => navigate('/agent-activity')}
        />
      </div>
    </div>
  );
};

export default Dashboard;

