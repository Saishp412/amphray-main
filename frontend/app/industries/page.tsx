'use client'

import { Navbar } from '@/components/Navbar'
import { Activity, Zap, Shield, Pill, Beaker, Settings, Crosshair, Flame, Sparkles, TestTube, Droplet, Hexagon, Utensils, Box, Factory, Microscope, Star, Globe, Printer, CheckCircle2 } from 'lucide-react'
import { useState, useEffect } from 'react'

export default function IndustriesPage() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  const industries = [
    { name: 'Animal Health/ Veterinary', icon: Activity, color: 'from-blue-500 to-cyan-400', image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=800' },
    { name: 'Nuclear', icon: Zap, color: 'from-yellow-500 to-amber-400', image: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?q=80&w=800' },
    { name: 'Anti Radiation', icon: Shield, color: 'from-emerald-500 to-teal-400', image: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?q=80&w=800' },
    { name: 'Nutritional Supplements', icon: Pill, color: 'from-orange-500 to-red-400', image: 'https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?q=80&w=800' },
    { name: 'Chemicals & Intermediates', icon: Beaker, color: 'from-purple-500 to-pink-400', image: 'https://images.unsplash.com/photo-1518152006812-edab29b069ac?q=80&w=800' },
    { name: 'Nylon Industry', icon: Settings, color: 'from-slate-500 to-gray-400', image: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?q=80&w=800' },
    { name: 'Contrast Media', icon: Crosshair, color: 'from-indigo-500 to-blue-400', image: 'https://images.unsplash.com/photo-1564325724739-bae0bd08762c?q=80&w=800' },
    { name: 'Oil & Natural Gas', icon: Flame, color: 'from-orange-600 to-amber-500', image: 'https://images.unsplash.com/photo-1574068468668-a05a11f871da?q=80&w=800' },
    { name: 'Cosmetics', icon: Sparkles, color: 'from-pink-500 to-rose-400', image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?q=80&w=800' },
    { name: 'Pharmaceuticals Raw Materials', icon: TestTube, color: 'from-cyan-500 to-blue-500', image: 'https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?q=80&w=800' },
    { name: 'Disinfectants', icon: Droplet, color: 'from-teal-500 to-emerald-400', image: 'https://images.unsplash.com/photo-1563213126-a4273aed2016?q=80&w=800' },
    { name: 'Plastics', icon: Hexagon, color: 'from-fuchsia-500 to-purple-500', image: 'https://images.unsplash.com/photo-1588011930968-eadac80e6a5a?q=80&w=800' },
    { name: 'Food Additives', icon: Utensils, color: 'from-lime-500 to-green-500', image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=800' },
    { name: 'Raw Materials for Synthesis', icon: Box, color: 'from-violet-500 to-indigo-500', image: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?q=80&w=800' },
    { name: 'Feed Additives', icon: Factory, color: 'from-amber-500 to-yellow-500', image: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?q=80&w=800' },
    { name: 'Reagent/ Laboratory Chemicals', icon: Microscope, color: 'from-blue-600 to-indigo-600', image: 'https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?q=80&w=800' },
    { name: 'Iodized Salt', icon: Star, color: 'from-sky-400 to-blue-400', image: 'https://images.unsplash.com/photo-1518152006812-edab29b069ac?q=80&w=800' },
    { name: 'Rubber Industry', icon: Globe, color: 'from-slate-600 to-slate-800', image: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?q=80&w=800' },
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
              backgroundImage: "url('https://images.unsplash.com/photo-1588011930968-eadac80e6a5a?w=2000&auto=format&fit=crop')",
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
                <Globe className="w-4 h-4" /> Global Reach
              </div>
              <h1 className={`font-display text-7xl md:text-8xl lg:text-[9rem] leading-[0.9] font-black text-white mb-8 tracking-tighter transition-all duration-1000 delay-150 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                Industries <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Served.</span>
              </h1>
              <p className={`text-2xl md:text-3xl text-slate-300 font-light leading-relaxed max-w-xl transition-all duration-1000 delay-300 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                In over 85 countries across the globe, Amphray is the <strong className="text-white font-semibold">'Partner of Choice'</strong> to a host of satisfied customers spanning a wide spectrum of industries.
              </p>
            </div>

            {/* Right Side - Key Markets List */}
            <div className={`hidden lg:block lg:w-5/12 relative transition-all duration-[1500ms] delay-500 ${mounted ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}>
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-transparent pointer-events-none" />
                
                <h3 className="text-cyan-400 font-bold tracking-widest uppercase text-xs mb-8 flex items-center">
                  <Activity className="w-4 h-4 mr-2" /> Top Markets
                </h3>

                <div className="space-y-5 relative z-10">
                  {[
                    "Pharmaceuticals Raw Materials",
                    "Chemicals & Intermediates",
                    "Nutritional Supplements",
                    "Animal Health & Veterinary",
                    "Cosmetics & Personal Care"
                  ].map((market, idx) => (
                    <div key={idx} className="flex items-center group cursor-default">
                      <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mr-4 group-hover:bg-cyan-500/20 group-hover:border-cyan-500/30 transition-colors">
                        <span className="text-cyan-400 text-xs font-bold">{idx + 1}</span>
                      </div>
                      <span className="text-slate-300 font-medium group-hover:text-white transition-colors text-lg">
                        {market}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Action Bar */}
      <div className="w-full flex justify-end px-8 md:px-16 lg:px-20 mt-8 relative z-30 mb-12 max-w-[1400px] mx-auto">
        <button 
          onClick={() => window.print()}
          className="print:hidden inline-flex items-center gap-2 px-6 py-3 bg-white hover:bg-slate-50 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:-translate-y-1 rounded-full text-sm font-bold text-[#0F172A] hover:text-primary transition-all border border-slate-200"
         >
           <Printer className="w-4 h-4" /> Print Overview
        </button>
      </div>

      {/* Unique Hex/Bento Grid Display */}
      <section className="container max-w-[1400px] mx-auto px-8 md:px-16 lg:px-20 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-8 auto-rows-[220px]">
          {industries.map((ind, i) => {
            const Icon = ind.icon;
            
            // "Bento Box" mosaic logic
            const isLarge = i === 0 || i === 9; 
            const isWide = i === 4 || i === 12 || i === 17; 
            const isTall = i === 2 || i === 7; 

            return (
              <div 
                key={ind.name}
                className={`
                  group relative overflow-hidden rounded-[2rem] cursor-default transition-all duration-700
                  hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20 border border-slate-200
                  bg-white animate-in fade-in slide-in-from-bottom-12
                  ${isLarge ? 'md:col-span-2 md:row-span-2' : ''}
                  ${isWide ? 'md:col-span-2' : ''}
                  ${isTall ? 'md:row-span-2' : ''}
                `}
                style={{
                  animationDelay: `${(i % 10) * 50}ms`,
                  animationFillMode: 'both'
                }}
              >
                {/* Background Image that slowly scales up on hover */}
                <div 
                  className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-[2000ms] ease-out group-hover:scale-110 opacity-90 group-hover:opacity-100"
                  style={{ backgroundImage: `url('${ind.image}')` }}
                />

                {/* Rich Gradient Overlay for Text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/90 via-[#0F172A]/40 to-transparent group-hover:from-[#0F172A] transition-colors duration-700" />
                
                {/* Vibrant Hover Glow */}
                <div className={`absolute inset-0 bg-gradient-to-br ${ind.color} opacity-10 group-hover:opacity-30 mix-blend-color-dodge transition-opacity duration-700`} />

                <div className="relative h-full p-6 md:p-8 flex flex-col justify-end">
                  <div className={`
                    absolute top-6 right-6 
                    w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center
                    group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-700 shadow-lg border border-white/20
                  `}>
                    <Icon className="w-6 h-6 text-white group-hover:text-cyan-400 transition-colors duration-500" />
                  </div>
                  
                  <h3 className={`
                    font-display font-black text-white leading-tight drop-shadow-lg
                    ${isLarge ? 'text-3xl md:text-4xl' : 'text-xl md:text-2xl'}
                    group-hover:text-cyan-400 transition-colors duration-500
                  `}>
                    {ind.name}
                  </h3>
                  
                  {/* Subtle decorative line that reveals on hover */}
                  <div className="w-0 h-1.5 bg-gradient-to-r from-cyan-400 to-blue-500 mt-4 group-hover:w-1/2 transition-all duration-700 ease-out rounded-full opacity-80" />
                </div>
              </div>
            )
          })}
        </div>
      </section>

    </div>
  )
}
