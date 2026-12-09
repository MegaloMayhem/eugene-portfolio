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
  CheckCircle2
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
    issuer: 'DeepLearning.AI / Coursera',
    focus: 'LLM lifecycle, prompt engineering, RLHF, fine-tuning, and inference optimization',
    status: 'Completed'
  },
  {
    title: 'LangChain & Retrieval-Augmented Generation (RAG)',
    issuer: 'Applied AI Engineering Track',
    focus: 'Vector embeddings, semantic search pipelines, document chunking, and tool-calling chains',
    status: 'Completed'
  },
  {
    title: 'FastAPI & Modern Python Backend Engineering',
    issuer: 'Backend Architecture Track',
    focus: 'Async REST APIs, Pydantic v2 validation, SQLite/SQL workflows, and Swagger/OpenAPI',
    status: 'Completed'
  },
  {
    title: 'Machine Learning in Production & Docker',
    issuer: 'MLOps & Deployment Track',
    focus: 'Containerized services, n8n workflow automation, webhook tunneling, and cloud deployment',
    status: 'Completed'
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col">
      <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-zinc-950/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <button
            onClick={() => setActiveTab('overview')}
            className="flex items-center gap-2.5 text-left group"
          >
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-mono font-bold text-sm">
              EO
            </div>
            <div>
              <div className="font-semibold text-sm text-zinc-100 group-hover:text-emerald-400 transition-colors">
                Carlos Eugene Oco
              </div>
              <div className="text-xs text-zinc-400">Software & Applied AI Engineer</div>
            </div>
          </button>

          <nav className="flex items-center gap-1 sm:gap-2 overflow-x-auto py-1">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all whitespace-nowrap ${
                    isActive
                      ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/40'
                      : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900 border border-transparent'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                  {tab.badge && (
                    <span className="hidden md:inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-mono bg-zinc-900 text-emerald-400 border border-zinc-800">
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {activeTab === 'overview' && (
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-12">
            <section className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Open to Software & Applied AI Engineering Roles
              </div>
              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-zinc-100 leading-tight">
                Building deterministic data pipelines &amp;{' '}
                <span className="text-emerald-400">production AI agents.</span>
              </h1>
              <p className="text-zinc-400 text-base sm:text-lg max-w-3xl leading-relaxed">
                Software Engineer specializing in automated data extraction, structured XML/JSON transformation, and reliable LLM systems. Currently developing client data pipelines at Straive while shipping full-stack Applied AI systems backed by FastAPI, Groq, and React.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  onClick={() => setActiveTab('docuforge')}
                  className="px-4 py-2.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold text-sm transition-colors flex items-center gap-2"
                >
                  <FileSearch className="w-4 h-4" />
                  Launch DocuForge Demo
                </button>
                <button
                  onClick={() => setActiveTab('reservibe')}
                  className="px-4 py-2.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-100 border border-zinc-700 font-medium text-sm transition-colors flex items-center gap-2"
                >
                  <Bot className="w-4 h-4 text-emerald-400" />
                  Launch ReserVibe Agent
                </button>
                <a
                  href="https://GitBranch.com/MegaloMayhem"
                  target="_blank"
                  rel="noreferrer"
                  className="px-3.5 py-2.5 rounded-lg bg-zinc-900/60 hover:bg-zinc-900 text-zinc-300 border border-zinc-800 text-sm flex items-center gap-2 transition-colors"
                >
                  <GitBranch className="w-4 h-4" />
                  GitBranch
                </a>
                <a
                  href="https://www.Briefcase.com/in/eugene-oco-07a037264"
                  target="_blank"
                  rel="noreferrer"
                  className="px-3.5 py-2.5 rounded-lg bg-zinc-900/60 hover:bg-zinc-900 text-zinc-300 border border-zinc-800 text-sm flex items-center gap-2 transition-colors"
                >
                  <Briefcase className="w-4 h-4" />
                  LinkedIn
                </a>
                <a
                  href="mailto:carloseugeneoco@gmail.com"
                  className="px-3.5 py-2.5 rounded-lg bg-zinc-900/60 hover:bg-zinc-900 text-zinc-300 border border-zinc-800 text-sm flex items-center gap-2 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  Email
                </a>
              </div>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-5 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-emerald-400">LIVE INTERACTIVE DEMO</span>
                  <FileSearch className="w-4 h-4 text-zinc-400" />
                </div>
                <h3 className="text-lg font-semibold text-zinc-100">DocuForge AI</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  Document ingestion, PII redaction, and schema-validated JSON/XML extraction combining deterministic parsing with LLM auditing.
                </p>
                <button
                  onClick={() => setActiveTab('docuforge')}
                  className="text-xs font-medium text-emerald-400 hover:text-emerald-300 inline-flex items-center gap-1 pt-1"
                >
                  Try live demo <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="p-5 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-emerald-400">LIVE REACT AGENT</span>
                  <Bot className="w-4 h-4 text-zinc-400" />
                </div>
                <h3 className="text-lg font-semibold text-zinc-100">ReserVibe AI</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  Autonomous transactional support agent using a ReAct loop, FastAPI, SQLite ACID guardrails, and Groq tool-calling.
                </p>
                <button
                  onClick={() => setActiveTab('reservibe')}
                  className="text-xs font-medium text-emerald-400 hover:text-emerald-300 inline-flex items-center gap-1 pt-1"
                >
                  Try live demo <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="p-5 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-zinc-400">WORKFLOW AUTOMATION</span>
                  <Workflow className="w-4 h-4 text-zinc-400" />
                </div>
                <h3 className="text-lg font-semibold text-zinc-100">CoreDesk AI</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  Slack-integrated enterprise operations bot powered by self-hosted n8n in Docker, webhook routing, and LLM intent classification.
                </p>
                <span className="text-xs font-mono text-zinc-500 inline-block pt-1">
                  Docker • n8n • Slack API
                </span>
              </div>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 rounded-xl bg-zinc-900/40 border border-zinc-800 space-y-4">
                <h2 className="text-base font-semibold text-zinc-100 flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-emerald-400" />
                  Technical Stack
                </h2>
                <div className="space-y-3 text-sm">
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

              <div className="p-6 rounded-xl bg-zinc-900/40 border border-zinc-800 space-y-4">
                <h2 className="text-base font-semibold text-zinc-100 flex items-center gap-2">
                  <Database className="w-4 h-4 text-emerald-400" />
                  Experience
                </h2>
                <div className="space-y-4 text-sm">
                  <div>
                    <div className="font-medium text-zinc-100">Software Engineer — Straive</div>
                    <div className="text-xs text-zinc-400 mb-1">Data Collection &amp; Conversion Engineering</div>
                    <p className="text-zinc-400 text-xs leading-relaxed">
                      Develop and maintain automated extraction pipelines, Perl/Python parsing scripts, XSLT transformations, and Linux workflows for structured enterprise datasets.
                    </p>
                  </div>
                  <div>
                    <div className="font-medium text-zinc-100">Junior Developer (Contractor) — Panoptik Global</div>
                    <div className="text-xs text-zinc-400 mb-1">Full-Stack &amp; AI-Assisted Internal Tools</div>
                    <p className="text-zinc-400 text-xs leading-relaxed">
                      Built and maintained internal web applications for AMS Internal Solutions using React and Flask.
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {activeTab === 'docuforge' && (
          <div className="border-t border-zinc-900">
            <DocuForgeDemo />
          </div>
        )}

        {activeTab === 'reservibe' && (
          <div className="border-t border-zinc-900">
            <ReserVibeDemo />
          </div>
        )}

        {activeTab === 'certs' && (
          <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-6">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-zinc-100 flex items-center gap-2">
                <Code2 className="w-6 h-6 text-emerald-400" />
                Certifications &amp; Technical Coursework
              </h2>
              <p className="text-sm text-zinc-400">
                Completed specialization tracks across Generative AI, LLM application engineering, and production Python APIs.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.title}
                  className="p-5 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-mono text-emerald-400">{cert.issuer}</span>
                    <span className="inline-flex items-center gap-1 text-xs text-emerald-300 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                      <CheckCircle2 className="w-3 h-3" />
                      {cert.status}
                    </span>
                  </div>
                  <h3 className="font-semibold text-zinc-100 text-base">{cert.title}</h3>
                  <p className="text-xs text-zinc-400 leading-relaxed">{cert.focus}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      <footer className="border-t border-zinc-900 py-6 px-4 text-center text-xs text-zinc-500">
        Carlos Eugene Oco • Built with React, Tailwind CSS, FastAPI &amp; Groq
      </footer>
    </div>
  );
}
