import React, { useState } from 'react';
import { GraduationCap, Briefcase, User } from 'lucide-react';

const About: React.FC = () => {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="bg-white min-h-screen">
      <div className="bg-slate-50 py-16 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-slate-900">About Me</h1>
          <p className="mt-4 text-xl text-slate-600 max-w-3xl font-light">
            A strategic thinker with nearly four decades of experience in engineering, quality management, and business excellence.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Main Biography */}
          <div className="lg:col-span-2 space-y-8">
            <div className="prose prose-lg text-slate-600">
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Professional Biography</h3>
              <p className="leading-relaxed mb-6">
                I am A. Ramachandraiah, a retired General Manager from Bharat Heavy Electricals Limited (BHEL), Hyderabad, with a distinguished career spanning 37 years. My professional journey has been defined by a relentless pursuit of operational excellence, rigorous data analysis, and the strategic application of research to drive organizational value.
              </p>
              <p className="leading-relaxed mb-6">
                Transitioning from a robust engineering background to leadership roles in Business Excellence and Quality Management, I have honed the ability to dissect complex operational challenges. Today, I leverage this deep industry experience alongside cutting-edge Generative AI tools to provide high-quality research and analytical consulting services.
              </p>
              <p className="leading-relaxed">
                My objective is to support organizations and leadership teams by converting unstructured data and complex market trends into clear, actionable insights through structured research and advanced digital workflows.
              </p>
            </div>

            <div className="bg-slate-50 border-l-4 border-blue-900 p-6 rounded-r-sm">
              <h4 className="text-lg font-bold text-slate-900 mb-2">Career Objective</h4>
              <p className="text-slate-700 italic">
                "To contribute analytical, research, and Gen-AI–enhanced content development capabilities to organizations seeking data-driven insights, high-quality research deliverables, and improved decision-making through structured and intelligent information processing."
              </p>
            </div>
          </div>

          {/* Sidebar Info */}
          <div className="space-y-8">
            
            {/* Profile Photo */}
            <div className="bg-white p-2 border border-slate-200 rounded-sm shadow-sm">
               <div className="aspect-[4/5] w-full overflow-hidden bg-slate-100 rounded-sm relative">
                 {!imageError ? (
                   <img 
                     src="/profile.jpg"
                     alt="A. Ramachandraiah" 
                     className="w-full h-full object-cover object-top" 
                     onError={() => setImageError(true)}
                   />
                 ) : (
                   <div className="w-full h-full flex flex-col items-center justify-center bg-slate-100 text-slate-400 p-6 text-center border-2 border-dashed border-slate-300">
                     <User size={64} strokeWidth={1} className="mb-4 text-slate-300" />
                     <span className="text-2xl font-bold text-slate-300">AR</span>
                     <p className="text-xs font-medium text-slate-500 mt-2">Image not found</p>
                   </div>
                 )}
               </div>
            </div>

            {/* Education */}
            <div className="bg-white border border-slate-200 p-6 rounded-sm shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <GraduationCap className="text-blue-900" size={24} />
                <h3 className="text-lg font-bold text-slate-900">Education</h3>
              </div>
              
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-slate-900">B.Tech – Electrical & Electronics Engineering</h4>
                  <p className="text-sm text-slate-600 mt-1">JNTU College of Engineering, Anantapur</p>
                </div>
                <div className="h-px bg-slate-100"></div>
                <div>
                  <h4 className="font-semibold text-slate-900">PG Diploma in Operations Management</h4>
                  <p className="text-sm text-slate-600 mt-1">IGNOU</p>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-blue-900 text-white p-6 rounded-sm shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <Briefcase className="text-blue-200" size={24} />
                <h3 className="text-lg font-bold">Career Snapshot</h3>
              </div>
              <ul className="space-y-4 text-blue-100 text-sm">
                <li className="flex justify-between">
                  <span>Experience</span>
                  <span className="font-semibold text-white">37 Years</span>
                </li>
                <li className="flex justify-between">
                  <span>Organization</span>
                  <span className="font-semibold text-white">BHEL</span>
                </li>
                <li className="flex justify-between">
                  <span>Last Designation</span>
                  <span className="font-semibold text-white">General Manager</span>
                </li>
                <li className="flex justify-between">
                  <span>Retirement</span>
                  <span className="font-semibold text-white">Aug 2025</span>
                </li>
              </ul>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default About;