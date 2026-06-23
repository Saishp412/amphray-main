'use client'

import { useState } from 'react'
import { Navbar } from '@/components/Navbar'
import { CheckCircle2, Globe, Building2, PackageCheck, HeartHandshake, ShieldCheck, Trophy, Target, ArrowRight, Quote, Award, Star } from 'lucide-react'
import Image from 'next/image'

export default function OverviewPage() {
  const [activeTab, setActiveTab] = useState('About Amphray')

  const tabs = ['About Amphray', 'Philosophy', 'Recognition']

  const getHeroImage = () => {
    switch(activeTab) {
      case 'About Amphray': return "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop"; // Modern corporate building
      case 'Philosophy': return "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?q=80&w=2000&auto=format&fit=crop"; // Chemistry/Vision
      case 'Recognition': return "https://images.unsplash.com/photo-1523287562758-66c7fc58967f?q=80&w=2000&auto=format&fit=crop"; // Premium awards/success
      default: return "";
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-24 font-body">
      {/* Main Global Navbar */}
      <Navbar />

      {/* Cinematic Hero Section */}
      <section className="relative h-[500px] w-full overflow-hidden flex items-end pb-24 transition-all duration-700">
        <div 
          className="absolute inset-0 transition-all duration-1000 scale-105"
          style={{
            backgroundImage: `url('${getHeroImage()}')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
        
        <div className="container max-w-[1400px] mx-auto px-4 relative z-10 pb-8">
          <div className="grid lg:grid-cols-2 gap-12 items-end">
            <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
              <span className="text-cyan-400 font-bold tracking-[0.2em] uppercase text-sm mb-4 block">
                G. Amphray Laboratories
              </span>
              <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-black text-white leading-tight mb-0 tracking-tighter">
                {activeTab === 'About Amphray' && <>Company <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Overview.</span></>}
                {activeTab === 'Philosophy' && <>Our <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Philosophy.</span></>}
                {activeTab === 'Recognition' && <>Global <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Recognition.</span></>}
              </h1>
            </div>
            
            <div className="hidden lg:flex justify-end animate-in fade-in slide-in-from-bottom-8 duration-700 delay-150">
              <div className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-3xl shadow-2xl max-w-md">
                <div className="w-12 h-1 bg-gradient-to-r from-blue-400 to-cyan-300 mb-6 rounded-full" />
                <p className="text-slate-300 text-lg leading-relaxed font-medium">
                  {activeTab === 'About Amphray' && "Established in 1966, Amphray has evolved into a global leader in pharmaceutical manufacturing, exporting to over 85 countries worldwide with uncompromising quality."}
                  {activeTab === 'Philosophy' && "Our core philosophy revolves around uncompromising quality, ethical green practices, and an absolute commitment to exceeding customer expectations."}
                  {activeTab === 'Recognition' && "Recognized globally for our export excellence, we are proud pioneers and award-winners in the Indian pharmaceutical industry."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Tab Navigation */}
      <div className="w-full flex justify-center px-4 sticky top-24 z-40 -mt-8 mb-16">
        <nav className="bg-white/80 backdrop-blur-xl border border-slate-200/50 shadow-2xl rounded-full flex items-center justify-between p-2 w-full max-w-fit gap-2">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`
                px-8 py-3 rounded-full transition-all duration-500 font-bold text-[15px] whitespace-nowrap
                ${activeTab === tab 
                  ? 'bg-slate-900 text-white shadow-md transform scale-100' 
                  : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100 transform scale-95 hover:scale-100'
                }
              `}
            >
              {tab}
            </button>
          ))}
        </nav>
      </div>

      {/* Main Content Area */}
      <main className="container max-w-[1400px] mx-auto px-4 sm:px-8">
        
        {/* ================= ABOUT AMPHRAY ================= */}
        {activeTab === 'About Amphray' && (
          <div className="space-y-24 animate-in fade-in slide-in-from-bottom-12 duration-700">
            
            {/* Story Section */}
            <div className="grid lg:grid-cols-12 gap-16 items-center">
              <div className="lg:col-span-5 relative">
                <div className="absolute inset-0 bg-blue-500/10 blur-3xl rounded-full" />
                <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
                  <Image 
                    src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=1000&auto=format&fit=crop" 
                    alt="Pharmaceutical Facility"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-3xl" />
                  
                  {/* Badge */}
                  <div className="absolute bottom-8 left-8 bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-xl">
                    <p className="text-4xl font-black text-slate-900 mb-1">1966</p>
                    <p className="text-sm font-bold text-slate-500 tracking-wider uppercase">Established</p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <h2 className="text-3xl md:text-5xl font-display font-black text-slate-900 mb-8 leading-tight">
                  A legacy of <span className="text-blue-600">quality</span> and <br/>global pharmaceutical <span className="text-cyan-600">excellence.</span>
                </h2>
                <div className="space-y-6 text-lg text-slate-600 leading-relaxed font-medium">
                  <p>
                    <strong className="text-slate-900 font-bold">G. Amphray Laboratories</strong> (widely known as 'Amphray'), was established by Mr. Ramu S. Deora in early 1966. Driven by the vision to contribute towards improving the quality of life, Amphray took shape in a multi-purpose pharmaceutical bulk-drug factory in Bhiwandi (near Mumbai).
                  </p>
                  <p>
                    Another milestone in Amphray's history is the distinction of being the first Indian pharmaceutical manufacturer to set up warehouse facilities outside India in Hamburg (Germany) in 1982, to facilitate availability of ready stock material and arrange prompt shipments of its products anywhere on the globe. 
                  </p>
                  <p>
                    Today Amphray exports more than a hundred products, produced by the company and its associate producers, to over <strong className="text-blue-600 font-bold">85 countries in the world.</strong>
                  </p>
                </div>
              </div>
            </div>

            {/* Bento Grid: Capabilities */}
            <div className="bg-slate-900 rounded-[3rem] p-8 md:p-16 shadow-2xl relative overflow-hidden">
              {/* Texture */}
              <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)`, backgroundSize: '32px 32px' }} />
              
              <div className="mb-12 relative z-10 text-center">
                <h3 className="text-3xl font-display font-bold text-white mb-4">Our Core Capabilities</h3>
                <p className="text-slate-400 max-w-2xl mx-auto">Over the years the enterprise has grown into one of India's leading and most respected pharmaceutical manufacturers.</p>
              </div>

              <div className="grid md:grid-cols-3 gap-6 relative z-10">
                {/* 1. Manufacturer - Wide Card */}
                <div className="md:col-span-2 bg-gradient-to-br from-blue-900/40 to-slate-900/80 border border-blue-500/20 p-10 md:p-12 rounded-[2rem] hover:-translate-y-2 transition-transform duration-300 relative overflow-hidden group">
                  <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1000&auto=format&fit=crop')] opacity-10 mix-blend-overlay group-hover:scale-110 group-hover:opacity-20 transition-all duration-700" />
                  <div className="bg-blue-500/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-8 relative z-10 border border-blue-400/20 shadow-lg">
                    <Building2 className="w-8 h-8 text-blue-400" />
                  </div>
                  <h4 className="text-white font-display font-bold text-3xl mb-4 relative z-10">Manufacturer & Exporter</h4>
                  <p className="text-slate-300 text-lg leading-relaxed relative z-10 max-w-lg">GMP-compliant bulk drugs and drug intermediates catering to pharmaceutical, veterinary, and allied industries with a global footprint.</p>
                </div>

                {/* 2. Market Leader - Square */}
                <div className="md:col-span-1 bg-cyan-900/20 border border-cyan-500/20 p-10 md:p-12 rounded-[2rem] hover:-translate-y-2 transition-transform duration-300 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-48 h-48 bg-cyan-400/10 blur-3xl rounded-full group-hover:bg-cyan-400/20 transition-colors duration-500" />
                  <div className="bg-cyan-500/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-8 relative z-10 border border-cyan-400/20 shadow-lg">
                    <Target className="w-8 h-8 text-cyan-400" />
                  </div>
                  <h4 className="text-white font-display font-bold text-2xl mb-4 relative z-10">Market Leader</h4>
                  <p className="text-slate-300 leading-relaxed relative z-10">Recognized as the largest producer of Iodine Derivatives and Compounds in all of India.</p>
                </div>

                {/* 3. Global Sourcing - Square */}
                <div className="md:col-span-1 bg-teal-900/20 border border-teal-500/20 p-10 md:p-12 rounded-[2rem] hover:-translate-y-2 transition-transform duration-300 relative overflow-hidden group">
                  <div className="absolute bottom-0 left-0 w-48 h-48 bg-teal-400/10 blur-3xl rounded-full group-hover:bg-teal-400/20 transition-colors duration-500" />
                  <div className="bg-teal-500/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-8 relative z-10 border border-teal-400/20 shadow-lg">
                    <Globe className="w-8 h-8 text-teal-400" />
                  </div>
                  <h4 className="text-white font-display font-bold text-2xl mb-4 relative z-10">Global Partner</h4>
                  <p className="text-slate-300 leading-relaxed relative z-10">Contract manufacturer and distribution expert helping customers leverage distinct capabilities worldwide.</p>
                </div>

                {/* 4. Superior Formulations - Wide Card */}
                <div className="md:col-span-2 bg-gradient-to-tl from-indigo-900/40 to-slate-900/80 border border-indigo-500/20 p-10 md:p-12 rounded-[2rem] hover:-translate-y-2 transition-transform duration-300 relative overflow-hidden group">
                  <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?q=80&w=1000&auto=format&fit=crop')] opacity-10 mix-blend-overlay group-hover:scale-110 group-hover:opacity-20 transition-all duration-700" />
                  <div className="bg-indigo-500/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-8 relative z-10 border border-indigo-400/20 shadow-lg">
                    <PackageCheck className="w-8 h-8 text-indigo-400" />
                  </div>
                  <h4 className="text-white font-display font-bold text-3xl mb-4 relative z-10">Superior Formulations</h4>
                  <p className="text-slate-300 text-lg leading-relaxed relative z-10 max-w-lg">Producer of superior quality pharmaceutical formulations, specializing in highly refined Paracetamol & Potassium Iodide Tablets.</p>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* ================= PHILOSOPHY ================= */}
        {activeTab === 'Philosophy' && (
          <div className="space-y-24 animate-in fade-in slide-in-from-bottom-12 duration-700">
            
            {/* Vision Statement */}
            <div className="max-w-4xl mx-auto text-center">
              <Quote className="w-16 h-16 text-blue-200 mx-auto mb-8" />
              <h2 className="text-3xl md:text-5xl font-display font-medium text-slate-800 leading-tight">
                Amphray's vision is to be the <strong className="font-black text-blue-600">'Partner of Choice'</strong> for the manufacture and supply of high-quality pharmaceutical raw materials.
              </h2>
            </div>

            {/* Core Values Split */}
            <div className="grid md:grid-cols-2 gap-8">
              {/* Quality Commitment Card */}
              <div className="bg-white border border-slate-200 p-10 rounded-[2rem] shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?q=80&w=1000&auto=format&fit=crop')] opacity-0 group-hover:opacity-[0.03] group-hover:scale-110 transition-all duration-700 pointer-events-none" />
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 blur-3xl rounded-full group-hover:bg-blue-500/10 transition-colors duration-500 pointer-events-none" />
                
                <div className="bg-blue-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform relative z-10 border border-blue-100">
                  <ShieldCheck className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-3xl font-display font-black text-slate-900 mb-4 relative z-10">Quality Commitment</h3>
                <p className="text-lg text-slate-600 leading-relaxed relative z-10">
                  Amphray will produce and sell only products that meet International Quality Standards and products made to predetermined specifications established by Amphray or its esteemed customers. Quality is never an accident; it is always the result of intelligent effort.
                </p>
              </div>

              {/* Customer Commitment Card */}
              <div className="bg-gradient-to-br from-[#1E293B] to-slate-900 text-white p-10 rounded-[2rem] shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group relative overflow-hidden border border-slate-800">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1556761175-5973dc0f32d7?q=80&w=1000&auto=format&fit=crop')] opacity-10 mix-blend-overlay group-hover:scale-110 group-hover:opacity-20 transition-all duration-700 pointer-events-none" />
                <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 blur-3xl rounded-full group-hover:bg-cyan-500/20 transition-colors duration-500 pointer-events-none" />
                
                <div className="bg-white/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform relative z-10 border border-white/5 shadow-lg">
                  <HeartHandshake className="w-8 h-8 text-cyan-400" />
                </div>
                <h3 className="text-3xl font-display font-black mb-4 relative z-10">Customer Commitment</h3>
                <p className="text-lg text-slate-300 leading-relaxed relative z-10">
                  'The customer comes first & is always right.' Amphray firmly believes in this philosophy and is entirely focused not only on fulfilling customer's requirements but exceeding them. We aim to provide all our valued customers a vastly superior buying experience.
                </p>
              </div>
            </div>

            {/* Environment Banner */}
            <div className="relative overflow-hidden rounded-[2rem] bg-teal-900 text-white p-12 md:p-16 flex items-center justify-center text-center">
               <div className="absolute inset-0 opacity-40 mix-blend-overlay" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?q=80&w=2000&auto=format&fit=crop')`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
               <div className="relative z-10 max-w-3xl">
                  <Globe className="w-12 h-12 text-teal-300 mx-auto mb-6" />
                  <h3 className="text-3xl md:text-4xl font-display font-bold mb-4">Environmental Responsibility</h3>
                  <p className="text-lg text-teal-100/90 leading-relaxed">
                    Amphray believes in preserving and protecting the environment through ethical green practices. Corporate Social Responsibility is integrated into every aspect and process of Amphray.
                  </p>
               </div>
            </div>

          </div>
        )}

        {/* ================= RECOGNITION ================= */}
        {activeTab === 'Recognition' && (
          <div className="space-y-24 animate-in fade-in slide-in-from-bottom-12 duration-700">
            
            {/* Awards Bento Grid */}
            <div className="bg-slate-900 rounded-[3rem] p-8 md:p-16 shadow-2xl relative overflow-hidden">
              <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)`, backgroundSize: '32px 32px' }} />
              
              <div className="mb-12 relative z-10 text-center">
                <h3 className="text-3xl font-display font-bold text-white mb-4">Global Recognition</h3>
                <p className="text-slate-400 max-w-2xl mx-auto">Winner of several prestigious national and international awards for immense contribution to India's pharmaceutical exports.</p>
              </div>

              <div className="grid md:grid-cols-3 gap-6 relative z-10">
                {/* 1. Export House - Wide */}
                <div className="md:col-span-2 bg-gradient-to-br from-amber-900/40 to-slate-900/80 border border-amber-500/20 p-10 md:p-12 rounded-[2rem] hover:-translate-y-2 transition-transform duration-300 relative overflow-hidden group">
                  <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1523287562758-66c7fc58967f?q=80&w=1000&auto=format&fit=crop')] opacity-10 mix-blend-overlay group-hover:scale-110 group-hover:opacity-20 transition-all duration-700" />
                  <div className="bg-amber-500/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-8 relative z-10 border border-amber-400/20 shadow-lg">
                    <Award className="w-8 h-8 text-amber-400" />
                  </div>
                  <h4 className="text-white font-display font-bold text-3xl mb-4 relative z-10">Export House Status</h4>
                  <p className="text-slate-300 text-lg leading-relaxed relative z-10 max-w-lg">Recognized by the Ministry of Commerce, Government of India since the inception of the Trade Policy in 1976.</p>
                </div>

                {/* 2. Global Pioneer - Square */}
                <div className="md:col-span-1 bg-blue-900/20 border border-blue-500/20 p-10 md:p-12 rounded-[2rem] hover:-translate-y-2 transition-transform duration-300 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-48 h-48 bg-blue-400/10 blur-3xl rounded-full group-hover:bg-blue-400/20 transition-colors duration-500" />
                  <div className="bg-blue-500/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-8 relative z-10 border border-blue-400/20 shadow-lg">
                    <Globe className="w-8 h-8 text-blue-400" />
                  </div>
                  <h4 className="text-white font-display font-bold text-2xl mb-4 relative z-10">Global Pioneer</h4>
                  <p className="text-slate-300 leading-relaxed relative z-10">The first Indian Pharmaceutical Manufacturer to set up warehouse facilities outside India in Hamburg, Germany in 1982.</p>
                </div>

                {/* 3. Export Excellence - Square */}
                <div className="md:col-span-1 bg-cyan-900/20 border border-cyan-500/20 p-10 md:p-12 rounded-[2rem] hover:-translate-y-2 transition-transform duration-300 relative overflow-hidden group">
                  <div className="absolute bottom-0 left-0 w-48 h-48 bg-cyan-400/10 blur-3xl rounded-full group-hover:bg-cyan-400/20 transition-colors duration-500" />
                  <div className="bg-cyan-500/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-8 relative z-10 border border-cyan-400/20 shadow-lg">
                    <Trophy className="w-8 h-8 text-cyan-400" />
                  </div>
                  <h4 className="text-white font-display font-bold text-2xl mb-4 relative z-10">Export Excellence</h4>
                  <p className="text-slate-300 leading-relaxed relative z-10">Winner of several prestigious national and international awards for immense contribution to exports.</p>
                </div>

                {/* 4. Lifetime Achievement - Wide */}
                <div className="md:col-span-2 bg-gradient-to-tl from-purple-900/40 to-slate-900/80 border border-purple-500/20 p-10 md:p-12 rounded-[2rem] hover:-translate-y-2 transition-transform duration-300 relative overflow-hidden group">
                  <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1000&auto=format&fit=crop')] opacity-10 mix-blend-overlay group-hover:scale-110 group-hover:opacity-20 transition-all duration-700" />
                  <div className="bg-purple-500/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-8 relative z-10 border border-purple-400/20 shadow-lg">
                    <Star className="w-8 h-8 text-purple-400" />
                  </div>
                  <h4 className="text-white font-display font-bold text-3xl mb-4 relative z-10">Lifetime Achievement</h4>
                  <p className="text-slate-300 text-lg leading-relaxed relative z-10 max-w-lg">Mr. Ramu S. Deora (Chairman) is the honored recipient of the Lifetime Achievement Award for outstanding contribution to the nation.</p>
                </div>
              </div>
            </div>

            {/* Founder Profile */}
            <div className="bg-slate-900 rounded-[3rem] overflow-hidden shadow-2xl">
              <div className="grid lg:grid-cols-2">
                <div className="p-12 md:p-16 lg:pr-8 flex flex-col justify-center relative">
                  <div className="absolute top-0 left-0 w-full h-full bg-blue-500/5 pointer-events-none" />
                  <Quote className="w-12 h-12 text-slate-700 mb-8 relative z-10" />
                  <h3 className="text-4xl font-display font-black text-white mb-2 relative z-10">Mr. Ramu S. Deora</h3>
                  <p className="text-cyan-400 font-bold uppercase tracking-widest text-sm mb-8 relative z-10">Founder-Chairman</p>
                  
                  <p className="text-lg text-slate-300 leading-relaxed mb-10 relative z-10">
                    An exemplary business leader. Under his strategic direction, Amphray has gained invaluable credibility in the global pharmaceutical industry. His leadership has defined the benchmark for pharmaceutical exports from India.
                  </p>

                  <div className="grid sm:grid-cols-2 gap-8 relative z-10">
                    <div>
                      <h4 className="font-bold text-white mb-1">President of FIEO</h4>
                      <p className="text-slate-400 text-sm">Federation of Indian Export Organization (1987-1991 & 1996-2000)</p>
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-1">Chairman of CHEMEXCIL</h4>
                      <p className="text-slate-400 text-sm">Basic Chemicals, Pharmaceuticals & Cosmetics Export Promotion Council</p>
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-1">Trustee</h4>
                      <p className="text-slate-400 text-sm">Mumbai Port Trust</p>
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-1">Director of ECGC</h4>
                      <p className="text-slate-400 text-sm">Export Credit Guarantee Corporation of India</p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-center p-12 lg:p-16 bg-slate-800/30 hidden lg:flex">
                  <div className="relative w-64 h-64 lg:w-72 lg:h-72 xl:w-80 xl:h-80 rounded-3xl overflow-hidden shadow-[0_0_40px_rgba(0,0,0,0.5)] border border-slate-700 transform hover:scale-105 transition-all duration-500 group">
                    <div className="absolute inset-0 bg-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 pointer-events-none" />
                    <Image 
                      src="https://im.rediff.com/money/2011/feb/07deora1.jpg" 
                      alt="Mr. Ramu S. Deora"
                      fill
                      className="object-cover object-top"
                    />
                  </div>
                </div>
              </div>
            </div>

          </div>
        )}

      </main>
    </div>
  )
}
