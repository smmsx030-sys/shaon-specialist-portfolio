import React, { useState, useEffect, useRef } from 'react';
import { 
  Menu, X, ArrowRight, Phone, Target, Users, ShieldCheck, 
  Check, CheckCircle2, Mail, Send, MessageSquare, Bot, Twitter, 
  Globe, Clock, Database, Zap, FileText, Server, GraduationCap, Calendar, Plane
} from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

// --- TYPES ---
interface CaseStudy {
  title: string;
  company: string;
  metrics: string[];
  description: string;
  icon: React.ReactNode;
}

interface ToolItem {
  name: string;
  description: string;
  icon: React.ReactNode;
}

interface ExperienceItem {
  title: string;
  company: string;
  period: string;
  points: string[];
}

interface SocialLink {
  platform: string;
  url: string;
  icon: React.ReactNode;
}

// --- CONSTANTS & DATA ---
const SOCIAL_LINKS: SocialLink[] = [
  { platform: 'Twitter', url: 'https://x.com/ShaonM37x', icon: <Twitter size={20} /> },
  { platform: 'Telegram', url: 'https://t.me/ShaonMSX', icon: <Send size={20} /> },
  { platform: 'Email', url: 'mailto:shaonpromx@gmail.com', icon: <Mail size={20} /> },
  { platform: 'WhatsApp', url: 'https://wa.me/8801518693126', icon: <Phone size={20} /> },
];

const CASE_STUDIES: CaseStudy[] = [
  {
    title: 'Automated Support & Architecture',
    company: 'The Pulselorian',
    icon: <Server className="text-brand-emerald" size={24} />,
    description: 'Designed and implemented advanced Rose Bot architecture and automated FAQ systems, significantly streamlining community operations and reducing manual intervention.',
    metrics: [
      '70% reduction in support load',
      '500+ complex issues resolved',
      '100% data accuracy maintained'
    ]
  },
  {
    title: 'Community Security & Fraud Prevention',
    company: 'Hotbit',
    icon: <ShieldCheck className="text-brand-emerald" size={24} />,
    description: 'Led community operations focusing on platform security, real-time threat detection, and enforcing strict policy protocols across large-scale user bases.',
    metrics: [
      '10,000+ active members managed',
      '95% fraud detection accuracy',
      'Zero critical security breaches'
    ]
  }
];

const TOOLS_DATA: ToolItem[] = [
  { name: 'Telegram', description: 'Rose Bot Expert & Architecture', icon: <Send size={24} /> },
  { name: 'Discord', description: 'Server Security & Moderation', icon: <ShieldCheck size={24} /> },
  { name: 'Notion', description: 'SOPs & Documentation', icon: <FileText size={24} /> },
  { name: 'MS Excel', description: 'Advanced Data Reporting', icon: <Database size={24} /> },
];

const OPERATIONS_COMMUNITY_DATA = [
  {
    title: 'Community Architecture',
    description: 'Designing scalable member ecosystems and automated onboarding frameworks.',
    icon: <Users size={24} />
  },
  {
    title: 'Automated Infrastructure',
    description: 'Engineering Rose Bot and custom bot workflows to reduce manual support by 70%.',
    icon: <Server size={24} />
  },
  {
    title: 'Trust & Safety Systems',
    description: 'Implementing real-time fraud detection and security protocols with 95% accuracy.',
    icon: <ShieldCheck size={24} />
  }
];

const TRAVEL_LOGISTICS_DATA = [
  {
    title: 'Strategic Visa Operations',
    description: 'Orchestrating high-priority documentation and international embassy coordination for complex travel permits.',
    icon: <Plane size={24} />
  },
  {
    title: 'Global Fare Intelligence',
    description: 'Expert-level air ticket querying, GDS navigation, and strategic routing to optimize international efficiency.',
    icon: <Globe size={24} />
  },
  {
    title: 'Global Financial Coordination',
    description: 'Managing multi-party calculations, sophisticated cross-bank transfers, and secure international payments via advanced internet banking.',
    icon: <Database size={24} />
  }
];

