'use client'

import { useState, useEffect } from 'react'
import { Navbar } from '@/components/Navbar'
import { Newspaper, ShieldCheck, Award, Leaf, FileCheck, CheckCircle2 } from 'lucide-react'

export default function NewsPage() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  const newsItems = [
    {
      title: "REACH",
      description: "Amphray is Registered as per REACH for 4 Products.",
      extra: "To receive information on individual product registration codes please send us an email at contact@amphray.com.",
      icon: FileCheck,
      color: "from-cyan-500 to-blue-500",
      textColor: "text-cyan-500",
      bgColor: "bg-cyan-500/10"
    },
    {
      title: "ISO & FOOD SAFETY",
      description: "Amphray is certified as per ISO 22000:2018 & FSSC 22000.",
      extra: "",
      icon: ShieldCheck,
      color: "from-blue-500 to-indigo-500",
      textColor: "text-blue-500",
      bgColor: "bg-blue-500/10"
    },
    {
      title: "FAMI QS",
      description: "FAMI-QS is the Quality and Safety System for Specialty Feed Ingredients & their Mixtures. Amphray is FAMI QS Certified from TUV Nord.",
      extra: "To receive copy of the certificate please send an email to contact@amphray.com.",
      icon: Award,
      color: "from-amber-500 to-orange-500",
      textColor: "text-amber-500",
      bgColor: "bg-amber-500/10"
    },
    {
      title: "Together For Sustainability - Ecovadis",
      description: "(Sustainable Supply Management) Amphray is now certified as per Ecovadis - Together For Sustainability.",
      extra: "To receive more information please send an email to contact@amphray.com.",
      icon: Leaf,
      color: "from-emerald-500 to-green-500",
      textColor: "text-emerald-500",
      bgColor: "bg-emerald-500/10"
    }
  ]

  return (
    <div className="min-h-screen bg-slate-50 selection:bg-primary selection:text-white pb-32">
      <Navbar />

      {/* Cinematic Massive Hero (High Contrast Dark Edition) */}
      <section className="relative min-h-[85vh] flex items-center pt-56 pb-12 overflow-hidden border-b border-white/5 bg-[#0F172A]">
        <div className="absolute inset-0 z-0">
          <div 
            className="w-full h-[120%] object-cover opacity-30 mix-blend-luminosity transform scale-105"
            style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=2000&auto=format&fit=crop')",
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
                <Newspaper className="w-4 h-4" /> Announcements
              </div>
              <h1 className={`font-display text-7xl md:text-8xl lg:text-[9rem] leading-[0.9] font-black text-white mb-8 tracking-tighter transition-all duration-1000 delay-150 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                News <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Room.</span>
              </h1>
              <p className={`text-2xl md:text-3xl text-slate-300 font-light leading-relaxed max-w-xl transition-all duration-1000 delay-300 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                Read and download news, features, details of forthcoming events, and press releases regarding <strong className="text-white font-semibold">Amphray</strong>.
              </p>
            </div>

            {/* Right Side - Key Certifications List */}
            <div className={`hidden lg:block lg:w-5/12 relative transition-all duration-[1500ms] delay-500 ${mounted ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}>
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-transparent pointer-events-none" />
                
                <h3 className="text-cyan-400 font-bold tracking-widest uppercase text-xs mb-8 flex items-center">
                  <CheckCircle2 className="w-4 h-4 mr-2" /> Global Certifications
                </h3>

                <div className="space-y-5 relative z-10">
                  {newsItems.map((item, idx) => (
                    <div key={idx} className="flex items-center group cursor-default">
                      <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mr-4 group-hover:bg-cyan-500/20 group-hover:border-cyan-500/30 transition-colors">
                        <span className="text-cyan-400 text-xs font-bold">{idx + 1}</span>
                      </div>
                      <span className="text-slate-300 font-medium group-hover:text-white transition-colors text-lg">
                        {item.title}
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
            <Newspaper className="w-4 h-4" />
            Print Page
          </button>
        </div>

        {/* Certifications Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
          {newsItems.map((item, idx) => (
            <div 
              key={idx} 
              className={`bg-white rounded-3xl p-10 shadow-xl border border-slate-100 transition-all duration-1000 hover:shadow-2xl hover:-translate-y-2 group ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
              style={{ transitionDelay: `${500 + idx * 150}ms` }}
            >
              <div className="flex flex-col h-full">
                <div className="flex items-center gap-6 mb-8">
                  <div className={`w-20 h-20 rounded-2xl ${item.bgColor} flex items-center justify-center shrink-0 shadow-inner group-hover:scale-110 transition-transform duration-500`}>
                    <item.icon className={`w-10 h-10 ${item.textColor}`} />
                  </div>
                  <h2 className="font-display text-3xl font-bold text-slate-900 tracking-tight leading-tight">
                    {item.title}
                  </h2>
                </div>
                
                <p className="text-xl text-slate-600 leading-relaxed font-medium mb-6 flex-grow">
                  {item.description}
                </p>
                
                {item.extra && (
                  <div className="pt-6 border-t border-slate-100 mt-auto">
                    <p className="text-base text-slate-500 leading-relaxed">
                      {item.extra.split('contact@amphray.com').map((part, i, arr) => (
                        <span key={i}>
                          {part}
                          {i < arr.length - 1 && (
                            <a href="mailto:contact@amphray.com" className={`${item.textColor} hover:underline font-bold transition-all`}>
                              contact@amphray.com
                            </a>
                          )}
                        </span>
                      ))}
                    </p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
