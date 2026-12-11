import React from 'react';
import { useAuth } from './context/AuthContext';

export default function App() {
  const { user, isAuthenticated, logout } = useAuth();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* SkillBank MoSPI Platform Entry */}
      <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
        <h1 className="text-xl font-bold text-brand-900">SkillBank MoSPI</h1>
        <div>
          {isAuthenticated ? (
            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold">{user?.name}</span>
              <button 
                onClick={logout}
                className="text-xs px-3 py-1.5 bg-slate-100 hover:bg-slate-200 rounded-lg text-slate-700 font-semibold"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <span className="text-xs text-slate-500">Not signed in</span>
          )}
        </div>
      </header>
      <main className="max-w-7xl mx-auto p-6">
        <p className="text-sm text-slate-600">
          MoSPI AI-driven Skill Gap Analyzer & Learning Platform initialized.
        </p>
      </main>
    </div>
  );
}
