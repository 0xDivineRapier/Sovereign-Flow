import React, { useState, useEffect, useMemo } from 'react';
import { AlertCircle, CheckCircle, Code, ArrowRight, FileJson } from 'lucide-react';
import { ParsedPacs008 } from '../types';

const SAMPLE_XML = `<?xml version="1.0" encoding="UTF-8"?>
<Document xmlns="urn:iso:std:iso:20022:tech:xsd:pacs.008.001.08">
  <FIToFICstmrCdtTrf>
    <GrpHdr>
      <MsgId>NEXUS-20231027-001</MsgId>
      <CreDtTm>2023-10-27T10:30:00Z</CreDtTm>
      <NbOfTxs>1</NbOfTxs>
      <SttlmInf>
        <SttlmMtd>CLRG</SttlmMtd>
      </SttlmInf>
    </GrpHdr>
    <CdtTrfTxInf>
      <PmtId>
        <EndToEndId>E2E-123456789</EndToEndId>
        <TxId>TXID-987654321</TxId>
        <UETR>550e8400-e29b-41d4-a716-446655440000</UETR>
      </PmtId>
      <IntrBkSttlmAmt Ccy="USD">15000.00</IntrBkSttlmAmt>
      <InstgAgt>
        <FinInstnId>
          <BICFI>NEXUSUS33</BICFI>
        </FinInstnId>
      </InstgAgt>
      <InstdAgt>
        <FinInstnId>
          <BICFI>NEXUSGB22</BICFI>
        </FinInstnId>
      </InstdAgt>
    </CdtTrfTxInf>
  </FIToFICstmrCdtTrf>
</Document>`;

