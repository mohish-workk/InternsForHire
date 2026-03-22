import React, { useState } from 'react';
import { Upload, X, CheckCircle, FileText } from 'lucide-react';

const ApplyModal = ({ isOpen, onClose, jobTitle }) => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      onClose();
    }, 3000);
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white max-w-lg w-full rounded-3xl p-8 shadow-2xl relative">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-2 text-slate-400 hover:text-slate-900 hover:bg-slate-50 rounded-full transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {isSubmitted ? (
          <div className="text-center py-8">
            <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-green-500" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight mb-2">Application Submitted!</h2>
            <p className="text-slate-500 font-medium">Your application for {jobTitle} has been successfully sent to the employer.</p>
          </div>
        ) : (
          <>
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Apply for Role</h2>
              <p className="text-slate-500 mt-2 text-sm font-medium">
                Submitting application for <span className="text-blue-600 font-bold">{jobTitle}</span>
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-800 mb-2">First Name</label>
                  <input type="text" className="w-full bg-slate-50 border border-slate-200 focus:border-blue-500 focus:bg-white rounded-xl px-4 py-3 outline-none text-sm font-medium transition-all" placeholder="John" required />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-800 mb-2">Last Name</label>
                  <input type="text" className="w-full bg-slate-50 border border-slate-200 focus:border-blue-500 focus:bg-white rounded-xl px-4 py-3 outline-none text-sm font-medium transition-all" placeholder="Doe" required />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-800 mb-2">Email Address</label>
                <input type="email" className="w-full bg-slate-50 border border-slate-200 focus:border-blue-500 focus:bg-white rounded-xl px-4 py-3 outline-none text-sm font-medium transition-all" placeholder="name@example.com" required />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-800 mb-2">Cover Letter (Optional)</label>
                <textarea 
                  rows="4"
                  className="w-full bg-slate-50 border border-slate-200 focus:border-blue-500 focus:bg-white rounded-xl px-4 py-3 outline-none text-sm font-medium transition-all resize-none" 
                  placeholder="Why are you a great fit for this role?"
                ></textarea>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-800 mb-2">Resume / CV</label>
                <div className="w-full border-2 border-dashed border-slate-300 rounded-xl p-6 bg-slate-50 hover:bg-slate-100 transition-colors flex flex-col items-center justify-center cursor-pointer group relative">
                  <input type="file" accept=".pdf,.doc,.docx" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" required />
                  <div className="w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                    <Upload className="w-5 h-5 text-blue-600" />
                  </div>
                  <p className="text-sm font-bold text-slate-700">Click to upload or drag and drop</p>
                  <p className="text-xs font-medium text-slate-400 mt-1">PDF, DOC, or DOCX up to 5MB</p>
                </div>
              </div>

              <div className="pt-2">
                <button 
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl transition-colors shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2"
                >
                  <FileText className="w-5 h-5" /> Submit Application
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default ApplyModal;
