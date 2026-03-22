import React, { useState, useEffect } from 'react';
import { Search, MapPin, Filter, X, Home, Clock } from 'lucide-react';
import AuthModal from './AuthModal';
import ApplyModal from './ApplyModal';
import MyApplicationsModal from './MyApplicationsModal';

const ALL_JOBS = [
  { 
    id: 1, title: 'Frontend Developer', company: 'TechFlow', location: 'Remote', isWfh: true, stipend: 15000, duration: '3 Months', postedAt: '2 days ago', logo: 'T',
    description: 'We are looking for a passionate Frontend Developer intern to join our core product team. You will be responsible for building responsive and performant user interfaces using React and Tailwind CSS.',
    requirements: ['Proficient in HTML, CSS, JavaScript', 'Experience with React.js and modern hooks', 'Understanding of responsive design principles', 'Good communication skills'],
    about: 'TechFlow is a fast-growing startup building next-generation workflow automation tools for modern enterprises.',
    matchScore: 85,
    matchMessage: 'You have the React & Tailwind skills they need!'
  },
  { 
    id: 2, title: 'Backend Intern', company: 'DataSync', location: 'Bangalore', isWfh: false, stipend: 20000, duration: '6 Months', postedAt: '1 day ago', logo: 'D',
    description: 'Join DataSync as a Backend Intern to help scale our data processing pipelines. You will work closely with senior engineers to design and implement RESTful APIs.',
    requirements: ['Strong knowledge of Node.js and Express', 'Familiarity with MongoDB or PostgreSQL', 'Basic understanding of system design', 'Ability to write clean, testable code'],
    about: 'DataSync provides real-time data synchronization solutions for e-commerce platforms across the globe.',
    matchScore: 92,
    matchMessage: 'Strong overlap with your Node.js and MongoDB projects!'
  },
  { 
    id: 3, title: 'UI/UX Designer', company: 'CreativeCaps', location: 'Remote', isWfh: true, stipend: 10000, duration: '2 Months', postedAt: '5 hours ago', logo: 'C',
    description: 'CreativeCaps is seeking a UI/UX Designer intern with an eye for detail. You will assist in wireframing, prototyping, and conducting user research for our new mobile application.',
    requirements: ['Experience with Figma or Adobe XD', 'Strong portfolio showcasing design thinking', 'Understanding of basic UX laws', 'Creative problem-solving skills'],
    about: 'CreativeCaps is a boutique design agency specializing in digital product design for health-tech startups.',
    matchScore: 40,
    matchMessage: 'They require Figma; consider doing a quick UI project first.'
  },
  { 
    id: 4, title: 'Full Stack Engineer', company: 'Nova Studio', location: 'Mumbai', isWfh: false, stipend: 35000, duration: '6 Months', postedAt: 'Just now', logo: 'N',
    description: 'Nova Studio is looking for a Full Stack Engineer intern who can work across the entire stack. You will build features from the database level all the way to the frontend UI.',
    requirements: ['Experience with MERN stack (MongoDB, Express, React, Node)', 'Familiarity with Git version control', 'Problem-solving mindset and eagerness to learn'],
    about: 'Nova Studio is an award-winning creative technology studio building immersive web experiences.',
    matchScore: 78,
    matchMessage: 'Good match! You meet most MERN stack requirements.'
  },
  { 
    id: 5, title: 'Data Analytics Intern', company: 'QuantCorp', location: 'Delhi', isWfh: false, stipend: 25000, duration: '3 Months', postedAt: '1 week ago', logo: 'Q',
    description: 'As a Data Analytics Intern, you will help us extract insights from massive datasets. You will write complex SQL queries and build dashboards in Tableau.',
    requirements: ['Strong proficiency in SQL and Python', 'Familiarity with Pandas and NumPy', 'Analytical mindset', 'Excellent presentation skills'],
    about: 'QuantCorp is a leading financial analytics firm providing data-driven insights to hedge funds.',
    matchScore: 55,
    matchMessage: 'You have Python skills, but lack SQL and Tableau experience.'
  },
];