const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    title: 'Customer Service & Procurement Assistant',
    company: 'Logistics & Procurement',
    period: 'Feb 2026 – Present',
    points: [
      'Active in handling logistics, procurement, and supply chain operations.',
      'Providing exceptional customer service and support.',
      'Ensuring timely delivery and operational efficiency.'
    ]
  },
  {
    title: 'Web3 Community Lead',
    company: 'The Pulselorian & Hotbit',
    period: '2020 – 2024',
    points: [
      'Designed and implemented advanced Rose Bot architecture.',
      'Created automated FAQ systems to streamline community operations.',
      'Managed large-scale user bases with a focus on platform security and real-time threat detection.'
    ]
  }
];

// --- AI SERVICE ---
const SYSTEM_INSTRUCTION = `
You are an AI assistant for Shaon Mondal's professional portfolio.
Shaon is a Senior Community & Operations Specialist.
Key facts: 
- 4+ years of experience in digital operations.
- 10,000+ members managed.
- 500+ issues resolved.
- 95% fraud detection accuracy.
- 70% reduction in support load via Rose Bot architecture.
- GMT+6 Remote Ready (Overlap: EU 4-5 hrs, EST 2-3 hrs).
- Tools: Telegram (Rose Bot Expert), Discord Security, Notion, Excel.
Reflect Shaon's precision. Point contact info to Telegram (@ShaonMSX) or WhatsApp (+8801518693126).
Keep answers professional, concise, and focused on operations expertise.
`;

async function askAssistant(question: string) {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: question,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });
    return response.text || "I'm sorry, I couldn't process that.";
  } catch (error) {
    console.error("AI Error:", error);
    return "Contact Shaon directly via Telegram (@ShaonMSX) for immediate response!";
  }
}

