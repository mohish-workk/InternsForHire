import React from 'react';
import { motion } from 'framer-motion';
import { Search, MapPin, Briefcase } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 bg-dark-50 -z-10" />
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-[800px] h-[800px] bg-brand-100/50 rounded-full blur-[100px] -z-10" />
      <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 w-[600px] h-[600px] bg-brand-50/50 rounded-full blur-[80px] -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-50 text-brand-600 font-medium text-sm mb-8 border border-brand-100"
          >
            <span className="flex h-2 w-2 rounded-full bg-brand-500"></span>
            Over 10,000 active job postings
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-dark-900 mb-8"
          >
            Find your next <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 to-brand-600">dream career</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-dark-800/70 mb-12 max-w-2xl mx-auto"
          >
            Connect with top verified employers. Discover opportunities that match your skills, experience, and career aspirations.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-white p-3 rounded-2xl shadow-xl shadow-brand-900/5 border border-dark-100 max-w-3xl mx-auto flex flex-col md:flex-row gap-3"
          >
            <div className="flex-1 flex items-center px-4 bg-dark-50 rounded-xl border border-transparent focus-within:border-brand-500 focus-within:bg-white transition-colors">
              <Search className="w-5 h-5 text-dark-800/40" />
              <input 
                type="text" 
                placeholder="Job title, keyword, or company"
                className="w-full bg-transparent border-none focus:ring-0 px-3 py-4 text-dark-900 placeholder:text-dark-800/40 outline-none"
              />
            </div>
            
            <div className="flex-1 flex items-center px-4 bg-dark-50 rounded-xl border border-transparent focus-within:border-brand-500 focus-within:bg-white transition-colors">
              <MapPin className="w-5 h-5 text-dark-800/40" />
              <input 
                type="text" 
                placeholder="City, state, or 'Remote'"
                className="w-full bg-transparent border-none focus:ring-0 px-3 py-4 text-dark-900 placeholder:text-dark-800/40 outline-none"
              />
            </div>

            <button className="bg-brand-600 hover:bg-brand-500 text-white px-8 py-4 rounded-xl font-semibold transition-all shadow-lg shadow-brand-500/25 active:scale-[0.98] flex items-center justify-center gap-2">
              Search
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
