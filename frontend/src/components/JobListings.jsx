import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, Building, ArrowUpRight } from 'lucide-react';

const jobs = [
  {
    id: 1,
    title: "Senior Frontend Engineer",
    company: "TechFlow Inc.",
    location: "San Francisco, CA (Hybrid)",
    type: "Full-time",
    salary: "$140k - $180k",
    tags: ["React", "TypeScript", "Tailwind"],
    logo: "T"
  },
  {
    id: 2,
    title: "Product Designer",
    company: "Nova Studio",
    location: "Remote",
    type: "Contract",
    salary: "$90k - $120k",
    tags: ["Figma", "UI/UX", "Prototyping"],
    logo: "N"
  },
  {
    id: 3,
    title: "Backend Developer",
    company: "DataSync",
    location: "New York, NY",
    type: "Full-time",
    salary: "$130k - $160k",
    tags: ["Node.js", "PostgreSQL", "AWS"],
    logo: "D"
  },
  {
    id: 4,
    title: "Marketing Manager",
    company: "GrowthX",
    location: "Austin, TX",
    type: "Full-time",
    salary: "$100k - $130k",
    tags: ["B2B", "SEO", "Analytics"],
    logo: "G"
  },
  {
    id: 5,
    title: "iOS Developer",
    company: "AppCraft",
    location: "Remote",
    type: "Full-time",
    salary: "$120k - $150k",
    tags: ["Swift", "CoreData", "UIkit"],
    logo: "A"
  },
  {
    id: 6,
    title: "DevOps Engineer",
    company: "CloudScale",
    location: "Seattle, WA",
    type: "Full-time",
    salary: "$150k - $190k",
    tags: ["Kubernetes", "Docker", "CI/CD"],
    logo: "C"
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 }
  }
};

const JobListings = () => {
  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-dark-900 mb-4">Latest Opportunities</h2>
            <p className="text-dark-800/70 text-lg">Explore freshly posted jobs from verified companies.</p>
          </div>
          <button className="hidden md:flex items-center gap-2 text-brand-600 font-medium hover:text-brand-500 transition-colors">
            View all jobs <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {jobs.map((job) => (
            <motion.div 
              key={job.id}
              variants={itemVariants}
              className="group bg-white rounded-2xl p-6 border border-dark-100 hover:border-brand-500/30 hover:shadow-xl hover:shadow-brand-500/5 transition-all duration-300"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="w-12 h-12 rounded-xl bg-dark-50 text-dark-900 flex items-center justify-center text-xl font-bold group-hover:bg-brand-50 group-hover:text-brand-600 transition-colors">
                  {job.logo}
                </div>
                <span className="px-3 py-1 bg-brand-50 text-brand-600 rounded-full text-xs font-medium">
                  {job.type}
                </span>
              </div>
              
              <div className="mb-4">
                <h3 className="text-xl font-semibold text-dark-900 mb-2 group-hover:text-brand-600 transition-colors">
                  {job.title}
                </h3>
                <div className="flex items-center gap-4 text-sm text-dark-800/60">
                  <div className="flex items-center gap-1">
                    <Building className="w-4 h-4" />
                    <span>{job.company}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 text-sm text-dark-800/60 mb-6">
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  <span>{job.location}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>{job.salary}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {job.tags.map(tag => (
                  <span key={tag} className="px-2.5 py-1 bg-dark-50 text-dark-800/70 rounded-md text-xs font-medium">
                    {tag}
                  </span>
                ))}
              </div>

              <button className="w-full py-3 rounded-xl border-2 border-brand-100 text-brand-600 font-semibold group-hover:bg-brand-600 group-hover:text-white group-hover:border-brand-600 transition-all duration-300">
                Apply Now
              </button>
            </motion.div>
          ))}
        </motion.div>
        
        <button className="w-full mt-8 md:hidden py-4 rounded-xl bg-dark-50 text-dark-900 font-semibold flex items-center justify-center gap-2 hover:bg-dark-100 transition-colors">
          View all jobs <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
};

export default JobListings;