// --- SUB-COMPONENTS ---

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Expertise', href: '#expertise' },
    { name: 'Experience', href: '#experience' },
    { name: 'Services', href: '#services' },
    { name: 'Case Studies', href: '#case-studies' },
    { name: 'Tools', href: '#tools' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-40 transition-all duration-300 ${isScrolled ? 'bg-brand-dark/90 backdrop-blur-md py-4 border-b border-slate-800' : 'bg-transparent py-6'}`}>
      <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
        <a href="#" className="text-2xl font-black text-white tracking-tighter uppercase">
          SHAON <span className="text-brand-emerald">MONDAL</span>
        </a>
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="text-sm font-medium text-slate-300 hover:text-brand-emerald transition-colors">{link.name}</a>
          ))}
          <a href="https://t.me/ShaonMSX" target="_blank" rel="noreferrer" className="px-5 py-2 rounded-full bg-brand-emerald text-brand-dark font-bold text-sm hover:scale-105 transition-transform">Hire Me</a>
        </div>
        <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>{isMenuOpen ? <X /> : <Menu />}</button>
      </div>
      {isMenuOpen && (
        <div className="md:hidden bg-brand-dark absolute top-full left-0 w-full p-6 border-b border-slate-800">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="text-lg text-slate-300" onClick={() => setIsMenuOpen(false)}>{link.name}</a>
            ))}
            <a href="https://t.me/ShaonMSX" target="_blank" rel="noreferrer" className="w-full text-center px-5 py-3 rounded-lg bg-brand-emerald text-brand-dark font-bold" onClick={() => setIsMenuOpen(false)}>Telegram Me</a>
          </div>
        </div>
      )}
    </nav>
  );
};

const Hero = () => {
  const imagePath = "https://i.postimg.cc/dVJtfgM4/shaon-hero.jpg";
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-20 md:pt-0 overflow-hidden bg-brand-dark">
      <div className="absolute top-1/4 -right-20 w-[400px] h-[400px] bg-brand-emerald rounded-full blur-[120px] opacity-[0.08] animate-pulse pointer-events-none"></div>
      <div className="absolute -bottom-40 -left-20 w-[350px] h-[350px] bg-brand-emerald rounded-full blur-[100px] opacity-[0.05] pointer-events-none"></div>
      <div className="max-w-6xl mx-auto px-6 w-full relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 lg:gap-24">
          <div className="flex-1 text-center md:text-left space-y-8 py-8">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-emerald/10 border border-brand-emerald/20 text-brand-emerald text-[10px] md:text-xs font-black uppercase tracking-[0.25em] backdrop-blur-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-pulse-slow absolute inline-flex h-full w-full rounded-full bg-brand-emerald opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-emerald"></span>
                </span>
                Available for Ops
              </div>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[0.9] tracking-tighter">
                Shaon <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-emerald via-emerald-400 to-teal-500">Mondal</span>
              </h1>
              <div className="space-y-4">
                <h2 className="text-xl md:text-2xl text-slate-200 font-bold leading-tight">
                  Senior Community & Operations Specialist
                </h2>
                <p className="text-base md:text-lg text-slate-400 max-w-lg mx-auto md:mx-0 leading-relaxed font-light">
                  Architecting scalable community operations with <span className="text-white font-medium">4+ years</span> of experience. Specializing in automated support systems, fraud prevention, and managing <span className="text-brand-emerald font-medium">10,000+ member</span> ecosystems.
                </p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">
              <a href="https://t.me/ShaonMSX" target="_blank" rel="noreferrer" className="group flex items-center gap-3 bg-brand-emerald text-brand-dark px-8 py-4 rounded-2xl font-black text-lg transition-all hover:scale-[1.02] shadow-[0_15px_30px_-10px_rgba(16,185,129,0.4)]">
                <Send size={20} fill="currentColor" />
                <span>Telegram Me</span>
              </a>
              <a href="#case-studies" className="group flex items-center gap-2 border border-slate-700 text-slate-300 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-slate-800 transition-all">
                View Case Studies <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
          <div className="flex-shrink-0 flex justify-center items-center">
            <div className="relative group">
              <div className="absolute -inset-6 bg-brand-emerald/20 rounded-[2rem] blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <div className="relative w-[240px] h-[320px] md:w-[300px] md:h-[400px]">
                <div className="absolute -inset-0.5 bg-gradient-to-br from-brand-emerald/60 to-transparent rounded-[2rem] opacity-50"></div>
                <div className="relative h-full w-full rounded-[2rem] overflow-hidden border border-slate-700 bg-brand-dark shadow-2xl">
                  <img src={imagePath} alt="Shaon Mondal" className="w-full h-full object-cover object-top transition-transform duration-1000 group-hover:scale-110" loading="eager" />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-transparent to-transparent"></div>
                </div>
                <div className="absolute -top-4 -left-4 w-10 h-10 border-t-2 border-l-2 border-brand-emerald/60 rounded-tl-2xl"></div>
                <div className="absolute -bottom-4 -right-4 w-10 h-10 border-b-2 border-r-2 border-brand-emerald/60 rounded-br-2xl"></div>
                <div className="absolute -bottom-6 -left-6 bg-slate-900/98 backdrop-blur-xl border border-slate-700 p-3 rounded-2xl shadow-2xl flex items-center gap-2 transition-transform group-hover:-translate-y-2">
                  <div className="w-8 h-8 bg-brand-emerald rounded-lg flex items-center justify-center text-brand-dark font-black text-xs">4+</div>
                  <div className="pr-1">
                    <p className="text-[9px] text-brand-emerald uppercase font-black tracking-wider leading-none">Years</p>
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

const Expertise = () => {
  const stats = [
    { label: 'Members Managed', value: '10,000+', icon: <Users className="text-brand-emerald" />, highlight: true },
    { label: 'Issues Resolved', value: '500+', icon: <Target className="text-brand-emerald" />, highlight: false },
    { label: 'Fraud Detection', value: '95%', icon: <ShieldCheck className="text-brand-emerald" />, highlight: true },
    { label: 'Support Load Reduction', value: '70%', icon: <Zap className="text-brand-emerald" />, highlight: false },
  ];
  return (
    <section id="expertise" className="py-24 bg-slate-900/50 border-y border-slate-800/50">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <div>
            <span className="text-brand-emerald font-black tracking-[0.3em] uppercase text-xs mb-3 block">Key Metrics</span>
            <h2 className="text-4xl md:text-5xl font-black text-white mt-2 leading-tight">Operational <br/><span className="text-slate-500">Excellence.</span></h2>
          </div>
          <div className="space-y-6 text-slate-400 leading-relaxed text-lg font-light">
            <p>I specialize in building resilient community infrastructures that scale. By leveraging automation and strict SOPs, I transform chaotic environments into streamlined operations.</p>
            <div className="p-6 bg-slate-800/50 rounded-2xl border-l-4 border-brand-emerald italic text-slate-300">
              "Data-driven decision making combined with proactive security measures ensures a safe and engaging environment for thousands of users."
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {stats.map((stat, i) => (
            <div key={i} className={`p-6 rounded-[2rem] bg-slate-800/40 border border-slate-700 transition-all duration-500 hover:border-brand-emerald/30 ${stat.highlight ? 'bg-slate-800 shadow-xl' : ''}`}>
              <div className="mb-4 bg-brand-dark/50 w-12 h-12 rounded-2xl flex items-center justify-center border border-slate-700">{stat.icon}</div>
              <h3 className="text-3xl font-black text-white mb-1 tracking-tighter">{stat.value}</h3>
              <p className="text-slate-500 font-bold tracking-widest uppercase text-[10px] leading-tight">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const RemoteReadiness = () => (
  <section className="py-12 bg-brand-dark">
    <div className="max-w-6xl mx-auto px-6">
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-[2rem] border border-slate-700 p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-emerald/5 rounded-full blur-3xl"></div>
        <div className="relative z-10 flex-1">
          <div className="flex items-center gap-3 mb-4">
            <Globe className="text-brand-emerald" size={28} />
            <h3 className="text-3xl font-black text-white">Global Remote Ready</h3>
          </div>
          <p className="text-slate-400 text-lg max-w-xl">
            Based in <strong className="text-white">GMT+6</strong>, providing strategic overlap with major global timezones to ensure seamless asynchronous and synchronous collaboration.
          </p>
        </div>
        <div className="relative z-10 flex gap-4 w-full md:w-auto">
          <div className="flex-1 md:flex-none bg-brand-dark/80 backdrop-blur-sm p-6 rounded-2xl border border-slate-700 text-center min-w-[140px]">
            <Clock className="text-brand-emerald mx-auto mb-2" size={24} />
            <div className="text-2xl font-black text-white mb-1">4-5 hrs</div>
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">EU Overlap</div>
          </div>
          <div className="flex-1 md:flex-none bg-brand-dark/80 backdrop-blur-sm p-6 rounded-2xl border border-slate-700 text-center min-w-[140px]">
            <Clock className="text-brand-emerald mx-auto mb-2" size={24} />
            <div className="text-2xl font-black text-white mb-1">2-3 hrs</div>
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">EST Overlap</div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const ServicePillars = () => (
  <section id="services" className="py-24 bg-brand-dark border-t border-slate-800/50">
    <div className="max-w-6xl mx-auto px-6 space-y-24">
      <div>
        <div className="text-center mb-16">
          <span className="text-brand-emerald font-bold tracking-widest uppercase text-sm">Service Pillar A</span>
          <h2 className="text-4xl font-black text-white mt-2">Operations & Community</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {OPERATIONS_COMMUNITY_DATA.map((item, i) => (
            <div key={i} className="bg-slate-900/50 border border-slate-800 p-8 rounded-[2rem] hover:border-brand-emerald/50 transition-all duration-300 group shadow-lg">
              <div className="w-14 h-14 rounded-2xl bg-brand-dark flex items-center justify-center text-brand-emerald mb-6 group-hover:scale-110 transition-transform border border-slate-800">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
              <p className="text-slate-400 leading-relaxed text-sm">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
      <div>
        <div className="text-center mb-16">
          <span className="text-brand-emerald font-bold tracking-widest uppercase text-sm">Service Pillar B</span>
          <h2 className="text-4xl font-black text-white mt-2">Travel & Global Logistics</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {TRAVEL_LOGISTICS_DATA.map((item, i) => (
            <div key={i} className="bg-slate-900/50 border border-slate-800 p-8 rounded-[2rem] hover:border-brand-emerald/50 transition-all duration-300 group shadow-lg">
              <div className="w-14 h-14 rounded-2xl bg-brand-dark flex items-center justify-center text-brand-emerald mb-6 group-hover:scale-110 transition-transform border border-slate-800">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
              <p className="text-slate-400 leading-relaxed text-sm">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const CaseStudies = () => (
  <section id="case-studies" className="py-24 bg-slate-900/30">
    <div className="max-w-6xl mx-auto px-6">
      <div className="text-center mb-16">
        <span className="text-brand-emerald font-bold tracking-widest uppercase text-sm">Proven Results</span>
        <h2 className="text-4xl font-black text-white mt-2">Case Studies</h2>
      </div>
      <div className="grid md:grid-cols-2 gap-8">
        {CASE_STUDIES.map((study, i) => (
          <div key={i} className="bg-slate-800/40 border border-slate-700 p-8 rounded-[2rem] hover:border-brand-emerald/50 transition-all duration-300 group">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-brand-dark flex items-center justify-center border border-slate-700 group-hover:border-brand-emerald/50 transition-colors">
                {study.icon}
              </div>
              <div>
                <h3 className="text-xl font-bold text-white leading-tight">{study.title}</h3>
                <p className="text-brand-emerald font-medium text-sm">{study.company}</p>
              </div>
            </div>
            <p className="text-slate-400 mb-8 leading-relaxed">
              {study.description}
            </p>
            <div className="space-y-3">
              {study.metrics.map((metric, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-brand-emerald mt-0.5 flex-shrink-0" />
                  <span className="text-slate-300 font-medium">{metric}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Tools = () => (
  <section id="tools" className="py-24 bg-brand-dark border-t border-slate-800/50">
    <div className="max-w-6xl mx-auto px-6">
      <div className="text-center mb-16">
        <span className="text-brand-emerald font-bold tracking-widest uppercase text-sm">Arsenal</span>
        <h2 className="text-4xl font-black text-white mt-2">Tools & Technologies</h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {TOOLS_DATA.map((tool, i) => (
          <div key={i} className="bg-slate-900/50 border border-slate-800 p-6 rounded-3xl text-center hover:border-brand-emerald/40 hover:bg-slate-800 transition-all group">
            <div className="w-16 h-16 mx-auto bg-brand-dark rounded-2xl flex items-center justify-center text-slate-400 group-hover:text-brand-emerald group-hover:scale-110 transition-all mb-4 border border-slate-800">
              {tool.icon}
            </div>
            <h3 className="text-lg font-bold text-white mb-1">{tool.name}</h3>
            <p className="text-xs text-slate-500 font-medium">{tool.description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Experience = () => (
  <section id="experience" className="py-24 bg-slate-900/50 border-t border-slate-800/50">
    <div className="max-w-4xl mx-auto px-6">
      <div className="text-center mb-16">
        <span className="text-brand-emerald font-bold tracking-widest uppercase text-sm">Professional Journey</span>
        <h2 className="text-4xl font-bold text-white mt-2">Experience Timeline</h2>
      </div>
      <div className="relative border-l-2 border-slate-800 space-y-12 ml-4 md:ml-0">
        {EXPERIENCE_DATA.map((exp, i) => (
          <div key={i} className="relative pl-10">
            <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-brand-emerald border-4 border-brand-dark"></div>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
              <div>
                <h3 className="text-2xl font-bold text-white">{exp.title}</h3>
                <p className="text-brand-emerald font-bold text-lg">{exp.company}</p>
              </div>
              <span className="inline-block px-4 py-1 rounded-full bg-slate-900 border border-brand-emerald/30 text-brand-emerald text-sm font-bold">{exp.period}</span>
            </div>
            <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800 hover:border-slate-700 transition-colors">
              <ul className="space-y-3">
                {exp.points.map((point, idx) => (
                  <li key={idx} className="flex gap-3 text-slate-400"><CheckCircle2 size={18} className="text-brand-emerald mt-1 flex-shrink-0" /><span>{point}</span></li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Education = () => {
  const eduData = [
    { degree: 'Bachelor of Business Administration (BBA)', inst: 'Tejgaon College, Dhaka', period: 'Present' }
  ];
  return (
    <section id="education" className="py-24 bg-brand-dark border-t border-slate-800/50">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-brand-emerald font-bold tracking-widest uppercase text-sm">Academic Background</span>
          <h2 className="text-4xl font-bold text-white mt-2">Education</h2>
        </div>
        <div className="space-y-8">
          {eduData.map((e, i) => (
            <div key={i} className="group bg-slate-900/50 p-8 rounded-3xl border border-slate-800 hover:border-brand-emerald/50 transition-all">
              <div className="flex flex-col md:flex-row justify-between gap-4">
                <div className="flex gap-4">
                  <div className="bg-brand-dark p-3 rounded-xl text-brand-emerald group-hover:bg-brand-emerald group-hover:text-brand-dark transition-colors"><GraduationCap size={24}/></div>
                  <div><h3 className="text-xl font-bold text-white group-hover:text-brand-emerald transition-colors">{e.degree}</h3><p className="text-slate-400">{e.inst}</p></div>
                </div>
                <div className="flex items-center gap-2 text-brand-emerald bg-emerald-500/10 px-4 py-2 rounded-full border border-emerald-500/20 text-sm font-bold self-start md:self-center"><Calendar size={14}/>{e.period}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hi Shaon, I'm ${formData.name} (${formData.email}). Regarding "${formData.subject}": ${formData.message}`;
    window.open(`https://wa.me/8801518693126?text=${encodeURIComponent(text)}`, '_blank');
  };
  return (
    <section id="contact" className="py-24 bg-slate-900/50 border-t border-slate-800/50">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16">
        <div>
          <span className="text-brand-emerald font-bold tracking-widest uppercase text-sm">Get in Touch</span>
          <h2 className="text-4xl font-black text-white mt-2 mb-6">Ready to Optimize Your Operations?</h2>
          <p className="text-slate-400 mb-10 text-lg">Whether you need advanced bot architecture, community security, or streamlined SOPs, I'm ready to help.</p>
          <div className="space-y-6">
            <div className="flex items-center gap-4 text-slate-300">
              <div className="bg-slate-800 p-4 rounded-2xl text-brand-emerald border border-slate-700"><Send size={24}/></div>
              <div><p className="text-xs font-bold uppercase text-slate-500 tracking-wider mb-1">Telegram</p><p className="font-medium text-white">@ShaonMSX</p></div>
            </div>
            <div className="flex items-center gap-4 text-slate-300">
              <div className="bg-slate-800 p-4 rounded-2xl text-brand-emerald border border-slate-700"><Phone size={24}/></div>
              <div><p className="text-xs font-bold uppercase text-slate-500 tracking-wider mb-1">WhatsApp</p><p className="font-medium text-white">+880 151 869 3126</p></div>
            </div>
            <div className="flex items-center gap-4 text-slate-300">
              <div className="bg-slate-800 p-4 rounded-2xl text-brand-emerald border border-slate-700"><Mail size={24}/></div>
              <div><p className="text-xs font-bold uppercase text-slate-500 tracking-wider mb-1">Email</p><p className="font-medium text-white">shaonpromx@gmail.com</p></div>
            </div>
          </div>
          <div className="mt-12 flex gap-4">
            {SOCIAL_LINKS.map((link, i) => (
              <a key={i} href={link.url} target="_blank" rel="noreferrer" className="bg-slate-800 text-slate-400 p-4 rounded-2xl hover:bg-brand-emerald hover:text-brand-dark transition-all border border-slate-700 hover:border-brand-emerald">
                {link.icon}
              </a>
            ))}
          </div>
        </div>
        <form onSubmit={handleSubmit} className="bg-brand-dark p-8 md:p-10 rounded-[2rem] border border-slate-700 space-y-6 shadow-2xl">
          <h3 className="text-2xl font-bold text-white mb-6">Send a Message</h3>
          <div className="grid sm:grid-cols-2 gap-6">
            <input type="text" placeholder="Your Name" className="w-full bg-slate-900/50 border border-slate-700 p-4 rounded-xl text-white outline-none focus:border-brand-emerald transition-colors" required onChange={e => setFormData({...formData, name: e.target.value})} />
            <input type="email" placeholder="Your Email" className="w-full bg-slate-900/50 border border-slate-700 p-4 rounded-xl text-white outline-none focus:border-brand-emerald transition-colors" required onChange={e => setFormData({...formData, email: e.target.value})} />
          </div>
          <input type="text" placeholder="Subject" className="w-full bg-slate-900/50 border border-slate-700 p-4 rounded-xl text-white outline-none focus:border-brand-emerald transition-colors" required onChange={e => setFormData({...formData, subject: e.target.value})} />
          <textarea rows={5} placeholder="How can I help you?" className="w-full bg-slate-900/50 border border-slate-700 p-4 rounded-xl text-white outline-none focus:border-brand-emerald transition-colors resize-none" required onChange={e => setFormData({...formData, message: e.target.value})} />
          <button type="submit" className="w-full bg-brand-emerald text-brand-dark py-4 rounded-xl font-black text-lg flex items-center justify-center gap-2 hover:bg-emerald-400 transition-colors">
            Send via WhatsApp <Send size={20}/>
          </button>
        </form>
      </div>
    </section>
  );
};

const AIChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; text: string }[]>([{ role: 'assistant', text: "Hi! I'm Shaon's AI assistant. Ask me anything about his operations expertise or case studies!" }]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => { if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight; }, [messages]);
  
  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault(); 
    if (!input.trim() || loading) return;
    const txt = input; 
    setInput(''); 
    setMessages(prev => [...prev, { role: 'user', text: txt }]); 
    setLoading(true);
    const resp = await askAssistant(txt); 
    setMessages(prev => [...prev, { role: 'assistant', text: resp }]); 
    setLoading(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {!isOpen ? (
        <button onClick={() => setIsOpen(true)} className="bg-brand-emerald text-brand-dark p-4 rounded-full shadow-[0_10px_25px_-5px_rgba(16,185,129,0.5)] hover:scale-110 transition-transform">
          <MessageSquare size={28}/>
        </button>
      ) : (
        <div className="bg-brand-dark border border-slate-700 rounded-2xl w-[320px] sm:w-[380px] h-[500px] flex flex-col shadow-2xl overflow-hidden">
          <div className="bg-slate-800 p-4 flex justify-between items-center border-b border-slate-700">
            <div className="flex items-center gap-3 text-brand-emerald">
              <div className="bg-brand-dark p-2 rounded-lg border border-slate-700"><Bot size={20}/></div>
              <span className="font-bold text-white">Ops Assistant</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-slate-700 rounded-lg transition-colors"><X size={20} className="text-slate-400 hover:text-white"/></button>
          </div>
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-900/50">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3.5 rounded-2xl text-sm leading-relaxed ${m.role === 'user' ? 'bg-brand-emerald text-brand-dark font-medium rounded-br-sm' : 'bg-slate-800 text-slate-200 border border-slate-700 rounded-bl-sm'}`}>
                  {m.text}
                </div>
              </div>
            ))}
            {loading && <div className="text-slate-500 text-xs animate-pulse pl-2 font-medium">Assistant is typing...</div>}
          </div>
          <form onSubmit={handleSend} className="p-4 bg-slate-800 border-t border-slate-700 flex gap-3">
            <input value={input} onChange={e => setInput(e.target.value)} placeholder="Ask about Shaon's experience..." className="flex-1 bg-brand-dark p-3 rounded-xl text-sm border border-slate-700 text-white outline-none focus:border-brand-emerald transition-colors"/>
            <button type="submit" disabled={loading || !input.trim()} className="bg-brand-emerald p-3 rounded-xl text-brand-dark hover:bg-emerald-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
              <Send size={20}/>
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

