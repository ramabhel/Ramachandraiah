import React from 'react';
import { Award, Briefcase, Zap, PieChart, Users, Clock } from 'lucide-react';

const Experience: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50">
       <div className="bg-white py-16 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-slate-900">Experience & Strengths</h1>
          <p className="mt-4 text-xl text-slate-600 max-w-3xl font-light">
            A 37-year legacy of engineering excellence, quality management, and analytical leadership.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Experience Timeline Block */}
        <div className="bg-white p-8 md:p-12 rounded-sm shadow-sm border border-slate-200 mb-12">
          <div className="flex items-center gap-4 mb-8">
            <Briefcase className="h-8 w-8 text-blue-900" />
            <h2 className="text-2xl font-bold text-slate-900">Professional Journey</h2>
          </div>
          
          <div className="relative border-l-2 border-slate-200 ml-3 pl-8 pb-4 space-y-12">
            <div className="relative">
              <span className="absolute -left-[41px] top-1 h-5 w-5 rounded-full bg-blue-900 border-4 border-white"></span>
              <h3 className="text-xl font-bold text-slate-900">General Manager</h3>
              <p className="text-blue-900 font-medium">Bharat Heavy Electricals Limited (BHEL), Hyderabad</p>
              <p className="text-sm text-slate-500 mb-4">Retired: 24 August 2025</p>
              <p className="text-slate-600 max-w-2xl leading-relaxed">
                Led strategic initiatives in Business Excellence and Quality Management. Responsible for high-level decision making, cross-functional team leadership, and driving operational efficiency through data-driven methodologies.
              </p>
            </div>
            
            <div className="relative">
              <span className="absolute -left-[41px] top-1 h-5 w-5 rounded-full bg-slate-300 border-4 border-white"></span>
              <h3 className="text-lg font-bold text-slate-800">Total Industry Experience</h3>
              <p className="text-blue-900 font-medium">37 Years</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-semibold uppercase tracking-wide">Business Excellence</span>
                <span className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-semibold uppercase tracking-wide">Quality Management</span>
                <span className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-semibold uppercase tracking-wide">Engineering</span>
              </div>
            </div>
          </div>
        </div>

        {/* Professional Strengths Grid */}
        <div className="mb-12">
          <div className="flex items-center gap-4 mb-8">
            <Zap className="h-8 w-8 text-blue-900" />
            <h2 className="text-2xl font-bold text-slate-900">Professional Strengths</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            <div className="bg-white p-6 border border-slate-200 rounded-sm hover:border-blue-900 transition-colors duration-300">
              <PieChart className="h-8 w-8 text-slate-400 mb-4" />
              <h3 className="text-lg font-bold text-slate-900 mb-2">Problem Solving & RCA</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Expertise in Root Cause Analysis tools including Pareto Charts, Fishbone Diagrams, 5 Whys, and Pivot Tables to dismantle complex issues.
              </p>
            </div>

            <div className="bg-white p-6 border border-slate-200 rounded-sm hover:border-blue-900 transition-colors duration-300">
              <Award className="h-8 w-8 text-slate-400 mb-4" />
              <h3 className="text-lg font-bold text-slate-900 mb-2">Complex Simplification</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Unique ability to simplify complex technical and commercial subjects into clear narratives for non-technical stakeholders.
              </p>
            </div>

            <div className="bg-white p-6 border border-slate-200 rounded-sm hover:border-blue-900 transition-colors duration-300">
              <Users className="h-8 w-8 text-slate-400 mb-4" />
              <h3 className="text-lg font-bold text-slate-900 mb-2">Collaboration</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Effective collaboration with leadership and cross-functional teams to align analytical findings with organizational goals.
              </p>
            </div>

            <div className="bg-white p-6 border border-slate-200 rounded-sm hover:border-blue-900 transition-colors duration-300">
              <Zap className="h-8 w-8 text-slate-400 mb-4" />
              <h3 className="text-lg font-bold text-slate-900 mb-2">Visual Storytelling</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                High-quality visual communication using advanced charting, infographics, and dashboards to present data compellingly.
              </p>
            </div>

            <div className="bg-white p-6 border border-slate-200 rounded-sm hover:border-blue-900 transition-colors duration-300">
              <Clock className="h-8 w-8 text-slate-400 mb-4" />
              <h3 className="text-lg font-bold text-slate-900 mb-2">Reliable Delivery</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Structured, timely, and reliable delivery of projects and research outputs, adhering to strict professional standards.
              </p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default Experience;