import React from 'react';
import { Check } from 'lucide-react';

const STAGES = [
  { id: 'applied', label: 'Applied' },
  { id: 'resume_shortlisted', label: 'Resume Shortlisted' },
  { id: 'technical_task', label: 'Technical Task' },
  { id: 'interview_round', label: 'Interview Round' },
  { id: 'final_decision', label: 'Final Decision' }
];

const ApplicationTracker = ({ status, statusLog }) => {
  const currentIndex = STAGES.findIndex(s => s.id === status);
  // Fallback if status doesn't exactly match
  const safeIndex = currentIndex === -1 ? 0 : currentIndex;

  return (
    <div className="w-full">
      {/* Horizontal Stepper */}
      <div className="relative flex items-center justify-between w-full mb-10 px-4">
        {/* Background Track */}
        <div className="absolute left-4 right-4 top-1/2 -translate-y-1/2 h-1 bg-slate-200 rounded-full" />
        
        {/* Active Track */}
        <div 
          className="absolute left-4 top-1/2 -translate-y-1/2 h-1 bg-green-500 rounded-full transition-all duration-700 ease-in-out"
          style={{ width: `calc(${(safeIndex / (STAGES.length - 1)) * 100}% - 2rem)` }}
        />
        
        {STAGES.map((stage, idx) => {
          const isCompleted = idx < safeIndex;
          const isCurrent = idx === safeIndex;
          
          return (
            <div key={stage.id} className="relative flex flex-col items-center group">
              {/* Node */}
              <div 
                className={`w-10 h-10 rounded-full flex items-center justify-center border-4 border-white shadow-sm z-10 transition-colors duration-500
                  ${isCompleted ? 'bg-green-500 text-white' : 
                    isCurrent ? 'bg-blue-600 text-white shadow-[0_0_15px_rgba(37,99,235,0.5)] animate-[pulse_2s_cubic-bezier(0.4,0,0.6,1)_infinite]' : 
                    'bg-slate-200 text-slate-400'}`}
              >
                {isCompleted ? <Check className="w-5 h-5" /> : <span className="text-sm font-bold">{idx + 1}</span>}
              </div>
              
              {/* Label */}
              <span className={`absolute top-14 text-xs font-bold text-center w-28 -ml-14 left-1/2 transition-colors duration-300
                ${isCompleted ? 'text-green-600' : isCurrent ? 'text-blue-600' : 'text-slate-400'}`}
              >
                {stage.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Detail Log */}
      <div className="mt-20 bg-slate-50 border border-slate-200 rounded-2xl p-6">
        <h4 className="text-sm font-bold text-slate-800 mb-5 uppercase tracking-wider flex items-center gap-2">
          Status Log
        </h4>
        <div className="space-y-0">
          {statusLog.map((log, i) => {
            const isLast = i === statusLog.length - 1;
            return (
              <div key={i} className="flex gap-6 group">
                <div className="w-24 shrink-0 text-right">
                  <span className="text-xs font-bold text-slate-500 pt-1 block">{log.date}</span>
                </div>
                
                <div className={`relative border-l-2 ${isLast ? 'border-transparent' : 'border-slate-200 group-hover:border-blue-200 transition-colors'} pl-6 pb-6`}>
                  {/* Timeline dot */}
                  <div className={`absolute w-3 h-3 rounded-full -left-[7px] top-1 border-2 border-white shadow-sm transition-colors
                    ${i === 0 ? 'bg-blue-600' : 'bg-slate-300 group-hover:bg-blue-300'}`} 
                  />
                  <p className={`text-sm font-medium ${i === 0 ? 'text-slate-900' : 'text-slate-600'}`}>
                    {log.message}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ApplicationTracker;
