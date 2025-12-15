import React from 'react';
import { ExternalLink, Shield } from 'lucide-react';

const DocsView: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-8 py-4">
      <div className="bg-slate-900 rounded-xl p-8 border border-slate-800">
        <h1 className="text-2xl font-bold text-white mb-4">ISO 20022 Integration Guide</h1>
        <p className="text-slate-400 mb-6">
          The NexusCore Engine ensures compliance with the BIS Nexus scheme. This module specifically targets 
          the <strong>pacs.008.001.08</strong> (Financial Institution to Financial Institution Customer Credit Transfer) message definition.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="p-4 bg-slate-950 rounded-lg border border-slate-800">
                <h3 className="text-emerald-400 font-mono text-sm mb-2">Required Fields</h3>
                <ul className="text-sm text-slate-400 space-y-1 list-disc pl-4">
                    <li>MsgId (Message Identification)</li>
                    <li>CreDtTm (Creation Date Time)</li>
                    <li>NbOfTxs (Number of Transactions)</li>
                    <li>SttlmInf (Settlement Info)</li>
                    <li>InstgAgt & InstdAgt (BICFI)</li>
                </ul>
            </div>
            <div className="p-4 bg-slate-950 rounded-lg border border-slate-800">
                <h3 className="text-sky-400 font-mono text-sm mb-2">Validation Rules</h3>
                <ul className="text-sm text-slate-400 space-y-1 list-disc pl-4">
                    <li>UETR must be a valid UUID v4.</li>
                    <li>Settlement Amount must include Currency (ISO 4217).</li>
                    <li>ServiceLevel codes must match Nexus enum.</li>
                    <li>Strict namespace validation.</li>
                </ul>
            </div>
        </div>

        <div className="flex items-center gap-4 pt-6 border-t border-slate-800">
            <a 
              href="https://www.iso20022.org/iso-20022-message-definitions?exp=pacs.008" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-emerald-500 hover:text-emerald-400"
            >
                <ExternalLink className="w-4 h-4" />
                View Full Spec on ISO20022.org
            </a>
            <a 
              href="https://www.bis.org/about/bisih/topics/fmis/nexus.htm" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-emerald-500 hover:text-emerald-400"
            >
                <Shield className="w-4 h-4" />
                BIS Nexus Security Guidelines
            </a>
        </div>
      </div>
    </div>
  );
};

export default DocsView;