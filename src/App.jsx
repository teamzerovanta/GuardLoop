import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import NewAssessment from './pages/NewAssessment';
import AgentActivity from './pages/AgentActivity';
import KnowledgeBase from './pages/KnowledgeBase';
import Vulnerabilities from './pages/Vulnerabilities';
import Reports from './pages/Reports';
import SandboxScope from './pages/SandboxScope';
import SafetyCenter from './pages/SafetyCenter';
import Settings from './pages/Settings';

function App() {
  return (
    <AppProvider>
      <BrowserRouter basename="/GuardLoop">
        <div className="app-shell">
          <Sidebar />
          <div className="main-wrapper">
            <Navbar />
            <main className="content-area">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/new-assessment" element={<NewAssessment />} />
                <Route path="/agent-activity" element={<AgentActivity />} />
                <Route path="/knowledge-base" element={<KnowledgeBase />} />
                <Route path="/vulnerabilities" element={<Vulnerabilities />} />
                <Route path="/reports" element={<Reports />} />
                <Route path="/sandbox-scope" element={<SandboxScope />} />
                <Route path="/safety-center" element={<SafetyCenter />} />
                <Route path="/settings" element={<Settings />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
          </div>
        </div>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;