const JobListingPage = ({ onNavigateHome }) => {
  const [profile, setProfile] = useState('');
  const [location, setLocation] = useState('');
  const [wfh, setWfh] = useState(false);
  const [minStipend, setMinStipend] = useState(0);
  const [filteredJobs, setFilteredJobs] = useState(ALL_JOBS);
  
  const [expandedJobId, setExpandedJobId] = useState(null);
  
  // Auth and Apply Flow States
  const [isLoggedIn, setIsLoggedIn] = useState(true); // Default true for tracker demo
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isApplyOpen, setIsApplyOpen] = useState(false);
  const [isTrackerOpen, setIsTrackerOpen] = useState(false);
  const [selectedJobTitle, setSelectedJobTitle] = useState('');

  useEffect(() => {
    let result = ALL_JOBS;

    if (profile.trim() !== '') {
      const pLower = profile.toLowerCase();
      result = result.filter(j => j.title.toLowerCase().includes(pLower));
    }

    if (location.trim() !== '') {
      const lLower = location.toLowerCase();
      result = result.filter(j => j.location.toLowerCase().includes(lLower));
    }

    if (wfh) {
      result = result.filter(j => j.isWfh === true);
    }

    if (minStipend > 0) {
      result = result.filter(j => j.stipend >= minStipend);
    }

    setFilteredJobs(result);
  }, [profile, location, wfh, minStipend]);

  const handleClearFilters = () => {
    setProfile('');
    setLocation('');
    setWfh(false);
    setMinStipend(0);
    setExpandedJobId(null);
  };

  const toggleDetails = (id) => {
    if (expandedJobId === id) {
      setExpandedJobId(null);
    } else {
      setExpandedJobId(id);
    }
  };

  const handleApplyClick = (jobTitle) => {
    setSelectedJobTitle(jobTitle);
    if (!isLoggedIn) {
      setIsAuthOpen(true);
    } else {
      setIsApplyOpen(true);
    }
  };

  const handleHomeClick = (e) => {
    e.preventDefault();
    if (onNavigateHome) onNavigateHome();
    else window.location.href = '/';
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={handleHomeClick}>
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
              <span className="text-white font-bold text-xl">C</span>
            </div>
            <span className="font-bold text-xl text-slate-900 tracking-tight">CareerFlow</span>
          </div>
          
          <div className="hidden md:flex gap-8 items-center text-sm font-medium text-slate-600">
            <a href="/" onClick={handleHomeClick} className="hover:text-blue-600 transition-colors">Home</a>
            <a href="/jobs" className="text-blue-600 font-bold transition-colors">Find Jobs</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Companies</a>
          </div>

          <div className="flex items-center gap-4">
            {isLoggedIn ? (
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => setIsTrackerOpen(true)}
                  className="text-sm font-bold text-blue-600 hover:text-blue-700 transition-colors bg-blue-50 px-3 py-1.5 rounded-lg flex items-center gap-2"
                >
                  <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div> My Applications
                </button>
                <button 
                  onClick={() => setIsLoggedIn(false)}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2 rounded-lg text-sm font-bold shadow-sm transition-colors"
                >
                  Log Out
                </button>
              </div>
            ) : (
              <>
                <button 
                  onClick={() => setIsAuthOpen(true)}
                  className="text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors"
                >
                  Log In
                </button>
                <button 
                  onClick={() => setIsAuthOpen(true)}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg text-sm font-bold shadow-sm transition-colors"
                >
                  Register
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row gap-8">
        <aside className="w-full md:w-1/4 shrink-0">
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 sticky top-24">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold flex items-center gap-2">
                <Filter className="w-5 h-5 text-blue-600" /> Filters
              </h2>
              {(profile || location || wfh || minStipend > 0) && (
                <button 
                  onClick={handleClearFilters}
                  className="text-xs font-bold text-blue-600 hover:text-blue-700"
                >
                  Clear all
                </button>
              )}
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Profile</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input 
                    type="text" 
                    value={profile}
                    onChange={(e) => setProfile(e.target.value)}
                    placeholder="e.g. Frontend Developer" 
                    className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-shadow"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Location</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input 
                    type="text" 
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Mumbai" 
                    className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-shadow"
                  />
                </div>
              </div>

              <div>
                <label className="flex items-center gap-3 cursor-pointer select-none">
                  <div className="relative flex items-center justify-center">
                    <input 
                      type="checkbox" 
                      checked={wfh}
                      onChange={(e) => setWfh(e.target.checked)}
                      className="w-5 h-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer appearance-none checked:bg-blue-600 checked:border-transparent absolute"
                    />
                    {wfh && <X className="w-3.5 h-3.5 text-white z-10 pointer-events-none" style={{ clipPath: 'polygon(14% 44%, 0 65%, 50% 100%, 100% 16%, 80% 0%, 43% 62%)' }} />}
                    <div className={`w-5 h-5 rounded border transition-colors ${wfh ? 'bg-blue-600 border-blue-600' : 'bg-white border-slate-300'}`}>
                      {wfh && <svg className="w-5 h-5 text-white p-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>}
                    </div>
                  </div>
                  <span className="text-sm font-medium text-slate-700">Work from home</span>
                </label>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2 flex justify-between">
                  <span>Minimum Stipend</span>
                  <span className="text-blue-600">₹{minStipend.toLocaleString()}</span>
                </label>
                <input 
                  type="range" 
                  min="0" 
                  max="50000" 
                  step="5000"
                  value={minStipend}
                  onChange={(e) => setMinStipend(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
                <div className="flex justify-between text-xs text-slate-400 font-medium mt-1">
                  <span>₹0</span>
                  <span>₹50k</span>
                </div>
              </div>
            </div>
          </div>
        </aside>

        <div className="w-full md:w-3/4 flex flex-col gap-5">
          <h1 className="text-xl font-bold text-slate-800 text-center md:text-left">
            {filteredJobs.length} {filteredJobs.length === 1 ? 'job' : 'jobs'} available
          </h1>

          {filteredJobs.length > 0 ? (
            filteredJobs.map(job => (
              <div key={job.id} className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col group overflow-hidden">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-blue-600 group-hover:text-blue-700 transition-colors mb-1">{job.title}</h3>
                    <p className="text-sm font-medium text-slate-600 flex items-center gap-1.5">
                      {job.company}
                    </p>
                  </div>
                  <div className="w-12 h-12 rounded bg-slate-50 border border-slate-100 flex items-center justify-center font-bold text-xl text-slate-400 shrink-0">
                    {job.logo}
                  </div>
                </div>

                <div className="flex flex-wrap gap-x-6 gap-y-4 mb-5 text-sm">
                  <div className="flex items-center gap-1.5 text-slate-600 bg-slate-50 border border-slate-100 px-3 py-1.5 rounded-lg w-fit">
                    {job.isWfh ? <Home className="w-4 h-4 text-slate-500" /> : <MapPin className="w-4 h-4 text-slate-500" />}
                    <span className="font-semibold">{job.location}</span>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Start Date</span>
                    <span className="font-medium">Immediately</span>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Duration</span>
                    <span className="font-medium">{job.duration}</span>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Stipend</span>
                    <span className="font-medium">₹ {job.stipend.toLocaleString()} /month</span>
                  </div>
                </div>

                {isLoggedIn && (
                  <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 mb-5">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                        <svg className="w-4 h-4 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                        Compatibility Score
                      </span>
                      <span className={`text-sm font-black ${job.matchScore >= 80 ? 'text-green-600' : job.matchScore >= 50 ? 'text-amber-500' : 'text-red-500'}`}>
                        {job.matchScore}% Match
                      </span>
                    </div>
                    <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden mb-2">
                      <div 
                        className={`h-full rounded-full transition-all duration-1000 ${job.matchScore >= 80 ? 'bg-green-500' : job.matchScore >= 50 ? 'bg-amber-500' : 'bg-red-500'}`}
                        style={{ width: `${job.matchScore}%` }}
                      />
                    </div>
                    <p className="text-[13px] font-medium text-slate-600 leading-snug">
                      {job.matchMessage}
                    </p>
                  </div>
                )}

                <div className="flex items-center justify-between border-t border-slate-100 pt-4 mt-auto">
                  <div className="text-xs font-medium text-slate-400 flex items-center gap-1 bg-slate-50 px-2 py-1 rounded">
                    <Clock className="w-3.5 h-3.5" /> {job.postedAt}
                  </div>
                  <div className="flex items-center gap-3">
                    <button 
                      onClick={() => toggleDetails(job.id)}
                      className="px-4 py-2 text-blue-600 hover:bg-blue-50 text-sm font-bold rounded-lg transition-colors border border-transparent hover:border-blue-100"
                    >
                      {expandedJobId === job.id ? 'Hide Details' : 'View Details'}
                    </button>
                    <button 
                      onClick={() => handleApplyClick(job.title)}
                      className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-lg transition-colors shadow-sm"
                    >
                      Apply Now
                    </button>
                  </div>
                </div>

                {/* Expanded Details Section */}
                {expandedJobId === job.id && (
                  <div className="mt-5 pt-5 border-t border-dashed border-slate-200 animate-in fade-in slide-in-from-top-2 duration-300">
                    <div className="space-y-5 text-sm text-slate-700">
                      <div>
                        <h4 className="font-bold text-slate-900 mb-2 font-sans tracking-tight">About the role</h4>
                        <p className="leading-relaxed text-slate-600">{job.description}</p>
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900 mb-2 font-sans tracking-tight">Requirements</h4>
                        <ul className="list-disc pl-5 space-y-1 text-slate-600 marker:text-blue-400">
                          {job.requirements.map((req, idx) => (
                            <li key={idx} className="pl-1">{req}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900 mb-2 font-sans tracking-tight">About {job.company}</h4>
                        <p className="leading-relaxed text-slate-600">{job.about}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))
          ) : (
            <div className="bg-white border border-slate-200 rounded-xl p-12 shadow-sm text-center flex flex-col items-center justify-center h-[50vh]">
              <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mb-6">
                <Search className="w-10 h-10 text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-2">No jobs found!</h3>
              <p className="text-slate-500 max-w-md mx-auto mb-8">
                We couldn't find any opportunities matching your current filters. Try removing some to see more results.
              </p>
              <button 
                onClick={handleClearFilters}
                className="px-6 py-3 bg-white border-2 border-blue-600 text-blue-600 hover:bg-blue-50 font-bold rounded-xl transition-colors"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </main>

      <AuthModal 
        isOpen={isAuthOpen} 
        onClose={() => setIsAuthOpen(false)} 
        onSuccess={() => { setIsLoggedIn(true); setIsAuthOpen(false); setIsApplyOpen(true); }} 
      />
      
      <ApplyModal 
        isOpen={isApplyOpen} 
        onClose={() => setIsApplyOpen(false)} 
        jobTitle={selectedJobTitle}
      />
      
      <MyApplicationsModal 
        isOpen={isTrackerOpen} 
        onClose={() => setIsTrackerOpen(false)} 
      />
    </div>
  );
};

export default JobListingPage;
