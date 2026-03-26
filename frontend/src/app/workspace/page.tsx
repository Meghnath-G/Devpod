import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Editor from '@monaco-editor/react';
import {
  Terminal, ArrowLeft, UploadCloud, Archive, Link as LinkIcon,
  ChevronDown, Code, Code2, BugPlay, FileText, CheckCircle,
  Send, Bot, Cloud, Hash, Clock, Bell, Copy, Download, Share, Trash2
} from 'lucide-react';

import { useAuthStore } from '../../store/authStore';
import {
  generateCode, refactorCode, debugCode, explainCode, generateTests, documentCode, optimizeCode,
  AIRequest, AIResponse
} from '../../services/ai';
import { useWorkspaceStore } from '../../store/workspaceStore';

const DASHBOARD_TASK_PROMPTS: Record<string, string> = {
    code: 'Generate a basic example of: ',
    bug: 'Fix the bugs in this code.',
    refactor: 'Refactor this to be cleaner.',
    explain: 'Explain what this code does block by block.',
    test: 'Generate unit tests for this code.',
};

export default function Workspace() {
  const { 
    code, setCode, language, setLanguage, framework, setFramework,
    engine, setEngine, model, setModel, prompt, setPrompt,
        logs, addLog, lastMetrics, setLastMetrics, clearWorkspace, isHydrated
  } = useWorkspaceStore();

  const [isProcessing, setIsProcessing] = useState(false);

  const location = useLocation();

  // If redirected from Dashboard intent
  useEffect(() => {
    if (!isHydrated) {
      return;
    }

    const searchParams = new URLSearchParams(location.search);
    const task = searchParams.get('task');
    const suggestedPrompt = task ? DASHBOARD_TASK_PROMPTS[task] : undefined;

    if (suggestedPrompt && !prompt.trim()) {
      setPrompt(suggestedPrompt);
    }
  }, [isHydrated, location.search, prompt, setPrompt]);

  const executeAI = async (taskType: string, overridePrompt?: string) => {
    setIsProcessing(true);
    addLog('SYSTEM', `Initiating ${taskType} execution...`);

    const req: AIRequest = {
      task_type: taskType,
      prompt: overridePrompt || prompt,
      code: code,
      language: language,
      framework: framework,
      engine_override: engine,
      target_model: model
    };

    try {
      let res: AIResponse;
      if (taskType === 'Generate Code') res = await generateCode(req);
      else if (taskType === 'Refactor Code') res = await refactorCode(req);
      else if (taskType === 'Debug Code') res = await debugCode(req);
      else if (taskType === 'Explain Code') res = await explainCode(req);
      else if (taskType === 'Generate Tests') res = await generateTests(req);
      else if (taskType === 'Document Code') res = await documentCode(req);
      else if (taskType === 'Optimize Code') res = await optimizeCode(req);
      else res = await generateCode(req);

      if (res.status === 'success') {
         setCode(res.response);
         setLastMetrics({ tokens: res.tokens_generated, time: res.execution_time });
         addLog(taskType.toUpperCase(), `Execution completed successfully. (${res.execution_time.toFixed(2)}s)`);
      } else {
         addLog('ERROR', `AI Execution failed: ${res.response}`, false);
      }
    } catch (err: any) {
      addLog('ERROR', `Connection failed: ${err.message}`, false);
    } finally {
      setIsProcessing(false);
      if(!overridePrompt) setPrompt('');
    }
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || isProcessing) return;
    executeAI('Generate Code');
  };

  const handleModelChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selected = e.target.value;
    setModel(selected);
    if (selected === 'llama3.2:3b' || selected === 'deepseek-coder:base') {
    setEngine('local');
    } else if (selected === 'groq-llama3') {
        setEngine('groq');
    } else {
        setEngine('cloud');
    }
  };

  return (
    <div className="font-sans antialiased h-screen flex flex-col overflow-hidden bg-[#0D1117] text-slate-300">

      {/* HEADER */}
      <header className="h-12 flex items-center justify-between border-b border-[#30363D] bg-[#161B22] px-4 shrink-0">
        <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-[#2F81F7] rounded flex items-center justify-center text-white">
                    <Terminal className="w-4 h-4" />
                </div>
                <span className="text-white font-bold tracking-tight">DevPod</span>
            </div>
            <nav className="flex items-center gap-1">
                <Link className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium transition-colors hover:text-white cursor-pointer" to="/dashboard">Dashboard</Link>
                <Link className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium transition-colors hover:text-white cursor-pointer text-white border-b-2 border-[#2F81F7]" to="/workspace">Workspace</Link>
                <Link className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium transition-colors hover:text-white cursor-pointer" to="/history">History</Link>
                <Link className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium transition-colors hover:text-white cursor-pointer" to="/settings">Settings</Link>
            </nav>
        </div>
        <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-xs text-slate-400 bg-[#0D1117] border border-[#30363D] rounded-full px-3 py-1 cursor-pointer hover:bg-[#30363D] transition-colors"
                 onClick={() => setEngine(engine === 'cloud' ? 'local' : 'cloud')}
                 title="Click to toggle engine">
                <span className={`w-2 h-2 rounded-full ${engine === 'cloud' ? 'bg-green-500' : 'bg-purple-500'}`}></span>
                <span>{engine === 'cloud' ? 'Cloud Instance Active' : 'Local LLM Active'}</span>
            </div>
            <div className="w-8 h-8 rounded-full border border-[#30363D] overflow-hidden">
                <img alt="User profile" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDWVnnN15f-mCKSCu2IAGULqokPKhuN9-D683qJh28wkaRrPEfuLjHsnyHE6anJpAiGcaA5QFdmLPfSMf0BCbrSkrBpjTJVnopQXk5y5NiLvaTICcZkX6XtPZ3vwkaY0Wgj0TAOSZmQhqThQ7dVyCBkwfFuNuUWk1y9hGDkr3YL1Glk5ljZUNVXiaZ53Ou3-sA5BnaEnx1bC9whXiSlnHeZIQZ94vEHhIpC_rOQ-OzwtwayzXVArggGF045w21DOIVKvvsksGZYUt0"/>
            </div>
        </div>
      </header>

      {/* DASHBOARD BACK BAR */}
      <div className="h-8 flex items-center px-4 bg-[#0D1117] border-b border-[#30363D] shrink-0">
        <Link className="flex items-center gap-1 text-[11px] font-medium text-slate-400 hover:text-[#2F81F7] transition-colors font-sans" to="/dashboard">     
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Dashboard
        </Link>
      </div>

      {/* MAIN WORKSPACE GRID */}
      <main className="flex-1 flex overflow-hidden">

        {/* LEFT SIDEBAR - FILES / ENV */}
        <aside className="w-64 border-r border-[#30363D] flex flex-col bg-[#161B22] shrink-0">
            <div className="p-4 space-y-6 overflow-y-auto custom-scrollbar flex-1">
                <div>
                    <h3 className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-3">Project Assets</h3>
                    <div className="space-y-1">
                        <button className="w-full flex items-center gap-3 px-2 py-1.5 rounded hover:bg-white/5 text-slate-300 text-xs transition-colors group">
                            <UploadCloud className="w-4.5 h-4.5 text-slate-500 group-hover:text-[#2F81F7]" />
                            <span>Upload File</span>
                        </button>
                        <button className="w-full flex items-center gap-3 px-2 py-1.5 rounded hover:bg-white/5 text-slate-300 text-xs transition-colors group">
                            <Archive className="w-4.5 h-4.5 text-slate-500 group-hover:text-[#2F81F7]" />
                            <span>Import Project</span>
                        </button>
                        <button className="w-full flex items-center gap-3 px-2 py-1.5 rounded hover:bg-white/5 text-slate-300 text-xs transition-colors group">
                            <LinkIcon className="w-4.5 h-4.5 text-slate-500 group-hover:text-[#2F81F7]" />
                            <span>Remote Repo</span>
                        </button>
                    </div>
                </div>

                <div className="pt-6 border-t border-[#30363D]">
                    <h3 className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-3">Environment</h3>
                    <div className="space-y-4">
                        <div className="space-y-1.5">
                            <label className="text-[10px] text-slate-400 font-medium">Language Selector</label>
                            <div className="relative">
                                <select
                                    value={language}
                                    onChange={(e) => setLanguage(e.target.value)}
                                    className="w-full appearance-none bg-[#0D1117] border border-[#30363D] rounded px-3 py-2 text-xs text-slate-200 focus:ring-1 focus:ring-[#2F81F7] outline-none cursor-pointer">
                                    <option value="typescript">TypeScript</option>
                                    <option value="javascript">JavaScript</option>
                                    <option value="python">Python</option>
                                    <option value="go">Go</option>
                                    <option value="rust">Rust</option>
                                </select>
                                <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
                            </div>
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-[10px] text-slate-400 font-medium">Framework Selector</label>
                            <div className="relative">
                                <select
                                    value={framework}
                                    onChange={(e) => setFramework(e.target.value)}
                                    className="w-full appearance-none bg-[#0D1117] border border-[#30363D] rounded px-3 py-2 text-xs text-slate-200 focus:ring-1 focus:ring-[#2F81F7] outline-none cursor-pointer">
                                    <option>React (Next.js)</option>
                                    <option>Node.js</option>
                                    <option>FastAPI</option>
                                    <option>Tailwind CSS</option>
                                    <option>None</option>
                                </select>
                                <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
                            </div>
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-[10px] text-slate-400 font-medium">Model Variant</label>
                            <div className="relative">
                                <select
                                    value={model}
                                    onChange={handleModelChange}
                                    className="w-full appearance-none bg-[#0D1117] border border-[#30363D] rounded px-3 py-2 text-xs text-slate-200 focus:ring-1 focus:ring-[#2F81F7] outline-none cursor-pointer">
                                    <option value="gemini-2.0-flash">Gemini 2.0 Flash ☁️</option>
                                    <option value="gemini-2.0-flash-lite">Gemini Flash Lite ☁️</option>
                                    <option value="groq-llama3">Groq Llama3 70B ⚡</option>
                                    <option value="deepseek-coder:base">Deepseek Coder 💻</option>
                                    <option value="llama3.2:3b">Llama 3 Local 💻</option>
                                </select>
                                <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="p-4 border-t border-[#30363D]">
                <div className="flex items-center gap-2 text-[10px] text-slate-500 mb-2">
                    <Terminal className="w-3.5 h-3.5" />
                    <span>Console connected</span>
                </div>
                <div className="h-2 w-full bg-[#30363D] rounded-full overflow-hidden pt-6 border-t border-[#30363D]">
                    <div className={`h-full ${isProcessing ? 'w-full bg-[#3FB950] animate-pulse' : 'w-2/3 bg-[#2F81F7]'}`}></div>
                </div>
            </div>
        </aside>

        {/* MIDDLE - MONACO EDITOR */}
        <section className="flex-1 flex flex-col min-w-0 bg-[#0D1117]">
            {/* TABS */}
            <div className="flex items-center bg-[#161B22] border-b border-[#30363D] shrink-0 h-9">
                <div className="flex items-center px-4 h-full bg-[#0D1117] border-r border-[#30363D] border-t-2 border-t-[#2F81F7] text-slate-200 text-[11px] font-mono gap-2">
                    <FileText className="w-3.5 h-3.5 text-[#2F81F7]" />
                    workspace.{language === 'python' ? 'py' : language === 'rust' ? 'rs' : language === 'go' ? 'go' : 'ts'}
                </div>
                <div className="flex-1 flex justify-end items-center pr-2">
                    <button onClick={clearWorkspace} className="flex items-center gap-1.5 px-2 py-1 rounded hover:bg-white/5 text-slate-500 hover:text-slate-300 text-[10px] font-medium transition-colors">
                        <Trash2 className="w-3.5 h-3.5" /> Clear Editor
                    </button>
                </div>
            </div>

            {/* EDITOR COMPONENT */}
            <div className="flex-1 relative">
                {isProcessing && (
                    <div className="absolute inset-0 z-10 bg-black/20 backdrop-blur-[1px] flex items-center justify-center">
                        <div className="bg-[#161B22] border border-[#30363D] p-4 rounded-lg shadow-xl flex items-center gap-3">
                            <div className="w-4 h-4 border-2 border-[#2F81F7] border-t-transparent rounded-full animate-spin"></div>
                            <span className="text-sm font-medium text-white">AI is writing...</span>
                        </div>
                    </div>
                )}
                <Editor
                    height="100%"
                    language={language}
                    theme="vs-dark"
                    value={code}
                    onChange={(val) => setCode(val || '')}
                    options={{
                        minimap: { enabled: false },
                        fontSize: 13,
                        fontFamily: "'JetBrains Mono', monospace",
                        lineHeight: 1.6,
                        padding: { top: 16 },
                        scrollBeyondLastLine: false,
                        smoothScrolling: true,
                        cursorBlinking: "smooth",
                        cursorSmoothCaretAnimation: "on",
                        formatOnPaste: true,
                    }}
                />
            </div>

            {/* EDITOR TOOLBAR */}
            <div className="h-12 px-4 border-t border-[#30363D] bg-[#161B22] flex items-center justify-between shrink-0">
                <div className="flex items-center gap-4 text-[11px] font-mono text-slate-500">
                    <span className="px-2 py-0.5 bg-[#0D1117] rounded border border-[#30363D]">UTF-8</span>
                    <span className="uppercase">{language}</span>
                </div>
                <div className="flex items-center gap-2">
                    <button
                        onClick={() => navigator.clipboard.writeText(code)}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#0D1117] border border-[#30363D] hover:border-[#2F81F7] text-slate-300 text-[11px] font-medium transition-all group">
                        <Copy className="w-4 h-4 group-hover:text-[#2F81F7]" />
                        <span>Copy Code</span>
                    </button>
                    <button className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#0D1117] border border-[#30363D] hover:border-[#2F81F7] text-slate-300 text-[11px] font-medium transition-all group">
                        <Download className="w-4 h-4 group-hover:text-[#2F81F7]" />
                        <span>Download</span>
                    </button>
                    <button onClick={() => executeAI('Generate Code')} disabled={isProcessing} className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#2F81F7] text-white text-[11px] font-medium hover:bg-blue-600 transition-all disabled:opacity-50">
                        <Share className="w-4 h-4" />
                        <span>Regenerate</span>
                    </button>
                </div>
            </div>
        </section>

        {/* RIGHT SIDEBAR - AI TASKS & CHAT */}
        <aside className="w-80 border-l border-[#30363D] flex flex-col bg-[#161B22] shrink-0">
            <div className="p-4 flex-1 flex flex-col overflow-hidden">
                <h3 className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-4 flex items-center gap-2">
                    <Bot className="w-4 h-4 text-[#2F81F7]" />
                    AI Developer Tasks
                </h3>

                <div className="grid grid-cols-1 gap-2 mb-6">
                    <button onClick={() => executeAI('Refactor Code')} disabled={isProcessing} className="flex items-center gap-3 px-3 py-2.5 rounded border border-[#30363D] bg-[#0D1117] hover:bg-[#2F81F7]/5 hover:border-[#2F81F7]/50 transition-all text-left group disabled:opacity-50">
                        <Code2 className="text-blue-400 w-5 h-5" />
                        <div>
                            <p className="text-[12px] font-semibold text-slate-200">Refactor</p>
                            <p className="text-[10px] text-slate-500">Simplify code structures</p>
                        </div>
                    </button>
                    <button onClick={() => executeAI('Debug Code')} disabled={isProcessing} className="flex items-center gap-3 px-3 py-2.5 rounded border border-[#30363D] bg-[#0D1117] hover:bg-[#2F81F7]/5 hover:border-[#2F81F7]/50 transition-all text-left group disabled:opacity-50">
                        <BugPlay className="text-red-400 w-5 h-5" />
                        <div>
                            <p className="text-[12px] font-semibold text-slate-200">Debug</p>
                            <p className="text-[10px] text-slate-500">Fix logical errors</p>
                        </div>
                    </button>
                    <button onClick={() => executeAI('Explain Code')} disabled={isProcessing} className="flex items-center gap-3 px-3 py-2.5 rounded border border-[#30363D] bg-[#0D1117] hover:bg-[#2F81F7]/5 hover:border-[#2F81F7]/50 transition-all text-left group disabled:opacity-50">
                        <FileText className="text-yellow-400 w-5 h-5" />
                        <div>
                            <p className="text-[12px] font-semibold text-slate-200">Explain</p>
                            <p className="text-[10px] text-slate-500">Explain what code does</p>
                        </div>
                    </button>
                    <button onClick={() => executeAI('Generate Tests')} disabled={isProcessing} className="flex items-center gap-3 px-3 py-2.5 rounded border border-[#30363D] bg-[#0D1117] hover:bg-[#2F81F7]/5 hover:border-[#2F81F7]/50 transition-all text-left group disabled:opacity-50">
                        <CheckCircle className="text-purple-400 w-5 h-5" />
                        <div>
                            <p className="text-[12px] font-semibold text-slate-200">Test Cases</p>
                            <p className="text-[10px] text-slate-500">Unit test generation</p>
                        </div>
                    </button>
                    <button onClick={() => executeAI('Document Code')} disabled={isProcessing} className="flex items-center gap-3 px-3 py-2.5 rounded border border-[#30363D] bg-[#0D1117] hover:bg-[#2F81F7]/5 hover:border-[#2F81F7]/50 transition-all text-left group disabled:opacity-50">
                        <Code className="text-green-400 w-5 h-5" />
                        <div>
                            <p className="text-[12px] font-semibold text-slate-200">Document</p>
                            <p className="text-[10px] text-slate-500">Generate inline/block docs</p>
                        </div>
                    </button>
                    <button onClick={() => executeAI('Optimize Code')} disabled={isProcessing} className="flex items-center gap-3 px-3 py-2.5 rounded border border-[#30363D] bg-[#0D1117] hover:bg-[#2F81F7]/5 hover:border-[#2F81F7]/50 transition-all text-left group disabled:opacity-50">
                        <Cloud className="text-[#2F81F7] w-5 h-5" />
                        <div>
                            <p className="text-[12px] font-semibold text-slate-200">Optimize</p>
                            <p className="text-[10px] text-slate-500">Improve execution speed</p>
                        </div>
                    </button>
                </div>

                <div className="flex-1 flex flex-col overflow-hidden">
                    <h3 className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-3">Activity Log</h3>
                    <div className="flex-1 overflow-y-auto custom-scrollbar space-y-3">
                        {logs.length === 0 ? (
                            <p className="text-[11px] text-slate-500 text-center py-4">No recent activity.</p>
                        ) : logs.map(log => (
                            <div key={log.id} className="p-2.5 rounded bg-[#0D1117] border border-[#30363D]">
                                <div className="flex items-center justify-between mb-1.5">
                                    <span className={`text-[10px] font-bold ${log.success ? 'text-[#2F81F7]' : 'text-red-500'}`}>{log.system}</span>
                                    <span className="text-[9px] text-slate-600">{log.time}</span>
                                </div>
                                <p className="text-[11px] text-slate-400 leading-relaxed">{log.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <form onSubmit={handleManualSubmit} className="p-4 border-t border-[#30363D] bg-[#161B22]">
                <div className="relative">
                    <input
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        disabled={isProcessing}
                        className="w-full bg-[#0D1117] border border-[#30363D] rounded py-2 px-3 pr-10 text-xs text-slate-200 focus:ring-1 focus:ring-[#2F81F7] outline-none placeholder:text-slate-600 disabled:opacity-50"
                        placeholder="Ask AI or type a command..."
                        type="text"
                    />
                    <button type="submit" disabled={!prompt.trim() || isProcessing} className="absolute right-2 top-1/2 -translate-y-1/2 text-[#2F81F7] hover:text-blue-400 transition-colors disabled:opacity-50">
                        <Send className="w-4.5 h-4.5" />
                    </button>
                </div>
            </form>
        </aside>

      </main>

      {/* FOOTER BAR */}
      <footer className="h-7 border-t border-[#30363D] bg-[#0D1117] px-4 flex items-center justify-between text-[11px] font-medium text-slate-500 shrink-0">   
        <div className="flex items-center gap-5">
            <div className="flex items-center gap-1.5 text-[#2F81F7]">
                <Bot className="w-3.5 h-3.5" />
                <span className="font-semibold">Model: {model}</span>
            </div>
            <div className="h-3 w-px bg-[#30363D]"></div>
            <div className="flex items-center gap-1.5">
                <Cloud className="w-3.5 h-3.5" />
                <span className="capitalize">Mode: {engine}</span>
            </div>
            <div className="h-3 w-px bg-[#30363D]"></div>
            <div className="flex items-center gap-1.5">
                <Hash className="w-3.5 h-3.5" />
                <span>Tokens: {lastMetrics.tokens}</span>
            </div>
            <div className="h-3 w-px bg-[#30363D]"></div>
            <div className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                <span>Response Time: {lastMetrics.time.toFixed(2)}s</span>
            </div>
        </div>
        <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
                <span className={`w-1.5 h-1.5 rounded-full ${isProcessing ? 'bg-yellow-500 animate-pulse' : 'bg-green-500'}`}></span>
                <span>{isProcessing ? 'Processing Request...' : 'System Ready'}</span>
            </div>
            <div className="flex items-center gap-1 hover:text-slate-300 cursor-pointer">
                <Bell className="w-3.5 h-3.5" />
            </div>
        </div>
      </footer>
    </div>
  );
}