const XmlVisualizer: React.FC = () => {
  const [xmlInput, setXmlInput] = useState(SAMPLE_XML);
  const [parsedData, setParsedData] = useState<ParsedPacs008 | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    parseXml(xmlInput);
  }, [xmlInput]);

  const parseXml = (xml: string) => {
    try {
      const parser = new DOMParser();
      const doc = parser.parseFromString(xml, "text/xml");

      const parseError = doc.querySelector("parsererror");
      if (parseError) {
        throw new Error("Invalid XML format");
      }

      // Helper to safely get text content
      const getText = (selector: string, parent: Element | Document = doc) => 
        parent.querySelector(selector)?.textContent || 'N/A';
      
      const getAttr = (selector: string, attr: string, parent: Element | Document = doc) =>
        parent.querySelector(selector)?.getAttribute(attr) || 'UNK';

      const uetr = getText("UETR");
      
      // Simple regex for UUID v4 validation visual check
      const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
      const isValidUetr = uuidRegex.test(uetr);

      const parsed: ParsedPacs008 = {
        msgId: getText("MsgId"),
        creDtTm: getText("CreDtTm"),
        nbOfTxs: getText("NbOfTxs"),
        sttlmAmt: {
          value: parseFloat(getText("IntrBkSttlmAmt") || "0"),
          currency: getAttr("IntrBkSttlmAmt", "Ccy")
        },
        instgAgtBic: getText("InstgAgt > FinInstnId > BICFI"),
        instdAgtBic: getText("InstdAgt > FinInstnId > BICFI"),
        endToEndId: getText("EndToEndId"),
        uetr,
        isValidUetr
      };

      setParsedData(parsed);
      setError(null);
    } catch (err) {
      setError("Failed to parse XML structure. Ensure it complies with pacs.008.");
      setParsedData(null);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full">
      {/* Input Section */}
      <div className="flex flex-col h-full bg-slate-900 rounded-xl border border-slate-800 overflow-hidden shadow-sm">
        <div className="px-4 py-3 border-b border-slate-800 bg-slate-800/30 flex justify-between items-center">
          <h2 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
            <Code className="w-4 h-4 text-sky-400" />
            Input XML (pacs.008)
          </h2>
          <span className="text-xs text-slate-500 font-mono">UTF-8</span>
        </div>
        <textarea
          className="flex-1 bg-slate-950 p-4 font-mono text-xs text-slate-300 resize-none focus:outline-none focus:ring-1 focus:ring-sky-500/50 leading-relaxed"
          value={xmlInput}
          onChange={(e) => setXmlInput(e.target.value)}
          spellCheck={false}
        />
        {error && (
          <div className="px-4 py-2 bg-rose-500/10 border-t border-rose-500/20 text-rose-400 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4" />
            {error}
          </div>
        )}
      </div>

      {/* Visualization Section */}
      <div className="flex flex-col h-full bg-slate-900 rounded-xl border border-slate-800 overflow-hidden shadow-sm">
        <div className="px-4 py-3 border-b border-slate-800 bg-slate-800/30">
          <h2 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
            <FileJson className="w-4 h-4 text-emerald-400" />
            Parsed Struct View
          </h2>
        </div>
        
        <div className="flex-1 bg-slate-900/50 p-6 overflow-y-auto">
          {parsedData ? (
            <div className="space-y-6">
              {/* Header Group */}
              <div className="relative pl-6 border-l-2 border-slate-700">
                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-slate-700 border-4 border-slate-900"></div>
                <h3 className="text-xs font-mono text-slate-500 mb-3 uppercase tracking-wider">Group Header</h3>
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Message ID" value={parsedData.msgId} />
                  <Field label="Created" value={parsedData.creDtTm} />
                  <Field label="Num Tx" value={parsedData.nbOfTxs} />
                </div>
              </div>

              {/* Transaction Group */}
              <div className="relative pl-6 border-l-2 border-emerald-500/30">
                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-emerald-500 border-4 border-slate-900"></div>
                <h3 className="text-xs font-mono text-emerald-500/70 mb-3 uppercase tracking-wider">Transaction Info</h3>
                
                <div className="bg-slate-950 rounded-lg p-4 mb-4 border border-slate-800">
                   <div className="flex items-start justify-between">
                     <div>
                       <p className="text-xs text-slate-500 mb-1">Settlement Amount</p>
                       <p className="text-2xl font-mono text-white">
                         {parsedData.sttlmAmt.currency} <span className="text-emerald-400">{parsedData.sttlmAmt.value.toFixed(2)}</span>
                       </p>
                     </div>
                     <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800 border border-slate-700">
                        <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                        <span className="text-xs font-medium text-slate-300">CLRG</span>
                     </div>
                   </div>
                </div>

                <div className="space-y-4">
                  <Field label="End To End ID" value={parsedData.endToEndId} code />
                  
                  {/* UETR with Validation */}
                  <div className="flex flex-col gap-1">
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-slate-500 font-medium">UETR (Unique Tracker)</span>
                      {parsedData.isValidUetr ? (
                        <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/20 flex items-center gap-1">
                          <CheckCircle className="w-3 h-3" /> Valid UUID v4
                        </span>
                      ) : (
                         <span className="text-[10px] bg-rose-500/10 text-rose-400 px-2 py-0.5 rounded border border-rose-500/20 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> Invalid Format
                        </span>
                      )}
                    </div>
                    <div className={`font-mono text-sm px-3 py-2 rounded bg-slate-950 border ${parsedData.isValidUetr ? 'border-slate-800 text-slate-300' : 'border-rose-900/50 text-rose-300'}`}>
                      {parsedData.uetr}
                    </div>
                  </div>

                  {/* Agents */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                     <div className="p-3 bg-slate-800/30 rounded border border-slate-800/50">
                        <p className="text-[10px] text-slate-500 uppercase mb-1">Instructing Agent</p>
                        <p className="font-mono text-sm text-sky-300">{parsedData.instgAgtBic}</p>
                     </div>
                     <div className="flex items-center justify-center text-slate-600">
                        <ArrowRight className="w-4 h-4" />
                     </div>
                     <div className="p-3 bg-slate-800/30 rounded border border-slate-800/50 text-right">
                        <p className="text-[10px] text-slate-500 uppercase mb-1">Instructed Agent</p>
                        <p className="font-mono text-sm text-sky-300">{parsedData.instdAgtBic}</p>
                     </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-slate-600 gap-2">
              <FileJson className="w-10 h-10 opacity-50" />
              <p className="text-sm">Awaiting Valid XML Input</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const Field: React.FC<{ label: string; value: string; code?: boolean }> = ({ label, value, code }) => (
  <div>
    <p className="text-xs text-slate-500 font-medium mb-1">{label}</p>
    <p className={`text-sm text-slate-300 ${code ? 'font-mono' : ''} truncate`} title={value}>
      {value}
    </p>
  </div>
);

export default XmlVisualizer;
