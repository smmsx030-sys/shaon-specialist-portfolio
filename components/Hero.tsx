import React from 'react';
import { ArrowRight, Phone } from 'lucide-react';

const Hero: React.FC = () => {
  const imagePath = "https://i.postimg.cc/dVJtfgM4/shaon-hero.jpg";

  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-20 md:pt-0 overflow-hidden bg-[#020617]">
      {/* Background Decorative Glows */}
      <div className="absolute top-1/4 -right-20 w-[400px] h-[400px] bg-[#10b981] rounded-full blur-[120px] opacity-[0.08] animate-pulse pointer-events-none"></div>
      <div className="absolute -bottom-40 -left-20 w-[350px] h-[350px] bg-[#10b981] rounded-full blur-[100px] opacity-[0.05] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6 w-full relative z-10">
        {/* STRICT HORIZONTAL LAYOUT: Row on md and up, centered vertically */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 lg:gap-24">
          
          {/* TEXT CONTENT - LEFT SIDE */}
          <div className="flex-1 text-center md:text-left space-y-8 py-8">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#10b981]/10 border border-[#10b981]/20 text-[#10b981] text-[10px] md:text-xs font-black uppercase tracking-[0.25em] backdrop-blur-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10b981] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10b981]"></span>
                </span>
                Operations Specialist
              </div>
              
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-black text-white leading-[0.85] tracking-tighter">
                Shaon <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#10b981] via-emerald-400 to-teal-500">Mondal</span>
              </h1>
              
              <div className="space-y-4">
                <h2 className="text-xl md:text-2xl text-slate-200 font-bold leading-tight">
                  Operations Specialist & BBA Student <br className="hidden md:block" />
                  <span className="text-[#10b981] font-medium">(Tejgaon College, Dhaka)</span>
                </h2>
                
                <p className="text-base md:text-lg text-slate-400 max-w-lg mx-auto md:mx-0 leading-relaxed font-light">
                  Versatile professional with <span className="text-white font-medium">4+ years of experience</span> in digital operations, delivering <span className="text-[#10b981] font-medium">100% data accuracy</span> and managing <span className="text-white font-medium">10,000+ members</span>.
                </p>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">
              <a 
                href="https://wa.me/8801518693126" 
                className="group flex items-center gap-3 bg-[#10b981] text-slate-950 px-8 py-4 rounded-2xl font-black text-lg transition-all hover:scale-[1.02] active:scale-95 shadow-[0_15px_30px_-10px_rgba(16,185,129,0.4)]"
              >
                <Phone size={20} fill="currentColor" />
                <span>WhatsApp Me</span>
              </a>
              <a 
                href="#experience" 
                className="group flex items-center gap-2 border border-slate-800 text-slate-300 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-slate-900 hover:text-white transition-all hover:border-slate-700"
              >
                View Career
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>

          {/* IMAGE CONTAINER - RIGHT SIDE */}
          {/* Forced width of 300px on desktop to ensure text has space */}
          <div className="flex-shrink-0 flex justify-center items-center">
            <div className="relative group">
              {/* Outer Glow Effect */}
              <div className="absolute -inset-6 bg-[#10b981]/20 rounded-[2rem] blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              
              {/* FIXED WIDTH IMAGE BOX: Exactly 300px width for desktop */}
              <div className="relative w-[240px] h-[320px] md:w-[300px] md:h-[400px]">
                <div className="absolute -inset-0.5 bg-gradient-to-br from-[#10b981]/60 to-transparent rounded-[2rem] opacity-50"></div>
                
                <div className="relative h-full w-full rounded-[2rem] overflow-hidden border border-slate-800 bg-slate-950 shadow-2xl">
                  <img 
                    src={imagePath} 
                    alt="Shaon Mondal" 
                    className="w-full h-full object-cover object-top transition-transform duration-1000 group-hover:scale-110"
                    loading="eager"
                  />
                  {/* Subtle vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
                </div>

                {/* Corner Accents */}
                <div className="absolute -top-4 -left-4 w-10 h-10 border-t-2 border-l-2 border-[#10b981]/60 rounded-tl-2xl"></div>
                <div className="absolute -bottom-4 -right-4 w-10 h-10 border-b-2 border-r-2 border-[#10b981]/60 rounded-br-2xl"></div>

                {/* Experience Badge */}
                <div className="absolute -bottom-6 -left-6 bg-slate-900/98 backdrop-blur-xl border border-slate-800 p-3 rounded-2xl shadow-2xl flex items-center gap-2 transition-transform group-hover:-translate-y-2">
                  <div className="w-8 h-8 bg-[#10b981] rounded-lg flex items-center justify-center text-slate-950 font-black text-xs">
                    4+
                  </div>
                  <div className="pr-1">
                    <p className="text-[9px] text-[#10b981] uppercase font-black tracking-wider leading-none">Years</p>
                    <p className="text-white font-bold text-xs mt-0.5">Experience</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;