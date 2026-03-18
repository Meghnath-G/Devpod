import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Terminal, Search, Bell, RefreshCw, Plus, Code, Bug, Wand2, FileText, CheckCircle2, ChevronRight, ChevronLeft } from 'lucide-react';
import { getDashboardStats, getHistory, DashboardStats, HistoryResponse } from '../../services/dashboard';
import { useAuthStore } from '../../store/authStore';

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [history, setHistory] = useState<HistoryResponse | null>(null);
  const [loading, setLoading] = useState(true);
  
  const navigate = useNavigate();

  const loadData = async () => {
    setLoading(true);
    try {
      const [statsData, historyData] = await Promise.all([
        getDashboardStats(),
        getHistory(6, 0)
      ]);
      setStats(statsData);
      setHistory(historyData);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')} ${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0D1117] text-[#c9d1d9] font-sans antialiased">
        <header className="flex items-center justify-between border-b border-[#30363D] bg-[#0D1117] px-6 h-14 sticky top-0 z-50">
            <div className="flex items-center gap-6">
                <Link className="flex items-center gap-2 text-white hover:opacity-80 transition-opacity" to="/dashboard">
                    <Terminal className="text-[#8330f8] w-5 h-5" />
                    <h1 className="text-sm font-bold tracking-tight uppercase">DevPod</h1>
                </Link>
                <nav className="flex items-center gap-1">
                    <Link className="px-3 py-1.5 rounded-md bg-[#161B22] text-white text-xs font-semibold" to="/dashboard">Dashboard</Link>
                    <Link className="px-3 py-1.5 rounded-md text-slate-400 hover:text-white text-xs font-medium transition-colors" to="/workspace">Workspace</Link>
                    <Link className="px-3 py-1.5 rounded-md text-slate-400 hover:text-white text-xs font-medium transition-colors" to="/history">History</Link>
                    <Link className="px-3 py-1.5 rounded-md text-slate-400 hover:text-white text-xs font-medium transition-colors" to="/settings">Settings</Link>
                </nav>
            </div>
            
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 bg-[#161B22] border border-[#30363D] px-2 py-1 rounded-md">
                    <Search className="text-slate-500 w-3.5 h-3.5" />
                    <input className="bg-transparent border-none focus:ring-0 text-xs w-32 placeholder:text-slate-600 p-0 text-white outline-none" placeholder="Jump to..." type="text"/>
                    <span className="text-[10px] bg-[#30363D] px-1 rounded text-slate-500">/</span>
                </div>
                <button className="text-slate-400 hover:text-white transition-colors">
                    <Bell className="w-5 h-5" />
                </button>
                <div className="w-7 h-7 rounded-full border border-[#30363D] bg-cover bg-center" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDKQQnzqNipwbJV0D4WWh6qlrp4ihrrxf6h3iovhg0wgyeAiHhHLTcTGS0QUN6vIUwMYQXwuRUn7bp_d8Z_f0XTGcr6JpfpjXfR4v1yRd_FsVvwy_iMbtrwjF2itnhJILafhDhH1QsraM5K7BLdbLwOANKBzMqsXwiWnMzyyDYYX2kzHai2ClhbeoU-3yXq1mqFyZgb-j5f41JalVeLJH0smJgYZngl1hpVn1xeAct_Dn0vE77DZpdebbB6_91vnlMNbaztFs20kmk")' }}></div>
            </div>
        </header>

        <main className="flex-1 p-6 max-w-[1400px] mx-auto w-full">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h2 className="text-xl font-semibold text-white">Console</h2>
                    <p className="text-xs text-slate-500"><span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-[#3FB950] animate-pulse"></span> All systems operational • 12 active instances</span></p>
                </div>
                <div className="flex gap-2">
                    <button onClick={loadData} className="flex items-center gap-1.5 px-3 py-1.5 bg-[#161B22] border border-[#30363D] rounded text-xs font-medium hover:bg-[#30363D] transition-colors text-white">
                        <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} /> Refresh
                    </button>
                    <button onClick={() => navigate('/workspace')} className="flex items-center gap-1.5 px-3 py-1.5 bg-[#8330f8] text-white rounded text-xs font-semibold hover:brightness-110 transition-all">
                        <Plus className="w-3.5 h-3.5" /> New Request
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
                <button onClick={() => navigate('/workspace?task=code')} className="flex flex-col text-left p-4 rounded border border-[#30363D] hover:bg-[#161B22] transition-colors group border-l-4 border-l-[#8330f8]">
                    <div className="flex items-center gap-3 mb-2">
                        <Code className="text-[#8330f8] w-5 h-5" />
                        <span className="text-sm font-bold text-white uppercase tracking-tight">Write Code</span>
                    </div>
                    <p className="text-xs text-slate-400 leading-normal">Generate functions, snippets, or boilerplate from requirements.</p>
                </button>
                <button onClick={() => navigate('/workspace?task=bug')} className="flex flex-col text-left p-4 rounded border border-[#30363D] hover:bg-[#161B22] transition-colors group border-l-4 border-l-[#F85149]">
                    <div className="flex items-center gap-3 mb-2">
                        <Bug className="text-[#F85149] w-5 h-5" />
                        <span className="text-sm font-bold text-white uppercase tracking-tight">Fix Bugs</span>
                    </div>
                    <p className="text-xs text-slate-400 leading-normal">Analyze stack traces and suggest fixes for logical errors.</p>
                </button>
                <button onClick={() => navigate('/workspace?task=refactor')} className="flex flex-col text-left p-4 rounded border border-[#30363D] hover:bg-[#161B22] transition-colors group border-l-4 border-l-[#D29922]">
                    <div className="flex items-center gap-3 mb-2">
                        <Wand2 className="text-[#D29922] w-5 h-5" />
                        <span className="text-sm font-bold text-white uppercase tracking-tight">Refactor Code</span>
                    </div>
                    <p className="text-xs text-slate-400 leading-normal">Simplify logic and improve maintainability of existing files.</p>
                </button>
                <button onClick={() => navigate('/workspace?task=explain')} className="flex flex-col text-left p-4 rounded border border-[#30363D] hover:bg-[#161B22] transition-colors group border-l-4 border-l-blue-500">
                    <div className="flex items-center gap-3 mb-2">
                        <FileText className="text-blue-500 w-5 h-5" />
                        <span className="text-sm font-bold text-white uppercase tracking-tight">Explain Code</span>
                    </div>
                    <p className="text-xs text-slate-400 leading-normal">Step-by-step walkthrough of complex code implementations.</p>
                </button>
                <button onClick={() => navigate('/workspace?task=test')} className="flex flex-col text-left p-4 rounded border border-[#30363D] hover:bg-[#161B22] transition-colors group border-l-4 border-l-[#3FB950]">
                    <div className="flex items-center gap-3 mb-2">
                        <CheckCircle2 className="text-[#3FB950] w-5 h-5" />
                        <span className="text-sm font-bold text-white uppercase tracking-tight">Generate Tests</span>
                    </div>
                    <p className="text-xs text-slate-400 leading-normal">Automate unit tests and edge-case coverage for modules.</p>
                </button>
            </div>

            <div className="flex items-center gap-8 mb-8 px-4 py-3 bg-[#161B22]/50 border border-[#30363D] rounded">
                <div className="flex flex-col">
                    <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Total Requests</span>
                    <span className="text-sm font-semibold text-white">{stats?.total_requests || 0}</span>
                </div>
                <div className="w-px h-8 bg-[#30363D]"></div>
                <div className="flex flex-col">
                    <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Tokens Used</span>
                    <span className="text-sm font-semibold text-white">{stats?.tokens_used || 0}</span>
                </div>
                <div className="w-px h-8 bg-[#30363D]"></div>
                <div className="flex flex-col">
                    <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Active Model</span>
                    <span className="text-sm font-semibold text-white">{stats?.active_model || 'Loading...'}</span>
                </div>
            </div>

            <div className="border border-[#30363D] rounded bg-[#161B22] overflow-hidden">
                <div className="flex items-center justify-between px-4 py-3 border-b border-[#30363D] bg-[#161b22]/80">
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider">Recent Activity</h3>
                    <div className="flex gap-4">
                        <span className="flex items-center gap-1.5 text-[11px] text-slate-500"><span className="w-2 h-2 rounded-full bg-[#3FB950]"></span> Success</span>
                        <span className="flex items-center gap-1.5 text-[11px] text-slate-500"><span className="w-2 h-2 rounded-full bg-[#D29922]"></span> Warning</span>
                        <span className="flex items-center gap-1.5 text-[11px] text-slate-500"><span className="w-2 h-2 rounded-full bg-[#F85149]"></span> Error</span>
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                        <thead>
                            <tr>
                                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500 border-b border-[#30363D] bg-[#161b22]/50 w-32">Date</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500 border-b border-[#30363D] bg-[#161b22]/50">Task</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500 border-b border-[#30363D] bg-[#161b22]/50 w-24">Language</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500 border-b border-[#30363D] bg-[#161b22]/50 w-40">Model</th>
                                <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-slate-500 border-b border-[#30363D] bg-[#161b22]/50 w-24">Tokens</th>
                                <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-slate-500 border-b border-[#30363D] bg-[#161b22]/50 w-28">Response</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500 border-b border-[#30363D] bg-[#161b22]/50 w-24">Status</th>
                            </tr>
                        </thead>
                        <tbody className="text-slate-400">
                            {history?.items.length === 0 ? (
                                <tr><td colSpan={7} className="text-center py-8 text-sm text-slate-500">No activity found. Start a new request!</td></tr>
                            ) : null}
                            {history?.items.map(req => (
                                <tr key={req.id} className="hover:bg-slate-800/30 transition-colors">
                                    <td className="px-4 py-3 text-sm border-b border-[#30363D] whitespace-nowrap font-mono text-xs">{formatDate(req.created_at)}</td>
                                    <td className="px-4 py-3 text-sm border-b border-[#30363D] whitespace-nowrap text-white font-medium truncate max-w-[200px]" title={req.task_type}>{req.task_type}</td>
                                    <td className="px-4 py-3 text-sm border-b border-[#30363D] whitespace-nowrap">
                                        <span className="px-1.5 py-0.5 rounded bg-slate-800 text-[10px] font-bold uppercase">{req.language || 'N/A'}</span>
                                    </td>
                                    <td className="px-4 py-3 text-sm border-b border-[#30363D] whitespace-nowrap text-xs">{req.model_used}</td>
                                    <td className="px-4 py-3 text-sm border-b border-[#30363D] whitespace-nowrap text-xs text-right font-mono">{req.tokens_generated.toLocaleString()}</td>
                                    <td className={`px-4 py-3 text-sm border-b border-[#30363D] whitespace-nowrap text-xs text-right ${req.response_time > 3 ? 'text-[#D29922] font-semibold' : ''}`}>{req.response_time.toFixed(2)}s</td>
                                    <td className="px-4 py-3 text-sm border-b border-[#30363D] whitespace-nowrap">
                                        <span className={`text-[10px] font-bold uppercase ${req.status === 'success' ? 'text-[#3FB950]' : req.status === 'warning' ? 'text-[#D29922]' : req.status === 'terminated' ? 'text-[#F85149]' : 'text-[#F85149]'}`}>{req.status}</span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                
                {/* Pagination Controls mock */}
                <div className="px-4 py-3 bg-[#161b22]/50 flex items-center justify-between">
                    <p className="text-[11px] text-slate-500">Showing {history?.items.length || 0} entries of {history?.total || 0} records</p>
                    <div className="flex gap-1">
                        <button className="p-1 px-2 border border-[#30363D] rounded bg-[#0d1117] text-slate-500 hover:text-white transition-colors">
                            <ChevronLeft className="w-3.5 h-3.5" />
                        </button>
                        <button className="p-1 px-2 border border-[#30363D] rounded bg-[#0d1117] text-white hover:bg-[#30363D] transition-colors text-[10px] font-bold">1</button>
                        <button className="p-1 px-2 border border-[#30363D] rounded bg-[#0d1117] text-slate-500 hover:text-white transition-colors">
                            <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                    </div>
                </div>
            </div>
        </main>
        
        <footer className="mt-auto border-t border-[#30363D] py-4 px-6 flex justify-between items-center text-[10px] text-slate-600 uppercase tracking-widest font-bold">
            <p>© 2024 DevPod Dashboard</p>
            <div className="flex gap-4">
                <Link className="hover:text-slate-400" to="#">Documentation</Link>
                <Link className="hover:text-slate-400" to="#">API Status</Link>
                <Link className="hover:text-slate-400" to="#">Support</Link>
            </div>
        </footer>
    </div>
  );
}