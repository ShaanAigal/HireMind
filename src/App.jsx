import React, { useState, useEffect, useCallback } from 'react';
import {
  Briefcase, Users, ArrowRight, Menu, X, Zap, BarChart2, Search,
} from 'lucide-react';

import logo from './assets/logo.png';
import ThemeToggle from './components/ThemeToggle';
import JobCard from './components/JobCard';
import NavLink from './components/NavLink';
import DynamicBackground from './components/DynamicBackground';
import AnimatedCard from './components/AnimatedCard';
import RegistrationForm from './components/RegistrationForm';
import CandidateRegistrationForm from './components/CandidateRegistrationForm';

const mockJobs = [
  { title: "AI Research Scientist", company: "Dev UI", location: "Neo-Deo", type: "Full-time", tags: ["AI", "ML", "Research"], logo: "NULL" },
  { title: "Tony Apprentice", company: "AlterX", location: "Remote", type: "Contract", tags: ["Physics", "Engineering"], logo: "NULL" },
  { title: "Internship Specialist", company: "Robo AI", location: "Bhayandar", type: "Full-time", tags: ["Robotics", "Hardware"], logo: "NULL" },
  { title: "Mutthi Club", company: "InnovateX", location: "Malad", type: "Full-time", tags: ["React", "Next.js"], logo: "NULL" }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [theme, setTheme] = useState('dark');
  const [currentView, setCurrentView] = useState('main'); // 'recruiter', 'candidate', or 'main'

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const toggleMenu = useCallback(() => setIsMenuOpen(prev => !prev), []);
  const handleSwitchView = useCallback((view) => setCurrentView(view), []);

  if (currentView === 'recruiter') {
    return (
      <div className="min-h-screen w-full bg-gray-900 bg-gradient-to-br from-gray-900 via-indigo-900/40 to-black flex items-center justify-center p-4">
        <RegistrationForm onSwitch={handleSwitchView} />
      </div>
    );
  }

  if (currentView === 'candidate') {
    return (
      <div className="min-h-screen w-full bg-gray-900 bg-gradient-to-br from-gray-900 via-indigo-900/40 to-black flex items-center justify-center p-4">
        <CandidateRegistrationForm onSwitch={handleSwitchView} />
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-[#1A1A1A] text-gray-900 dark:text-gray-100 font-['Inter',_sans-serif] transition-colors duration-300">
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');`}</style>

      <DynamicBackground />

      {/* Radial background overlays */}
      <div className="absolute inset-0 -z-10 h-full w-full bg-white dark:bg-[#1A1A1A] [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>
      <div className="absolute top-0 left-0 -z-10 h-full w-full bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.15),rgba(255,255,255,0))] dark:bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.25),rgba(255,255,255,0))]"></div>

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-black/30 backdrop-blur-lg border-b border-gray-200 dark:border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <a href="#" className="flex items-center gap-2 text-3xl font-bold">
              <img src={logo} alt="HireMind Logo" className="h-10" />
            </a>

            <nav className="hidden md:flex items-center space-x-8">
              <NavLink href="#how-it-works">How It Works</NavLink>
              <NavLink href="#featured-jobs">Find a Job</NavLink>
              <NavLink href="#for-recruiters">For Recruiters</NavLink>
            </nav>

            <div className="hidden md:flex items-center space-x-4">
              <button
                onClick={() => handleSwitchView('candidate')}
                className="text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors font-medium"
              >
                Login
              </button>
              <button
                onClick={() => handleSwitchView('recruiter')}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-2 px-5 rounded-lg"
              >
                Sign Up
              </button>
              <ThemeToggle theme={theme} setTheme={setTheme} />
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <ThemeToggle theme={theme} setTheme={setTheme} />
              <button onClick={toggleMenu} className="ml-4 p-2 text-gray-800 dark:text-white">
                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden bg-white/95 dark:bg-black/80 backdrop-blur-xl py-4">
            <nav className="flex flex-col items-center space-y-6">
              <NavLink href="#how-it-works" onClick={toggleMenu}>How It Works</NavLink>
              <NavLink href="#featured-jobs" onClick={toggleMenu}>Find a Job</NavLink>
              <NavLink href="#for-recruiters" onClick={toggleMenu}>For Recruiters</NavLink>

              <div className="flex flex-col items-center space-y-4 pt-4 border-t border-gray-200 dark:border-white/10 w-full">
                <button
                  onClick={() => {
                    handleSwitchView('candidate');
                    toggleMenu();
                  }}
                  className="text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors font-medium"
                >
                  Login
                </button>
                <button
                  onClick={() => {
                    handleSwitchView('recruiter');
                    toggleMenu();
                  }}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-2 px-5 rounded-lg w-3/4 text-center"
                >
                  Sign Up
                </button>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="pt-20">
        {/* Hero */}
        <section className="relative py-32 md:py-48 text-center overflow-hidden">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <img src={logo} alt="HireMind Logo" className="h-20 mx-auto mb-8" />
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-4 bg-clip-text text-transparent bg-gradient-to-br from-gray-900 to-purple-600 dark:from-white dark:via-gray-300 dark:to-purple-400">
              The Future of Hiring is Intelligent.
            </h1>
            <p className="max-w-3xl mx-auto text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-8">
              HireMind uses advanced AI to connect exceptional talent with innovative companies, faster and more accurately than ever before.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <button
                onClick={() => handleSwitchView('candidate')}
                className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-4 px-8 rounded-full hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 transform hover:scale-105 text-lg flex items-center justify-center gap-2"
              >
                <Briefcase size={20} /> Find Your Dream Job
              </button>
              <button
                onClick={() => handleSwitchView('recruiter')}
                className="w-full sm:w-auto bg-gray-200/80 dark:bg-white/10 backdrop-blur-sm border border-gray-300 dark:border-white/20 text-gray-800 dark:text-white font-semibold py-4 px-8 rounded-full hover:bg-gray-300 dark:hover:bg-white/20 transition-colors text-lg flex items-center justify-center gap-2"
              >
                <Users size={20} /> Hire Top Talent
              </button>
            </div>
          </div>
        </section>

                <section id="how-it-works" className="py-20 bg-gray-50 dark:bg-transparent">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-700 dark:from-blue-300 dark:to-purple-400">How HireMind Works</h2>
                            <p className="text-lg text-gray-600 dark:text-gray-400 mt-2">A seamless, AI-driven process for everyone.</p>
                        </div>
                        <div className="grid md:grid-cols-3 gap-8 text-center">
                            <AnimatedCard delay={0} className="p-8 bg-white dark:bg-gray-900/40 backdrop-blur-lg border border-gray-200 dark:border-white/10 rounded-xl shadow-lg">
                                <div className="bg-gradient-to-br from-blue-500 to-purple-600 text-white rounded-full w-16 h-16 mx-auto flex items-center justify-center mb-6 shadow-lg shadow-blue-500/30">
                                    <Zap size={32} />
                                </div>
                                <h3 className="text-2xl font-semibold mb-2 text-gray-900 dark:text-white">1. Create Your Profile</h3>
                                <p className="text-gray-600 dark:text-gray-400">Build a dynamic profile. Our AI helps you highlight your skills, experience, and aspirations to stand out.</p>
                            </AnimatedCard>
                            <AnimatedCard delay={200} className="p-8 bg-white dark:bg-gray-900/40 backdrop-blur-lg border border-gray-200 dark:border-white/10 rounded-xl shadow-lg">
                                <div className="bg-gradient-to-br from-blue-500 to-purple-600 text-white rounded-full w-16 h-16 mx-auto flex items-center justify-center mb-6 shadow-lg shadow-blue-500/30">
                                    <BarChart2 size={32} />
                                </div>
                                <h3 className="text-2xl font-semibold mb-2 text-gray-900 dark:text-white">2. AI-Powered Matching</h3>
                                <p className="text-gray-600 dark:text-gray-400">Our intelligent algorithms match you with roles that truly align with your skills and career goals, eliminating the noise.</p>
                            </AnimatedCard>
                            <AnimatedCard delay={400} className="p-8 bg-white dark:bg-gray-900/40 backdrop-blur-lg border border-gray-200 dark:border-white/10 rounded-xl shadow-lg">
                                <div className="bg-gradient-to-br from-blue-500 to-purple-600 text-white rounded-full w-16 h-16 mx-auto flex items-center justify-center mb-6 shadow-lg shadow-blue-500/30">
                                    <ArrowRight size={32} />
                                </div>
                                <h3 className="text-2xl font-semibold mb-2 text-gray-900 dark:text-white">3. Get Hired Faster</h3>
                                <p className="text-gray-600 dark:text-gray-400">Connect directly with top companies, streamline your application process, and land your dream job quicker than ever.</p>
                            </AnimatedCard>
                        </div>
                    </div>
                </section>

                <section id="featured-jobs" className="py-20">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-700 dark:from-blue-300 dark:to-purple-400">Featured Opportunities</h2>
                            <p className="text-lg text-gray-600 dark:text-gray-400 mt-2">Explore top roles from the world's most innovative companies.</p>
                        </div>
                        <div className="grid md:grid-cols-2 gap-8">
                            {mockJobs.map((job, index) => <JobCard key={index} job={job} index={index} />)}
                        </div>
                        <div className="text-center mt-12">
                            <a href="#" className="text-blue-600 dark:text-blue-400 font-semibold text-lg hover:text-black dark:hover:text-white transition-colors">
                                View All Jobs <ArrowRight className="inline-block" />
                            </a>
                        </div>
                    </div>
                </section>
                
                <section id="for-recruiters" className="py-20 overflow-hidden bg-gray-50 dark:bg-transparent">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid md:grid-cols-2 gap-12 items-center">
                            <AnimatedCard>
                                <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-700 dark:from-blue-300 dark:to-purple-400">Find Your Next Great Hire</h2>
                                <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                                    Stop sifting through endless resumes. HireMind's AI platform identifies the best candidates, so you can focus on building your dream team.
                                </p>
                                <ul className="space-y-4 text-lg text-gray-700 dark:text-gray-300">
                                    <li className="flex items-center gap-3"><Zap className="text-blue-500" /> Smart Candidate Filtering</li>
                                    <li className="flex items-center gap-3"><Search className="text-blue-500" /> Reduced Time-to-Hire</li>
                                    <li className="flex items-center gap-3"><Users className="text-blue-500" /> Access a Diverse Talent Pool</li>
                                </ul>
                                <a href="#" className="mt-8 inline-block bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-3 px-8 rounded-full hover:shadow-lg hover:shadow-blue-500/50 transition-shadow transform hover:scale-105">
                                    Get Started as a Recruiter
                                </a>
                            </AnimatedCard>
                            <AnimatedCard className="relative h-96" delay={200}>
                                <div className="absolute inset-0 bg-white/60 dark:bg-gray-900/60 backdrop-blur-xl border border-gray-200 dark:border-white/10 rounded-xl shadow-2xl p-6 flex flex-col justify-center transform rotate-3 transition-transform duration-500 hover:rotate-0">
                                    <h4 className="font-bold text-lg mb-2 text-gray-900 dark:text-white">Recruiter Dashboard</h4>
                                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Sample analytics view</p>
                                    <div className="w-full h-48 bg-gray-100 dark:bg-black/20 rounded-lg flex items-center justify-center border border-gray-200 dark:border-white/10">
                                        <BarChart2 size={64} className="text-gray-400 dark:text-gray-600" />
                                    </div>
                                </div>
                            </AnimatedCard>
                        </div>
                    </div>
                </section>
                <footer className="bg-gray-100 dark:bg-black/30 border-t border-gray-200 dark:border-white/10 mt-20">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                        <div className="grid md:grid-cols-4 gap-8 text-gray-500 dark:text-gray-400">
                            <div>
                                <img src={logo} alt="HireMind Logo" className="h-30 mb-4" />
                                <p>The Future of Hiring is Intelligent.</p>
                            </div>
                            <div>
                                <h4 className="font-semibold text-lg text-gray-900 dark:text-white mb-4">Candidates</h4>
                                <ul className="space-y-2">
                                    <li><a href="#" className="hover:text-black dark:hover:text-white transition">Find Jobs</a></li>
                                    <li><a href="#" className="hover:text-black dark:hover:text-white transition">Profile Builder</a></li>
                                </ul>
                            </div>
                             <div>
                                <h4 className="font-semibold text-lg text-gray-900 dark:text-white mb-4">Recruiters</h4>
                                <ul className="space-y-2">
                                    <li><a href="#" className="hover:text-black dark:hover:text-white transition">Post a Job</a></li>
                                    <li><a href="#" className="hover:text-black dark:hover:text-white transition">Search Candidates</a></li>
                                </ul>
                            </div>
                             <div>
                                <h4 className="font-semibold text-lg text-gray-900 dark:text-white mb-4">Company</h4>
                                <ul className="space-y-2">
                                    <li><a href="#" className="hover:text-black dark:hover:text-white transition">About Us</a></li>
                                    <li><a href="#" className="hover:text-black dark:hover:text-white transition">Contact</a></li>
                                </ul>
                            </div>
                        </div>
                        <div className="mt-8 pt-8 border-t border-gray-200 dark:border-white/10 text-center text-gray-500">
                            <p>&copy; {new Date().getFullYear()} HireMind. All rights reserved.</p>
                        </div>
                    </div>
                </footer>
            </main>
        </div>
    );
}
