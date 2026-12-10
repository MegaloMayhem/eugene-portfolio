import { useState } from 'react';
import {
  Terminal,
  FileSearch,
  Bot,
  Award,
  GitBranch,
  Briefcase,
  Mail,
  ArrowRight,
  Cpu,
  Database,
  Workflow,
  Code2,
  CheckCircle2,
  ZoomIn,
  X
} from 'lucide-react';
import DocuForgeDemo from './components/DocuForgeDemo';
import ReserVibeDemo from './components/ReserVibeDemo';

const TABS = [
  { id: 'overview', label: 'Overview', icon: Terminal },
  { id: 'docuforge', label: 'DocuForge AI', icon: FileSearch, badge: 'Live API' },
  { id: 'reservibe', label: 'ReserVibe AI', icon: Bot, badge: 'Live Agent' },
  { id: 'certs', label: 'Certifications', icon: Award }
];

const CERTIFICATIONS = [
  {
    title: 'Generative AI with Large Language Models',
    issuer: 'DeepLearning.AI & AWS (Coursera)',
    focus: 'LLM lifecycle, prompt engineering, RLHF, PEFT (LoRA/QLoRA), fine-tuning, and inference optimization',
    image: '/certs/genai-llm.jpg',
    status: 'Verified'
  },
  {
    title: 'Machine Learning in Production',
    issuer: 'DeepLearning.AI (Coursera)',
    focus: 'End-to-end ML lifecycle, deployment pipelines, data drift monitoring, and production MLOps workflows',
    image: '/certs/mlops.jpg',
    status: 'Verified'
  },
  {
    title: 'LangChain with Python Bootcamp',
    issuer: 'Udemy',
    focus: 'LLM orchestration chains, Retrieval-Augmented Generation (RAG), vector embeddings, and tool-calling agents',
    image: '/certs/langchain-bootcamp.jpg',
    status: 'Verified'
  },
  {
    title: 'Certificate of Achievement — Engineering Excellence',
    issuer: 'Straive (SPI Global)',
    focus: 'Recognized for high-impact data extraction, XML/XSLT transformation automation, and production delivery',
    image: '/certs/straive-award.jpg',
    status: 'Award'
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedCert, setSelectedCert] = useState(null);
  const [showHrGuide, setShowHrGuide] = useState(false);

  return (
    <div className={`min-h-screen w-full bg-zinc-950 text-zinc-100 flex flex-col ${activeTab !== 'certs' ? 'xl:h-screen xl:overflow-hidden' : ''}`}>
      <header className="sticky top-0 z-50 w-full border-b border-zinc-800/80 bg-zinc-950/90 backdrop-blur-md">
        <div className="w-full px-4 sm:px-10 lg:px-14 2xl:px-20 h-14 sm:h-16 lg:h-18 2xl:h-20 flex items-center justify-between gap-3 sm:gap-4">
          <button
            onClick={() => setActiveTab('overview')}
            className="flex shrink-0 items-center gap-2.5 sm:gap-3 text-left group"
          >
            <div className="w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10 shrink-0 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-mono font-bold text-xs sm:text-sm lg:text-base">
              EO
            </div>
            <div className="leading-tight">
              <div className="whitespace-nowrap font-semibold text-sm lg:text-base text-zinc-100 group-hover:text-emerald-400 transition-colors">
                <span className="sm:hidden">Eugene Oco</span>
                <span className="hidden sm:inline">Carlos Eugene Oco</span>
              </div>
              <div className="hidden sm:block text-xs text-zinc-400">Software &amp; Applied AI Engineer</div>
            </div>
          </button>

          <nav className="flex items-center gap-1.5 sm:gap-2.5 overflow-x-auto py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex shrink-0 items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-3.5 sm:py-2 lg:px-4 lg:py-2 rounded-xl text-xs sm:text-sm lg:text-base font-medium transition-all whitespace-nowrap ${
                    isActive
                      ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/40'
                      : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900 border border-transparent'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                  <span>{tab.label}</span>
                  {tab.badge && (
                    <span className="hidden md:inline-flex items-center px-2 py-0.5 rounded text-[11px] font-mono bg-zinc-900 text-emerald-400 border border-zinc-800">
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="flex-1 min-h-0 w-full flex flex-col">
        {activeTab === 'overview' && (
          <div className="w-full flex-1 px-6 sm:px-10 lg:px-14 2xl:px-20 py-5 lg:py-6 flex items-center">
            <div className="w-full grid grid-cols-1 xl:grid-cols-12 gap-8 xl:gap-10 2xl:gap-14 items-center">
              <section className="xl:col-span-5 min-w-0 space-y-4 2xl:space-y-5">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs sm:text-sm font-mono">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Open to Software &amp; Applied AI Engineering Roles
                </div>

                <div className="space-y-1.5">
                  <p className="text-[clamp(1.5rem,2.1vw,2.75rem)] font-semibold tracking-tight text-zinc-300 leading-tight">
                    Hi,
                  </p>
                  <h1 className="text-[clamp(2.75rem,4.5vw,5.75rem)] font-bold tracking-tight text-zinc-100 leading-[1.03]">
                    I&apos;m <span className="text-emerald-400">Eugene.</span>
                  </h1>
                  <p className="text-[clamp(1.2rem,1.65vw,2.1rem)] font-semibold tracking-tight text-zinc-200 leading-snug pt-1">
                    I&apos;m a Software Engineer building deterministic data pipelines &amp; production AI agents.
                  </p>
                </div>

                <p className="text-zinc-400 text-[clamp(0.95rem,1vw,1.25rem)] leading-relaxed">
                  Specializing in automated data extraction, structured XML/JSON transformation, and reliable LLM systems. Currently developing client data pipelines at Straive while shipping full-stack Applied AI systems backed by FastAPI, Groq, and React.
                </p>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    onClick={() => setActiveTab('docuforge')}
                    className="group cursor-pointer px-3.5 py-2 rounded-xl whitespace-nowrap bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold text-xs 2xl:text-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_10px_25px_-6px_rgba(16,185,129,0.45)] active:translate-y-0 flex items-center gap-2"
                  >
                    <FileSearch className="w-4 h-4 transition-transform duration-300 group-hover:scale-110" />
                    Launch DocuForge Demo
                  </button>
                  <button
                    onClick={() => setActiveTab('reservibe')}
                    className="group cursor-pointer px-3.5 py-2 rounded-xl whitespace-nowrap bg-zinc-900 hover:bg-zinc-800 text-zinc-100 border border-zinc-700 hover:border-emerald-500/50 font-medium text-xs 2xl:text-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_10px_25px_-6px_rgba(16,185,129,0.25)] active:translate-y-0 flex items-center gap-2"
                  >
                    <Bot className="w-4 h-4 text-emerald-400 transition-transform duration-300 group-hover:scale-110" />
                    Launch ReserVibe Agent
                  </button>
                  <a
                    href="https://github.com/MegaloMayhem"
                    target="_blank"
                    rel="noreferrer"
                    className="px-3 py-2 rounded-xl whitespace-nowrap bg-zinc-900/60 hover:bg-zinc-900 text-zinc-300 border border-zinc-800 text-xs 2xl:text-sm flex items-center gap-2 transition-colors"
                  >
                    <GitBranch className="w-4 h-4" />
                    GitHub
                  </a>
                  <a
                    href="https://www.linkedin.com/in/eugene-oco-07a037264/"
                    target="_blank"
                    rel="noreferrer"
                    className="px-3 py-2 rounded-xl whitespace-nowrap bg-zinc-900/60 hover:bg-zinc-900 text-zinc-300 border border-zinc-800 text-xs 2xl:text-sm flex items-center gap-2 transition-colors"
                  >
                    <Briefcase className="w-4 h-4" />
                    LinkedIn
                  </a>
                  <a
                    href="mailto:carloseugeneoco@gmail.com"
                    className="px-3 py-2 rounded-xl whitespace-nowrap bg-zinc-900/60 hover:bg-zinc-900 text-zinc-300 border border-zinc-800 text-xs 2xl:text-sm flex items-center gap-2 transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    Email
                  </a>
                </div>
              </section>

              <div className="xl:col-span-7 space-y-3 2xl:space-y-3.5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 2xl:gap-4">
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => setActiveTab('docuforge')}
                    onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setActiveTab('docuforge')}
                    className="group relative cursor-pointer p-4 2xl:p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-emerald-500/50 hover:bg-zinc-900/90 hover:shadow-[0_14px_30px_-10px_rgba(16,185,129,0.22)] active:translate-y-0 flex flex-col justify-between"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] 2xl:text-xs font-mono text-emerald-400">LIVE INTERACTIVE DEMO</span>
                        <div className="flex items-center gap-2">
                          <span className="opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-out inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-[11px] font-medium text-emerald-300">
                            Try me <ArrowRight className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-0.5" />
                          </span>
                          <FileSearch className="w-4 h-4 text-zinc-400 group-hover:text-emerald-400 transition-colors duration-300" />
                        </div>
                      </div>
                      <h3 className="text-lg 2xl:text-xl font-semibold text-zinc-100 group-hover:text-white transition-colors">DocuForge AI</h3>
                      <p className="text-xs lg:text-sm 2xl:text-base text-zinc-400 leading-relaxed">
                        Document ingestion, PII redaction, and schema-validated JSON/XML extraction combining deterministic parsing with LLM auditing.
                      </p>
                    </div>
                  </div>

                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => setActiveTab('reservibe')}
                    onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setActiveTab('reservibe')}
                    className="group relative cursor-pointer p-4 2xl:p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-emerald-500/50 hover:bg-zinc-900/90 hover:shadow-[0_14px_30px_-10px_rgba(16,185,129,0.22)] active:translate-y-0 flex flex-col justify-between"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] 2xl:text-xs font-mono text-emerald-400">LIVE REACT AGENT</span>
                        <div className="flex items-center gap-2">
                          <span className="opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-out inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-[11px] font-medium text-emerald-300">
                            Try me <ArrowRight className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-0.5" />
                          </span>
                          <Bot className="w-4 h-4 text-zinc-400 group-hover:text-emerald-400 transition-colors duration-300" />
                        </div>
                      </div>
                      <h3 className="text-lg 2xl:text-xl font-semibold text-zinc-100 group-hover:text-white transition-colors">ReserVibe AI</h3>
                      <p className="text-xs lg:text-sm 2xl:text-base text-zinc-400 leading-relaxed">
                        Autonomous transactional support agent using a ReAct loop, FastAPI, SQLite ACID guardrails, and Groq tool-calling.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-4 2xl:p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1 max-w-3xl">
                    <div className="flex items-center gap-2">
                      <Workflow className="w-4 h-4 text-emerald-400" />
                      <span className="text-[11px] 2xl:text-xs font-mono text-zinc-400">WORKFLOW AUTOMATION</span>
                    </div>
                    <h3 className="text-lg 2xl:text-xl font-semibold text-zinc-100">CoreDesk AI</h3>
                    <p className="text-xs lg:text-sm 2xl:text-base text-zinc-400 leading-relaxed">
                      Slack-integrated enterprise operations bot powered by self-hosted n8n in Docker, webhook routing, and LLM intent classification.
                    </p>
                  </div>
                  <div className="shrink-0">
                    <span className="inline-block px-3 py-1 rounded-lg bg-zinc-950 border border-zinc-800 text-xs font-mono text-zinc-400">
                      Docker • n8n • Slack API
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 2xl:gap-4">
                  <div className="p-4 2xl:p-5 rounded-2xl bg-zinc-900/40 border border-zinc-800 space-y-2.5">
                    <h2 className="text-base 2xl:text-lg font-semibold text-zinc-100 flex items-center gap-2">
                      <Cpu className="w-4 h-4 text-emerald-400" />
                      Technical Stack
                    </h2>
                    <div className="space-y-2 text-xs lg:text-sm 2xl:text-base">
                      <div>
                        <span className="text-zinc-400 font-medium">AI &amp; Orchestration: </span>
                        <span className="text-zinc-200">Groq API, LangChain, RAG, ReAct Tool-Calling, Prompt &amp; Schema Engineering</span>
                      </div>
                      <div>
                        <span className="text-zinc-400 font-medium">Backend &amp; Data: </span>
                        <span className="text-zinc-200">Python 3.12, FastAPI, Pydantic, Flask, Perl, XSLT, Regex, SQLite, Linux/UNIX Shell</span>
                      </div>
                      <div>
                        <span className="text-zinc-400 font-medium">Frontend &amp; Infra: </span>
                        <span className="text-zinc-200">React, Vite, Tailwind CSS, Docker, n8n, Git, Render, Vercel</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 2xl:p-5 rounded-2xl bg-zinc-900/40 border border-zinc-800 space-y-2.5">
                    <h2 className="text-base 2xl:text-lg font-semibold text-zinc-100 flex items-center gap-2">
                      <Database className="w-4 h-4 text-emerald-400" />
                      Experience
                    </h2>
                    <div className="space-y-2.5 text-xs lg:text-sm 2xl:text-base">
                      <div>
                        <div className="font-medium text-zinc-100">Software Engineer — Straive (SPI Global)</div>
                        <div className="text-[11px] 2xl:text-xs text-zinc-400 mb-0.5">Oct 2024 – Present</div>
                        <p className="text-zinc-400 text-xs leading-relaxed">
                          Develop and maintain Perl and Python extraction/transformation scripts for XSLT, XML, and structured client datasets within Linux server environments.
                        </p>
                      </div>
                      <div>
                        <div className="font-medium text-zinc-100">Software Developer Intern — Toyota Marilao</div>
                        <div className="text-[11px] 2xl:text-xs text-zinc-400 mb-0.5">Feb 2024 – May 2024</div>
                        <p className="text-zinc-400 text-xs leading-relaxed">
                          Built a PHP service department system (BP EJCB) and an MIS inventory tracking system, alongside IT infrastructure troubleshooting.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'docuforge' && (
          <div className="w-full border-t border-zinc-900">
            <DocuForgeDemo />
          </div>
        )}

        {activeTab === 'reservibe' && (
          <div className="w-full border-t border-zinc-900">
            <ReserVibeDemo />
          </div>
        )}

        {activeTab === 'certs' && (
          <div className="w-full px-6 sm:px-10 lg:px-14 2xl:px-20 py-10 lg:py-14 space-y-8">
            <div className="space-y-2">
              <h2 className="text-2xl lg:text-4xl font-bold text-zinc-100 flex items-center gap-3">
                <Code2 className="w-6 h-6 lg:w-8 lg:h-8 text-emerald-400" />
                Certifications &amp; Technical Coursework
              </h2>
              <p className="text-sm lg:text-lg text-zinc-400">
                Verified credentials across Generative AI, LLM application engineering, and engineering awards. Click any certificate to inspect full-size.
              </p>
            </div>

            <div className="w-full grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.title}
                  onClick={() => setSelectedCert(cert)}
                  className="group cursor-pointer rounded-2xl bg-zinc-900/60 border border-zinc-800 hover:border-emerald-500/50 transition-all overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[16/11] w-full bg-zinc-950 overflow-hidden border-b border-zinc-800">
                      <img
                        src={cert.image}
                        alt={cert.title}
                        className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-zinc-950/0 group-hover:bg-zinc-950/35 transition-colors flex items-center justify-center">
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-zinc-950/90 text-emerald-300 text-xs font-medium border border-emerald-500/40">
                          <ZoomIn className="w-3.5 h-3.5" />
                          View Certificate
                        </span>
                      </div>
                    </div>

                    <div className="p-5 lg:p-6 space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-mono text-emerald-400">{cert.issuer}</span>
                        <span className="inline-flex items-center gap-1 text-xs text-emerald-300 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          {cert.status}
                        </span>
                      </div>
                      <h3 className="font-semibold text-zinc-100 text-base lg:text-lg group-hover:text-emerald-300 transition-colors">
                        {cert.title}
                      </h3>
                      <p className="text-xs lg:text-sm text-zinc-400 leading-relaxed">{cert.focus}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {showHrGuide && (
        <div
          onClick={() => setShowHrGuide(false)}
          className="fixed inset-0 z-50 bg-zinc-950/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-2xl w-full bg-zinc-900 border border-zinc-700 rounded-2xl overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-800 bg-zinc-900/90">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                  <HelpCircle className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-semibold text-zinc-100 text-base">Recruiter &amp; HR Quick Guide</h3>
                  <p className="text-xs text-zinc-400">Plain-English walkthrough — no technical setup or files needed</p>
                </div>
              </div>
              <button
                onClick={() => setShowHrGuide(false)}
                className="p-2 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 transition-colors cursor-pointer"
                aria-label="Close HR Quick Guide"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-sm text-zinc-300 max-h-[78vh] overflow-y-auto">
              <div className="p-3.5 rounded-xl bg-emerald-500/5 border border-emerald-500/20 text-xs sm:text-sm text-zinc-300">
                <strong className="text-emerald-300">Safe Navigation:</strong> Every tab and <span className="text-emerald-300 font-medium">Try live demo</span> button keeps you right inside this portfolio. Only <span className="text-zinc-100 font-medium">GitHub</span>, <span className="text-zinc-100 font-medium">LinkedIn</span>, and <span className="text-zinc-100 font-medium">Email</span> open external apps.
              </div>

              <div className="space-y-3">
                <div className="p-4 rounded-xl bg-zinc-950/70 border border-zinc-800 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-zinc-100">1. DocuForge AI — Automatic Privacy &amp; Data Cleaner</span>
                    <button
                      onClick={() => { setShowHrGuide(false); setActiveTab('docuforge'); }}
                      className="text-xs text-emerald-400 hover:text-emerald-300 font-medium cursor-pointer"
                    >
                      Open tab →
                    </button>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    <strong className="text-zinc-200">What it does:</strong> Reads contracts or invoices, automatically hides private info (names, SSNs, bank accounts), and organizes key details cleanly.
                  </p>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    <strong className="text-zinc-200">How to try it (2 clicks):</strong> Open the <span className="text-zinc-200">DocuForge AI</span> tab, leave the pre-loaded sample contract as-is (or click <span className="text-zinc-200">Invoice</span> / <span className="text-zinc-200">Statement</span> at top-right), and click the blue <span className="text-cyan-400 font-medium">Run Compliance Audit</span> button.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-zinc-950/70 border border-zinc-800 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-zinc-100">2. ReserVibe AI — Smart Customer Support Assistant</span>
                    <button
                      onClick={() => { setShowHrGuide(false); setActiveTab('reservibe'); }}
                      className="text-xs text-emerald-400 hover:text-emerald-300 font-medium cursor-pointer"
                    >
                      Open tab →
                    </button>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    <strong className="text-zinc-200">What it does:</strong> A customer service AI that checks real inventory, blocks double-bookings, and processes order refunds safely without making up answers.
                  </p>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    <strong className="text-zinc-200">How to try it (1 click):</strong> Open the <span className="text-zinc-200">ReserVibe AI</span> tab and click any of the 3 sample scenario buttons above the chat box to watch it respond in real time.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-zinc-950/70 border border-zinc-800 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-zinc-100">3. Certifications &amp; Work History</span>
                    <button
                      onClick={() => { setShowHrGuide(false); setActiveTab('certs'); }}
                      className="text-xs text-emerald-400 hover:text-emerald-300 font-medium cursor-pointer"
                    >
                      Open tab →
                    </button>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    Click <span className="text-zinc-200">Certifications</span> in the top bar to inspect verified DeepLearning.AI, Udemy, and Straive award certificates (click any card to zoom in full-size).
                  </p>
                </div>
              </div>
            </div>

            <div className="px-6 py-3.5 border-t border-zinc-800 bg-zinc-900/90 flex items-center justify-between">
              <span className="text-xs text-zinc-400">Questions? Reach out anytime at <span className="text-zinc-200">carloseugeneoco@gmail.com</span></span>
              <button
                onClick={() => setShowHrGuide(false)}
                className="px-4 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold text-xs transition-colors cursor-pointer"
              >
                Got it
              </button>
            </div>
          </div>
        </div>
      )}

      {selectedCert && (
        <div
          onClick={() => setSelectedCert(null)}
          className="fixed inset-0 z-50 bg-zinc-950/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full bg-zinc-900 border border-zinc-700 rounded-2xl overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-zinc-800">
              <div>
                <h3 className="font-semibold text-zinc-100 text-sm sm:text-base">{selectedCert.title}</h3>
                <p className="text-xs text-emerald-400 font-mono">{selectedCert.issuer}</p>
              </div>
              <button
                onClick={() => setSelectedCert(null)}
                className="p-2 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 transition-colors"
                aria-label="Close certificate preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-zinc-950 p-3 sm:p-6 flex items-center justify-center max-h-[82vh] overflow-auto">
              <img
                src={selectedCert.image}
                alt={selectedCert.title}
                className="max-h-[75vh] w-auto rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}