import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import Login from './app/login/page';
import Register from './app/register/page';
import Dashboard from './app/dashboard/page';
import Workspace from './app/workspace/page';
import History from './app/history/page';
import Settings from './app/settings/page';
import NotFound from './app/not-found';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  const applyTheme = (theme: 'dark' | 'light') => {
    document.documentElement.classList.remove('dark', 'light');
    document.documentElement.classList.add(theme);
  };

  React.useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const initialTheme: 'dark' | 'light' = savedTheme === 'light' ? 'light' : 'dark';

    if (!savedTheme) {
      localStorage.setItem('theme', initialTheme);
    }

    applyTheme(initialTheme);
  }, []);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/workspace" element={<Workspace />} />
          <Route path="/history" element={<History />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
        
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;
