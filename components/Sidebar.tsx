import React from 'react';
import { LayoutDashboard, FileCode, BookOpen, Hexagon, Home, Github, GitMerge, Workflow } from 'lucide-react';
import { AppTab } from '../types';

interface SidebarProps {
  activeTab: AppTab;
  onTabChange: (tab: AppTab) => void;
}

const Sidebar: React.FC = ({ activeTab, onTabChange }) => {
  const menuItems = [
    { id: AppTab.HOME, label: 'Home', icon: Home },
    { id: AppTab.GUIDE, label: 'Workflow Guide', icon: Workflow },
    { id: AppTab.VISUALIZER, label: 'Message Visualizer', icon: LayoutDashboard },
    { id: AppTab.GENERATOR, label: 'QA Suite', icon: FileCode },
    { id: AppTab.DOCS, label: 'Nexus Specs', icon: BookOpen },
  ];

  return (
    <div className="w-64 bg-[#020617] border-r border-slate-800 flex flex-col h-full z-20">
      <div className="p-6 border-b border-slate-800 flex items-center gap-3">
        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <Hexagon className="w-5 h-5 text-white fill-current" />
        </div>
        <div>
          <h1 className="text-lg font-bold text-white tracking-tight">SovereignFlow</h1>
          <p className="text-[10px] text-indigo-400 font-mono tracking-wider uppercase">Engine v1.0</p>
        </div>
      </div>
      
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onTabChange(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
              activeTab === item.id
                ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 shadow-sm'
                : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200 border border-transparent'
            }`}
          >
            <item.icon className="w-5 h-5" />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800 space-y-4">
        <div className="bg-slate-900/50 rounded-lg p-3 border border-slate-800">
          <p className="text-[10px] text-slate-500 mb-1 uppercase tracking-wider">Gateway Status</p>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)]"></span>
            <span className="text-xs font-mono text-emerald-400">ONLINE</span>
          </div>
        </div>

        <a 
          href="https://github.com/google-gemini/sovereign-flow" 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center gap-3 px-3 py-2 rounded-lg bg-slate-900/50 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 transition-colors group"
        >
          <Github className="w-4 h-4" />
          <div className="flex flex-col">
            <span className="text-xs font-semibold">Open Source</span>
            <span className="text-[10px] text-slate-500 group-hover:text-slate-400">MIT License</span>
          </div>
        </a>
      </div>
    </div>
  );
};

export default Sidebar;