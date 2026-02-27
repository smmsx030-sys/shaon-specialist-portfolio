
import React from 'react';
import { GraduationCap, Calendar } from 'lucide-react';

const Education: React.FC = () => {
  const educationData = [
    {
      degree: 'Bachelor of Business Administration (BBA)',
      institution: 'Tejgaon College, Dhaka',
      period: '2022 – Present',
    },
    {
      degree: 'Higher Secondary Certificate (HSC)',
      institution: 'Shahid Smriti College',
      period: '2021',
    }
  ];

  return (
    <section id="education" className="py-24 bg-slate-900 border-t border-slate-800">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-[#10b981] font-bold tracking-widest uppercase text-sm">Academic Background</span>
          <h2 className="text-4xl font-bold text-white mt-2 leading-tight">Education</h2>
        </div>

        <div className="space-y-8">
          {educationData.map((edu, i) => (
            <div key={i} className="group relative bg-slate-950 p-8 rounded-3xl border border-slate-800 hover:border-[#10b981]/50 transition-all duration-300">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="mt-1 bg-slate-900 p-3 rounded-xl text-[#10b981] group-hover:bg-[#10b981] group-hover:text-slate-950 transition-colors">
                    <GraduationCap size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-[#10b981] transition-colors">{edu.degree}</h3>
                    <p className="text-slate-400 font-medium mt-1">{edu.institution}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-[#10b981] bg-emerald-500/10 px-4 py-2 rounded-full border border-emerald-500/20 text-sm font-bold self-start md:self-center">
                  <Calendar size={14} />
                  {edu.period}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
