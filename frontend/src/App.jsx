import React, { useState } from 'react';
import Hero from './components/Hero';
import JobListings from './components/JobListings';
import Security from './components/Security';
import Pricing from './components/Pricing';
import AdminDashboard from './components/AdminDashboard';
import AdminLogin from './components/AdminLogin';
import AuthModal from './components/AuthModal';

// A simple Navbar to tie the landing page together
const Navbar = ({ onDashboardToggle, onLoginToggle, onHomeClick }) => (
  <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-dark-100">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center h-20">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center">
            <span className="text-white font-bold text-xl">C</span>
          </div>
          <span className="font-bold text-xl text-dark-900 tracking-tight">CareerFlow</span>
        </div>
        <div className="hidden md:flex gap-8 items-center text-sm font-medium text-dark-800">
          <a href="/" onClick={(e) => { e.preventDefault(); onHomeClick(); }} className="text-brand-600 font-bold hover:text-brand-700 transition-colors">Home</a>
          <a href="/jobs" target="_blank" rel="noopener noreferrer" className="hover:text-brand-600 transition-colors">Find Jobs</a>
          <a href="#" className="hover:text-brand-600 transition-colors">Companies</a>
          <a href="#" className="hover:text-brand-600 transition-colors">Pricing</a>
        </div>
        <div className="flex gap-4 items-center">
          <button 
            onClick={onDashboardToggle}
            className="text-sm font-medium text-brand-600 hover:text-brand-700 hidden md:block border border-brand-200 bg-brand-50 px-4 py-2 rounded-xl transition-colors"
          >
            Admin Dashboard
          </button>
          <button 
            onClick={onLoginToggle}
            className="text-sm font-medium text-dark-800 hover:text-dark-900 hidden md:block"
          >
            Log In
          </button>
          <button className="bg-dark-900 hover:bg-dark-800 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors">
            Post a Job
          </button>
        </div>
      </div>
    </div>
  </nav>
);

// Footer component
const Footer = () => (
  <footer className="bg-white py-12 border-t border-dark-100">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 rounded bg-brand-600 flex items-center justify-center">
          <span className="text-white font-bold text-xs">C</span>
        </div>
        <span className="font-bold text-dark-900">CareerFlow</span>
      </div>
      <p className="text-sm text-dark-800/60">© {new Date().getFullYear()} CareerFlow. All rights reserved.</p>
    </div>
  </footer>
);

function App() {
  const [viewState, setViewState] = useState('landing');
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  if (viewState === 'adminLogin') {
    return (
      <AdminLogin 
        onLoginSuccess={() => setViewState('dashboard')} 
        onBack={() => setViewState('landing')} 
      />
    );
  }

  if (viewState === 'dashboard') {
    return (
      <div className="relative">
        <button 
          onClick={() => setViewState('landing')}
          className="fixed top-5 right-8 md:top-20 md:right-8 z-[100] bg-dark-900 hover:bg-dark-800 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-lg transition-colors"
        >
          Back to Site
        </button>
        <AdminDashboard />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-50 font-sans selection:bg-brand-500/30">
      <Navbar 
        onDashboardToggle={() => setViewState('adminLogin')} 
        onLoginToggle={() => setIsAuthOpen(true)}
        onHomeClick={() => setViewState('landing')}
      />
      <main>
        <Hero />
        <JobListings />
        <Security />
        <Pricing />
      </main>
      <Footer />
      
      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
    </div>
  );
}

export default App;
