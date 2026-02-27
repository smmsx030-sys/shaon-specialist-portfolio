
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 bg-slate-950 border-t border-slate-900">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-center md:text-left">
          <a href="#" className="text-2xl font-black text-white tracking-tighter uppercase">
            SHAON <span className="text-[#10b981]">MONDAL</span>
          </a>
          <p className="text-slate-500 text-sm mt-2">Operations Specialist & BBA Student</p>
        </div>
        
        <div className="text-slate-500 text-sm">
          © {new Date().getFullYear()} Shaon Mondal. All rights reserved.
        </div>

        <div className="flex gap-6 text-sm">
          <a href="#about" className="text-slate-400 hover:text-white">About</a>
          <a href="#services" className="text-slate-400 hover:text-white">Services</a>
          <a href="#contact" className="text-slate-400 hover:text-white">Contact</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
