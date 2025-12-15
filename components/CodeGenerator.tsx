import React, { useState } from 'react';
import { generateRustModule } from '../services/geminiService';
import { RustGenerationState } from '../types';
import { Download, Play, RefreshCw, AlertTriangle, FileCode, TestTube2 } from 'lucide-react';

const CodeGenerator: React.FC = () => {
  const [state, setState] = useState<RustGenerationState>({
    code: '',
    loading: false,
    error: null,
  });

  const handleGenerate = async () => {
    setState((prev) => ({ ...prev, loading: true, error: null }));
    try {
      const code = await generateRustModule();
      setState({ code, loading: false, error: null });
    } catch (err: any) {
      setState({ code: '', loading: false, error: err.message });
    }
  };

  return (
    <div className="flex flex-col h-full space-y-4">
      <div className="flex items-start justify-between bg-slate-900 p-6 rounded-xl border border-slate-800 shadow-sm">
        <div className="max-w-2xl">
          <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
            <TestTube2 className="w-5 h-5 text-amber-500" />
            Integration Test Suite
          </h2>
          <p className="text-slate-400 text-sm leading-relaxed mb-4">
            Generates a comprehensive Rust integration test module (<code>tests/integration.rs</code>). 
            This suite validates the end-to-end flow: parsing raw <strong>ISO 20022 XML</strong>, passing context to the <strong>Wasm Host</strong>, and asserting the Policy Engine's routing decisions.
          </p>
          <div className="flex gap-3">
            <button
              onClick={handleGenerate}
              disabled={state.loading}
              className="flex items-center gap-2 px-5 py-2.5 bg-amber-600 hover:bg-amber-500 active:bg-amber-700 text-white text-sm font-semibold rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-amber-900/20"
            >
              {state.loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Generating Tests...
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-current" />
                  Generate Test Suite
                </>
              )}
            </button>
            {state.code && (
              <button 
                className="flex items-center gap-2 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-medium rounded-lg transition-all border border-slate-700"
                onClick={() => {
                   navigator.clipboard.writeText(state.code);
                   alert("Rust code copied to clipboard");
                }}
              >
                <Download className="w-4 h-4" />
                Copy
              </button>
            )}
          </div>
        </div>
        
        {/* Requirement Badge */}
        <div className="hidden lg:block bg-slate-950 p-4 rounded-lg border border-slate-800/50 w-64">
          <h3 className="text-xs font-bold text-slate-500 uppercase mb-3">Test Coverage</h3>
          <ul className="space-y-2">
            {[
              "Scope: End-to-End",
              "Runner: Tokio / Wasmtime",
              "Data: ISO 20022 Mocks",
              "Checks: Policy Enforcement",
              "Safety: Panic Handling"
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-2 text-xs text-slate-400">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex-1 bg-slate-950 rounded-xl border border-slate-800 overflow-hidden flex flex-col relative">
        <div className="flex items-center justify-between px-4 py-2 bg-slate-900 border-b border-slate-800">
            <div className="flex items-center gap-2">
                <FileCode className="w-4 h-4 text-slate-500" />
                <span className="text-xs font-mono text-slate-400">tests/integration.rs</span>
            </div>
        </div>

        {state.error && (
            <div className="absolute inset-0 z-10 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm">
                <div className="bg-rose-900/20 border border-rose-800 p-6 rounded-xl max-w-md text-center">
                    <AlertTriangle className="w-10 h-10 text-rose-500 mx-auto mb-3" />
                    <h3 className="text-rose-400 font-semibold mb-2">Generation Failed</h3>
                    <p className="text-sm text-rose-300/80">{state.error}</p>
                </div>
            </div>
        )}

        <div className="flex-1 overflow-auto relative group">
          {state.code ? (
            <pre className="p-6 text-sm font-mono text-slate-300 leading-relaxed">
              <code dangerouslySetInnerHTML={{ __html: state.code.replace(/</g, '&lt;').replace(/>/g, '&gt;') }} />
            </pre>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-slate-600">
              <TestTube2 className="w-12 h-12 mb-4 opacity-20" />
              <p className="text-sm">Click "Generate Test Suite" to build the integration tests.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CodeGenerator;