
import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { SOCIAL_LINKS } from '../constants';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const phoneNumber = '8801518693126';
    const text = `Hi Shaon, my name is ${formData.name} (${formData.email}). 
Regarding "${formData.subject}": 
${formData.message}`;
    
    const encodedText = encodeURIComponent(text);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedText}`;
    
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="contact" className="py-24 bg-slate-900">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <span className="text-[#10b981] font-bold tracking-widest uppercase text-sm">Get in Touch</span>
            <h2 className="text-4xl font-bold text-white mt-2 mb-6">Let's Discuss Your Next Project</h2>
            <p className="text-slate-400 text-lg mb-10 leading-relaxed">
              Whether you need operational oversight, logistics management, or community leadership, I'm ready to bring high-level efficiency to your team.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4 text-slate-300">
                <div className="bg-slate-800 p-3 rounded-xl text-[#10b981]">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-sm text-slate-500 font-bold uppercase">Email Me</p>
                  <a href="mailto:shaonpromx@gmail.com" className="hover:text-[#10b981]">shaonpromx@gmail.com</a>
                </div>
              </div>
              <div className="flex items-center gap-4 text-slate-300">
                <div className="bg-slate-800 p-3 rounded-xl text-[#10b981]">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-sm text-slate-500 font-bold uppercase">WhatsApp</p>
                  <a href="https://wa.me/8801518693126" className="hover:text-[#10b981]">+880 151 869 3126</a>
                </div>
              </div>
              <div className="flex items-center gap-4 text-slate-300">
                <div className="bg-slate-800 p-3 rounded-xl text-[#10b981]">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-sm text-slate-500 font-bold uppercase">Location</p>
                  <p>Tejgaon College, Dhaka, Bangladesh</p>
                </div>
              </div>
            </div>

            <div className="mt-10 pt-10 border-t border-slate-800">
              <p className="text-slate-400 mb-4 font-bold uppercase text-xs tracking-widest">Follow Me</p>
              <div className="flex gap-4">
                {SOCIAL_LINKS.map((link, i) => (
                  <a 
                    key={i} 
                    href={link.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-slate-800 text-white p-3 rounded-xl hover:bg-[#10b981] hover:text-slate-950 transition-all"
                    title={link.platform}
                  >
                    {link.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-slate-950 p-8 md:p-12 rounded-3xl border border-slate-800">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-400 uppercase tracking-wider">Name</label>
                  <input 
                    type="text" 
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#10b981]" 
                    placeholder="John Doe" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-400 uppercase tracking-wider">Email</label>
                  <input 
                    type="email" 
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#10b981]" 
                    placeholder="john@example.com" 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-400 uppercase tracking-wider">Subject</label>
                <input 
                  type="text" 
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#10b981]" 
                  placeholder="Collaboration Project" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-400 uppercase tracking-wider">Message</label>
                <textarea 
                  name="message"
                  rows={5} 
                  required
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#10b981] resize-none" 
                  placeholder="Your message here..."
                ></textarea>
              </div>
              <button 
                type="submit"
                className="w-full bg-[#10b981] text-slate-950 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform shadow-lg emerald-glow"
              >
                Send via WhatsApp
                <Send size={20} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
