import React from 'react';
import { TrendingUp, Globe, FileText, Cpu, CheckCircle2 } from 'lucide-react';

const Expertise: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      <div className="bg-white py-16 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-slate-900">Expertise & Services</h1>
          <p className="mt-4 text-xl text-slate-600 max-w-3xl font-light">
            Delivering precision and clarity through data analysis, market research, and advanced AI utilization.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 space-y-12">
        
        {/* Section 1: Data Analysis */}
        <div className="bg-white rounded-sm shadow-sm border border-slate-200 overflow-hidden md:flex">
          <div className="md:w-1/3 bg-slate-100 p-8 flex flex-col justify-center border-r border-slate-200">
            <TrendingUp className="h-12 w-12 text-blue-900 mb-4" />
            <h2 className="text-2xl font-bold text-slate-900">Data Analysis</h2>
            <p className="mt-2 text-slate-600 text-sm">Turning numbers into narrative.</p>
          </div>
          <div className="md:w-2/3 p-8">
            <p className="text-slate-600 mb-6 leading-relaxed">
              I specialize in both quantitative and qualitative analysis to identify underlying trends and provide evidence-based recommendations for business growth and operational efficiency.
            </p>
            <ul className="space-y-3">
              {[
                "Quantitative and qualitative data processing",
                "Trend identification and forecasting",
                "Evidence-based strategic recommendations",
                "AI-assisted analytical workflows for complex datasets",
                "Root Cause Analysis (RCA) implementation"
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-blue-900 mt-0.5 flex-shrink-0" />
                  <span className="text-slate-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Section 2: Market & Industry Research */}
        <div className="bg-white rounded-sm shadow-sm border border-slate-200 overflow-hidden md:flex">
          <div className="md:w-1/3 bg-slate-100 p-8 flex flex-col justify-center border-r border-slate-200">
            <Globe className="h-12 w-12 text-blue-900 mb-4" />
            <h2 className="text-2xl font-bold text-slate-900">Market Research</h2>
            <p className="mt-2 text-slate-600 text-sm">Mapping the landscape for strategic decisions.</p>
          </div>
          <div className="md:w-2/3 p-8">
            <p className="text-slate-600 mb-6 leading-relaxed">
              Comprehensive research capabilities focusing on emerging technologies and market dynamics. My expertise covers sector analysis for investment and strategy formulation.
            </p>
            <div className="mb-4">
               <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-2">Key Focus Areas</h4>
               <div className="flex flex-wrap gap-2">
                 {['Green Hydrogen', 'AI', 'BESS', 'Data Centres', 'Quantum Technologies'].map(tag => (
                   <span key={tag} className="px-3 py-1 bg-slate-100 text-slate-700 text-sm rounded-full border border-slate-200">{tag}</span>
                 ))}
               </div>
            </div>
            <ul className="space-y-3 mt-6">
              {[
                "Market sizing and outlook studies",
                "Competitive landscape and sector analysis",
                "Investment-oriented research outputs",
                "Technology trend evaluation"
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-blue-900 mt-0.5 flex-shrink-0" />
                  <span className="text-slate-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Section 3: Generative AI */}
        <div className="bg-white rounded-sm shadow-sm border border-slate-200 overflow-hidden md:flex border-l-4 border-l-blue-900">
          <div className="md:w-1/3 bg-slate-100 p-8 flex flex-col justify-center border-r border-slate-200">
            <Cpu className="h-12 w-12 text-blue-900 mb-4" />
            <h2 className="text-2xl font-bold text-slate-900">Generative AI Utilisation</h2>
            <p className="mt-2 text-slate-600 text-sm">Leveraging next-gen tools for productivity.</p>
          </div>
          <div className="md:w-2/3 p-8">
            <p className="text-slate-600 mb-6 leading-relaxed">
              I employ advanced Prompt Engineering and AI-assisted workflows to accelerate research synthesis and content generation. This ensures rapid turnaround times without compromising accuracy.
            </p>
            <div className="mb-4 p-4 bg-slate-50 rounded-sm">
               <span className="text-sm font-bold text-slate-900 mr-2">Tools Mastery:</span>
               <span className="text-sm text-slate-600">ChatGPT, Google Gemini, Perplexity, NotebookLM</span>
            </div>
            <ul className="space-y-3 mt-4">
              {[
                "Rapid research synthesis and literature scanning",
                "Prompt engineering and workflow optimisation",
                "AI-assisted technical documentation",
                "Automated summarisation and visualization"
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-blue-900 mt-0.5 flex-shrink-0" />
                  <span className="text-slate-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Section 4: Content Development */}
        <div className="bg-white rounded-sm shadow-sm border border-slate-200 overflow-hidden md:flex">
          <div className="md:w-1/3 bg-slate-100 p-8 flex flex-col justify-center border-r border-slate-200">
            <FileText className="h-12 w-12 text-blue-900 mb-4" />
            <h2 className="text-2xl font-bold text-slate-900">Content & Knowledge Products</h2>
            <p className="mt-2 text-slate-600 text-sm">Structuring information for impact.</p>
          </div>
          <div className="md:w-2/3 p-8">
            <p className="text-slate-600 mb-6 leading-relaxed">
              Transforming raw data and research into polished, professional deliverables suitable for executive leadership and stakeholders.
            </p>
            <ul className="space-y-3">
              {[
                "Research and technical reports",
                "Strategic briefs and white papers",
                "Infographics, dashboards, and visual summaries",
                "Professional presentations and SOP-style documentation"
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-blue-900 mt-0.5 flex-shrink-0" />
                  <span className="text-slate-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Expertise;