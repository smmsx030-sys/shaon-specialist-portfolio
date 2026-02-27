
import React from 'react';
import { Plane, Shield, BarChart, Check } from 'lucide-react';
import { SERVICES_DATA } from '../constants';

const IconMap = {
  Plane: Plane,
  Shield: Shield,
  BarChart: BarChart,
};

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-slate-900">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-[#10b981] font-bold tracking-widest uppercase text-sm">Core Expertise</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-2">Service Pillars</h2>
          <p className="text-slate-400 mt-4 max-w-2xl mx-auto">Providing high-end operational support and strategic management for digital and physical businesses.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {SERVICES_DATA.map((service, i) => {
            const Icon = IconMap[service.icon];
            return (
              <div key={i} className="group p-8 rounded-3xl bg-slate-950 border border-slate-800 hover:border-[#10b981] transition-all duration-300 emerald-border-glow">
                <div className="w-16 h-16 rounded-2xl bg-slate-900 flex items-center justify-center mb-6 text-[#10b981] group-hover:bg-[#10b981] group-hover:text-slate-950 transition-all">
                  <Icon size={32} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
                <ul className="space-y-3">
                  {service.description.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-slate-400">
                      <Check size={16} className="text-[#10b981] flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
