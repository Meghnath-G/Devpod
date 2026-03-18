import React from 'react';
import { Link } from 'react-router-dom';
import { Terminal, Home, AlertTriangle } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0D1117] text-slate-300 font-sans antialiased p-6">
        <div className="max-w-md w-full text-center space-y-8">
            <div className="flex justify-center mb-6">
                <div className="w-20 h-20 bg-[#161B22] border border-[#30363D] rounded-full flex items-center justify-center">
                    <Terminal className="w-10 h-10 text-[#2F81F7]" />
                </div>
            </div>
            
            <div className="space-y-3">
                <div className="flex items-center justify-center gap-2 text-rose-500 mb-2">
                    <AlertTriangle className="w-5 h-5" />
                    <span className="font-mono font-bold text-sm tracking-widest uppercase">Error 404</span>
                </div>
                <h1 className="text-4xl font-bold text-white tracking-tight">Page Not Found</h1>
                <p className="text-slate-400 text-sm leading-relaxed max-w-sm mx-auto">
                    The requested module could not be located in the DevPod directory structure. Check the URL or return to base.
                </p>
            </div>
            
            <div className="pt-8">
                <Link to="/dashboard" className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#2F81F7] hover:bg-blue-600 text-white text-sm font-semibold rounded-lg transition-colors shadow-lg shadow-[#2F81F7]/20 border border-blue-400/20">
                    <Home className="w-4 h-4" /> Go to Dashboard
                </Link>
            </div>
            
            <div className="pt-12 text-[#8B949E] text-xs font-mono opacity-50 flex items-center justify-center gap-2">
                <span>[system_status: OK]</span>
                <span>•</span>
                <span>[routing_layer: FAILED]</span>
            </div>
        </div>
    </div>
  );
}
