import { useState, useEffect, useRef } from 'react';
import {
  Send,
  RotateCcw,
  ShieldCheck,
  ShieldAlert,
  Terminal,
  Database,
  Bot,
  User,
  Sparkles,
  ExternalLink,
  Cpu,
  CheckCircle2,
  XCircle,
  Clock
} from 'lucide-react';

const API_BASE = 'https://reservibe-backend.onrender.com';

const SCENARIO_CHIPS = [
  {
    id: 'refund',
    label: 'Cancel Order & Refund',
    badge: 'ACID Write',
    prompt: 'Cancel order ORD-991 and issue a refund because I found a cheaper price elsewhere.'
  },
  {
    id: 'soldout',
    label: 'Sold-Out Flight Edge Case',
    badge: 'Inventory Guard',
    prompt: 'Book 2 seats on flight FLT-202 to Tokyo.'
  },
  {
    id: 'conflict',
    label: 'Reschedule Conflicting Slot',
    badge: 'Collision Check',
    prompt: 'Reschedule my clinic appointment RES-501 to 2026-11-26 15:00.'
  }
];

export default function ReserVibeDemo() {
  const [messages, setMessages] = useState([
    {
      role: 'agent',
      text: 'ReserVibe AI online. Authenticated as USR-104. Select a scenario chip above or type a transactional request to watch the ReAct loop, security guardrails, and SQLite state mutate in real time.'
    }
  ]);
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [traces, setTraces] = useState([]);
  const [guardrails, setGuardrails] = useState([]);
  const [dbDiffs, setDbDiffs] = useState([]);
  const [dbSnapshot, setDbSnapshot] = useState({ orders: [], tickets: [], reservations: [] });
  const [activeTab, setActiveTab] = useState('orders');
  const [latencyMs, setLatencyMs] = useState(null);
  const chatEndRef = useRef(null);

  const fetchDb = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/db`);
      const data = await res.json();
      setDbSnapshot(data);
    } catch (err) {
      console.error('DB fetch error:', err);
    }
  };

  useEffect(() => {
    const initFreshSession = async () => {
      try {
        const res = await fetch(`${API_BASE}/api/reset`, { method: 'POST' });
        const data = await res.json();
        setDbSnapshot(data.db_snapshot);
      } catch (err) {
        console.error('DB init error:', err);
      }
    };
    initFreshSession();
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleReset = async () => {
    setIsStreaming(true);
    try {
      const res = await fetch(`${API_BASE}/api/reset`, { method: 'POST' });
      const data = await res.json();
      setDbSnapshot(data.db_snapshot);
      setTraces([]);
      setGuardrails([]);
      setDbDiffs([]);
      setLatencyMs(null);
      setMessages([
        {
          role: 'agent',
          text: 'Database restored to initial state (ORD-991: PROCESSING, FLT-202: 0 seats, RES-501: 14:00). Ready for next test.'
        }
      ]);
    } finally {
      setIsStreaming(false);
    }
  };

  const sendMessage = async (promptText) => {
    const query = (promptText || input).trim();
    if (!query || isStreaming) return;

    setInput('');
    setIsStreaming(true);
    setTraces([]);
    setGuardrails([]);
    setDbDiffs([]);
    setLatencyMs(null);

    setMessages((prev) => [...prev, { role: 'user', text: query }]);

    try {
      const response = await fetch(`${API_BASE}/api/chat/stream`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          user_id: 'USR-104',
          history: messages
        })
      });

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        const lines = buffer.split('\n\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          if (!line.startsWith('data: ')) continue;
          const event = JSON.parse(line.slice(6));

          if (event.type === 'thought') {
            setTraces((prev) => [...prev, { kind: 'thought', step: event.step, content: event.content }]);
          } else if (event.type === 'tool_call') {
            setTraces((prev) => [
              ...prev,
              { kind: 'tool_call', step: event.step, tool: event.tool, params: event.params }
            ]);
            if (event.tool === 'cancel_order') setActiveTab('orders');
            if (event.tool === 'book_ticket') setActiveTab('tickets');
            if (event.tool === 'reschedule_reservation') setActiveTab('reservations');
          } else if (event.type === 'guardrail') {
            setGuardrails((prev) => [...prev, event.data]);
          } else if (event.type === 'db_diff') {
            setDbDiffs((prev) => [...prev, event.data]);
          } else if (event.type === 'observation') {
            setTraces((prev) => [...prev, { kind: 'observation', step: event.step, result: event.result }]);
            if (event.db_snapshot) setDbSnapshot(event.db_snapshot);
          } else if (event.type === 'final_answer') {
            setLatencyMs(event.latency_ms);
            if (event.db_snapshot) setDbSnapshot(event.db_snapshot);
            setMessages((prev) => [...prev, { role: 'agent', text: event.content }]);
          }
        }
      }
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: 'agent', text: 'Connection error: Ensure FastAPI is running on port 8000.' }
      ]);
    } finally {
      setIsStreaming(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-5rem)] lg:min-h-0 lg:h-full lg:overflow-hidden w-full bg-zinc-950 text-zinc-100 flex flex-col justify-between px-6 sm:px-10 lg:px-14 2xl:px-20 py-4">
      <div className="w-full flex flex-col gap-4 flex-1 min-h-0">
        {/* TOP BAR */}
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800/80 pb-4">
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="text-2xl font-bold tracking-tight text-white">
                ReserVibe <span className="text-emerald-400">AI</span>
              </h1>
              <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                ReAct + Guardrail Engine
              </span>
            </div>
            <p className="text-xs text-zinc-400 mt-0.5">
              Autonomous E-Commerce & Reservation Action Agent â€¢ Real-Time SQLite Mutation & Auth Inspector
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href="https://t.me/ReserVibe_AI_bot"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-emerald-500/40 text-zinc-300 transition"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Also live on Telegram: <span className="text-emerald-400 font-medium">@ReserVibe_AI_bot</span>
              <ExternalLink className="w-3 h-3 text-zinc-500" />
            </a>

            <button
              onClick={handleReset}
              disabled={isStreaming}
              className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-200 transition cursor-pointer disabled:opacity-50"
            >
              <RotateCcw className="w-3.5 h-3.5 text-amber-400" />
              Reset DB
            </button>
          </div>
        </header>

        {/* ONE-CLICK SCENARIO CHIPS */}
        <div className="flex flex-wrap items-center justify-between gap-2 bg-[#121216] border border-zinc-800/90 rounded-xl px-4 py-2.5">
          <div className="flex items-center gap-2 text-xs text-zinc-400">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <span className="font-medium text-zinc-300">One-Click Test Scenarios:</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {SCENARIO_CHIPS.map((chip) => (
              <button
                key={chip.id}
                onClick={() => sendMessage(chip.prompt)}
                disabled={isStreaming}
                className="group flex items-center gap-2 text-xs px-3 py-1.5 rounded-lg bg-zinc-900/90 hover:bg-emerald-500/10 border border-zinc-800 hover:border-emerald-500/50 text-zinc-200 transition cursor-pointer disabled:opacity-50"
              >
                <span>{chip.label}</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-zinc-800 group-hover:bg-emerald-500/20 text-emerald-400 font-mono">
                  {chip.badge}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* SPLIT-SCREEN WORKSPACE (44% LEFT / 56% RIGHT) */}
        <div className="grid grid-cols-12 gap-4 flex-1 min-h-[560px]">
          {/* LEFT PANEL: MESSAGING UI */}
          <section className="col-span-5 bg-[#121216] border border-zinc-800/90 rounded-xl flex flex-col overflow-hidden">
            <div className="px-4 py-3 border-b border-zinc-800/80 flex items-center justify-between bg-zinc-950/40">
              <div className="flex items-center gap-2">
                <Bot className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-semibold tracking-wider uppercase text-zinc-300">
                  #support-action-channel
                </span>
              </div>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-400">
                Session: <span className="text-emerald-400">USR-104</span>
              </span>
            </div>

            <div className="flex-1 p-4 overflow-y-auto space-y-3 max-h-[460px]">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex items-start gap-2.5 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}
                >
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 border ${
                      m.role === 'user'
                        ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-400'
                        : 'bg-zinc-900 border-zinc-700 text-zinc-300'
                    }`}
                  >
                    {m.role === 'user' ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
                  </div>
                  <div
                    className={`text-xs leading-relaxed px-3.5 py-2.5 rounded-xl max-w-[82%] ${
                      m.role === 'user'
                        ? 'bg-emerald-600/20 border border-emerald-500/30 text-zinc-100'
                        : 'bg-zinc-900/90 border border-zinc-800 text-zinc-200'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}

              {isStreaming && (
                <div className="flex items-center gap-2 text-xs text-emerald-400 font-mono px-2">
                  <Cpu className="w-3.5 h-3.5 animate-spin" />
                  Executing ReAct loop & verifying SQL guardrails...
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage();
              }}
              className="p-3 border-t border-zinc-800/80 bg-zinc-950/40 flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Try: 'Cancel ORD-992' (unauthorized test) or custom request..."
                className="flex-1 bg-zinc-900 border border-zinc-800 focus:border-emerald-500/60 rounded-lg px-3 py-2 text-xs text-zinc-100 placeholder-zinc-500 outline-none"
              />
              <button
                type="submit"
                disabled={isStreaming || !input.trim()}
                className="px-3.5 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold text-xs flex items-center gap-1.5 transition cursor-pointer disabled:opacity-40"
              >
                <Send className="w-3.5 h-3.5" />
                Send
              </button>
            </form>
          </section>

          {/* RIGHT PANEL: LIVE BACKEND INSPECTOR */}
          <section className="col-span-7 bg-[#121216] border border-zinc-800/90 rounded-xl flex flex-col overflow-hidden">
            <div className="px-4 py-3 border-b border-zinc-800/80 flex items-center justify-between bg-zinc-950/40">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-amber-400" />
                <span className="text-xs font-semibold tracking-wider uppercase text-zinc-300">
                  Live Backend & Guardrail Inspector
                </span>
              </div>
              {latencyMs !== null && (
                <span className="flex items-center gap-1 text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                  <Clock className="w-3 h-3" />
                  {latencyMs} ms
                </span>
              )}
            </div>

            <div className="p-4 flex-1 flex flex-col gap-3.5 overflow-y-auto max-h-[530px]">
              {/* 1. GUARDRAIL & SECURITY LOG */}
              <div className="bg-zinc-950/70 border border-zinc-800/90 rounded-lg p-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    Guardrail & Authorization Log
                  </span>
                </div>
                {guardrails.length === 0 ? (
                  <p className="text-xs text-zinc-500 font-mono">
                    Awaiting tool invocation to verify row-level ownership & inventory locks...
                  </p>
                ) : (
                  <div className="space-y-2">
                    {guardrails.map((g, i) => (
                      <div
                        key={i}
                        className={`p-2.5 rounded-lg border text-xs font-mono flex items-start justify-between gap-3 ${
                          g.status === 'PASS'
                            ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200'
                            : 'bg-rose-500/10 border-rose-500/30 text-rose-200'
                        }`}
                      >
                        <div>
                          <div className="font-bold flex items-center gap-1.5">
                            {g.status === 'PASS' ? (
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                            ) : (
                              <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
                            )}
                            [{g.status}] {g.rule}
                          </div>
                          <p className="text-[11px] opacity-90 mt-1">{g.detail}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* 2. REACT TOOL CALL TRACE */}
              <div className="bg-zinc-950/70 border border-zinc-800/90 rounded-lg p-3">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 flex items-center gap-1.5 mb-2">
                  <Cpu className="w-3.5 h-3.5 text-amber-400" />
                  ReAct Execution Trace (Thought â†’ Action â†’ Observation)
                </span>
                {traces.length === 0 ? (
                  <p className="text-xs text-zinc-500 font-mono">
                    No active reasoning trace. Trigger a prompt on the left panel.
                  </p>
                ) : (
                  <div className="space-y-2 font-mono text-[11px]">
                    {traces.map((t, i) => (
                      <div key={i} className="p-2 rounded bg-zinc-900/90 border border-zinc-800/80">
                        {t.kind === 'thought' && (
                          <div className="text-zinc-300">
                            <span className="text-amber-400 font-bold">Thought {t.step}:</span> {t.content}
                          </div>
                        )}
                        {t.kind === 'tool_call' && (
                          <div className="text-emerald-300">
                            <span className="text-emerald-400 font-bold">Action {t.step}:</span> {t.tool}(
                            {JSON.stringify(t.params)})
                          </div>
                        )}
                        {t.kind === 'observation' && (
                          <div className="text-zinc-400 break-all">
                            <span className="text-sky-400 font-bold">Observation {t.step}:</span>{' '}
                            {JSON.stringify(t.result)}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* 3. LIVE DATABASE STATE & SQL DIFF */}
              <div className="bg-zinc-950/70 border border-zinc-800/90 rounded-lg p-3 flex-1">
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
                    <Database className="w-3.5 h-3.5 text-emerald-400" />
                    Live SQLite Database State
                  </span>
                  <div className="flex gap-1">
                    {['orders', 'tickets', 'reservations'].map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`text-[11px] px-2.5 py-0.5 rounded font-mono capitalize cursor-pointer transition ${
                          activeTab === tab
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                            : 'bg-zinc-900 text-zinc-400 hover:text-zinc-200'
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                </div>

                {dbDiffs.length > 0 && (
                  <div className="mb-2.5 p-2 rounded bg-emerald-500/10 border border-emerald-500/30 font-mono text-[11px] text-emerald-200">
                    <span className="font-bold text-emerald-400">SQL COMMIT ({dbDiffs[0].table}):</span>{' '}
                    {JSON.stringify(dbDiffs[0].before)} â†’ <span className="text-white font-semibold">{JSON.stringify(dbDiffs[0].after)}</span>
                  </div>
                )}

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse font-mono text-[11px]">
                    <thead>
                      <tr className="border-b border-zinc-800 text-zinc-400">
                        {dbSnapshot[activeTab]?.[0] &&
                          Object.keys(dbSnapshot[activeTab][0]).map((col) => (
                            <th key={col} className="py-1.5 px-2 font-medium">
                              {col}
                            </th>
                          ))}
                      </tr>
                    </thead>
                    <tbody>
                      {dbSnapshot[activeTab]?.map((row, idx) => (
                        <tr key={idx} className="border-b border-zinc-900/80 text-zinc-200">
                          {Object.entries(row).map(([k, val]) => (
                            <td key={k} className="py-1.5 px-2">
                              {k === 'status' ? (
                                <span
                                  className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                                    val === 'CANCELLED' || val === 'RESCHEDULED'
                                      ? 'bg-emerald-500/20 text-emerald-300'
                                      : val === 'BOOKED_CONFLICT'
                                      ? 'bg-rose-500/20 text-rose-300'
                                      : 'bg-amber-500/20 text-amber-300'
                                  }`}
                                >
                                  {String(val)}
                                </span>
                              ) : (
                                String(val ?? 'NULL')
                              )}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
