import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  MonitorPlay, Search, Plus, ArrowLeft, Download,
  ChevronLeft, ChevronRight, Copy, Terminal,
  CheckCircle2, XCircle, RefreshCw
} from 'lucide-react';
import { getHistory, HistoryResponse } from '../../services/dashboard';

export default function History() {
  const [history, setHistory] = useState<HistoryResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [taskType, setTaskType] = useState('All Task Types');
  const [language, setLanguage] = useState('All Languages');
  const [timeRange, setTimeRange] = useState('All Time');
  const [search, setSearch] = useState('');
  const limit = 6;
  
  const navigate = useNavigate();

  const loadData = async (currentPage: number) => {
    setLoading(true);
    try {
      const offset = (currentPage - 1) * limit;
      const data = await getHistory(limit, offset, taskType, language, timeRange, search);
      setHistory(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData(page);
  }, [page, taskType, language, timeRange]);

  const handleExportCSV = async () => {
    try {
                        const summary = await getHistory(1, 0);
            if (!summary.total) return;

                        const data = await getHistory(summary.total, 0);
            const headers = ['date', 'task_type', 'language', 'model', 'tokens', 'status', 'prompt'];

            const csvContent = [
                headers.join(','),
                ...data.items.map((item) => [
                    escapeCsvCell(item.created_at),
                    escapeCsvCell(item.task_type),
                    escapeCsvCell(item.language || ''),
                    escapeCsvCell(item.model_used),
                    escapeCsvCell(item.tokens_generated),
                    escapeCsvCell(item.status),
                    escapeCsvCell(item.prompt || ''),
                ].join(','))
            ].join('\n');

      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
    link.setAttribute('download', 'history.csv');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err) {
      console.error('Export failed', err);
    }
  };

  const totalPages = history ? Math.ceil(history.total / limit) : 1;

    const escapeCsvCell = (value: string | number) => {
        const escaped = String(value).replace(/"/g, '""');
        return `"${escaped}"`;
    };

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    return `${months[d.getMonth()]} ${String(d.getDate()).padStart(2,'0')}, ${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`;
  };

  const getStatusIcon = (status: string) => {
    if (status === 'success') return <div className="flex items-center gap-1.5 text-emerald-500"><span className="w-2 h-2 rounded-full bg-emerald-500"></span><span className="text-sm font-medium">Success</span></div>;
    return <div className="flex items-center gap-1.5 text-rose-500"><span className="w-2 h-2 rounded-full bg-rose-500"></span><span className="text-sm font-medium">Failed</span></div>;
  };

  // Mock calculation from items for view purposes
  const successRate = history?.items.length 
    ? ((history.items.filter(i => i.status === 'success').length / history.items.length) * 100).toFixed(1) 
    : 0;

  const avgTime = history?.items.length
    ? (history.items.reduce((acc, curr) => acc + curr.response_time, 0) / history.items.length).toFixed(1)
    : 0;

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden bg-[#0D1117] text-slate-300 font-sans antialiased">
        <div className="layout-container flex h-full grow flex-col">
            
            {/* Nav Header */}
            <header className="flex items-center justify-between whitespace-nowrap border-b border-[#30363D] px-6 md:px-10 py-3 bg-[#161B22] sticky top-0 z-50">
                <div className="flex items-center gap-8">
                    <div className="flex items-center gap-4 text-[#2F81F7]">
                        <div className="w-6 h-6 flex items-center justify-center">
                            <MonitorPlay className="w-[1.125rem] h-[1.125rem]" />
                        </div>
                        <h2 className="text-white text-xl font-bold leading-tight tracking-[-0.015em]">DevPod</h2>
                    </div>
                    <label className="hidden md:flex flex-col min-w-40 h-9 max-w-64">
                        <div className="flex w-full flex-1 items-stretch rounded-lg h-full border border-[#30363D] bg-[#161B22]">
                            <div className="text-slate-500 flex items-center justify-center pl-3">
                                <Search className="w-4 h-4" />
                            </div>
                            <input 
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && loadData(1)}
                                className="flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-slate-100 focus:outline-0 focus:ring-0 border-none bg-transparent placeholder:text-slate-500 px-3 text-sm font-normal" 
                                placeholder="Search history..."
                            />
                        </div>
                    </label>
                </div>
                <div className="flex flex-1 justify-end gap-6 items-center">
                    <nav className="hidden lg:flex items-center gap-6">
                        <Link className="text-slate-400 hover:text-[#2F81F7] text-sm font-medium" to="/dashboard">Dashboard</Link>
                        <Link className="text-slate-400 hover:text-[#2F81F7] text-sm font-medium" to="/workspace">Workspace</Link>
                        <Link className="text-[#2F81F7] text-sm font-medium border-b-2 border-[#2F81F7] pb-1" to="/history">History</Link>
                        <Link className="text-slate-400 hover:text-[#2F81F7] text-sm font-medium" to="/settings">Settings</Link>
                    </nav>
                    <button onClick={() => navigate('/workspace')} className="flex min-w-[120px] cursor-pointer items-center justify-center gap-2 rounded-lg h-9 px-4 bg-[#2F81F7] text-white text-sm font-bold transition-opacity hover:opacity-90">
                        <Plus className="w-4 h-4" />
                        <span className="truncate">New Request</span>
                    </button>
                    <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full w-8 h-8 border border-[#30363D]" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAiJoksCOsKuhfvVIbpsqvbMW2P-2H4CurTv78yEBLjXqwVkgb6BhMGfwXHxt-Oa6G_nBjB2KKNNyV9JoW-ypluNQ6t9MfNtjuLvG3-UFWwqd1sT1MQQLpVpTNAAn_yvUNS_VjTxr8oAGlonIoiDc1LwpA6me5QqMpmaAffhEbCImaPZgJe6bZ4YpMVJZqIA_C4ZpIZj2Nmd2-FOWbHPkLZ0075eCf3jgoShG3D1xiP6ODnRxHtI_4cd_q8r_pKqcndUxkqCkksmfg")' }}></div>
                </div>
            </header>

            <main className="flex flex-1 justify-center py-8 px-4 md:px-10">
                <div className="layout-content-container flex flex-col max-w-[1200px] flex-1">
                    
                    <div className="mb-4">
                        <Link className="inline-flex items-center text-slate-500 hover:text-[#2F81F7] transition-colors text-sm font-medium font-sans" to="/dashboard">
                            <ArrowLeft className="w-3.5 h-3.5 mr-1" /> Back to Dashboard
                        </Link>
                    </div>

                    <div className="flex flex-wrap justify-between items-end gap-3 mb-8">
                        <div className="flex flex-col gap-1">
                            <h1 className="text-white text-3xl font-bold tracking-tight">Request History</h1>
                            <p className="text-slate-400 text-base font-normal">Review and analyze your previous AI coding assistant interactions.</p>
                        </div>
                        <div className="flex gap-2">
                            <button onClick={handleExportCSV} className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-[#30363D] bg-[#161B22] text-slate-300 hover:bg-slate-800 text-sm font-medium transition-colors">
                                <Download className="w-4 h-4" /> Export
                            </button>
                        </div>
                    </div>

                    {/* Filters */}
                    <div className="flex flex-wrap items-center gap-4 mb-6 p-4 rounded-xl border border-[#30363D] bg-[#161B22]">
                        <div className="flex flex-col gap-1.5">
                            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Task Type</label>
                            <select value={taskType} onChange={(e) => { setTaskType(e.target.value); setPage(1); }} className="bg-[#0D1117] border-[#30363D] rounded-lg text-sm text-slate-300 focus:ring-[#2F81F7] focus:border-[#2F81F7] min-w-[200px] px-3 py-2 outline-none">
                                <option>All Task Types</option>
                                <option>Generate Code</option>
                                <option>Bug Fix</option>
                                <option>Code Explanation</option>
                                <option>Generate Tests</option>
                            </select>
                        </div>
                        <div className="flex flex-col gap-1.5">
                            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Language</label>
                            <select value={language} onChange={(e) => { setLanguage(e.target.value); setPage(1); }} className="bg-[#0D1117] border-[#30363D] rounded-lg text-sm text-slate-300 focus:ring-[#2F81F7] focus:border-[#2F81F7] min-w-[140px] px-3 py-2 outline-none">
                                <option>All Languages</option>
                                <option>TypeScript</option>
                                <option>Python</option>
                                <option>Go</option>
                                <option>Rust</option>
                                <option>Java</option>
                            </select>
                        </div>
                        <div className="flex flex-col gap-1.5">
                            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Time Range</label>
                            <select value={timeRange} onChange={(e) => { setTimeRange(e.target.value); setPage(1); }} className="bg-[#0D1117] border-[#30363D] rounded-lg text-sm text-slate-300 focus:ring-[#2F81F7] focus:border-[#2F81F7] min-w-[160px] px-3 py-2 outline-none">
                                <option>All Time</option>
                                <option>Last 30 Days</option>
                                <option>Last 7 Days</option>
                                <option>Last 24 Hours</option>
                            </select>
                        </div>
                        <div className="flex flex-col gap-1.5 ml-auto self-end">
                            <button onClick={() => loadData(page)} className="flex items-center gap-1.5 h-9 px-4 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-medium transition-colors border border-[#30363D]">
                                <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} /> Sync History
                            </button>
                        </div>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                        <div className="p-4 rounded-xl border border-[#30363D] bg-[#161B22] flex flex-col gap-1">
                            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Requests</span>
                            <span className="text-2xl font-bold text-white">{history?.total || 0}</span>
                        </div>
                        <div className="p-4 rounded-xl border border-[#30363D] bg-[#161B22] flex flex-col gap-1">
                            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Success Rate</span>
                            <span className="text-2xl font-bold text-emerald-500">{successRate}%</span>
                        </div>
                        <div className="p-4 rounded-xl border border-[#30363D] bg-[#161B22] flex flex-col gap-1">
                            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Avg Response Time</span>
                            <span className="text-2xl font-bold text-white">{avgTime}s</span>
                        </div>
                    </div>

                    {/* Data Table */}
                    <div className="overflow-hidden rounded-xl border border-[#30363D] bg-[#161B22] shadow-sm">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-[#1C2128] border-b border-[#30363D]">
                                        <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">Date</th>
                                        <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">Task Type</th>
                                        <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">Language</th>
                                        <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">Model</th>
                                        <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500 text-center">Tokens</th>
                                        <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">Response Time</th>
                                        <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">Status</th>
                                        <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500 text-right">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[#30363D]">
                                    {history?.items.length === 0 ? (
                                        <tr><td colSpan={8} className="text-center py-8 text-sm text-slate-500">No requests found.</td></tr>
                                    ) : null}
                                    {history?.items.map(req => (
                                        <tr key={req.id} className="hover:bg-[#2F81F7]/5 transition-colors">
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-400 font-medium">{formatDate(req.created_at)}</td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold bg-[#2F81F7]/10 text-[#2F81F7] border border-[#2F81F7]/20 uppercase tracking-tighter">
                                                    {req.task_type}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-300">{req.language || 'N/A'}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-400">{req.model_used}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-400 text-center">{req.tokens_generated.toLocaleString()}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-400">{req.response_time.toFixed(2)}s</td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                {getStatusIcon(req.status)}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-right">
                                                <div className="flex items-center justify-end gap-3">
                                                    <button 
                                                        onClick={() => navigator.clipboard.writeText(req.response || '')}
                                                        className="text-slate-400 hover:text-[#2F81F7] transition-colors flex items-center p-1" title="Copy Result">
                                                        <Copy className="w-4 h-4" />
                                                    </button>
                                                    <span className="text-[#2F81F7] hover:text-white hover:underline text-sm font-semibold transition-colors cursor-not-allowed opacity-50">Open Result</span>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Pagination */}
                    <div className="flex items-center justify-between mt-8">
                        <p className="text-sm text-slate-500">
                            Showing {history?.items.length ? ((page - 1) * limit) + 1 : 0} to {Math.min(page * limit, history?.total || 0)} of {history?.total || 0} results
                        </p>
                        <div className="flex items-center gap-1">
                            <button 
                                onClick={() => setPage(p => Math.max(1, p - 1))}
                                disabled={page === 1}
                                className="flex w-9 h-9 items-center justify-center rounded-lg border border-[#30363D] hover:bg-slate-800 text-slate-400 transition-colors disabled:opacity-50">
                                <ChevronLeft className="w-5 h-5" />
                            </button>
                            
                            {[...Array(Math.min(min5(totalPages), totalPages))].map((_, i) => {
                                const pageNumber = i + 1;
                                return (
                                    <button 
                                        key={pageNumber}
                                        onClick={() => setPage(pageNumber)}
                                        className={`text-sm flex w-9 h-9 items-center justify-center rounded-lg transition-colors ${pageNumber === page ? 'font-bold text-white bg-[#2F81F7]' : 'font-medium text-slate-400 hover:bg-slate-800'}`}>
                                        {pageNumber}
                                    </button>
                                )
                            })}
                            
                            {totalPages > 5 && <span className="text-sm text-slate-500 flex w-9 h-9 items-center justify-center">...</span>}
                            {totalPages > 5 && (
                                <button
                                    onClick={() => setPage(totalPages)}
                                    className={`text-sm flex w-9 h-9 items-center justify-center rounded-lg transition-colors ${totalPages === page ? 'font-bold text-white bg-[#2F81F7]' : 'font-medium text-slate-400 hover:bg-slate-800'}`}>
                                    {totalPages}
                                </button>
                            )}

                            <button 
                                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                                disabled={page === totalPages || totalPages === 0}
                                className="flex w-9 h-9 items-center justify-center rounded-lg border border-[#30363D] hover:bg-slate-800 text-slate-400 transition-colors disabled:opacity-50">
                                <ChevronRight className="w-5 h-5" />
                            </button>
                        </div>
                    </div>

                </div>
            </main>

            <footer className="border-t border-[#30363D] py-8 mt-auto px-10 bg-[#161B22]/30">
                <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="flex items-center gap-2 opacity-50">
                        <Terminal className="w-3.5 h-3.5" />
                        <span className="text-xs font-medium tracking-tight">DevPod CLI v2.4.1</span>
                    </div>
                    <div className="flex gap-8">
                        <Link className="text-xs text-slate-500 hover:text-[#2F81F7] transition-colors" to="#">Docs</Link>
                        <Link className="text-xs text-slate-500 hover:text-[#2F81F7] transition-colors" to="#">Security</Link>
                        <Link className="text-xs text-slate-500 hover:text-[#2F81F7] transition-colors" to="#">Status</Link>
                    </div>
                    <p className="text-[10px] text-slate-600 uppercase tracking-widest font-medium">© 2024 DevPod Inc.</p>
                </div>
            </footer>
        </div>
    </div>
  );
}

// helper for max pagination block limits showing only 5 pg blocks
function min5(total: number) {
    return total > 5 ? 5 : total;
}