import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import CodeGenerator from './components/CodeGenerator';
import XmlVisualizer from './components/XmlVisualizer';
import DocsView from './components/DocsView';
import LandingPage from './components/LandingPage';
import WorkflowGuide from './components/WorkflowGuide';
import { AppTab } from './types';
import { Github, Globe } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.HOME);

  return (
    <div className="flex h-screen bg-[#020617] text-slate-200 overflow-hidden">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        {/* Background mesh for app area */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/10 via-[#020617] to-[#020617] pointer-events-none z-0"></div>

        {/* Content Area */}
        <div className="flex-1 overflow-auto scroll-smooth z-10">
          {activeTab === AppTab.HOME ? (
            <LandingPage onNavigate={setActiveTab} />
          ) : (
            <>
              {/* Internal Header for Tools */}
              <header className="h-16 border-b border-slate-800 bg-[#020617]/80 flex items-center justify-between px-6 backdrop-blur-md sticky top-0 z-20">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-slate-500">Workspace:</span>
                  <span className="text-sm font-bold text-white bg-slate-800/50 px-2 py-0.5 rounded border border-slate-700/50 font-mono">
                    sovereign-flow-v1
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <a 
                    href="https://github.com/google-gemini/sovereign-flow"
                    target="_blank"
                    rel="noopener noreferrer" 
                    className="text-slate-500 hover:text-white transition-colors"
                    title="View Source on GitHub"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                  <div className="h-4 w-px bg-slate-800"></div>
                  
                  {/* Sanitized User Profile -> Community Badge */}
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800">
                    <Globe className="w-3 h-3 text-emerald-500" />
                    <span className="text-xs font-medium text-slate-300">Community Edition</span>
                  </div>
                </div>
              </header>

              <div className="p-6">
                {activeTab === AppTab.GUIDE && <WorkflowGuide onNavigate={setActiveTab} />}
                {activeTab === AppTab.GENERATOR && <CodeGenerator />}
                {activeTab === AppTab.VISUALIZER && <XmlVisualizer />}
                {activeTab === AppTab.DOCS && <DocsView />}
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;