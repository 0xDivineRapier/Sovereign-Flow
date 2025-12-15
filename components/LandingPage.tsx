import React from 'react';
import { ArrowRight, ShieldCheck, Cpu, Zap, Github, Book } from 'lucide-react';
import { AppTab } from '../types';

interface LandingPageProps {
  onNavigate: (tab: AppTab) => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-full flex flex-col bg-[#020617] relative overflow-hidden">
      {/* Background Gradient Mesh */}
      <div className="absolute top-0 left-0 right-0 h-[600px] bg-gradient-to-b from-indigo-900/20 via-slate-950/0 to-slate-950/0 pointer-events-none" />
      
      {/* Hero Section */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 pt-20 pb-16 max-w-5xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                </span>
                <span className="text-xs font-semibold text-indigo-300 tracking-wide uppercase">v1.0.0 • Public</span>
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/50 border border-slate-700/50 backdrop-blur-md">
                <span className="text-xs font-semibold text-slate-300">Open Source</span>
                <span className="text-[10px] text-slate-500 border-l border-slate-700 pl-2">MIT</span>
            </div>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6">
          The Future of <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">Interbank Settlement</span>
        </h1>
        
        <p className="text-lg md:text-xl text-slate-400 max-w-2xl mb-10 leading-relaxed">
          SovereignFlow is an open-source, high-performance Rust & WebAssembly runtime designed for the BIS Nexus network. Parse ISO 20022 messages in nanoseconds and enforce policy with Wasm.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <button 
            onClick={() => onNavigate(AppTab.GUIDE)}
            className="flex items-center justify-center gap-2 px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-lg transition-all shadow-[0_0_20px_rgba(79,70,229,0.3)] hover:shadow-[0_0_30px_rgba(79,70,229,0.5)]"
          >
            Start Workflow
            <ArrowRight className="w-5 h-5" />
          </button>
          <a 
            href="https://github.com/google-gemini/sovereign-flow"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 px-8 py-4 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold rounded-lg border border-slate-700 transition-all"
          >
            <Github className="w-5 h-5" />
            View Source
          </a>
        </div>
      </div>

      {/* Features Grid */}
      <div className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-8">
        <FeatureCard 
          icon={<Zap className="w-6 h-6 text-amber-400" />}
          title="Zero-Copy Parsing"
          description="Optimized Rust parsers for pacs.008 messages. Handle millions of transactions per second with minimal latency."
        />
        <FeatureCard 
          icon={<Cpu className="w-6 h-6 text-cyan-400" />}
          title="Wasm Components"
          description="Deploy hot-swappable policy logic using the WebAssembly Component Model (WASI Preview 2)."
        />
        <FeatureCard 
          icon={<ShieldCheck className="w-6 h-6 text-emerald-400" />}
          title="Sovereign Compliance"
          description="Enforce jurisdictional rules locally. The 'Fail-Closed' architecture ensures strict regulatory adherence."
        />
      </div>

      {/* Code Preview Section */}
      <div className="max-w-5xl mx-auto px-6 pb-24 w-full">
        <div className="bg-slate-900 rounded-xl border border-slate-800 overflow-hidden shadow-2xl relative">
          <div className="absolute top-4 right-4 z-10">
              <span className="text-[10px] bg-slate-800 text-slate-400 px-2 py-1 rounded border border-slate-700 font-mono">MIT License</span>
          </div>
          <div className="flex items-center px-4 py-3 bg-slate-950 border-b border-slate-800">
             <div className="flex gap-2">
               <div className="w-3 h-3 rounded-full bg-slate-700"></div>
               <div className="w-3 h-3 rounded-full bg-slate-700"></div>
               <div className="w-3 h-3 rounded-full bg-slate-700"></div>
             </div>
             <span className="ml-4 text-xs font-mono text-slate-500">lib.rs — ISO 20022 Parser</span>
          </div>
          <div className="p-6 font-mono text-xs md:text-sm text-slate-300 overflow-x-auto">
            <span className="text-pink-400">pub struct</span> <span className="text-yellow-200">CreditTransferTransactionInformation</span> {'{'}
            <br/>
            &nbsp;&nbsp;<span className="text-pink-400">pub</span> pmt_id: <span className="text-yellow-200">PaymentIdentification</span>,
            <br/>
            &nbsp;&nbsp;<span className="text-pink-400">pub</span> interbank_settlement_amount: <span className="text-yellow-200">ActiveCurrencyAndAmount</span>,
            <br/>
            &nbsp;&nbsp;<span className="text-slate-500">// Zero-copy optimization</span>
            <br/>
            &nbsp;&nbsp;<span className="text-pink-400">pub</span> uetr: <span className="text-indigo-300">Uetr</span>,
            <br/>
            {'}'}
          </div>
        </div>
      </div>
    </div>
  );
};

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({ icon, title, description }) => (
  <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 hover:bg-slate-800/50 hover:border-indigo-500/30 transition-all group">
    <div className="mb-4 p-3 bg-slate-950 rounded-lg inline-block border border-slate-800 group-hover:scale-110 transition-transform">
      {icon}
    </div>
    <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-indigo-300 transition-colors">{title}</h3>
    <p className="text-sm text-slate-400 leading-relaxed">{description}</p>
  </div>
);

export default LandingPage;