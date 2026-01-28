
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Briefcase, Filter, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const JOBS_LIST = [
  { role: 'Electrician', category: 'Electrical', urgency: 'High', location: 'Saudi Arabia' },
  { role: 'Plumber', category: 'Maintenance', urgency: 'Medium', location: 'Oman' },
  { role: 'Pipe Fitter', category: 'Construction', urgency: 'High', location: 'Qatar' },
  { role: 'AC Technician', category: 'HVAC', urgency: 'High', location: 'UAE' },
  { role: 'Lineman', category: 'Electrical', urgency: 'Medium', location: 'Kuwait' },
  { role: 'Mason', category: 'Construction', urgency: 'High', location: 'Saudi Arabia' },
  { role: 'Carpenter', category: 'Construction', urgency: 'Medium', location: 'Bahrain' },
  { role: 'Helper', category: 'General', urgency: 'High', location: 'All Gulf' },
  { role: 'Cleaner', category: 'Maintenance', urgency: 'Low', location: 'UAE' },
  { role: 'Hotel Waiter', category: 'Hospitality', urgency: 'High', location: 'Qatar' },
  { role: 'Scaffolder', category: 'Construction', urgency: 'High', location: 'Saudi Arabia' },
  { role: 'Rigger', category: 'Construction', urgency: 'Medium', location: 'UAE' }
];

const JobCategories: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredJobs = JOBS_LIST.filter(job =>
    job.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
    job.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-6 mb-16">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div>
            <h1 className="text-5xl font-extrabold mb-4 dark:text-white">Job Categories</h1>
            <p className="text-xl text-slate-600 dark:text-slate-400">Discover current openings in Gulf countries.</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
            <div className="relative w-full sm:w-auto flex-grow lg:flex-grow-0">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
              <input
                type="text"
                placeholder="Search jobs or trades..."
                className="pl-12 pr-6 py-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 w-full lg:w-80 outline-none focus:ring-2 focus:ring-indigo-500 transition-all dark:text-white"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button className="flex items-center justify-center space-x-2 bg-slate-100 dark:bg-slate-800 px-6 py-4 rounded-2xl border border-slate-200 dark:border-slate-700 hover:bg-slate-200 transition-colors w-full sm:w-auto">
              <Filter size={20} />
              <span className="font-bold dark:text-white">Filter</span>
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredJobs.map((job, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.05 }}
            className="bg-white dark:bg-slate-800 p-8 rounded-3xl border border-slate-100 dark:border-slate-700 hover:border-indigo-200 dark:hover:border-indigo-900 transition-all group"
          >
            <div className="flex justify-between items-start mb-6">
              <div className="p-3 bg-indigo-50 dark:bg-slate-700 rounded-xl text-indigo-600 dark:text-indigo-400">
                <Briefcase size={24} />
              </div>
              {job.urgency === 'High' && (
                <span className="bg-rose-100 text-rose-600 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest">Urgent</span>
              )}
            </div>
            <h3 className="text-2xl font-bold mb-2 dark:text-white">{job.role}</h3>
            <p className="text-slate-500 dark:text-slate-400 mb-6 flex items-center">
              <span className="inline-block w-2 h-2 rounded-full bg-indigo-500 mr-2" />
              {job.category} • {job.location}
            </p>
            <Link
              to="/apply"
              className="w-full flex items-center justify-center space-x-2 py-4 bg-slate-50 dark:bg-slate-900 rounded-2xl font-bold text-slate-700 dark:text-slate-300 hover:bg-indigo-600 hover:text-white transition-all group-hover:shadow-lg"
            >
              <span>Apply Now</span>
              <ChevronRight size={18} />
            </Link>
          </motion.div>
        ))}
      </div>

      {filteredJobs.length === 0 && (
        <div className="container mx-auto px-6 py-20 text-center">
          <p className="text-slate-500 text-xl">No jobs found matching your criteria. Try another search or contact us.</p>
        </div>
      )}
    </div>
  );
};

export default JobCategories;
