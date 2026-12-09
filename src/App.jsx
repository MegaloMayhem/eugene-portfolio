import { useState } from 'react';
import {
  Terminal,
  FileSearch,
  Bot,
  Award,
  GitBranch,
  Briefcase,
  Mail,
  ExternalLink,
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

  return (
    <div className="min-h-screen w-full bg-zinc-950 text-zinc-100 flex flex-col">
      <header className="sticky top-0 z-50 w-full border-b border-zinc-800/80 bg-zinc-950/90 backdrop-blur-md">
        <div className="w-full px-6 sm:px-10 lg:px-14 2xl:px-20 h-18 lg:h-20 2xl:h-24 flex items-center justify-between gap-4">
          <button
            onClick={() => setActiveTab('overview')}
            className="flex items-center gap-3.5 text-left group"
          >
            <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-mono font-bold text-base lg:text-lg">
              EO
            </div>
            <div>
              <div className="font-semibold text-base lg:text-lg text-zinc-100 group-hover:text-emerald-400 transition-colors">
                Carlos Eugene Oco
              </div>
              <div className="text-xs lg:text-sm text-zinc-400">Software &amp; Applied AI Engineer</div>
            </div>
          </button>

          <nav className="flex items-center gap-2 sm:gap-3 overflow-x-auto py-1">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2.5 px-4 py-2 lg:px-5 lg:py-2.5 rounded-xl text-sm lg:text-base font-medium transition-all whitespace-nowrap ${
                    isActive
                      ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/40'
                      : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900 border border-transparent'
                  }`}
                >
                  <Icon className="w-4 h-4 lg:w-5 lg:h-5" />
                  <span>{tab.label}</span>
                  {tab.badge && (
                    <span className="hidden md:inline-flex items-center px-2 py-0.5 rounded text-xs font-mono bg-zinc-900 text-emerald-400 border border-zinc-800">
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="flex-1 w-full">
        {activeTab === 'overview' && (
          <div className="w-full px-6 sm:px-10 lg:px-14 2xl:px-20 py-8 lg:py-10 xl:min-h-[calc(100vh-8.5rem)] flex flex-col justify-center">
            <div className="w-full grid grid-cols-1 xl:grid-cols-12 gap-10 xl:gap-12 2xl:gap-16 items-start">
              <section className="xl:col-span-5 xl:sticky xl:top-28 space-y-4 lg:space-y-5">
                <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs sm:text-sm 2xl:text-base font-mono">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  Open to Software &amp; Applied AI Engineering Roles
                </div>

                <div className="space-y-2 sm:space-y-3">
                  <p className="text-[clamp(1.75rem,2.4vw,3.25rem)] font-semibold tracking-tight text-zinc-300 leading-tight">
                    Hi,
                  </p>
                  <h1 className="text-[clamp(3rem,4.8vw,6.25rem)] font-bold tracking-tight text-zinc-100 leading-[1.03]">
                    I&apos;m <span className="text-emerald-400">Eugene.</span>
                  </h1>
                  <p className="text-[clamp(1.35rem,1.85vw,2.35rem)] font-semibold tracking-tight text-zinc-200 leading-snug pt-2">
                    I&apos;m a Software Engineer building deterministic data pipelines &amp; production AI agents.
                  </p>
                </div>

                <p className="text-zinc-400 text-[clamp(1rem,1.05vw,1.35rem)] leading-relaxed">
                  Specializing in automated data extraction, structured XML/JSON transformation, and reliable LLM systems. Currently developing client data pipelines at Straive while shipping full-stack Applied AI systems backed by FastAPI, Groq, and React.
                </p>

                <div className="flex flex-wrap items-center gap-3 2xl:gap-3.5 pt-2">
                  <button
                    onClick={() => setActiveTab('docuforge')}
                    className="px-5 py-3 2xl:px-6 2xl:py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold text-sm 2xl:text-base transition-colors flex items-center gap-2"
                  >
                    <FileSearch className="w-4 h-4 2xl:w-5 2xl:h-5" />
                    Launch DocuForge Demo
                  </button>
                  <button
                    onClick={() => setActiveTab('reservibe')}
                    className="px-5 py-3 2xl:px-6 2xl:py-3.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-100 border border-zinc-700 font-medium text-sm 2xl:text-base transition-colors flex items-center gap-2"
                  >
                    <Bot className="w-4 h-4 2xl:w-5 2xl:h-5 text-emerald-400" />
                    Launch ReserVibe Agent
                  </button>
                  <a
                    href="https://github.com/MegaloMayhem"
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-3 2xl:px-5 2xl:py-3.5 rounded-xl bg-zinc-900/60 hover:bg-zinc-900 text-zinc-300 border border-zinc-800 text-sm 2xl:text-base flex items-center gap-2 transition-colors"
                  >
                    <GitBranch className="w-4 h-4 2xl:w-5 2xl:h-5" />
                    GitHub
                  </a>
                  <a
                    href="https://www.linkedin.com/in/eugene-oco-07a037264/"
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-3 2xl:px-5 2xl:py-3.5 rounded-xl bg-zinc-900/60 hover:bg-zinc-900 text-zinc-300 border border-zinc-800 text-sm 2xl:text-base flex items-center gap-2 transition-colors"
                  >
                    <Briefcase className="w-4 h-4 2xl:w-5 2xl:h-5" />
                    LinkedIn
                  </a>
                  <a
                    href="mailto:carloseugeneoco@gmail.com"
                    className="px-4 py-3 2xl:px-5 2xl:py-3.5 rounded-xl bg-zinc-900/60 hover:bg-zinc-900 text-zinc-300 border border-zinc-800 text-sm 2xl:text-base flex items-center gap-2 transition-colors"
                  >
                    <Mail className="w-4 h-4 2xl:w-5 2xl:h-5" />
                    Email
                  </a>
                </div>
              </section>

              <div className="xl:col-span-7 space-y-4 lg:space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-5 lg:p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800 hover:border-emerald-500/40 transition-colors flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs 2xl:text-sm font-mono text-emerald-400">LIVE INTERACTIVE DEMO</span>
                        <FileSearch className="w-5 h-5 text-zinc-400" />
                      </div>
                      <h3 className="text-xl 2xl:text-2xl font-semibold text-zinc-100">DocuForge AI</h3>
                      <p className="text-sm 2xl:text-base text-zinc-400 leading-relaxed">
                        Document ingestion, PII redaction, and schema-validated JSON/XML extraction combining deterministic parsing with LLM auditing.
                      </p>
                    </div>
                    <button
                      onClick={() => setActiveTab('docuforge')}
                      className="text-sm 2xl:text-base font-medium text-emerald-400 hover:text-emerald-300 inline-flex items-center gap-1.5 pt-2"
                    >
                      Try live demo <ExternalLink className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="p-5 lg:p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800 hover:border-emerald-500/40 transition-colors flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs 2xl:text-sm font-mono text-emerald-400">LIVE REACT AGENT</span>
                        <Bot className="w-5 h-5 text-zinc-400" />
                      </div>
                      <h3 className="text-xl 2xl:text-2xl font-semibold text-zinc-100">ReserVibe AI</h3>
                      <p className="text-sm 2xl:text-base text-zinc-400 leading-relaxed">
                        Autonomous transactional support agent using a ReAct loop, FastAPI, SQLite ACID guardrails, and Groq tool-calling.
                      </p>
                    </div>
                    <button
                      onClick={() => setActiveTab('reservibe')}
                      className="text-sm 2xl:text-base font-medium text-emerald-400 hover:text-emerald-300 inline-flex items-center gap-1.5 pt-2"
                    >
                      Try live demo <ExternalLink className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="p-5 lg:p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-2 max-w-3xl">
                    <div className="flex items-center gap-2.5">
                      <Workflow className="w-5 h-5 text-emerald-400" />
                      <span className="text-xs 2xl:text-sm font-mono text-zinc-400">WORKFLOW AUTOMATION</span>
                    </div>
                    <h3 className="text-xl 2xl:text-2xl font-semibold text-zinc-100">CoreDesk AI</h3>
                    <p className="text-sm 2xl:text-base text-zinc-400 leading-relaxed">
                      Slack-integrated enterprise operations bot powered by self-hosted n8n in Docker, webhook routing, and LLM intent classification.
                    </p>
                  </div>
                  <div className="shrink-0">
                    <span className="inline-block px-3.5 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-xs 2xl:text-sm font-mono text-zinc-400">
                      Docker • n8n • Slack API
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-5 lg:p-6 rounded-2xl bg-zinc-900/40 border border-zinc-800 space-y-4">
                    <h2 className="text-lg 2xl:text-xl font-semibold text-zinc-100 flex items-center gap-2.5">
                      <Cpu className="w-5 h-5 text-emerald-400" />
                      Technical Stack
                    </h2>
                    <div className="space-y-3.5 text-sm 2xl:text-base">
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

                  <div className="p-5 lg:p-6 rounded-2xl bg-zinc-900/40 border border-zinc-800 space-y-4">
                    <h2 className="text-lg 2xl:text-xl font-semibold text-zinc-100 flex items-center gap-2.5">
                      <Database className="w-5 h-5 text-emerald-400" />
                      Experience
                    </h2>
                    <div className="space-y-4 text-sm 2xl:text-base">
                      <div>
                        <div className="font-medium text-zinc-100">Software Engineer — Straive (SPI Global)</div>
                        <div className="text-xs 2xl:text-sm text-zinc-400 mb-1">Oct 2024 – Present</div>
                        <p className="text-zinc-400 text-xs 2xl:text-sm leading-relaxed">
                          Develop and maintain Perl and Python extraction/transformation scripts for XSLT, XML, and structured client datasets within Linux server environments.
                        </p>
                      </div>
                      <div>
                        <div className="font-medium text-zinc-100">Software Developer Intern — Toyota Marilao</div>
                        <div className="text-xs 2xl:text-sm text-zinc-400 mb-1">Feb 2024 – May 2024</div>
                        <p className="text-zinc-400 text-xs 2xl:text-sm leading-relaxed">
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
                Verified credentials across Generative AI, LLM application engineering, and production MLOps. Click any certificate to inspect full-size.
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

                    <div className="p-6 lg:p-7 space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs lg:text-sm font-mono text-emerald-400">{cert.issuer}</span>
                        <span className="inline-flex items-center gap-1.5 text-xs text-emerald-300 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          {cert.status}
                        </span>
                      </div>
                      <h3 className="font-semibold text-zinc-100 text-lg lg:text-xl group-hover:text-emerald-300 transition-colors">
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

      <footer className="w-full border-t border-zinc-900 py-3.5 px-6 text-center text-xs lg:text-sm text-zinc-500">
        Carlos Eugene Oco • Built with React, Tailwind CSS, FastAPI &amp; Groq
      </footer>
    </div>
  );
}

