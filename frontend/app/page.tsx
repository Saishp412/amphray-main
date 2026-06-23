'use client'

import { useState, useEffect } from 'react'
import { ArrowRight, Play, BookOpen, Quote, Sparkles, Award, Download, MapPin, Phone, Mail, ChevronRight, ShieldCheck, Globe2, CheckCircle2, Star, FileText } from 'lucide-react'
import { Navbar } from '@/components/Navbar'
import Link from 'next/link'
import RollingNumber from '@/components/RollingNumber'

export default function HomePage() {
  const [scrollY, setScrollY] = useState(0)
  const [currentHeroImage, setCurrentHeroImage] = useState(0)
  const [randomAnimations, setRandomAnimations] = useState<string[]>(['opacity-0', 'opacity-0', 'opacity-0', 'opacity-0'])

  const heroImages = [
    "https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=2000&auto=format&fit=crop", // Chemistry pipette
    "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?q=80&w=2000&auto=format&fit=crop", // Glowing chemistry beaker
    "https://images.unsplash.com/photo-1579154204601-01588f351e67?q=80&w=2000&auto=format&fit=crop", // Medical/Pharma test tubes
    "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=2000&auto=format&fit=crop"  // Medicine pills
  ]

  useEffect(() => {
    // Generate beautiful randomized entrance animations on mount
    const anims = [
      "animate-in fade-in slide-in-from-bottom-12 duration-1000 ease-out",
      "animate-in fade-in slide-in-from-left-12 duration-1000 ease-out",
      "animate-in fade-in slide-in-from-right-12 duration-1000 ease-out",
      "animate-in fade-in zoom-in-95 duration-1000 ease-out"
    ]
    setRandomAnimations([
      anims[Math.floor(Math.random() * anims.length)],
      anims[Math.floor(Math.random() * anims.length)],
      anims[Math.floor(Math.random() * anims.length)],
      anims[Math.floor(Math.random() * anims.length)]
    ])

    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll, { passive: true })
    
    const sliderTimer = setInterval(() => {
      setCurrentHeroImage((prev) => (prev + 1) % heroImages.length)
    }, 5000)
    
    return () => {
      window.removeEventListener('scroll', handleScroll)
      clearInterval(sliderTimer)
    }
  }, [])

  const products = [
    {
      title: "Iodine & Compounds",
      subtitle: "High-quality iodine derivatives for pharmaceutical applications.",
      date: "VOL. 1",
      href: "/products/iodine",
      img: "https://images.pexels.com/photos/3825529/pexels-photo-3825529.jpeg?auto=compress&cs=tinysrgb&w=1600"
    },
    {
      title: "Piperazine Salts",
      subtitle: "Premium piperazine compounds for various pharmaceutical uses.",
      date: "VOL. 2",
      href: "/products/piperazine",
      img: "https://images.pexels.com/photos/4033148/pexels-photo-4033148.jpeg?auto=compress&cs=tinysrgb&w=1600"
    },
    {
      title: "Citrates",
      subtitle: "Pharmaceutical-grade citrate compounds and buffering agents.",
      date: "VOL. 3",
      href: "/products/citrates",
      img: "https://envisionroc.com/wp-content/uploads/sea-salt-MZ9X9NZ-1-2.jpg"
    },
    {
      title: "Psyllium Husk",
      subtitle: "Natural psyllium husk for medicinal and digestive applications.",
      date: "VOL. 4",
      href: "/products/psyllium-husk",
      img: "https://images.pexels.com/photos/4198980/pexels-photo-4198980.jpeg?auto=compress&cs=tinysrgb&w=1600"
    },
    {
      title: "Phthalylsulphathiazole",
      subtitle: "Specialized pharmaceutical intermediate and API.",
      date: "VOL. 5",
      href: "/products/phthalylsulphathiazole",
      img: "https://images.pexels.com/photos/3735185/pexels-photo-3735185.jpeg?auto=compress&cs=tinysrgb&w=1600"
    },
    {
      title: "Chlorhexidine",
      subtitle: "20% solution for highly effective antiseptic applications.",
      date: "VOL. 6",
      href: "/products/chlorhexidine",
      img: "https://images.pexels.com/photos/2280571/pexels-photo-2280571.jpeg?auto=compress&cs=tinysrgb&w=1600"
    }
  ]

  const certifications = [
    'REACH Registered', 'GMP', 'FAMI-QS', 'FSSC 22000', 'ISO 22000:2018', 'Ecovadis-TFS'
  ]

  const downloads = [
    { name: 'Stock List', description: 'Current product availability and pricing', href: 'https://www.amphray.com/uploads/stock/Amphray_Stock%20List%20Website%202024.pdf.pdf' },
    { name: 'Product List', description: 'Complete catalog of pharmaceutical products', href: 'https://www.amphray.com/uploads/stock/Amphray_Product%20List%202020.pdf.pdf' },
    { name: 'Brochure', description: 'Company overview and capabilities', href: 'https://www.amphray.com/uploads/stock/Amphray_Amphray%20Brochure%20-2023.pdf.pdf' }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F4F7FA] to-[#E8EEF5] text-[#0F172A] font-body selection:bg-primary selection:text-white relative">
      
      {/* Global Grain/Noise Overlay */}
      <div 
        className="fixed inset-0 opacity-[0.03] pointer-events-none z-50 mix-blend-multiply"
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}
      />

      <Navbar />

      {/* Editorial Hero */}
      <section className={`relative pt-40 lg:pt-48 pb-12 px-8 md:px-16 xl:px-24 max-w-[1800px] mx-auto overflow-hidden border-b border-black/5 ${randomAnimations[0]}`}>
        
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-bl from-primary/10 via-blue-500/5 to-transparent rounded-full blur-[120px] pointer-events-none -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-[#14B8A6]/10 to-transparent rounded-full blur-[100px] pointer-events-none translate-y-1/3 -translate-x-1/3" />

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 lg:items-stretch relative z-10">
          
          <div className="w-full lg:w-6/12 relative">
            <div className="mb-10 flex items-center space-x-6">
              <span className="text-xs font-bold tracking-[0.3em] uppercase text-primary border-b border-primary/30 pb-1 flex items-center">
                <Sparkles className="w-3 h-3 mr-2" /> Est. 1966
              </span>
              <span className="text-xs font-bold tracking-[0.3em] uppercase text-slate-500 border-b border-slate-300 pb-1">Mumbai, India</span>
            </div>
            
            <h1 className="font-display text-5xl md:text-7xl lg:text-[5.5rem] leading-[0.95] font-black tracking-tighter text-[#0F172A] mb-8 relative">
              Four Decades <br/>
              <span className="relative inline-block">
                <span className="text-primary italic font-light relative z-10">of Trust &</span>
                <svg className="absolute w-full h-4 -bottom-1 left-0 text-[#14B8A6]/30 z-0" viewBox="0 0 100 20" preserveAspectRatio="none">
                  <path d="M0,10 Q50,20 100,10" fill="currentColor" />
                </svg>
              </span> <br/>
              Excellence.
            </h1>
            
            <div className="text-lg text-slate-600 font-medium max-w-xl mb-8 leading-relaxed border-l-2 border-primary/20 pl-6">
              <p className="mb-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-gradient-to-r from-blue-700 to-blue-500 text-white font-black tracking-wide rounded-lg shadow-lg shadow-blue-500/30 mr-1.5 text-base border border-blue-400/50">
                  <ShieldCheck className="w-4 h-4 text-blue-100" /> G. Amphray Laboratories
                </span> 
                is one of India's oldest pharmaceutical manufacturer-exporters of superior quality GMP-compliant bulk drugs and drug intermediates, catering to a wide spectrum of pharmaceutical and allied industries.
              </p>
              <p className="text-sm text-slate-500">
                Established in 1966 by Mr. Ramu S. Deora, driven by a vision to improve the quality of life, we have grown into one of India’s most respected pharmaceutical manufacturers with a marked global reach.
              </p>
            </div>

            {/* Bullet Points moved to Left Column for responsiveness */}
            <div className="grid sm:grid-cols-2 gap-4 mb-10 max-w-xl">
              {[
                "GMP-compliant bulk drugs and intermediates.",
                "India's largest producer of Iodine Derivatives.",
                "Strategic contract manufacturer and partner.",
                "High-quality producer of formulations."
              ].map((item, i) => (
                <div key={i} className="flex items-start space-x-3 bg-white/50 backdrop-blur-sm border border-slate-200/60 p-3 rounded-lg">
                  <div className="mt-1 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                  <span className="text-[11px] font-bold text-slate-700 uppercase tracking-wider leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
            
            <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6">
              <button className="w-full sm:w-auto flex items-center justify-center space-x-3 bg-[#0F172A] text-white px-10 h-16 rounded-none font-bold hover:bg-primary transition-all duration-500 group relative overflow-hidden">
                <span className="relative z-10 uppercase tracking-widest text-sm">Explore Products</span>
                <BookOpen className="w-4 h-4 relative z-10 group-hover:rotate-12 transition-transform" />
                <div className="absolute inset-0 bg-primary translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500 ease-out" />
              </button>
              <button className="w-full sm:w-auto flex items-center justify-center space-x-3 px-8 h-16 rounded-none border border-black/20 hover:border-black transition-colors group">
                <span className="uppercase tracking-widest text-sm font-bold text-slate-700">Contact Us</span>
                <ArrowRight className="w-4 h-4 group-hover:text-primary transition-colors" />
              </button>
            </div>
          </div>

          <div className="w-full lg:w-6/12 relative group/frame flex flex-col">
            <div className="relative p-6 md:p-12 flex-1 flex flex-col">
              <div className="absolute inset-0 border border-slate-300 rounded-sm translate-x-4 translate-y-4 pointer-events-none transition-transform duration-[1500ms] ease-out group-hover/frame:translate-x-6 group-hover/frame:translate-y-6" />
              <div className="absolute inset-0 border border-primary/20 rounded-sm -translate-x-4 -translate-y-4 pointer-events-none transition-transform duration-[1500ms] ease-out group-hover/frame:-translate-x-6 group-hover/frame:-translate-y-6" />
              
              <div className="flex-1 overflow-hidden rounded-sm relative bg-[#0F172A] shadow-2xl group/slider min-h-[500px] w-full">
                {heroImages.map((img, idx) => (
                  <img 
                    key={idx}
                    src={img} 
                    alt={`Corporate Facility ${idx + 1}`} 
                    className={`absolute inset-0 w-full h-[120%] object-cover brightness-[0.6] saturate-[0.5] sepia-[0.3] group-hover/slider:brightness-[1.05] group-hover/slider:saturate-110 group-hover/slider:sepia-0 transition-all duration-[1500ms] ease-[cubic-bezier(0.25,1,0.5,1)] ${idx === currentHeroImage ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
                    style={{ transform: `translateY(-${scrollY * 0.15}px) scale(${idx === currentHeroImage ? 1 : 1.05})` }}
                  />
                ))}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/80 via-[#0F172A]/20 to-transparent opacity-60 z-20 pointer-events-none transition-opacity duration-1000 group-hover/slider:opacity-30" />
                
                {/* Image Navigation Dots */}
                <div className="absolute bottom-6 right-8 flex space-x-2 z-30">
                  {heroImages.map((_, idx) => (
                    <button 
                      key={idx}
                      onClick={() => setCurrentHeroImage(idx)}
                      className={`w-2 h-2 rounded-full transition-all duration-500 ${idx === currentHeroImage ? 'bg-primary w-6' : 'bg-white/50 hover:bg-white'}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Featured Stories (The Index) - Centered Animated Grid */}
      <section className={`pt-8 pb-16 px-8 md:px-16 xl:px-24 max-w-[1800px] mx-auto relative border-b border-black/5 ${randomAnimations[1]}`}>
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b-2 border-[#0F172A] pb-8">
          <div className="w-full text-center md:text-left">
            <span className="text-sm font-bold tracking-[0.2em] uppercase text-primary mb-4 block">Product Catalog</span>
            <h2 className="font-display text-4xl md:text-5xl font-black text-[#0F172A] uppercase tracking-tighter">The Portfolio <span className="text-primary italic font-light normal-case">Index.</span></h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:auto-rows-[220px] mt-8">
          {products.map((product, i) => {
            const bentoClasses = [
              "md:col-span-2 md:row-span-2", // Large square
              "md:col-span-2 md:row-span-1", // Wide top
              "md:col-span-1 md:row-span-1", // Small square
              "md:col-span-1 md:row-span-1", // Small square
              "md:col-span-2 md:row-span-1", // Wide bottom left
              "md:col-span-2 md:row-span-1"  // Wide bottom right
            ]
            return (
              <Link 
                href={product.href} 
                key={i} 
                className={`group relative overflow-hidden rounded-xl bg-[#0F172A] block cursor-pointer shadow-xl min-h-[220px] ${bentoClasses[i]}`}
              >
                {/* The Background Image (Cinematic Zoom) */}
                <img 
                  src={product.img} 
                  alt={product.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-[1.05] transition-all duration-[2s] ease-[cubic-bezier(0.25,1,0.5,1)] transform-gpu will-change-transform"
                />
                
                {/* Dynamic Gradients */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/40 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-700" />
                <div className="absolute inset-0 bg-cyan-500/10 opacity-0 group-hover:opacity-100 mix-blend-overlay transition-opacity duration-1000" />
                
                {/* Interactive Badge */}
                <div className="absolute top-6 right-6 px-3 py-1.5 rounded-full border border-white/20 bg-black/30 backdrop-blur-md text-white font-bold tracking-widest text-[9px] uppercase z-20 group-hover:bg-white group-hover:text-black group-hover:border-white transition-all duration-500 shadow-lg">
                   {product.date}
                </div>

                {/* Content Container (Fluid Glide Up) */}
                <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 flex flex-col justify-end transform-gpu translate-y-24 group-hover:translate-y-0 transition-transform duration-[800ms] ease-[cubic-bezier(0.25,1,0.5,1)] z-30 will-change-transform">
                   
                   {/* Title */}
                   <h3 className="text-white font-display text-2xl md:text-3xl font-bold tracking-tight drop-shadow-xl mb-3 transform-gpu group-hover:-translate-y-1 transition-transform duration-[800ms] ease-[cubic-bezier(0.25,1,0.5,1)] will-change-transform">{product.title}</h3>
                   
                   {/* Description & Button */}
                   <div className="opacity-0 group-hover:opacity-100 transition-all duration-700 delay-[100ms] transform-gpu translate-y-4 group-hover:translate-y-0 will-change-transform">
                     <p className="text-white/80 font-medium text-sm leading-relaxed mb-6 line-clamp-2 pr-4">{product.subtitle}</p>
                     
                     {/* Premium Pill Button */}
                     <div className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-md text-xs font-bold uppercase tracking-widest text-white transition-all group-hover:shadow-[0_0_20px_rgba(255,255,255,0.15)] overflow-hidden group/btn">
                       <span className="relative z-10 flex items-center">
                         Explore <ArrowRight className="w-3.5 h-3.5 ml-2 transform group-hover/btn:translate-x-1 transition-transform" />
                       </span>
                     </div>
                   </div>
                </div>

                {/* Subtle Inner Glow Frame */}
                <div className="absolute inset-0 border-2 border-white/0 group-hover:border-white/10 rounded-xl transition-colors duration-700 pointer-events-none z-40" />
              </Link>
            )
          })}
        </div>
      </section>

      {/* Certifications Showcase - Split Layout */}
      <section className={`py-16 px-8 md:px-16 xl:px-24 max-w-[1800px] mx-auto border-b border-black/5 relative ${randomAnimations[2]}`}>
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-start">
          
          {/* Left Column: Sticky Context/Title */}
          <div className="lg:w-1/3 lg:sticky lg:top-32">
            <span className="text-xs font-bold tracking-[0.3em] uppercase text-primary border-b border-primary/30 pb-1 mb-6 inline-block">Quality Assurance</span>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-black text-[#0F172A] mb-6 leading-tight">Internationally<br/>Recognized.</h2>
            <p className="text-slate-500 font-medium leading-relaxed text-lg mb-8">
              For over four decades, G. Amphray Laboratories has maintained the most rigorous, globally certified manufacturing standards. Our commitment to pristine quality control ensures absolute safety and efficacy across all pharmaceutical and chemical lines.
            </p>
            <div className="hidden lg:block w-24 h-1 bg-gradient-to-r from-primary to-cyan-400 rounded-full" />
          </div>

          {/* Right Column: 2-Column Staggered Masonry Grid */}
          <div className="lg:w-2/3 flex flex-col md:flex-row justify-end gap-6 md:gap-8 w-full">
            
            {/* Array of data */}
            {(() => {
              const certs = [
                { name: 'REACH Registered', icon: Globe2, desc: 'Fully compliant with EU chemical regulations for safety and environmental protection.' },
                { name: 'GMP Certified', icon: ShieldCheck, desc: 'Adhering to Good Manufacturing Practices for the highest pharmaceutical standards.' },
                { name: 'FAMI-QS', icon: FileText, desc: 'Specialized quality and safety system for specialty feed ingredients and mixtures.' },
                { name: 'FSSC 22000', icon: CheckCircle2, desc: 'Globally recognized food safety management system certification.' },
                { name: 'ISO 22000:2018', icon: Award, desc: 'Strict international standardization for food safety management and quality.' },
                { name: 'EcoVadis-TFS', icon: Star, desc: 'Gold verified for global sustainability and an ethical, transparent supply chain.' }
              ];

              const renderCard = (cert: any, i: number) => {
                const Icon = cert.icon;
                return (
                  <div key={i} className="group relative bg-white border border-slate-200/80 p-8 rounded-3xl hover:border-primary/50 hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] transition-all duration-700 overflow-hidden text-left cursor-default w-full">
                    <div className="absolute -right-8 -top-8 w-40 h-40 bg-slate-50 rounded-full group-hover:bg-blue-50/50 transition-colors duration-700" />
                    
                    <div className="relative z-10 flex flex-col h-full">
                      <div className="w-16 h-16 bg-slate-100 group-hover:bg-primary/10 rounded-2xl flex items-center justify-center mb-8 transition-colors duration-700 shadow-sm">
                        <Icon className="w-8 h-8 text-slate-600 group-hover:text-primary transition-colors duration-700" />
                      </div>
                      <h3 className="text-2xl font-bold text-[#0F172A] mb-4 tracking-tight">{cert.name}</h3>
                      <p className="text-slate-500 leading-relaxed font-medium">{cert.desc}</p>
                    </div>
                    
                    <div className="absolute bottom-0 left-0 w-full h-1.5 bg-gradient-to-r from-primary to-cyan-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left" />
                  </div>
                )
              };

              return (
                <>
                  {/* Column 1 - Pushed Down */}
                  <div className="flex flex-col gap-6 md:gap-8 w-full md:w-1/2 md:mt-16">
                    {renderCard(certs[0], 0)}
                    {renderCard(certs[1], 1)}
                    {renderCard(certs[2], 2)}
                  </div>

                  {/* Column 2 - Normal Height */}
                  <div className="flex flex-col gap-6 md:gap-8 w-full md:w-1/2">
                    {renderCard(certs[3], 3)}
                    {renderCard(certs[4], 4)}
                    {renderCard(certs[5], 5)}
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      </section>

      {/* Downloads Section */}
      <section className={`pt-16 pb-24 border-b border-black/5 relative z-10 ${randomAnimations[3]}`}>
        <div className="px-8 md:px-16 xl:px-24 max-w-[1800px] mx-auto">
          <div className="flex flex-col lg:flex-row gap-16 items-start">
            <div className="lg:w-1/3">
              <span className="text-xs font-bold tracking-[0.3em] uppercase text-primary mb-4 block">Resources</span>
              <h2 className="font-display text-4xl md:text-5xl font-black text-[#0F172A] mb-6">Digital <br/><span className="text-primary italic font-light">Library.</span></h2>
              <p className="text-slate-500 font-medium leading-relaxed">Access our latest product catalogs, complete stock availability, and comprehensive corporate brochures directly.</p>
            </div>
            <div className="lg:w-2/3 grid md:grid-cols-3 gap-8">
              {downloads.map((dl, i) => (
                <div key={i} className="group border border-slate-200/60 p-8 hover:border-primary transition-colors flex flex-col items-start bg-white/40 backdrop-blur-sm shadow-sm rounded-xl">
                  <div className="w-12 h-12 rounded-full bg-white border border-slate-200 flex items-center justify-center mb-6 group-hover:bg-[#0F172A] group-hover:border-[#0F172A] transition-all">
                    <Download className="w-5 h-5 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#0F172A] mb-3">{dl.name}</h3>
                  <p className="text-sm text-slate-500 mb-8 flex-1">{dl.description}</p>
                  <a href={dl.href} target="_blank" rel="noopener noreferrer" className="text-xs font-bold uppercase tracking-widest text-[#0F172A] border-b border-[#0F172A] pb-1 hover:text-primary hover:border-primary transition-colors flex items-center">
                    Download PDF <ArrowRight className="w-3 h-3 ml-2" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
