import React, { useState } from 'react';
import { Mail, Lock, User, Building, X } from 'lucide-react';

const AuthModal = ({ isOpen, onClose, onSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [role, setRole] = useState('Student');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-dark-900/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white max-w-md w-full rounded-3xl p-8 shadow-2xl relative">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-2 text-dark-800/60 hover:text-dark-900 hover:bg-dark-50 rounded-full transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-dark-900 tracking-tight">
            {isLogin ? 'Welcome back' : 'Create an account'}
          </h2>
          <p className="text-dark-800/60 mt-2 text-sm font-medium">
            {isLogin ? 'Enter your details to access your account' : 'Start your journey with CareerFlow today'}
          </p>
        </div>

        <form className="space-y-5" onSubmit={(e) => { 
          e.preventDefault(); 
          if(onSuccess) onSuccess(); 
          else onClose(); 
        }}>
          {!isLogin && (
            <>
              {/* Role Selection */}
              <div className="flex gap-2 p-1 bg-dark-50 rounded-xl mb-6">
                <button
                  type="button"
                  onClick={() => setRole('Student')}
                  className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${
                    role === 'Student' 
                      ? 'bg-white text-dark-900 shadow-sm' 
                      : 'text-dark-800/60 hover:text-dark-900'
                  }`}
                >
                  Student
                </button>
                <button
                  type="button"
                  onClick={() => setRole('Employer')}
                  className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${
                    role === 'Employer' 
                      ? 'bg-white text-dark-900 shadow-sm' 
                      : 'text-dark-800/60 hover:text-dark-900'
                  }`}
                >
                  Employer
                </button>
              </div>

              <div>
                <label className="block text-sm font-bold text-dark-900 mb-2">Full Name</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-dark-800/40">
                    <User className="w-5 h-5" />
                  </span>
                  <input 
                    type="text"
                    className="w-full bg-dark-50 border border-dark-100 focus:border-brand-500 focus:bg-white rounded-xl pl-11 pr-4 py-3 outline-none font-medium transition-all"
                    placeholder="John Doe"
                    required
                  />
                </div>
              </div>

              {role === 'Employer' && (
                <div>
                  <label className="block text-sm font-bold text-dark-900 mb-2">Company Name</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-dark-800/40">
                      <Building className="w-5 h-5" />
                    </span>
                    <input 
                      type="text"
                      className="w-full bg-dark-50 border border-dark-100 focus:border-brand-500 focus:bg-white rounded-xl pl-11 pr-4 py-3 outline-none font-medium transition-all"
                      placeholder="Acme Corp"
                      required
                    />
                  </div>
                </div>
              )}
            </>
          )}

          <div>
            <label className="block text-sm font-bold text-dark-900 mb-2">Email Address</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-dark-800/40">
                <Mail className="w-5 h-5" />
              </span>
              <input 
                type="email"
                className="w-full bg-dark-50 border border-dark-100 focus:border-brand-500 focus:bg-white rounded-xl pl-11 pr-4 py-3 outline-none font-medium transition-all"
                placeholder="you@example.com"
                required
              />
            </div>
          </div>
          
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-bold text-dark-900">Password</label>
              {isLogin && (
                <button type="button" className="text-xs font-bold text-brand-600 hover:text-brand-700">
                  Forgot password?
                </button>
              )}
            </div>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-dark-800/40">
                <Lock className="w-5 h-5" />
              </span>
              <input 
                type="password"
                className="w-full bg-dark-50 border border-dark-100 focus:border-brand-500 focus:bg-white rounded-xl pl-11 pr-4 py-3 outline-none font-medium transition-all"
                placeholder="••••••••"
                required
              />
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold py-3.5 rounded-xl transition-colors shadow-lg shadow-brand-500/25 mt-4"
          >
            {isLogin ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <div className="mt-8 text-center border-t border-dark-100 pt-6">
          <p className="text-sm text-dark-800/70 font-medium">
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button 
              onClick={() => setIsLogin(!isLogin)}
              className="text-brand-600 hover:text-brand-700 font-bold ml-1 transition-colors"
            >
              {isLogin ? 'Sign up' : 'Log in'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
