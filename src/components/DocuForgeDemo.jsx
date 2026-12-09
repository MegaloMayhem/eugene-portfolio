import React, { useState, useRef } from 'react';
import { 
  FileText, ShieldAlert, CheckCircle, ArrowRight, RefreshCw, 
  AlertTriangle, Download, Upload, Code2, FileCode 
} from 'lucide-react';

const SAMPLE_DOCS = {
  contract: "NON-DISCLOSURE AGREEMENT\nBetween John Doe (SSN: 000-12-3456) residing at 742 Evergreen Terrace, Springfield, and Acme Corp.\nMonthly retaining fee: $14,500. Credit Card on file: 4111-2222-3333-4444.",
  invoice: "INVOICE #9812\nBilled To: Alice Smith, 102 West Avenue, New York, NY.\nTax ID: 99-8877665\nTotal Payable: $4,200.00 via Bank Account: 123456789 (Routing: 987654321).",
  statement: "CONFIDENTIAL BANK STATEMENT\nAccount Holder: Carlos Oco\nRouting: 021000021 | Account No: 887261928\nClosing Balance: $32,450.80. Home Address: San Jose, Bulacan."
};

export default function DocuForgeDemo() {
  const [selectedText, setSelectedText] = useState(SAMPLE_DOCS.contract);
  const [auditResult, setAuditResult] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('json');
  const [hoveredEntity, setHoveredEntity] = useState(null);
  const fileInputRef = useRef(null);


 
  const runAudit = async (contentToSend, isRawFile = false) => {
    const activeText = contentToSend || selectedText;
    if (!isRawFile && typeof activeText === 'string') {
      const words = activeText.trim().split(/\s+/).filter(Boolean).length;
      if (words > 3000) {
        setErrorMessage(`Input exceeds the 3,000-word limit (${words} words). Please reduce text size.`);
        return;
      }
    }

    setLoading(true);
    setErrorMessage(null);
    try {
      const formData = new FormData();
      if (isRawFile) {
        formData.append("file", contentToSend);
      } else {
        formData.append("text_content", contentToSend || selectedText);
      }



      const res = await fetch("https://docuforge-backend-c82o.onrender.com/api/audit", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.detail || "Audit execution failed.");
      }

      setAuditResult(data);
      if (data.sanitized_text && isRawFile) {
        setSelectedText(data.sanitized_text);
      }
    } catch (err) {
      console.error("Audit error:", err);
      setErrorMessage(err.message);
      setAuditResult(null);
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const lowerName = file.name.toLowerCase();
    if (lowerName.endsWith('.pdf') || lowerName.endsWith('.docx')) {
      runAudit(file, true);
    } else {
      const reader = new FileReader();
      reader.onload = (event) => {
        setSelectedText(event.target.result);
        setAuditResult(null);
        setErrorMessage(null);
      };
      reader.readAsText(file);
    }
    e.target.value = '';
  };

  const loadSample = (type) => {
    setSelectedText(SAMPLE_DOCS[type]);
    setAuditResult(null);
    setErrorMessage(null);
  };

  const exportCleanDoc = () => {
    if (!auditResult) return;
    const blob = new Blob([auditResult.sanitized_text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "DocuForge_Sanitized_Output.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  const renderHighlightedDocument = () => {
    if (!auditResult?.entities_detected?.length) {
      return (
        <textarea style={{ height: "100%", minHeight: "100%" }}
          className="w-full flex-1 h-full bg-slate-950/60 border border-slate-800/80 rounded-lg p-4 font-mono text-xs text-slate-300 resize-none focus:outline-none focus:border-cyan-500/50"
          value={selectedText}
          onChange={(e) => setSelectedText(e.target.value)}
        />
      );
    }

    const targets = auditResult.entities_detected.map(e => e.original_text).filter(Boolean);
    const regex = new RegExp(`(${targets.map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi');
    const parts = selectedText.split(regex);

    return (
      <div className="w-full flex-1 h-full bg-slate-950/60 border border-slate-800/80 rounded-lg p-4 font-mono text-xs text-slate-300 overflow-y-auto whitespace-pre-wrap leading-relaxed">
        {parts.map((part, i) => {
          const match = auditResult.entities_detected.find(
            e => e.original_text.toLowerCase() === part.toLowerCase()
          );
          if (match) {
            const isHovered = hoveredEntity === match.original_text;
            return (
              <mark
                key={i}
                className={`transition px-1 py-0.5 rounded ${
                  isHovered 
                    ? 'bg-rose-500 text-white font-bold ring-2 ring-rose-300' 
                    : 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                }`}
              >
                {part}
              </mark>
            );
          }
          return <span key={i}>{part}</span>;
        })}
      </div>
    );
  };

  return (
    <div className="h-[calc(100vh-4.5rem)] 2xl:h-[calc(100vh-5rem)] min-h-[540px] overflow-hidden w-full bg-zinc-950 text-slate-100 flex flex-col px-6 sm:px-10 lg:px-14 2xl:px-20 py-4">
      {/* Header */}
      <header className="flex flex-wrap justify-between items-center gap-4 pb-4 border-b border-slate-800 w-full">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            <span className="text-cyan-400">DocuForge</span> AI
          </h1>
          <p className="text-xs text-slate-400 mt-1">Enterprise Compliance & Redaction Engine • Max 5 Pages / 3,000 Words (Portfolio demo only)</p>
        </div>

        <div className="flex items-center gap-2">
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileUpload} 
            accept=".pdf,.docx,.txt" 
            className="hidden" 
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="px-3 py-1.5 text-xs bg-slate-800 hover:bg-slate-700 rounded-md border border-slate-700 transition flex items-center gap-1.5 cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5 text-cyan-400" /> Upload File (Max 5 pgs / 3k words)
          </button>
          <div className="h-4 w-px bg-slate-800 mx-1" />
          {['contract', 'invoice', 'statement'].map((type) => (
            <button
              key={type}
              onClick={() => loadSample(type)}
              className="px-3 py-1.5 text-xs bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-md border border-slate-800 transition capitalize cursor-pointer"
            >
              {type}
            </button>
          ))}
        </div>
      </header>

      {/* Split-Screen Workspace */}
      <main className="flex-1 flex flex-col lg:flex-row items-stretch gap-6 mt-4 w-full h-full min-h-0 overflow-hidden">
        {/* Left Panel: Document View */}
        <section className="flex-1 flex flex-col bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-xl min-h-0">
          <div className="px-4 py-3 bg-slate-900/80 border-b border-slate-800 flex justify-between items-center">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-2">
              <FileText className="w-4 h-4 text-cyan-400" /> Source Document View
            </span>
            <button
              onClick={() => runAudit(selectedText)}
              disabled={loading}
              className="px-4 py-1.5 text-xs font-medium bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold rounded-md transition flex items-center gap-1.5 disabled:opacity-50 cursor-pointer shadow-lg shadow-cyan-950/50"
            >
              {loading ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : "Run Compliance Audit"}
            </button>
          </div>
          <div className="flex-1 p-4 min-h-0 flex flex-col overflow-y-auto">
            {renderHighlightedDocument()}
          </div>
        </section>

        {/* Right Panel: Audit Logs & Output */}
        <section className="flex-1 flex flex-col bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-xl min-h-0">
          <div className="px-4 py-3 bg-slate-900/80 border-b border-slate-800 flex justify-between items-center">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-amber-400" /> Compliance & Structured Extraction
            </span>
            {auditResult && (
              <div className="flex items-center gap-2">
                {auditResult.token_savings_metrics?.overhead_reduction_pct > 0 && (
                  <span className="text-xs bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 px-2 py-0.5 rounded">
                    {auditResult.token_savings_metrics.overhead_reduction_pct}% Boilerplate Stripped
                  </span>
                )}
                <button
                  onClick={exportCleanDoc}
                  className="px-2.5 py-1 text-xs bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded flex items-center gap-1 transition cursor-pointer"
                >
                  <Download className="w-3 h-3" /> Export Clean Doc
                </button>
                <span className="text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-1 rounded flex items-center gap-1">
                  <CheckCircle className="w-3 h-3" /> Verified
                </span>
              </div>
            )}
          </div>

          <div className="flex-1 p-4 overflow-y-auto space-y-4">
            {errorMessage && (
              <div className="p-4 bg-rose-500/10 border border-rose-500/30 rounded-lg text-rose-400 text-xs flex gap-3 items-start">
                <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold mb-1">Audit Failed:</div>
                  <div className="font-mono">{errorMessage}</div>
                </div>
              </div>
            )}

            {!auditResult && !loading && !errorMessage && (
              <div className="h-full flex flex-col items-center justify-center text-slate-500 text-xs">
                Select a document or upload a file and run audit to evaluate PII and schema extraction.
              </div>
            )}

            {loading && (
              <div className="h-full flex flex-col items-center justify-center text-cyan-400 text-xs gap-3">
                <RefreshCw className="w-6 h-6 animate-spin" />
                <span>Running Token Redaction & Schema Transformation Pipeline...</span>
              </div>
            )}

            {auditResult && (
              <>
                {/* Summary */}
                <div>
                  <h4 className="text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Document Summary</h4>
                  <p className="p-3 bg-slate-950 rounded-lg border border-slate-800 text-xs text-slate-300 leading-relaxed">
                    {auditResult.document_summary}
                  </p>
                </div>

                {/* Detected PII Flags */}
                <div>
                  <h4 className="text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">
                    Flagged PII Entities ({auditResult.entities_detected?.length || 0})
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {auditResult.entities_detected?.map((item, idx) => (
                      <div
                        key={idx}
                        onMouseEnter={() => setHoveredEntity(item.original_text)}
                        onMouseLeave={() => setHoveredEntity(null)}
                        className="bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/20 text-rose-300 px-2.5 py-1.5 rounded text-xs flex items-center gap-2 cursor-pointer transition"
                      >
                        <span className="font-semibold text-rose-400">{item.category}:</span>
                        <span>{item.original_text}</span>
                        <ArrowRight className="w-3 h-3 text-slate-500" />
                        <span className="text-emerald-400 font-mono">{item.redacted_text}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Sanitized Output */}
                <div>
                  <h4 className="text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Sanitized Document</h4>
                  <pre className="p-3 bg-slate-950 rounded-lg border border-slate-800 text-xs text-slate-300 whitespace-pre-wrap font-mono">
                    {auditResult.sanitized_text}
                  </pre>
                </div>

                {/* Structured Schema Diff */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      Structured Schema Diff
                    </h4>
                    <div className="flex bg-slate-950 rounded-md p-0.5 border border-slate-800 text-xs">
                      <button
                        onClick={() => setActiveTab('json')}
                        className={`px-3 py-1 rounded flex items-center gap-1.5 transition ${
                          activeTab === 'json' ? 'bg-cyan-500 text-slate-950 font-semibold' : 'text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        <Code2 className="w-3 h-3" /> JSON
                      </button>
                      <button
                        onClick={() => setActiveTab('xml')}
                        className={`px-3 py-1 rounded flex items-center gap-1.5 transition ${
                          activeTab === 'xml' ? 'bg-cyan-500 text-slate-950 font-semibold' : 'text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        <FileCode className="w-3 h-3" /> XML
                      </button>
                    </div>
                  </div>

                  <pre className="p-3 bg-slate-950 rounded-lg border border-slate-800 text-xs font-mono text-cyan-300 overflow-x-auto max-h-60">
                    {activeTab === 'json' 
                      ? JSON.stringify(auditResult.structured_json, null, 2)
                      : auditResult.structured_xml
                    }
                  </pre>
                </div>
              </>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}





