import React from 'react';
import { Target, Users, ShieldCheck, GraduationCap } from 'lucide-react';

const About: React.FC = () => {
  const stats = [
    { label: 'Community Management', value: '10,000+', icon: <Users className="text-[#10b981]" />, highlight: true },
    { label: 'Data Accuracy', value: '100%', icon: <ShieldCheck className="text-[#10b981]" />, highlight: true },
    { label: 'Operational Years', value: '4+', icon: <Target className="text-[#10b981]" />, highlight: false },
    { label: 'Education', value: 'BBA', icon: <GraduationCap className="text-[#10b981]" />, highlight: false },
  ];

  return (
    <section id="about" className="py-24 bg-slate-950 border-y border-slate-900">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div>
              <span className="text-[#10b981] font-black tracking-[0.3em] uppercase text-xs mb-3 block">About Me</span>
              <h2 className="text-4xl md:text-5xl font-black text-white mt-2 leading-tight">
                Driving Excellence in <br />
                <span className="text-slate-500">Digital Operations.</span>
              </h2>
            </div>
            
            <div className="space-y-6 text-slate-400 leading-relaxed text-lg font-light">
              <p>
                Currently pursuing a <span className="text-white font-medium">BBA at Tejgaon College, Dhaka</span>, I have spent the last 4 years mastering the intricacies of digital infrastructure and community leadership.
              </p>
              <p>
                My professional ethos is built on <span className="text-[#10b981] font-semibold">uncompromising accuracy</span>. Whether I am managing massive online communities of 10,000+ members or overseeing B2B travel logistics, my focus remains on process optimization and fraud prevention.
              </p>
              <div className="p-6 bg-slate-900/50 rounded-2xl border-l-4 border-[#10b981] italic text-slate-300">
                "Specializing in turning complex operational chaos into streamlined, data-driven success stories."
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, i) => (
              <div key={i} className={`p-6 rounded-[2rem] bg-slate-900/40 border border-slate-800 hover:border-[#10b981]/30 transition-all duration-500 ${stat.highlight ? 'bg-slate-900 shadow-xl' : ''}`}>
                <div className="mb-4 bg-slate-950/50 w-12 h-12 rounded-2xl flex items-center justify-center border border-slate-800">{stat.icon}</div>
                <h3 className="text-3xl font-black text-white mb-1 tracking-tighter">{stat.value}</h3>
                <p className="text-slate-500 font-bold tracking-widest uppercase text-[10px] leading-tight">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
