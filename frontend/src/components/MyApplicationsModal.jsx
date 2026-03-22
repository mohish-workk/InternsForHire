import React, { useState } from 'react';
import { X, ExternalLink } from 'lucide-react';
import ApplicationTracker from './ApplicationTracker';

const MOCK_APPLICATIONS = [
  {
    id: 1,
    jobTitle: 'Frontend Developer',
    company: 'TechFlow',
    status: 'technical_task',
    statusLog: [
      { date: 'Mar 24', message: 'Technical task details emailed to you.' },
      { date: 'Mar 22', message: 'HR viewed your profile and shortlisted your resume.' },
      { date: 'Mar 20', message: 'Application submitted successfully.' }
    ]
  },
  {
    id: 2,
    jobTitle: 'UI/UX Designer',
    company: 'CreativeCaps',
    status: 'applied',
    statusLog: [
      { date: 'Mar 21', message: 'Application submitted successfully. Under review.' }
    ]
  }
];

const MyApplicationsModal = ({ isOpen, onClose }) => {
  const [selectedApp, setSelectedApp] = useState(MOCK_APPLICATIONS[0]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white max-w-4xl w-full h-[85vh] md:h-[600px] rounded-3xl shadow-2xl flex overflow-hidden relative">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-white/50 hover:bg-slate-100 rounded-full text-slate-400 hover:text-slate-900 transition-colors z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Sidebar Flow (App List) */}
        <div className="w-1/3 bg-slate-50 border-r border-slate-200 flex flex-col h-full overflow-y-auto hidden md:flex">
          <div className="p-6 border-b border-slate-200 sticky top-0 bg-slate-50/90 backdrop-blur-sm">
            <h2 className="text-xl font-bold text-slate-900">My Applications</h2>
            <p className="text-xs font-medium text-slate-500 mt-1">Track your job applications</p>
          </div>
          
          <div className="p-4 space-y-3">
            {MOCK_APPLICATIONS.map(app => (
              <div 
                key={app.id} 
                onClick={() => setSelectedApp(app)}
                className={`p-4 rounded-xl cursor-pointer transition-all border ${selectedApp.id === app.id ? 'bg-white border-blue-500 shadow-md shadow-blue-500/10' : 'bg-white border-slate-200 hover:border-blue-300 shadow-sm'}`}
              >
                <h3 className="font-bold text-slate-900 text-sm">{app.jobTitle}</h3>
                <p className="text-xs font-medium text-slate-500 mb-3">{app.company}</p>
                <div className="inline-block px-2 py-1 bg-slate-100 text-slate-600 font-bold text-[10px] uppercase tracking-wider rounded">
                  {app.status.replace('_', ' ')}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Main Content (Tracker) */}
        <div className="flex-1 bg-white p-6 md:p-10 overflow-y-auto">
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-3xl font-bold text-slate-900 tracking-tight">{selectedApp.jobTitle}</h1>
              <a href="#" className="p-1.5 bg-slate-100 text-slate-500 hover:text-blue-600 rounded-md transition-colors">
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
            <p className="font-medium text-slate-500 text-lg">{selectedApp.company}</p>
          </div>

          <ApplicationTracker status={selectedApp.status} statusLog={selectedApp.statusLog} />
        </div>
      </div>
    </div>
  );
};

export default MyApplicationsModal;
