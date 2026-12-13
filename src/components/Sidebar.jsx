import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  PlusCircle,
  Cpu,
  BookOpen,
  ShieldAlert,
  FileText,
  Lock,
  Container,
  Settings,
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import GuardLoopLogo from './GuardLoopLogo';

const navSections = [
  {
    label: 'OPERATIONS',
    items: [
      { to: '/', label: 'Overview', icon: LayoutDashboard },
      { to: '/new-assessment', label: 'New Assessment', icon: PlusCircle },
      { to: '/agent-activity', label: 'OODA Agent Monitor', icon: Cpu },
    ],
  },
  {
    label: 'INTELLIGENCE',
    items: [
      { to: '/knowledge-base', label: 'Knowledge Base', icon: BookOpen },
      { to: '/vulnerabilities', label: 'Findings & ATT&CK', icon: ShieldAlert },
      { to: '/reports', label: 'Reports', icon: FileText },
    ],
  },
  {
    label: 'GOVERNANCE',
    items: [
      { to: '/sandbox-scope', label: 'Sandbox & Scope', icon: Container },
      { to: '/safety-center', label: 'Safety Controls', icon: Lock },
      { to: '/settings', label: 'Settings', icon: Settings },
    ],
  },
];

const Sidebar = () => {
  const { sidebarOpen, executionMode, sandboxRunning, killSwitchEngaged } = useAppContext();

  return (
    <aside className={`sidebar ${sidebarOpen ? 'open' : 'collapsed'}`}>
      <div className="sidebar-brand">
        <GuardLoopLogo compact={!sidebarOpen} />
      </div>

      <nav className="sidebar-nav">
        {navSections.map((section) => (
          <div key={section.label} className="nav-group">
            {sidebarOpen && <div className="nav-group-label">{section.label}</div>}
            {section.items.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                  title={item.label}
                >
                  <Icon size={17} className="nav-icon" />
                  {sidebarOpen && <span className="nav-label">{item.label}</span>}
                </NavLink>
              );
            })}
          </div>
        ))}
      </nav>

      {sidebarOpen && (
        <div className="sidebar-footer">
          <div className="sandbox-widget">
            <div className="widget-row">
              <span className="widget-label">Mode</span>
              <span className={`widget-val ${executionMode === 'SANDBOX' ? 'text-cyan' : 'text-amber'}`}>
                {executionMode === 'SANDBOX' ? 'Sandbox' : 'Auth-Gated'}
              </span>
            </div>
            <div className="widget-row">
              <span className="widget-label">Container</span>
              <span className={`widget-val ${sandboxRunning && !killSwitchEngaged ? 'text-green' : 'text-red'}`}>
                {killSwitchEngaged ? 'Halted' : sandboxRunning ? 'Isolated' : 'Stopped'}
              </span>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;
