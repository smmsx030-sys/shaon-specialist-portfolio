
import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { EXPERIENCE_DATA } from '../constants';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 bg-slate-950">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-[#10b981] font-bold tracking-widest uppercase text-sm">Professional Journey</span>
          <h2 className="text-4xl font-bold text-white mt-2">Experience Timeline</h2>
        </div>

        <div className="relative border-l-2 border-slate-800 ml-4 md:ml-0 space-y-12">
          {EXPERIENCE_DATA.map((exp, i) => (
            <div key={i} className="relative pl-10">
              {/* Dot */}
              <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-[#10b981] border-4 border-slate-950"></div>
              
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-white">{exp.title}</h3>
                  <p className="text-[#10b981] font-bold text-lg">{exp.company}</p>
                </div>
                <span className="inline-block px-4 py-1 rounded-full bg-slate-900 border border-[#10b981]/30 text-[#10b981] text-sm font-bold">
                  {exp.period}
                </span>
              </div>
              
              <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800 hover:border-slate-700 transition-colors">
                <ul className="space-y-3">
                  {exp.points.map((point, idx) => (
                    <li key={idx} className="flex gap-3 text-slate-400 leading-relaxed">
                      <CheckCircle2 size={18} className="text-[#10b981] mt-1 flex-shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
