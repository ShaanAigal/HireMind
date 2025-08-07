import React from 'react';
import { ArrowRight } from 'lucide-react';
import AnimatedCard from './AnimatedCard';

const JobCard = ({ job, index }) => (
    <AnimatedCard
        delay={index * 100}
        className="bg-white dark:bg-gray-900/40 backdrop-blur-lg border border-gray-200 dark:border-white/10 rounded-2xl p-6 shadow-lg hover:shadow-blue-500/10 dark:hover:shadow-blue-500/20 hover:border-blue-400/50 hover:-translate-y-2 transition-all duration-300 group"
    >
        <div className="flex items-start gap-4">
            <img src={job.logo} alt={`${job.company} logo`} className="w-16 h-16 rounded-lg object-cover border-2 border-gray-200 dark:border-white/10" />
            <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">{job.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{job.company} - {job.location}</p>
                <p className="text-sm text-gray-500 mt-1">{job.type}</p>
            </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
            {job.tags.map(tag => (
                <span key={tag} className="bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-300 text-xs font-medium px-3 py-1 rounded-full border border-blue-200 dark:border-blue-400/30">{tag}</span>
            ))}
        </div>
        <button className="w-full mt-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-3 px-4 rounded-lg hover:from-blue-500 hover:to-purple-500 transition-all duration-300 transform group-hover:scale-105 flex items-center justify-center gap-2">
            Apply Now <ArrowRight size={16} />
        </button>
    </AnimatedCard>
);

export default JobCard;