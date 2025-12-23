import React, { useState, useEffect } from 'react';
import { Mail, MapPin, Phone, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  const [visitorCount, setVisitorCount] = useState<number>(0);

  useEffect(() => {
    // Simulated visitor counter functionality
    // In a real production environment, this would fetch from a backend database
    // Updated key to 'v2' to force a reset from the previous high number
    const STORAGE_KEY = 'portfolio_visitor_count_v2';
    const INITIAL_BASELINE = 0;
    
    try {
      const storedCount = localStorage.getItem(STORAGE_KEY);
      let count = storedCount ? parseInt(storedCount, 10) : INITIAL_BASELINE;
      
      // Increment count to simulate live traffic
      count += 1;
      
      localStorage.setItem(STORAGE_KEY, count.toString());
      setVisitorCount(count);
    } catch (error) {
      console.error("Error updating visitor count", error);
      setVisitorCount(1);
    }
  }, []);

  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-b border-slate-800 pb-8">
          
          <div className="space-y-4">
            <h3 className="text-white text-lg font-bold">A. Ramachandraiah</h3>
            <p className="text-sm leading-relaxed max-w-xs text-slate-400">
              Senior Analytical & Research Professional providing data-driven insights and AI-enabled strategic content for organizational growth.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="text-white text-sm font-semibold uppercase tracking-wider">Expertise</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/expertise" className="hover:text-white transition-colors">Data Analysis & Insights</Link></li>
              <li><Link to="/expertise" className="hover:text-white transition-colors">Market & Industry Research</Link></li>
              <li><Link to="/expertise" className="hover:text-white transition-colors">Strategic Content Development</Link></li>
              <li><Link to="/expertise" className="hover:text-white transition-colors">Generative AI Consulting</Link></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-white text-sm font-semibold uppercase tracking-wider">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-slate-400" />
                <a href="mailto:ramabhel@gmail.com" className="hover:text-white transition-colors">ramabhel@gmail.com</a>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-slate-400" />
                <a href="tel:+917702676660" className="hover:text-white transition-colors">+91 7702676660</a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin size={18} className="text-slate-400" />
                <span>Hyderabad, Telangana, India</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500 gap-4">
          <div className="text-center md:text-left">
            <p>&copy; {new Date().getFullYear()} A. Ramachandraiah. All rights reserved.</p>
          </div>
          
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8">
            <p className="text-center md:text-left">General Manager (Retired), BHEL</p>
            
            {visitorCount > 0 && (
              <div className="flex items-center gap-2 bg-slate-800/80 px-3 py-1.5 rounded-full border border-slate-700 shadow-sm">
                <Users size={12} className="text-blue-400" />
                <span className="text-slate-400 font-medium tracking-wide">
                  Visitors: <span className="text-slate-200 font-semibold">{visitorCount.toLocaleString()}</span>
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;