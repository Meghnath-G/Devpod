import { useState, FormEvent } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import api from '../../services/api';
import { useAuthStore } from '../../store/authStore';

export default function Register() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.setAuth);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    
    setError('');
    setLoading(true);

    try {
      const resp = await api.post('/api/auth/register', { 
          full_name: fullName, 
          email, 
          password 
      });
      
      const token = resp.data.access_token;
      localStorage.setItem('token', token);
      
      const userResp = await api.get('/api/auth/me', {
          headers: { Authorization: `Bearer ${token}` }
      });
      
      setAuth(token, userResp.data);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="font-sans min-h-screen flex flex-col bg-[#0D1117] text-[#c9d1d9] antialiased">
        <main className="flex-1 flex flex-col items-center justify-center px-4 py-16">
            <div className="w-full max-w-[400px]">
                <div className="mb-6">
                    <Link className="inline-flex items-center text-xs font-medium text-[#8b949e] hover:text-[#2F81F7] transition-colors gap-1" to="/login">
                        <ArrowLeft className="w-4 h-4" />
                        Back to Login
                    </Link>
                </div>
                
                <div className="space-y-6">
                    <div className="text-center space-y-2">
                        <h1 className="text-2xl font-semibold tracking-tight text-[#f0f6fc]">Create your account</h1>
                        <p className="text-sm text-[#8b949e]">AI-powered development pod</p>
                    </div>
                </div>
                
                <div className="bg-[#161B22] border border-[#30363D] rounded-md p-7 mt-6 relative">
                    {error && (
                        <div className="bg-red-500/10 border border-red-500 text-red-500 text-xs p-2 rounded mb-4">
                            {error}
                        </div>
                    )}
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-1.5">
                            <label className="block text-sm font-medium text-[#f0f6fc]">Full Name</label>
                            <input 
                                className="w-full px-3 py-2 text-sm rounded-md bg-[#0D1117] border border-[#30363D] text-[#f0f6fc] placeholder-[#6e7681] focus:border-[#2F81F7] focus:ring-1 focus:ring-[#2F81F7] transition-none focus:outline-none" 
                                placeholder="John Doe" 
                                type="text"
                                required
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                            />
                        </div>
                        
                        <div className="space-y-1.5">
                            <label className="block text-sm font-medium text-[#f0f6fc]">Email Address</label>
                            <input 
                                className="w-full px-3 py-2 text-sm rounded-md bg-[#0D1117] border border-[#30363D] text-[#f0f6fc] placeholder-[#6e7681] focus:border-[#2F81F7] focus:ring-1 focus:ring-[#2F81F7] transition-none focus:outline-none" 
                                placeholder="name@company.com" 
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                        
                        <div className="space-y-1.5">
                            <label className="block text-sm font-medium text-[#f0f6fc]">Password</label>
                            <input 
                                className="w-full px-3 py-2 text-sm rounded-md bg-[#0D1117] border border-[#30363D] text-[#f0f6fc] placeholder-[#6e7681] focus:border-[#2F81F7] focus:ring-1 focus:ring-[#2F81F7] transition-none focus:outline-none" 
                                placeholder="••••••••" 
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                            {password && (
                            <div className="flex gap-1 mt-2 px-0.5">
                                <div className={`h-1 flex-1 rounded-full ${password.length > 0 ? 'bg-red-500' : 'bg-[#30363D]'}`}></div>
                                <div className={`h-1 flex-1 rounded-full ${password.length >= 6 ? 'bg-orange-500' : 'bg-[#30363D] opacity-30'}`}></div>
                                <div className={`h-1 flex-1 rounded-full ${password.length >= 8 ? 'bg-green-500' : 'bg-[#30363D] opacity-30'}`}></div>
                            </div>
                            )}
                        </div>
                        
                        <div className="space-y-1.5">
                            <label className="block text-sm font-medium text-[#f0f6fc]">Confirm Password</label>
                            <input 
                                className="w-full px-3 py-2 text-sm rounded-md bg-[#0D1117] border border-[#30363D] text-[#f0f6fc] placeholder-[#6e7681] focus:border-[#2F81F7] focus:ring-1 focus:ring-[#2F81F7] transition-none focus:outline-none" 
                                placeholder="••••••••" 
                                type="password"
                                required
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                            />
                        </div>
                        
                        <div className="pt-2">
                            <button 
                                disabled={loading}
                                className="w-full bg-[#2F81F7] hover:bg-[#4a92f8] text-white font-semibold py-2 px-4 rounded-md text-sm transition-colors disabled:opacity-50" 
                                type="submit"
                            >
                                {loading ? "Creating..." : "Create Account"}
                            </button>
                        </div>
                    </form>
                    
                    <div className="relative flex items-center py-4">
                        <div className="flex-grow border-t border-[#30363D]"></div>
                        <span className="flex-shrink mx-4 text-[#6e7681] text-xs">or sign up with</span>
                        <div className="flex-grow border-t border-[#30363D]"></div>
                    </div>
                    
                    <div className="grid grid-cols-1">
                        <button type="button" className="flex items-center justify-center gap-2 py-2 border border-[#30363D] rounded-md bg-[#161B22] hover:bg-[#30363D] transition-colors text-sm font-medium text-[#f0f6fc]">
                            <svg className="w-4 h-4" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
                                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
                                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"></path>
                                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
                            </svg>
                            <span>Continue with Google</span>
                        </button>
                    </div>
                </div>
                
                <div className="mt-4 border border-[#30363D] rounded-md p-4 text-center">
                    <p className="text-sm text-[#8b949e]">
                        Already have an account? <Link className="text-[#2F81F7] hover:underline font-medium" to="/login">Sign in</Link>
                    </p>
                </div>
            </div>
        </main>
        
        <footer className="py-10 px-6 border-t border-[#30363D] bg-[#0D1117]">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-[#6e7681] font-medium">
                <div className="flex items-center gap-4">
                    <p>© 2024 DevPod AI</p>
                    <Link className="hover:text-[#2F81F7]" to="#">Terms</Link>
                    <Link className="hover:text-[#2F81F7]" to="#">Privacy</Link>
                    <Link className="hover:text-[#2F81F7]" to="#">Security</Link>
                </div>
                <div className="flex gap-6">
                    <Link className="hover:text-[#2F81F7]" to="#">Status</Link>
                    <Link className="hover:text-[#2F81F7]" to="#">Docs</Link>
                    <Link className="hover:text-[#2F81F7]" to="#">Contact</Link>
                </div>
            </div>
        </footer>
    </div>
  );
}