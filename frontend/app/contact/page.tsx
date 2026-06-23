'use client'

import { useState, useEffect } from 'react'
import { Navbar } from '@/components/Navbar'
import { MapPin, Phone, Mail, Building, Landmark, Factory, Printer, Globe, MessageSquare } from 'lucide-react'

export default function ContactPage() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  return (
    <div className="min-h-screen bg-slate-50 selection:bg-primary selection:text-white pb-32">
      <Navbar />

      {/* Cinematic Massive Hero (High Contrast Dark Edition) */}
      <section className="relative min-h-[85vh] flex items-center pt-56 pb-12 overflow-hidden border-b border-white/5 bg-[#0F172A]">
        <div className="absolute inset-0 z-0">
          <div 
            className="w-full h-[120%] object-cover opacity-30 mix-blend-luminosity transform scale-105"
            style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1497366216548-37526070297c?w=2000&auto=format&fit=crop')",
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat'
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0F172A]/90 via-[#0F172A]/60 to-[#0F172A]" />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/30 to-cyan-500/10 mix-blend-overlay" />
        </div>

        <div className="container relative z-10 px-8 md:px-16 lg:px-24 xl:px-32 mx-auto max-w-[1800px]">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
            
            {/* Left Content */}
            <div className="lg:w-1/2 max-w-3xl">
              <div className={`inline-flex items-center gap-3 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 font-bold tracking-[0.2em] text-xs uppercase mb-8 transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                <MessageSquare className="w-4 h-4" /> Get in touch
              </div>
              <h1 className={`font-display text-7xl md:text-8xl lg:text-[9rem] leading-[0.9] font-black text-white mb-8 tracking-tighter transition-all duration-1000 delay-150 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                Contact <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Amphray.</span>
              </h1>
              <p className={`text-2xl md:text-3xl text-slate-300 font-light leading-relaxed max-w-xl transition-all duration-1000 delay-300 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                We're here to help. Reach out to our global offices for <strong className="text-white font-semibold">inquiries and support</strong>.
              </p>
            </div>

            {/* Right Side - Global Reach List */}
            <div className={`hidden lg:block lg:w-5/12 relative transition-all duration-[1500ms] delay-500 ${mounted ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}>
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-transparent pointer-events-none" />
                
                <h3 className="text-cyan-400 font-bold tracking-widest uppercase text-xs mb-8 flex items-center">
                  <Globe className="w-4 h-4 mr-2" /> Global Presence
                </h3>

                <div className="space-y-5 relative z-10">
                  {[
                    { location: "Mumbai, India", desc: "Corporate Office" },
                    { location: "Ambernath, India", desc: "Manufacturing Facility" },
                    { location: "Hamburg, Germany", desc: "European Hub" }
                  ].map((office, idx) => (
                    <div key={idx} className="flex items-center group cursor-default">
                      <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mr-4 group-hover:bg-cyan-500/20 group-hover:border-cyan-500/30 transition-colors">
                        <MapPin className="w-4 h-4 text-cyan-400" />
                      </div>
                      <div>
                        <p className="text-white font-bold group-hover:text-cyan-300 transition-colors text-lg leading-tight">{office.location}</p>
                        <p className="text-slate-400 text-sm group-hover:text-slate-300">{office.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Main Content Area (Light Theme) */}
      <div className="container px-8 md:px-16 lg:px-24 xl:px-32 mx-auto max-w-[1800px] mt-12">
        {/* Print Button */}
        <div className="flex justify-end mb-12">
          <button 
            onClick={() => window.print()}
            className="print:hidden inline-flex items-center gap-2 px-6 py-3 bg-white hover:bg-slate-50 shadow-lg hover:shadow-xl rounded-full text-sm font-bold text-slate-700 hover:text-primary transition-all duration-300 border border-slate-200"
          >
            <Printer className="w-4 h-4" />
            Print Page
          </button>
        </div>

        {/* Contact Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 auto-rows-fr relative z-10">

            {/* Corporate Office */}
            <div 
              className={`bg-white rounded-3xl p-10 shadow-xl hover:shadow-2xl hover:-translate-y-2 border border-slate-100 transition-all duration-1000 group col-span-1 flex flex-col ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
              style={{ transitionDelay: '300ms' }}
            >
               <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center mb-8 text-blue-500 group-hover:scale-110 group-hover:bg-blue-100 transition-all duration-500 shadow-inner">
                 <Building className="w-8 h-8" />
               </div>
               <h3 className="font-display text-3xl font-bold mb-4 text-slate-900">Corporate Office</h3>
               <p className="text-slate-700 font-bold mb-2">G. Amphray Laboratories</p>
               <p className="text-slate-500 leading-relaxed border-l-2 border-blue-200 pl-4 my-4 flex-1 text-lg">
                 Sambava Chambers, 4th Floor<br/>
                 Sir P.M.Road, Fort<br/>
                 Mumbai - 400 001. India.
               </p>
               <div className="flex items-center text-slate-600 mt-8 pt-6 border-t border-slate-100">
                 <div className="w-10 h-10 rounded-full bg-cyan-50 flex items-center justify-center mr-4 shrink-0">
                   <Mail className="w-5 h-5 text-cyan-600" />
                 </div>
                 <a href="mailto:contact@amphray.com" className="hover:text-blue-600 font-bold transition-colors text-lg truncate">contact@amphray.com</a>
               </div>
            </div>

            {/* Massive Telephones Card spanning 2 cols on LG */}
            <div 
              className={`bg-white rounded-3xl p-10 lg:p-12 shadow-xl hover:shadow-2xl hover:-translate-y-2 border border-slate-100 transition-all duration-1000 h-full flex flex-col justify-center relative overflow-hidden group md:col-span-2 lg:col-span-2 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
              style={{ transitionDelay: '450ms' }}
            >
               <div className="absolute right-0 bottom-0 w-64 h-64 bg-emerald-50 rounded-tl-full -z-10 group-hover:scale-110 transition-transform duration-700 opacity-50" />
               
               <div className="flex flex-col md:flex-row gap-10 lg:gap-16 relative z-10">
                 {/* Telephones */}
                 <div className="flex-1">
                   <div className="w-16 h-16 rounded-2xl bg-emerald-50 flex items-center justify-center mb-8 text-emerald-500 group-hover:scale-110 transition-transform duration-500 shadow-inner">
                     <Phone className="w-8 h-8" />
                   </div>
                   <h3 className="font-display text-3xl font-bold mb-6 text-slate-900">Telephone</h3>
                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                     {['+91 22 2266 3150', '+91 22 2282 8686', '+91 22 2266 3316', '+91 22 2282 8687', '+91 22 2282 8688', '+91 22 2282 8689'].map(num => (
                       <div key={num} className="bg-slate-50 py-3 px-5 rounded-xl font-mono text-base font-bold text-slate-700 border border-slate-200 flex items-center hover:bg-white hover:border-emerald-200 transition-colors shadow-sm">
                         <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 mr-4 shadow-sm"></span>
                         {num}
                       </div>
                     ))}
                   </div>
                 </div>

                 {/* Faxes */}
                 <div className="w-full md:w-64 shrink-0">
                   <div className="w-16 h-16 rounded-2xl bg-cyan-50 flex items-center justify-center mb-8 text-cyan-500 group-hover:scale-110 transition-transform duration-500 shadow-inner">
                     <Printer className="w-8 h-8" />
                   </div>
                   <h3 className="font-display text-3xl font-bold mb-6 text-slate-900">Fax</h3>
                   <div className="bg-slate-50 py-3 px-5 rounded-xl font-mono text-base font-bold text-slate-700 border border-slate-200 flex items-center hover:bg-white hover:border-cyan-200 transition-colors shadow-sm">
                      <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 mr-4 shadow-sm"></span>
                      +91 22 2202 4657
                   </div>
                 </div>
               </div>
            </div>

            {/* Ambernath Factory */}
            <div 
              className={`bg-white rounded-3xl p-10 shadow-xl hover:shadow-2xl hover:-translate-y-2 border border-slate-100 transition-all duration-1000 group col-span-1 flex flex-col ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
              style={{ transitionDelay: '600ms' }}
            >
               <div className="w-16 h-16 rounded-2xl bg-amber-50 flex items-center justify-center mb-8 text-amber-500 group-hover:scale-110 group-hover:bg-amber-100 transition-all duration-500 shadow-inner">
                 <Factory className="w-8 h-8" />
               </div>
               <h3 className="font-display text-3xl font-bold mb-4 text-slate-900">Ambernath Factory</h3>
               <p className="text-slate-500 leading-relaxed border-l-2 border-amber-200 pl-4 flex-1 text-lg">
                 10/1 Midc Industrial Area,<br/>
                 Ambernath<br/>
                 Maharashtra 421 505.<br/>
                 India.
               </p>
            </div>

            {/* Germany */}
            <div 
              className={`bg-white rounded-3xl p-10 shadow-xl hover:shadow-2xl hover:-translate-y-2 border border-slate-100 transition-all duration-1000 group col-span-1 flex flex-col ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
              style={{ transitionDelay: '750ms' }}
            >
              <div className="w-16 h-16 rounded-2xl bg-rose-50 flex items-center justify-center mb-8 text-rose-500 group-hover:scale-110 group-hover:bg-rose-100 transition-all duration-500 shadow-inner">
                <MapPin className="w-8 h-8" />
              </div>
              <h3 className="font-display text-3xl font-bold mb-4 text-slate-900">Germany Office</h3>
              <p className="text-slate-500 leading-relaxed border-l-2 border-rose-200 pl-4 flex-1 text-lg">
                Obenhauptstrasse 12<br/>
                22335 Hamburg<br/>
                Germany.
              </p>
              <div className="flex items-center text-slate-600 mt-8 pt-6 border-t border-slate-100">
                 <div className="w-10 h-10 rounded-full bg-cyan-50 flex items-center justify-center mr-4 shrink-0">
                   <Mail className="w-5 h-5 text-cyan-600" />
                 </div>
                 <a href="mailto:contact@amphray.com" className="hover:text-blue-600 font-bold transition-colors text-lg truncate">contact@amphray.com</a>
              </div>
            </div>

            {/* Bankers */}
            <div 
              className={`bg-white rounded-3xl p-10 shadow-xl hover:shadow-2xl hover:-translate-y-2 border border-slate-100 transition-all duration-1000 group col-span-1 flex flex-col ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
              style={{ transitionDelay: '900ms' }}
            >
              <div className="w-16 h-16 rounded-2xl bg-purple-50 flex items-center justify-center mb-8 text-purple-500 group-hover:scale-110 group-hover:bg-purple-100 transition-all duration-500 shadow-inner">
                <Landmark className="w-8 h-8" />
              </div>
              <h3 className="font-display text-3xl font-bold mb-6 text-slate-900">Bankers</h3>
              
              <div className="space-y-8 flex-1">
                <div className="border-l-2 border-purple-200 pl-4">
                  <p className="font-bold text-slate-900 text-lg mb-1">State Bank of India</p>
                  <p className="text-slate-500 text-base leading-relaxed">Overseas Branch<br/>World Trade Centre, Cuffe Parade<br/>Mumbai - 400 001, India.</p>
                </div>
                
                <div className="border-l-2 border-purple-200 pl-4">
                  <p className="font-bold text-slate-900 text-lg mb-1">UniCredit Bank GmbH</p>
                  <p className="text-slate-500 text-base leading-relaxed">Arabellastrasse 12<br/>81925 Munich - Germany.</p>
                </div>
              </div>
            </div>

        </div>
      </div>
    </div>
  )
}
