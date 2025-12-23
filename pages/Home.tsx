import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BarChart3, Database, BrainCircuit, FileText, User } from 'lucide-react';

const Home: React.FC = () => {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-white py-12 lg:py-24 border-b border-slate-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            
            {/* Text Content */}
            <div className="flex-1 max-w-3xl pt-8 lg:pt-0">
              <span className="inline-block py-1 px-3 rounded-full bg-blue-50 text-blue-900 text-xs font-semibold tracking-wide uppercase mb-6">
                Senior Executive Portfolio
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight mb-6">
                Senior Analytical & Research Professional
              </h1>
              <p className="text-xl text-slate-600 font-light leading-relaxed mb-10 max-w-2xl">
                Transforming complex datasets and unstructured information into decision-ready insights through advanced analytics, strategic research, and Generative AI.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  to="/expertise" 
                  className="inline-flex justify-center items-center px-8 py-3.5 bg-blue-900 text-white font-medium rounded-sm hover:bg-blue-800 transition-all duration-200"
                >
                  View Expertise <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
                <Link 
                  to="/contact" 
                  className="inline-flex justify-center items-center px-8 py-3.5 bg-white border border-slate-300 text-slate-700 font-medium rounded-sm hover:bg-slate-50 transition-all duration-200"
                >
                  Contact Me
                </Link>
              </div>
            </div>

            {/* Profile Image */}
            <div className="flex-1 w-full max-w-[400px] lg:max-w-[450px]">
              <div className="relative aspect-[4/5] w-full rounded-sm overflow-hidden shadow-2xl border-4 border-white ring-1 ring-slate-100 bg-slate-100">
                {!imageError ? (
                  <img 
                    src="/profile.jpg"
                    alt="A. Ramachandraiah" 
                    className="w-full h-full object-cover object-top" 
                    onError={() => setImageError(true)}
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-slate-200 text-slate-400">
                    <User size={120} strokeWidth={1} className="text-slate-300 mb-4" />
                    <span className="text-4xl font-bold text-slate-300">AR</span>
                    <p className="text-xs text-slate-500 mt-2 font-medium">Image not found</p>
                    <p className="text-[10px] text-slate-400">Add profile.jpg to public folder</p>
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Core Competencies Preview */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-slate-900">Core Competencies</h2>
            <div className="h-1 w-20 bg-blue-900 mt-4"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-8 border border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-300 rounded-sm">
              <BarChart3 className="h-10 w-10 text-blue-900 mb-6" />
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Data Analysis</h3>
              <p className="text-slate-600 leading-relaxed text-sm">
                Quantitative trend identification and evidence-based recommendations derived from complex datasets.
              </p>
            </div>

            <div className="bg-white p-8 border border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-300 rounded-sm">
              <Database className="h-10 w-10 text-blue-900 mb-6" />
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Market Research</h3>
              <p className="text-slate-600 leading-relaxed text-sm">
                In-depth market sizing, competitive landscape analysis, and technology trend evaluations.
              </p>
            </div>

            <div className="bg-white p-8 border border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-300 rounded-sm">
              <BrainCircuit className="h-10 w-10 text-blue-900 mb-6" />
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Generative AI</h3>
              <p className="text-slate-600 leading-relaxed text-sm">
                Advanced utilization of LLMs for research synthesis, workflow optimization, and visual summarization.
              </p>
            </div>

            <div className="bg-white p-8 border border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-300 rounded-sm">
              <FileText className="h-10 w-10 text-blue-900 mb-6" />
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Strategic Content</h3>
              <p className="text-slate-600 leading-relaxed text-sm">
                Creation of white papers, executive briefs, and dashboards for strategic decision-making.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Career Snapshot Bar */}
      <section className="py-16 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-8">
            <div>
              <p className="text-slate-400 uppercase tracking-widest text-xs font-semibold mb-2">Professional Experience</p>
              <p className="text-4xl font-bold">37 Years</p>
            </div>
            <div className="hidden md:block h-12 w-px bg-slate-700"></div>
            <div>
              <p className="text-slate-400 uppercase tracking-widest text-xs font-semibold mb-2">Retired Organization</p>
              <p className="text-2xl font-semibold">Bharat Heavy Electricals Limited (BHEL)</p>
            </div>
            <div className="hidden md:block h-12 w-px bg-slate-700"></div>
             <div>
              <p className="text-slate-400 uppercase tracking-widest text-xs font-semibold mb-2">Designation</p>
              <p className="text-2xl font-semibold">General Manager (Retired)</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;