const Footer = () => (
  <footer className="py-12 bg-brand-dark border-t border-slate-800/50 text-center">
    <a href="#" className="text-2xl font-black text-white uppercase tracking-tighter">SHAON <span className="text-brand-emerald">MONDAL</span></a>
    <p className="text-slate-500 text-sm mt-3 font-medium">© {new Date().getFullYear()} Shaon Mondal. Senior Operations Specialist.</p>
    <div className="flex justify-center gap-8 text-sm mt-8 flex-wrap">
      <a href="#expertise" className="text-slate-400 hover:text-brand-emerald font-medium transition-colors">Expertise</a>
      <a href="#experience" className="text-slate-400 hover:text-brand-emerald font-medium transition-colors">Experience</a>
      <a href="#services" className="text-slate-400 hover:text-brand-emerald font-medium transition-colors">Services</a>
      <a href="#case-studies" className="text-slate-400 hover:text-brand-emerald font-medium transition-colors">Case Studies</a>
      <a href="#tools" className="text-slate-400 hover:text-brand-emerald font-medium transition-colors">Tools</a>
      <a href="#contact" className="text-slate-400 hover:text-brand-emerald font-medium transition-colors">Contact</a>
    </div>
  </footer>
);

const App: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-brand-dark text-slate-50 selection:bg-brand-emerald selection:text-brand-dark font-sans">
      <Header />
      <main>
        <Hero />
        <Expertise />
        <RemoteReadiness />
        <Experience />
        <ServicePillars />
        <CaseStudies />
        <Tools />
        <Education />
        <Contact />
      </main>
      <Footer />
      <AIChat />
    </div>
  );
};

export default App;
