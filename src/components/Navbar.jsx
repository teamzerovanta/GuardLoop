import React from 'react';
import { Menu, ShieldCheck, OctagonAlert, Sun, Moon } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import StatusBadge from './StatusBadge';

const Navbar = () => {
  const {
    theme,
    toggleTheme,
    sidebarOpen,
    setSidebarOpen,
    executionMode,
    sandboxRunning,
    killSwitchEngaged,
    toggleKillSwitch,
  } = useAppContext();

  return (
    <header className="navbar">
      <div className="navbar-left">
        <button
          type="button"
          className="icon-btn"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          aria-label="Toggle Sidebar"
        >
          <Menu size={18} />
        </button>
        <div className="breadcrumb-title">
          <span>GuardLoop</span>
          <span className="crumb-sep">/</span>
          <span className="crumb-sub">MAPTA Vulnerability Assessment</span>
        </div>
      </div>

      <div className="navbar-right">
        <div className="nav-security-group">
          <StatusBadge
            label={executionMode === 'SANDBOX' ? 'Sandbox Mode' : 'Authorized Engagement'}
            variant={executionMode === 'SANDBOX' ? 'cyan' : 'warning'}
          />
          <StatusBadge
            label={sandboxRunning && !killSwitchEngaged ? 'Isolation Active' : 'Halted'}
            variant={sandboxRunning && !killSwitchEngaged ? 'success' : 'danger'}
          />
          <button
            type="button"
            className={`kill-switch-btn ${killSwitchEngaged ? 'engaged' : ''}`}
            onClick={toggleKillSwitch}
          >
            {killSwitchEngaged ? <ShieldCheck size={14} /> : <OctagonAlert size={14} />}
            <span>{killSwitchEngaged ? 'Reset Kill Switch' : 'Kill Switch'}</span>
          </button>
        </div>

        <span className="nav-divider" aria-hidden="true" />

        <button
          type="button"
          className="icon-btn"
          onClick={toggleTheme}
          title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          aria-label="Toggle Theme"
        >
          {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
        </button>
      </div>
    </header>
  );
};

export default Navbar;
