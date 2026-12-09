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
        <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-8 lg:px-14 2xl:px-24 h-16 2xl:h-20 flex items-center justify-between gap-4">
          <button
            onClick={() => setActiveTab('overview')}
            className="flex items-center gap-3 text-left group"
          >
            <div className="w-9 h-9 2xl:w-11 2xl:h-11 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-mono font-bold text-sm 2xl:text-base">
              EO
            </div>
            <div>
              <div className="font-semibold text-sm 2xl:text-base text-zinc-100 group-hover:text-emerald-400 transition-colors">
                Carlos Eugene Oco
              </div>
              <div className="text-xs 2xl:text-sm text-zinc-400">Software &amp; Applied AI Engineer</div>
            </div>
          </button>

          <nav className="flex items-center gap-1.5 sm:gap-2.5 overflow-x-auto py-1">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-3.5 py-2 2xl:px-4 2xl:py-2.5 rounded-lg text-xs sm:text-sm 2xl:text-base font-medium transition-all whitespace-nowrap ${
                    isActive
                      ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/40'
                      : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900 border border-transparent'
                  }`}
                >
                  <Icon className="w-4 h-4 2xl:w-5 2xl:h-5" />
                  <span>{tab.label}</span>
                  {tab.badge && (
                    <span className="hidden md:inline-flex items-center px-2 py-0.5 rounded text-[10px] 2xl:text-xs font-mono bg-zinc-900 text-emerald-400 border border-zinc-800">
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
          <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-8 lg:px-14 2xl:px-24 py-12 lg:py-16 2xl:py-20 space-y-14 2xl:space-y-16">
            <section className="space-y-6 2xl:space-y-8">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs sm:text-sm 2xl:text-base font-mono">
                <span className="w-2 h-2 2xl:w-2.5 2xl:h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                Open to Software &amp; Applied AI Engineering Roles
              </div>

              <div className="space-y-2 sm:space-y-3">
                <p className="text-[clamp(1.75rem,3vw,3.5rem)] font-semibold tracking-tight text-zinc-300 leading-tight">
                  Hi,
                </p>
                <h1 className="text-[clamp(2.75rem,5.2vw,6rem)] font-bold tracking-tight text-zinc-100 leading-[1.08]">
                  I&apos;m <span className="text-emerald-400">Eugene.</span>
                </h1>
                <p className="text-[clamp(1.35rem,2.4vw,2.75rem)] font-semibold tracking-tight text-zinc-200 leading-snug pt-1">
                  I&apos;m a Software Engineer building deterministic data pipelines &amp; production AI agents.
                </p>
              </div>

              <p className="text-zinc-400 text-base sm:text-lg lg:text-xl 2xl:text-2xl max-w-5xl leading-relaxed">
                Specializing in automated data extraction, structured XML/JSON transformation, and reliable LLM systems. Currently developing client data pipelines at Straive while shipping full-stack Applied AI systems backed by FastAPI, Groq, and React.
              </p>

              <div className="flex flex-wrap items-center gap-3 2xl:gap-4 pt-2">
                <button
                  onClick={() => setActiveTab('docuforge')}
                  className="px-5 py-3 2xl:px-6 2xl:py-3.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold text-sm 2xl:text-base transition-colors flex items-center gap-2.5"
                >
                  <FileSearch className="w-4 h-4 2xl:w-5 2xl:h-5" />
                  Launch DocuForge Demo
                </button>
                <button
                  onClick={() => setActiveTab('reservibe')}
                  className="px-5 py-3 2xl:px-6 2xl:py-3.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-100 border border-zinc-700 font-medium text-sm 2xl:text-base transition-colors flex items-center gap-2.5"
                >
                  <Bot className="w-4 h-4 2xl:w-5 2xl:h-5 text-emerald-400" />
                  Launch ReserVibe Agent
                </button>
                <a
                  href="https://github.com/MegaloMayhem"
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-3 2xl:px-5 2xl:py-3.5 rounded-lg bg-zinc-900/60 hover:bg-zinc-900 text-zinc-300 border border-zinc-800 text-sm 2xl:text-base flex items-center gap-2.5 transition-colors"
                >
                  <GitBranch className="w-4 h-4 2xl:w-5 2xl:h-5" />
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/eugene-oco-07a037264/"
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-3 2xl:px-5 2xl:py-3.5 rounded-lg bg-zinc-900/60 hover:bg-zinc-900 text-zinc-300 border border-zinc-800 text-sm 2xl:text-base flex items-center gap-2.5 transition-colors"
                >
                  <Briefcase className="w-4 h-4 2xl:w-5 2xl:h-5" />
                  LinkedIn
                </a>
                <a
                  href="mailto:carloseugeneoco@gmail.com"
                  className="px-4 py-3 2xl:px-5 2xl:py-3.5 rounded-lg bg-zinc-900/60 hover:bg-zinc-900 text-zinc-300 border border-zinc-800 text-sm 2xl:text-base flex items-center gap-2.5 transition-colors"
                >
                  <Mail className="w-4 h-4 2xl:w-5 2xl:h-5" />
                  Email
                </a>
              </div>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-3 gap-5 2xl:gap-8">
              <div className="p-6 2xl:p-8 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-3.5 2xl:space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs 2xl:text-sm font-mono text-emerald-400">LIVE INTERACTIVE DEMO</span>
                  <FileSearch className="w-4 h-4 2xl:w-5 2xl:h-5 text-zinc-400" />
                </div>
                <h3 className="text-lg 2xl:text-2xl font-semibold text-zinc-100">DocuForge AI</h3>
                <p className="text-sm 2xl:text-lg text-zinc-400 leading-relaxed">
                  Document ingestion, PII redaction, and schema-validated JSON/XML extraction combining deterministic parsing with LLM auditing.
                </p>
                <button
                  onClick={() => setActiveTab('docuforge')}
                  className="text-xs 2xl:text-base font-medium text-emerald-400 hover:text-emerald-300 inline-flex items-center gap-1.5 pt-1"
                >
                  Try live demo <ExternalLink className="w-3.5 h-3.5 2xl:w-4 2xl:h-4" />
                </button>
              </div>

              <div className="p-6 2xl:p-8 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-3.5 2xl:space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs 2xl:text-sm font-mono text-emerald-400">LIVE REACT AGENT</span>
                  <Bot className="w-4 h-4 2xl:w-5 2xl:h-5 text-zinc-400" />
                </div>
                <h3 className="text-lg 2xl:text-2xl font-semibold text-zinc-100">ReserVibe AI</h3>
                <p className="text-sm 2xl:text-lg text-zinc-400 leading-relaxed">
                  Autonomous transactional support agent using a ReAct loop, FastAPI, SQLite ACID guardrails, and Groq tool-calling.
                </p>
                <button
                  onClick={() => setActiveTab('reservibe')}
                  className="text-xs 2xl:text-base font-medium text-emerald-400 hover:text-emerald-300 inline-flex items-center gap-1.5 pt-1"
                >
                  Try live demo <ExternalLink className="w-3.5 h-3.5 2xl:w-4 2xl:h-4" />
                </button>
              </div>

              <div className="p-6 2xl:p-8 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-3.5 2xl:space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs 2xl:text-sm font-mono text-zinc-400">WORKFLOW AUTOMATION</span>
                  <Workflow className="w-4 h-4 2xl:w-5 2xl:h-5 text-zinc-400" />
                </div>
                <h3 className="text-lg 2xl:text-2xl font-semibold text-zinc-100">CoreDesk AI</h3>
                <p className="text-sm 2xl:text-lg text-zinc-400 leading-relaxed">
                  Slack-integrated enterprise operations bot powered by self-hosted n8n in Docker, webhook routing, and LLM intent classification.
                </p>
                <span className="text-xs 2xl:text-sm font-mono text-zinc-500 inline-block pt-1">
                  Docker • n8n • Slack API
                </span>
              </div>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-2 gap-6 2xl:gap-8">
              <div className="p-6 2xl:p-8 rounded-xl bg-zinc-900/40 border border-zinc-800 space-y-4 2xl:space-y-5">
                <h2 className="text-base 2xl:text-xl font-semibold text-zinc-100 flex items-center gap-2.5">
                  <Cpu className="w-4 h-4 2xl:w-5 2xl:h-5 text-emerald-400" />
                  Technical Stack
                </h2>
                <div className="space-y-3.5 2xl:space-y-4 text-sm 2xl:text-lg">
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

              <div className="p-6 2xl:p-8 rounded-xl bg-zinc-900/40 border border-zinc-800 space-y-4 2xl:space-y-5">
                <h2 className="text-base 2xl:text-xl font-semibold text-zinc-100 flex items-center gap-2.5">
                  <Database className="w-4 h-4 2xl:w-5 2xl:h-5 text-emerald-400" />
                  Experience
                </h2>
                <div className="space-y-4 2xl:space-y-5 text-sm 2xl:text-lg">
                  <div>
                    <div className="font-medium text-zinc-100">Software Engineer — Straive</div>
                    <div className="text-xs 2xl:text-sm text-zinc-400 mb-1">Data Collection &amp; Conversion Engineering</div>
                    <p className="text-zinc-400 text-xs 2xl:text-base leading-relaxed">
                      Develop and maintain automated extraction pipelines, Perl/Python parsing scripts, XSLT transformations, and Linux workflows for structured enterprise datasets.
                    </p>
                  </div>
                  <div>
                    <div className="font-medium text-zinc-100">Junior Developer (Contractor) — Panoptik Global</div>
                    <div className="text-xs 2xl:text-sm text-zinc-400 mb-1">Full-Stack &amp; AI-Assisted Internal Tools</div>
                    <p className="text-zinc-400 text-xs 2xl:text-base leading-relaxed">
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
          <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-8 lg:px-14 2xl:px-24 py-12 lg:py-16 space-y-8">
            <div className="space-y-2">
              <h2 className="text-2xl 2xl:text-4xl font-bold text-zinc-100 flex items-center gap-3">
                <Code2 className="w-6 h-6 2xl:w-8 2xl:h-8 text-emerald-400" />
                Certifications &amp; Technical Coursework
              </h2>
              <p className="text-sm 2xl:text-lg text-zinc-400">
                Completed specialization tracks across Generative AI, LLM application engineering, and production Python APIs.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 2xl:gap-8">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.title}
                  className="p-6 2xl:p-8 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs 2xl:text-sm font-mono text-emerald-400">{cert.issuer}</span>
                    <span className="inline-flex items-center gap-1.5 text-xs 2xl:text-sm text-emerald-300 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {cert.status}
                    </span>
                  </div>
                  <h3 className="font-semibold text-zinc-100 text-base 2xl:text-xl">{cert.title}</h3>
                  <p className="text-xs 2xl:text-base text-zinc-400 leading-relaxed">{cert.focus}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      <footer className="border-t border-zinc-900 py-6 2xl:py-8 px-5 text-center text-xs 2xl:text-sm text-zinc-500">
        Carlos Eugene Oco • Built with React, Tailwind CSS, FastAPI &amp; Groq
      </footer>
    </div>
  );
}
