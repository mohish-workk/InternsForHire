import React, { useState } from 'react';
import { Lock, User } from 'lucide-react';

const AdminLogin = ({ onLoginSuccess, onBack }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (username === 'admin' && password === '1234') {
      onLoginSuccess();
    } else {
      setError('Invalid username or password');
    }
  };

  return (
    <div className="min-h-screen bg-dark-50 flex items-center justify-center p-4 relative">
      <button 
        onClick={onBack}
        className="absolute top-8 left-8 text-dark-800 hover:text-brand-600 font-semibold transition-colors flex items-center gap-2"
      >
        &larr; Back to Site
      </button>
      
      <div className="bg-white max-w-md w-full rounded-3xl p-8 shadow-xl border border-dark-100">
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-brand-600 rounded-2xl mx-auto flex items-center justify-center mb-5 shadow-lg shadow-brand-500/30">
            <Lock className="w-7 h-7 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-dark-900 tracking-tight">Admin Access</h2>
          <p className="text-dark-800/60 mt-2 text-sm font-medium">Please sign in to manage the platform</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 text-red-700 text-sm font-semibold rounded-xl text-center border border-red-100 animate-in fade-in zoom-in duration-200">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-sm font-bold text-dark-900 mb-2">Username</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-dark-800/40">
                <User className="w-5 h-5" />
              </span>
              <input 
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-dark-50 border border-dark-100 focus:border-brand-500 focus:bg-white rounded-xl pl-11 pr-4 py-3 outline-none font-medium transition-all"
                placeholder="Enter username"
                required
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-bold text-dark-900 mb-2">Password</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-dark-800/40">
                <Lock className="w-5 h-5" />
              </span>
              <input 
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-dark-50 border border-dark-100 focus:border-brand-500 focus:bg-white rounded-xl pl-11 pr-4 py-3 outline-none font-medium transition-all"
                placeholder="Enter password"
                required
              />
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold py-3.5 rounded-xl transition-colors shadow-lg shadow-brand-500/25 mt-2 flex items-center justify-center gap-2"
          >
            Sign In <span aria-hidden="true">&rarr;</span>
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
