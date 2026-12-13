import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => localStorage.getItem('guardloop_theme') || 'dark');
  const [executionMode, setExecutionMode] = useState('SANDBOX');
  const [humanAuthorized, setHumanAuthorized] = useState(false);
  const [sandboxRunning, setSandboxRunning] = useState(true);
  const [killSwitchEngaged, setKillSwitchEngaged] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('guardloop_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const [assessments, setAssessments] = useState([
    {
      id: 'MAPTA-2026-001',
      name: 'DVWA Container Baseline Audit',
      target: '172.18.0.2 (docker://rta-sandbox-dvwa)',
      type: 'Web Application & Service Audit',
      mode: 'Sandbox Mode',
      status: 'Completed',
      findingsCount: 6,
      criticalCount: 2,
      date: '2026-12-10 14:20',
      oodaCycles: 14,
    },
    {
      id: 'MAPTA-2026-002',
      name: 'Juice Shop OODA Reconnaissance',
      target: '172.18.0.3 (docker://rta-sandbox-juiceshop)',
      type: 'OWASP Top 10 Guided Assessment',
      mode: 'Sandbox Mode',
      status: 'Completed',
      findingsCount: 8,
      criticalCount: 1,
      date: '2026-12-11 19:05',
      oodaCycles: 19,
    },
    {
      id: 'MAPTA-2026-003',
      name: 'Internal Lab Ubuntu Target Verification',
      target: '192.168.56.10 (Lab Host-Only)',
      type: 'Network & Service Enumeration',
      mode: 'Authorized Engagement',
      status: 'Active',
      findingsCount: 4,
      criticalCount: 1,
      date: '2026-12-13 11:45',
      oodaCycles: 9,
    },
  ]);

  const [authHistory, setAuthHistory] = useState([
    {
      id: 'AUTH-901',
      timestamp: '2026-12-13 11:40:12',
      actor: 'Lead Researcher',
      action: 'Verified Target Allow-List Entry (192.168.56.10/32)',
      mode: 'Sandbox Mode',
      status: 'Approved',
    },
    {
      id: 'AUTH-902',
      timestamp: '2026-12-13 11:42:05',
      actor: 'Lead Researcher',
      action: 'Initialized Isolated Docker Bridge Network (rta_isolated_net)',
      mode: 'Sandbox Mode',
      status: 'Verified',
    },
  ]);

  const addAssessment = (newAssessment) => {
    setAssessments((prev) => [newAssessment, ...prev]);
  };

  const logAuthEvent = (action, status = 'Logged') => {
    const entry = {
      id: `AUTH-${Math.floor(903 + Math.random() * 90)}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      actor: 'Authorized Operator',
      action,
      mode: executionMode === 'SANDBOX' ? 'Sandbox Mode' : 'Authorized Engagement Mode',
      status,
    };
    setAuthHistory((prev) => [entry, ...prev]);
  };

  const toggleKillSwitch = () => {
    const nextState = !killSwitchEngaged;
    setKillSwitchEngaged(nextState);
    if (nextState) {
      setSandboxRunning(false);
      logAuthEvent('EMERGENCY KILL SWITCH ENGAGED — All agent actions halted', 'HALTED');
    } else {
      logAuthEvent('Emergency Kill Switch Reset by Operator', 'STANDBY');
    }
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        executionMode,
        setExecutionMode,
        humanAuthorized,
        setHumanAuthorized,
        sandboxRunning,
        setSandboxRunning,
        killSwitchEngaged,
        toggleKillSwitch,
        sidebarOpen,
        setSidebarOpen,
        assessments,
        addAssessment,
        authHistory,
        logAuthEvent,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
