'use client'

import { useState, useEffect } from 'react'
import { Navbar } from '@/components/Navbar'
import { Briefcase, Mail, ArrowRight, Users, Rocket, Award, Star, TrendingUp, Printer } from 'lucide-react'

export default function CareersPage() {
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
              backgroundImage: "url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=2000&auto=format&fit=crop')",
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
                <Users className="w-4 h-4" /> Join Our Team
              </div>
              <h1 className={`font-display text-7xl md:text-8xl lg:text-[9rem] leading-[0.9] font-black text-white mb-8 tracking-tighter transition-all duration-1000 delay-150 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                Careers <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">at Amphray.</span>
              </h1>
              <p className={`text-2xl md:text-3xl text-slate-300 font-light leading-relaxed max-w-xl transition-all duration-1000 delay-300 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                Nurturing a highly motivating and open work environment with emphasis on <strong className="text-white font-semibold">innovation and creativity</strong>.
              </p>
            </div>

            {/* Right Side - Key Focus Areas List */}
            <div className={`hidden lg:block lg:w-5/12 relative transition-all duration-[1500ms] delay-500 ${mounted ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}>
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-transparent pointer-events-none" />
                
                <h3 className="text-cyan-400 font-bold tracking-widest uppercase text-xs mb-8 flex items-center">
                  <Star className="w-4 h-4 mr-2" /> Why Join Us?
                </h3>

                <div className="space-y-5 relative z-10">
                  {[
                    "Motivating Work Environment",
                    "Focus on Innovation",
                    "Dynamic Industry Scenario",
                    "Well-Balanced Compensation",
                    "Performance-Linked Rewards"
                  ].map((perk, idx) => (
                    <div key={idx} className="flex items-center group cursor-default">
                      <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mr-4 group-hover:bg-cyan-500/20 group-hover:border-cyan-500/30 transition-colors">
                        <span className="text-cyan-400 text-xs font-bold">{idx + 1}</span>
                      </div>
                      <span className="text-slate-300 font-medium group-hover:text-white transition-colors text-lg">
                        {perk}
                      </span>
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

        {/* Culture & Hiring Card */}
        <div 
          className={`bg-white rounded-3xl p-10 lg:p-16 shadow-2xl border border-slate-100 transition-all duration-1000 group relative overflow-hidden ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
          style={{ transitionDelay: '500ms' }}
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-blue-50 to-transparent opacity-50 rounded-bl-full pointer-events-none" />
          
          <div className="flex flex-col md:flex-row items-center gap-12 relative z-10">
            <div className="w-full md:w-1/3 flex justify-center">
               <div className="w-40 h-40 rounded-[3rem] bg-indigo-50 border border-indigo-100 flex items-center justify-center shadow-inner group-hover:scale-105 transition-transform duration-700">
                 <Briefcase className="w-20 h-20 text-indigo-500" />
               </div>
            </div>
            
            <div className="w-full md:w-2/3">
              <h2 className="font-display text-4xl font-bold text-slate-900 mb-6 tracking-tight">Our Work Culture</h2>
              <p className="text-2xl text-slate-600 leading-relaxed font-medium mb-8">
                G. Amphray Laboratories nurtures a highly motivating and open work environment with an emphasis on innovation and creativity, coupled with a deep commitment to excel in the dynamic industry scenario.
              </p>
              <div className="flex items-center gap-4 text-lg text-slate-500 font-medium">
                <Award className="w-6 h-6 text-amber-500" />
                <span>The workforce can look forward to well-balanced compensation packages coupled with performance-linked rewards and exciting growth opportunities.</span>
              </div>
            </div>
          </div>

          <div className="mt-16 pt-12 border-t border-slate-100 flex flex-col items-center">
            <h2 className="font-display text-3xl font-bold mb-8 text-slate-900">Explore Current Job Openings</h2>
            
            <a 
              href="mailto:hr@amphray.org" 
              className="group/btn relative overflow-hidden inline-flex flex-col items-center justify-center px-10 py-8 rounded-3xl bg-slate-50 border border-slate-200 shadow-lg hover:shadow-2xl hover:border-blue-300 hover:-translate-y-2 transition-all duration-300"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-cyan-50 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300" />
              <div className="relative z-10 flex items-center space-x-6">
                 <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center shadow-lg group-hover/btn:scale-110 transition-transform duration-500">
                   <Mail className="w-8 h-8" />
                 </div>
                 <div className="text-left">
                   <p className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-1">Send us your resume</p>
                   <p className="font-display text-3xl font-bold text-slate-900 flex items-center">
                     hr@amphray.org
                     <ArrowRight className="w-6 h-6 ml-3 opacity-0 group-hover/btn:opacity-100 group-hover/btn:translate-x-2 transition-all duration-300 text-blue-600" />
                   </p>
                 </div>
              </div>
            </a>
          </div>

        </div>

      </div>
    </div>
  )
}
