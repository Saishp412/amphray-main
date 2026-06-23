'use client'

import { ArrowRight, MapPin, Phone, Mail } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-[#1E293B] text-white relative overflow-hidden">
      {/* Background Texture for Dark Section */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{ 
          backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px)`,
          backgroundSize: '48px 48px'
        }}
      />
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="pt-32 pb-16 px-8 md:px-16 xl:px-24 max-w-[1800px] mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Contact Details */}
          <div>
            <span className="text-xs font-bold tracking-[0.3em] uppercase text-primary border-b border-primary/30 pb-2 mb-10 inline-block">Global Inquiries</span>
            <h2 className="font-display text-5xl md:text-7xl font-black mb-12 leading-[1.1] tracking-tighter">
              Let's Build the <br/>
              <span className="italic font-light text-slate-300">Future</span> Together.
            </h2>
            
            <div className="space-y-10">
              <div className="flex items-start space-x-6">
                <MapPin className="w-6 h-6 text-primary shrink-0 mt-1" />
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Corporate Office</h4>
                  <p className="text-lg text-slate-200 leading-relaxed font-medium">
                    Sambava Chambers, 4th Floor,<br/>
                    Sir P.M.Road, Fort,<br/>
                    Mumbai - 400001. India.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-6">
                <Phone className="w-6 h-6 text-[#14B8A6] shrink-0 mt-1" />
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Direct Lines</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 text-lg text-slate-200 font-medium">
                    <span>+91 22 2266 3150</span>
                    <span>+91 22 2282 8686</span>
                    <span>+91 22 2266 3316</span>
                  </div>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <Mail className="w-6 h-6 text-blue-400 shrink-0 mt-1" />
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Electronic Mail</h4>
                  <a href="mailto:contact@amphray.com" className="text-lg text-slate-200 font-bold hover:text-primary transition-colors border-b border-primary/30 pb-1">
                    contact@amphray.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white/5 border border-white/10 p-8 md:p-12 backdrop-blur-sm relative">
            <div className="absolute -top-4 -right-4 w-24 h-24 border-t border-r border-primary/50 pointer-events-none" />
            <div className="absolute -bottom-4 -left-4 w-24 h-24 border-b border-l border-primary/50 pointer-events-none" />
            
            <h3 className="font-display text-3xl font-bold mb-8">Send a Message</h3>
            
            <form className="space-y-6">
              <div>
                <label className="text-xs font-bold uppercase tracking-widest text-slate-400 block mb-2">Full Name</label>
                <input type="text" className="w-full bg-transparent border-b border-white/20 text-white pb-3 focus:outline-none focus:border-primary transition-colors rounded-none placeholder:text-slate-600" placeholder="John Doe" />
              </div>
              <div>
                <label className="text-xs font-bold uppercase tracking-widest text-slate-400 block mb-2">Email Address</label>
                <input type="email" className="w-full bg-transparent border-b border-white/20 text-white pb-3 focus:outline-none focus:border-primary transition-colors rounded-none placeholder:text-slate-600" placeholder="john@company.com" />
              </div>
              <div>
                <label className="text-xs font-bold uppercase tracking-widest text-slate-400 block mb-2">Inquiry Details</label>
                <textarea rows={4} className="w-full bg-transparent border-b border-white/20 text-white pb-3 focus:outline-none focus:border-primary transition-colors rounded-none placeholder:text-slate-600 resize-none" placeholder="How can we assist your business?" />
              </div>
              <button type="button" className="w-full bg-primary text-white h-16 font-bold uppercase tracking-widest text-sm hover:bg-white hover:text-[#0F172A] transition-colors flex items-center justify-center space-x-3 group">
                <span>Submit Inquiry</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>

        </div>

        {/* Copyright Line */}
        <div className="border-t border-white/10 mt-24 pt-8 text-center text-sm font-medium text-slate-400">
          <p>&copy; {new Date().getFullYear()} G. Amphray Laboratories. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
