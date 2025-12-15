import React from 'react';
import { ArrowDown, Code, FileSearch, Rocket, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { AppTab } from '../types';

interface WorkflowGuideProps {
  onNavigate: (tab: AppTab) => void;
}

const WorkflowGuide: React.FC<WorkflowGuideProps> = ({ onNavigate }) => {
  const steps = [
    {
      id: 1,
      title: 'Ingest & Validate',
      description: 'Parse raw ISO 20022 XML messages using the zero-copy Rust parser. Validate structure, UETR format, and settlement amounts before processing.',
      icon: Code,
      action: 'Launch Visualizer',
      target: AppTab.VISUALIZER,
      color: 'text-sky-400',
      bg: 'bg-sky-500/10',
      border: 'border-sky-500/20'
    },
    {
      id: 2,
      title: 'Policy Specification',
      description: 'Review the BIS Nexus scheme specifications. Ensure your Wasm policies adhere to the required compliance and routing rules.',
      icon: FileSearch,
      action: 'Read Specs',
      target: AppTab.DOCS,
      color: 'text-indigo-400',
      bg: 'bg-indigo-500/10',
      border: 'border-indigo-500/20'
    },
    {
      id: 3,
      title: 'Reliability Engineering',
      description: 'Generate a comprehensive Rust integration test suite. This verifies that your Policy Engine correctly handles both valid and bandit transaction flows.',
      icon: ShieldCheck,
      action: 'Generate Tests',
      target: AppTab.GENERATOR,
      color: 'text-amber-400',
      bg: 'bg-amber-500/10',
      border: 'border-amber-500/20'
    },
    {
      id: 4,
      title: 'Wasm Deployment',
      description: 'Compile your policy logic to WASI Preview 2 components. Hot-swap the `decision_engine.wasm` module in the runtime without downtime.',
      icon: Rocket,
      action: null, // Conceptual step
      target: null,
      color: 'text-emerald-400',
      bg: 'bg-emerald-500/10',
      border: 'border-emerald-500/20'
    }
  ];

  return (
    <div className="max-w-3xl mx-auto py-8 px-4">
      <div className="mb-10 text-center">
        <h2 className="text-2xl font-bold text-white mb-2">Integration Workflow</h2>
        <p className="text-slate-400">Step-by-step guide to deploying a SovereignFlow Policy Engine.</p>
      </div>

      <div className="relative">
        {/* Connecting Line */}
        <div className="absolute left-6 top-6 bottom-6 w-0.5 bg-slate-800" />

        <div className="space-y-8">
          {steps.map((step, index) => (
            <div key={step.id} className="relative flex gap-6 group">
              {/* Step Indicator */}
              <div className={`relative z-10 flex-shrink-0 w-12 h-12 rounded-full border-2 bg-slate-950 flex items-center justify-center shadow-lg transition-colors ${step.color} ${step.border}`}>
                <step.icon className="w-5 h-5" />
                {index < steps.length - 1 && (
                    <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-slate-800">
                        <ArrowDown className="w-4 h-4" />
                    </div>
                )}
              </div>

              {/* Card */}
              <div className="flex-1 bg-slate-900 rounded-xl border border-slate-800 p-6 shadow-sm hover:border-slate-700 transition-all">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-semibold text-slate-200">
                    <span className="text-slate-500 font-mono text-sm mr-2">0{step.id}.</span>
                    {step.title}
                  </h3>
                  {step.target === null && (
                     <span className="flex items-center gap-1 text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded border border-emerald-500/20">
                        <CheckCircle2 className="w-3 h-3" />
                        RUNTIME READY
                     </span>
                  )}
                </div>
                
                <p className="text-slate-400 text-sm leading-relaxed mb-4">
                  {step.description}
                </p>

                {step.target && (
                  <button
                    onClick={() => onNavigate(step.target!)}
                    className={`text-xs font-semibold px-4 py-2 rounded-lg transition-colors flex items-center gap-2 ${step.bg} ${step.color} hover:bg-opacity-20`}
                  >
                    {step.action}
                    <ArrowDown className="w-3 h-3 -rotate-90" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WorkflowGuide;