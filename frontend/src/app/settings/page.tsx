import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Settings as SettingsIcon, Cpu, Key, Terminal, Shield, 
    Activity, Star, CheckCircle2, Home, XCircle, Eye, Moon, Sun
} from 'lucide-react';

export default function Settings() {
  const [activeTab, setActiveTab] = useState('engines');
  const [autoExecute, setAutoExecute] = useState(true);
  const [localEngineEnabled, setLocalEngineEnabled] = useState(true);
    const [theme, setTheme] = useState<'dark' | 'light'>(() => {
        return localStorage.getItem('theme') === 'light' ? 'light' : 'dark';
    });

    const applyTheme = (nextTheme: 'dark' | 'light') => {
        setTheme(nextTheme);
        localStorage.setItem('theme', nextTheme);
        document.documentElement.classList.remove('dark', 'light');
        document.documentElement.classList.add(nextTheme);
    };

  return (
    <div className="relative flex flex-col min-h-screen w-full bg-[#0D1117] text-[#C9D1D9] font-sans antialiased">
        <header className="flex items-center justify-between border-b border-[#30363D] px-6 py-3 bg-[#161B22] sticky top-0 z-50">
            <div className="flex items-center gap-8">
                <div className="flex items-center gap-2.5 text-[#2F81F7]">
                    <div className="w-6 h-6">
                        <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                            <path d="M24 45.8096C19.6865 45.8096 15.4698 44.5305 11.8832 42.134C8.29667 39.7376 5.50128 36.3314 3.85056 32.3462C2.19985 28.361 1.76794 23.9758 2.60947 19.7452C3.451 15.5145 5.52816 11.6284 8.57829 8.5783C11.6284 5.52817 15.5145 3.45101 19.7452 2.60948C23.9758 1.76795 28.361 2.19986 32.3462 3.85057C36.3314 5.50129 39.7376 8.29668 42.134 11.8833C44.5305 15.4698 45.8096 19.6865 45.8096 24L24 24L24 45.8096Z" fill="currentColor"></path>
                        </svg>
                    </div>
                    <h2 className="text-white text-md font-bold tracking-tight">DevPod<span className="text-[#8B949E] font-normal">.ai</span></h2>
                </div>
                <nav className="hidden md:flex items-center gap-5">
                    <Link className="text-[#8B949E] hover:text-white text-sm font-medium transition-colors" to="/dashboard">Dashboard</Link>
                    <Link className="text-[#8B949E] hover:text-white text-sm font-medium transition-colors" to="/workspace">Workspaces</Link>
                    <Link className="text-[#8B949E] hover:text-white text-sm font-medium transition-colors" to="/history">History</Link>
                    <Link className="text-white text-sm font-medium border-b-2 border-[#2F81F7] py-4 -mb-[13px]" to="/settings">Settings</Link>
                </nav>
            </div>
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 px-2.5 py-1 bg-[#0D1117] border border-[#30363D] rounded text-[11px] font-mono">
                    <span className="w-2 h-2 rounded-full bg-[#238636]"></span>
                    <span className="text-[#8B949E] uppercase tracking-wider">Connected</span>
                </div>
                <div className="w-7 h-7 rounded-full border border-[#30363D] overflow-hidden bg-[#161B22]">
                    <img alt="User" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBzobSJVNtLovCtkSODfPpk2IQcWk0kb63ntcNVE9KRYtsibACLB83wm5WWaOCfVXKzgrMFLQgX9dMubJOqppyUn-6Podm5CP_ulnR51MvoqYBE-omECGf7CY0puG3Ax3S2P-sxNmfctT3z09JLJQCmulovMqHVCSlUPQfuodYg17PxO7kj_ijAEaSkU064IlrctlqVPR-Ql7XFx1fEv_Lc70w6k9PBijtTiHEZmflSlrfJiaFo_RVVELFzR6AYuTZRPXwY6VBD3yw"/>
                </div>
            </div>
        </header>

        <main className="flex-1 max-w-7xl mx-auto w-full px-6 lg:px-12 py-8 flex flex-col lg:flex-row gap-10">
            <aside className="w-full lg:w-60 shrink-0">
                <div className="sticky top-24 space-y-6">
                    <nav className="flex flex-col gap-0.5">
                        <button onClick={() => setActiveTab('general')} className={`flex items-center gap-3 px-3 py-1.5 rounded transition-all text-sm w-full text-left ${activeTab === 'general' ? 'bg-[#21262d] text-white border-l-2 border-[#2F81F7] rounded-l-none' : 'text-[#8B949E] hover:bg-[#21262d] hover:text-white'}`}>
                            <SettingsIcon className="w-[1.125rem] h-[1.125rem]" />
                            <span>General</span>
                        </button>
                        <button onClick={() => setActiveTab('engines')} className={`flex items-center gap-3 px-3 py-1.5 rounded transition-all text-sm w-full text-left ${activeTab === 'engines' ? 'bg-[#21262d] text-white border-l-2 border-[#2F81F7] rounded-l-none' : 'text-[#8B949E] hover:bg-[#21262d] hover:text-white'}`}>
                            <Cpu className="w-[1.125rem] h-[1.125rem]" />
                            <span>AI Engines</span>
                        </button>
                        <button onClick={() => setActiveTab('keys')} className={`flex items-center gap-3 px-3 py-1.5 rounded transition-all text-sm w-full text-left ${activeTab === 'keys' ? 'bg-[#21262d] text-white border-l-2 border-[#2F81F7] rounded-l-none' : 'text-[#8B949E] hover:bg-[#21262d] hover:text-white'}`}>
                            <Key className="w-[1.125rem] h-[1.125rem]" />
                            <span>API Keys</span>
                        </button>
                        <button onClick={() => setActiveTab('editor')} className={`flex items-center gap-3 px-3 py-1.5 rounded transition-all text-sm w-full text-left ${activeTab === 'editor' ? 'bg-[#21262d] text-white border-l-2 border-[#2F81F7] rounded-l-none' : 'text-[#8B949E] hover:bg-[#21262d] hover:text-white'}`}>
                            <Terminal className="w-[1.125rem] h-[1.125rem]" />
                            <span>Editor Settings</span>
                        </button>
                        <button onClick={() => setActiveTab('security')} className={`flex items-center gap-3 px-3 py-1.5 rounded transition-all text-sm w-full text-left ${activeTab === 'security' ? 'bg-[#21262d] text-white border-l-2 border-[#2F81F7] rounded-l-none' : 'text-[#8B949E] hover:bg-[#21262d] hover:text-white'}`}>
                            <Shield className="w-[1.125rem] h-[1.125rem]" />
                            <span>Security</span>
                        </button>
                    </nav>
                </div>
            </aside>

            <div className="flex-1 max-w-3xl">
                <nav className="mb-2">
                    <div className="flex items-center gap-2 text-xs font-medium text-[#8B949E]">
                        <Link className="hover:text-white transition-colors" to="/dashboard">Dashboard</Link>
                        <span className="text-[10px] opacity-40">/</span>
                        <Link className="hover:text-white transition-colors" to="/settings">Settings</Link>
                        <span className="text-[10px] opacity-40">/</span>
                        <span className="text-white capitalize">{activeTab === 'engines' ? 'AI Engines' : activeTab}</span>
                    </div>
                </nav>
                
                <header className="mb-8 border-b border-[#30363D] pb-6">
                    <h1 className="text-2xl font-semibold text-white mb-2">
                        {activeTab === 'engines' ? 'AI Engine Settings' : 'Settings Configuration'}
                    </h1>
                    <p className="text-[#8B949E] text-sm leading-relaxed">
                        {activeTab === 'engines' ? 'Configure the language models used for code completion, command generation, and terminal assistance.' : 'Manage your system configurations and developer preferences.'}
                    </p>
                </header>

                {activeTab === 'general' && (
                    <div className="space-y-8">
                        <section className="bg-[#161B22] border border-[#30363D] rounded-lg p-5">
                            <div className="flex items-start justify-between gap-4">
                                <div>
                                    <h3 className="text-white font-medium text-sm">Theme Preference</h3>
                                    <p className="text-xs text-[#8B949E] mt-1">Choose your preferred UI theme. The selection is persisted in localStorage and restored after refresh.</p>
                                </div>
                                <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-1 rounded border border-[#30363D] text-[#8B949E]">
                                    current: {theme}
                                </span>
                            </div>

                            <div className="mt-4 flex flex-wrap gap-2">
                                <button
                                    onClick={() => applyTheme('dark')}
                                    className={`inline-flex items-center gap-2 px-4 py-2 rounded border text-xs font-semibold transition-colors ${
                                        theme === 'dark'
                                            ? 'bg-[#2F81F7] text-white border-[#2F81F7]'
                                            : 'bg-[#0D1117] text-[#8B949E] border-[#30363D] hover:text-white'
                                    }`}
                                >
                                    <Moon className="w-4 h-4" />
                                    Dark
                                </button>
                                <button
                                    onClick={() => applyTheme('light')}
                                    className={`inline-flex items-center gap-2 px-4 py-2 rounded border text-xs font-semibold transition-colors ${
                                        theme === 'light'
                                            ? 'bg-[#2F81F7] text-white border-[#2F81F7]'
                                            : 'bg-[#0D1117] text-[#8B949E] border-[#30363D] hover:text-white'
                                    }`}
                                >
                                    <Sun className="w-4 h-4" />
                                    Light
                                </button>
                            </div>
                        </section>
                    </div>
                )}

                {activeTab === 'engines' && (
                    <div className="space-y-8">
                        {/* Metrics Panel */}
                        <div className="bg-[#161B22] border border-[#30363D] rounded-lg p-4 mb-6">
                            <div className="flex items-center gap-2 mb-3 text-[10px] font-bold text-[#8B949E] uppercase tracking-widest">
                                <Activity className="w-3.5 h-3.5" />
                                Latest Execution Metrics
                            </div>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                                <div>
                                    <p className="text-[10px] text-[#8B949E] uppercase font-semibold">Model Used</p>
                                    <p className="text-sm text-white font-medium mt-0.5">Gemini 1.5</p>
                                </div>
                                <div>
                                    <p className="text-[10px] text-[#8B949E] uppercase font-semibold">Execution Mode</p>
                                    <p className="text-sm text-white font-medium mt-0.5">Cloud</p>
                                </div>
                                <div>
                                    <p className="text-[10px] text-[#8B949E] uppercase font-semibold">Tokens Generated</p>
                                    <p className="text-sm text-white font-medium mt-0.5 font-mono">1,402</p>
                                </div>
                                <div>
                                    <p className="text-[10px] text-[#8B949E] uppercase font-semibold">Response Time</p>
                                    <p className="text-sm text-white font-medium mt-0.5 font-mono">1.2s</p>
                                </div>
                            </div>
                        </div>

                        {/* Automatic Execution Toggle */}
                        <section className="bg-[#161B22] border border-[#30363D] rounded-lg p-5">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="p-2 bg-[#2F81F7]/10 rounded">
                                        <Star className="w-5 h-5 text-[#2F81F7]" />
                                    </div>
                                    <div>
                                        <h3 className="text-white font-medium text-sm">Automatic Execution</h3>
                                        <p className="text-xs text-[#8B949E]">Allow AI to automatically propose solutions without confirmation.</p>
                                    </div>
                                </div>
                                <label className="relative inline-flex items-center cursor-pointer">
                                    <input type="checkbox" className="sr-only peer" checked={autoExecute} onChange={() => setAutoExecute(!autoExecute)} />
                                    <div className="w-10 h-5 bg-[#30363D] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-[#8B949E] after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#2F81F7] peer-checked:after:bg-white"></div>
                                </label>
                            </div>
                        </section>

                        {/* Cloud Providers */}
                        <section>
                            <div className="flex items-center gap-3 mb-4">
                                <h2 className="text-xs font-bold text-[#8B949E] uppercase tracking-widest">Cloud Providers</h2>
                                <div className="h-px flex-1 bg-[#30363D]"></div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {/* Gemini Block */}
                                <div className="group relative bg-[#161B22] border border-[#30363D] rounded-lg p-4 hover:border-[#2F81F7]/50 transition-all">
                                    <div className="flex items-start justify-between mb-3">
                                        <div className="w-9 h-9 rounded bg-black flex items-center justify-center p-1.5 border border-white/10">
                                            <img alt="Gemini" className="w-full h-full object-contain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBexL7uw6XPF3wf-nRuPF0KSTvSjnHzudOlzAq57sxr33-y7F-cnpgR9NUwSIOSk577Y8YcE0P97zP0VdT-hy1reVlSQO92N9HnFdfqZ0kc5-A6Oa4TiYaVESVc-MKWR8k-sbRT3-rJTbhKn97kkz7Mad31H3ZCxt1avuI4L4BDPqcRDpGS1j9q4eZGixXMUbRbQhGVYeD0oLIJYZK-L2Yf3cZngTT4OtrHOR8F4NXD3lAkEYS9wkFNlaXZtmelnNtvTyqb-QOUys4"/>
                                        </div>
                                        <div className="flex items-center gap-1.5 bg-[#238636]/10 px-2 py-0.5 rounded border border-[#238636]/20">
                                            <span className="w-1.5 h-1.5 rounded-full bg-[#238636]"></span>
                                            <span className="text-[10px] font-mono font-bold text-[#238636] uppercase">Connected</span>
                                        </div>
                                    </div>
                                    <h4 className="text-white font-semibold text-sm">Gemini</h4>
                                    <p className="text-[11px] text-[#8B949E] mt-1 mb-4 font-mono">model: pro-1.5-latest</p>
                                    <div className="flex gap-2 w-full">
                                        <button className="flex-1 py-1.5 bg-transparent hover:bg-white/5 text-[#C9D1D9] text-xs font-semibold rounded border border-[#30363D] transition-all">Test Connection</button>
                                        <button className="flex-1 py-1.5 bg-[#21262d] hover:bg-[#30363d] text-white text-xs font-semibold rounded border border-[#30363D] transition-all">Edit Settings</button>
                                    </div>
                                </div>
                                
                                {/* OpenAI Block */}
                                <div className="group relative bg-[#0D1117] border border-dashed border-[#30363D] rounded-lg p-4 hover:border-[#8B949E] transition-all">
                                    <div className="flex items-start justify-between mb-3">
                                        <div className="w-9 h-9 rounded bg-black flex items-center justify-center p-1.5 border border-white/5 grayscale">
                                            <img alt="OpenAI" className="w-full h-full object-contain brightness-0 invert" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQnvm2QU_KAsa6MirBDgg6hlTf__ChtOjIzSVog7AuwmmTXxXsM_rkvNz8v8wc_cm4r80NcwU7GBorl3SsDLFnxpPkdGQbQPJFcJyFK2OJrCJFlOAK9qZ_7GYOL4VtC-BYuOWMKyEgRVslcpPmD9aPUY6iLSXRYa-zamlBq8zXKQmofO1jSymTpgjoyQ1AyFY-HsT2aUDshYQLjrdnw9CxCmjG-JDpEv3EAA9mFLAwFpmPpjAwR7o7noS-amtHqRknmF-L1YuGV_w"/>
                                        </div>
                                        <div className="flex items-center gap-1.5 bg-[#30363D] px-2 py-0.5 rounded border border-[#30363D]">
                                            <span className="w-1.5 h-1.5 rounded-full bg-[#6E7681]"></span>
                                            <span className="text-[10px] font-mono font-bold text-[#8B949E] uppercase">Not Configured</span>
                                        </div>
                                    </div>
                                    <h4 className="text-[#8B949E] font-semibold text-sm">OpenAI GPT</h4>
                                    <p className="text-[11px] text-[#484f58] mt-1 mb-4 font-mono">model: gpt-4-turbo</p>
                                    <button className="w-full py-1.5 bg-[#2F81F7]/10 hover:bg-[#2F81F7]/20 text-[#2F81F7] text-xs font-semibold rounded border border-[#2F81F7]/20 transition-all">Configure</button>
                                </div>
                            </div>
                        </section>

                        {/* Local Inference */}
                        <section>
                            <div className="flex items-center gap-3 mb-4">
                                <h2 className="text-xs font-bold text-[#8B949E] uppercase tracking-widest">Local Inference</h2>
                                <div className="h-px flex-1 bg-[#30363D]"></div>
                            </div>
                            <div className="bg-[#161B22] border border-[#30363D] rounded-lg overflow-hidden">
                                <div className="px-5 py-4 border-b border-[#30363D] bg-[#1c2128] flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <Home className="w-[1.25rem] h-[1.25rem] text-[#8B949E]" />
                                        <div>
                                            <h3 className="text-white font-medium text-sm">Ollama Local Engine</h3>
                                            <p className="text-xs text-[#8B949E]">Local runtime mapping via localhost API proxy.</p>
                                        </div>
                                    </div>
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input type="checkbox" className="sr-only peer" checked={localEngineEnabled} onChange={() => setLocalEngineEnabled(!localEngineEnabled)} />
                                        <div className="w-10 h-5 bg-[#30363D] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-[#8B949E] after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#2F81F7] peer-checked:after:bg-white"></div>
                                    </label>
                                </div>
                                <div className="p-5 space-y-5">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                        <div className="space-y-2">
                                            <label className="text-[11px] font-bold text-[#8B949E] uppercase tracking-wider">Target Model</label>
                                            <select disabled={!localEngineEnabled} className="w-full bg-[#0D1117] border border-[#30363D] rounded px-3 py-2 text-xs text-white disabled:opacity-50 outline-none">
                                                <option>deepseek-coder:base</option>
                                                <option>llama3:8b</option>
                                                <option>mistral:instruct</option>
                                            </select>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[11px] font-bold text-[#8B949E] uppercase tracking-wider">API Endpoint</label>
                                            <input disabled={!localEngineEnabled} className="w-full bg-[#0D1117] border border-[#30363D] rounded px-3 py-2 text-xs text-white disabled:opacity-50 outline-none" placeholder="http://localhost:11434" type="text" defaultValue="http://localhost:11434"/>
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[11px] font-bold text-[#8B949E] uppercase tracking-wider">Authentication Token (Optional)</label>
                                        <div className="relative">
                                            <input disabled={!localEngineEnabled} className="w-full bg-[#0D1117] border border-[#30363D] rounded py-2 pl-3 pr-10 text-xs text-white disabled:opacity-50 outline-none" placeholder="sk-local-..." type="password" defaultValue="••••••••••••••••••••"/>
                                            <button className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8B949E] hover:text-white">
                                                <Eye className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                    <div className="pt-4 flex items-center justify-between border-t border-[#30363D] mt-4">
                                        <div className="flex items-center gap-2 text-[11px] font-mono">
                                            <span className={`w-2 h-2 rounded-full ${localEngineEnabled ? 'bg-[#238636]' : 'bg-[#6E7681]'}`}></span>
                                            <span className={localEngineEnabled ? "text-[#238636]" : "text-[#8B949E]"}>
                                                {localEngineEnabled ? 'Ollama: Connected (v0.1.32)' : 'Ollama: Disabled'}
                                            </span>
                                        </div>
                                        <div className="flex gap-3">
                                            <button className="px-4 py-1.5 text-xs font-semibold text-[#8B949E] hover:text-white transition-colors">Discard</button>
                                            <button className="px-5 py-1.5 bg-[#2F81F7] text-white text-xs font-semibold rounded hover:bg-[#478be6] transition-all">Save Configuration</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>

                        <div className="h-px w-full bg-[#30363D] mt-8"></div>
                        
                        <section className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                            <div className="p-4 rounded border border-[#30363D] bg-[#161B22]/30 flex items-start gap-3">
                                <Activity className="w-[1.25rem] h-[1.25rem] text-[#2F81F7]" />
                                <div>
                                    <h4 className="text-white font-bold text-[10px] uppercase tracking-wider">Avg. Latency</h4>
                                    <div className="flex items-center gap-2 mt-1">
                                        <span className="text-lg font-mono text-white">42ms</span>
                                        <span className="text-[10px] text-[#238636] font-bold px-1.5 py-0.5 bg-[#238636]/10 rounded">OPTIMAL</span>
                                    </div>
                                </div>
                            </div>
                            <div className="p-4 rounded border border-[#30363D] bg-[#161B22]/30 flex items-start gap-3">
                                <Terminal className="w-[1.25rem] h-[1.25rem] text-[#2F81F7]" />
                                <div>
                                    <h4 className="text-white font-bold text-[10px] uppercase tracking-wider">Docs</h4>
                                    <p className="text-[11px] text-[#8B949E] mt-1 leading-normal">Learn how to tune your local context window in the <a className="text-[#2F81F7] hover:underline" href="#">documentation</a>.</p>
                                </div>
                            </div>
                        </section>
                    </div>
                )}
            </div>
        </main>

        <footer className="mt-auto px-6 lg:px-12 py-6 border-t border-[#30363D] bg-[#161B22]">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 max-w-7xl mx-auto w-full">
                <div className="flex items-center gap-3 text-[#8B949E] text-[11px] font-mono">
                    <span>v2.4.0</span>
                    <span className="text-[#30363D]">•</span>
                    <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-[#238636]"></span> ALL_SYSTEMS_OPERATIONAL</span>
                </div>
                <div className="flex gap-6 text-[11px] font-medium text-[#8B949E]">
                    <a className="hover:text-[#2F81F7] transition-colors" href="#">Security</a>
                    <a className="hover:text-[#2F81F7] transition-colors" href="#">Changelog</a>
                    <a className="hover:text-[#2F81F7] transition-colors" href="#">Support</a>
                    <span className="text-[#8B949E] opacity-50">© 2024 DEVPOD INC.</span>
                </div>
            </div>
        </footer>
    </div>
  );
}