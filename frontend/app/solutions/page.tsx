'use client'

import { useState, useEffect } from 'react'
import { Navbar } from '@/components/Navbar'
import { CheckCircle2, Globe, Building2, PackageCheck, Factory, Truck, Microscope, ShieldCheck, Briefcase, ShoppingBag, Lightbulb, Printer } from 'lucide-react'

export default function SolutionsPage() {
  const [activeTab, setActiveTab] = useState('Facilities')
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  const tabs = [
    'Facilities',
    'Packing',
    'Q.C. & Q.A.',
    'Logistics',
    'Regulatory Affairs',
    'Contract Manufacturing',
    'Sourcing & Buying',
    'Technology Transfer'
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
              backgroundImage: "url('https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2000')",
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
                <ShieldCheck className="w-4 h-4" /> Our Expertise
              </div>
              <h1 className={`font-display text-7xl md:text-8xl lg:text-[9rem] leading-[0.9] font-black text-white mb-8 tracking-tighter transition-all duration-1000 delay-150 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                Amphray <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Solutions.</span>
              </h1>
              <p className={`text-2xl md:text-3xl text-slate-300 font-light leading-relaxed max-w-xl transition-all duration-1000 delay-300 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                Discover our world-class infrastructure and operational excellence across <strong className="text-white font-semibold">multiple disciplines</strong>.
              </p>
            </div>

            {/* Right Side - Key Disciplines List */}
            <div className={`hidden lg:block lg:w-5/12 relative transition-all duration-[1500ms] delay-500 ${mounted ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}>
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-transparent pointer-events-none" />
                
                <h3 className="text-cyan-400 font-bold tracking-widest uppercase text-xs mb-8 flex items-center">
                  <Factory className="w-4 h-4 mr-2" /> Key Disciplines
                </h3>

                <div className="space-y-5 relative z-10">
                  {[
                    "Production Facilities",
                    "Packing & Logistics",
                    "Q.C. & Q.A. Assurance",
                    "Regulatory Affairs",
                    "Contract Manufacturing"
                  ].map((discipline, idx) => (
                    <div key={idx} className="flex items-center group cursor-default">
                      <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mr-4 group-hover:bg-cyan-500/20 group-hover:border-cyan-500/30 transition-colors">
                        <span className="text-cyan-400 text-xs font-bold">{idx + 1}</span>
                      </div>
                      <span className="text-slate-300 font-medium group-hover:text-white transition-colors text-lg">
                        {discipline}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Secondary Navbar (Tab Bar) - Kept the concept, elevated the design */}
      <div className="w-full flex justify-center px-4 md:px-8 -mt-8 relative z-30 mb-16">
        <nav className="bg-white/90 backdrop-blur-xl border border-slate-200/80 shadow-2xl shadow-slate-200/50 rounded-full flex items-center justify-start xl:justify-center p-2.5 w-full max-w-[1400px] overflow-x-auto overflow-y-hidden gap-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`
                px-6 py-3 rounded-full transition-all duration-500 font-bold text-[14px] md:text-[15px] whitespace-nowrap
                ${activeTab === tab 
                  ? 'bg-primary text-white shadow-lg shadow-primary/30 scale-105 transform' 
                  : 'text-slate-500 hover:text-[#0F172A] hover:bg-slate-100'
                }
              `}
            >
              {tab}
            </button>
          ))}
        </nav>
      </div>

      {/* Premium Content Area */}
      <section className="container max-w-5xl mx-auto px-4 relative z-10">
        
        {activeTab === 'Facilities' && (
          <div className="bg-white border border-slate-100 rounded-[2rem] md:rounded-[3rem] p-8 md:p-16 shadow-2xl shadow-slate-200/50 animate-in fade-in slide-in-from-bottom-12 duration-700 relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-primary to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-blue-50 text-primary rounded-2xl flex items-center justify-center shadow-inner">
                  <Factory className="w-8 h-8" />
                </div>
                <h2 className="font-display text-4xl md:text-5xl font-black text-[#0F172A] tracking-tight">Production Facilities</h2>
              </div>
              <button onClick={() => window.print()} className="print:hidden inline-flex items-center gap-2 px-5 py-2.5 bg-slate-50 hover:bg-slate-100 rounded-full text-sm font-bold text-slate-600 hover:text-primary transition-colors border border-slate-200">
                <Printer className="w-4 h-4" /> Print
              </button>
            </div>
            
            <div className="prose prose-lg max-w-none text-slate-600 space-y-8">
              <p className="text-2xl leading-relaxed text-[#0F172A] font-light border-l-4 border-primary pl-8 py-2">
                Amphray's world-class manufacturing facilities with <strong className="font-bold">state-of-the-art machinery</strong> and advanced processing techniques are GMP certified and conform to International Standards.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-6 mt-12">
                {[
                  "Multi-purpose pharmaceutical bulk-drug factory set up in 1966 at Bhiwandi near Mumbai",
                  "Second manufacturing unit started in 1979 near Ambarnath on the outskirts of Mumbai",
                  "Paracetamol/Acetaminophen & Formulations manufacturing unit set up in 1982 at Ambarnath",
                  "Setting up a US-FDA certified multi-purpose facility at Badlapur for various pharmaceutical raw materials"
                ].map((text, i) => (
                  <div key={i} className="bg-slate-50 rounded-3xl p-8 border border-slate-100 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5 transition-all duration-500 group/card">
                    <CheckCircle2 className="w-8 h-8 text-primary mb-6 group-hover/card:scale-110 transition-transform" />
                    <p className="m-0 text-lg font-medium text-slate-700 leading-snug">{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'Packing' && (
          <div className="bg-white border border-slate-100 rounded-[2rem] md:rounded-[3rem] p-8 md:p-16 shadow-2xl shadow-slate-200/50 animate-in fade-in slide-in-from-bottom-12 duration-700 relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-primary to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-blue-50 text-primary rounded-2xl flex items-center justify-center shadow-inner">
                  <PackageCheck className="w-8 h-8" />
                </div>
                <h2 className="font-display text-4xl md:text-5xl font-black text-[#0F172A] tracking-tight">Packing</h2>
              </div>
              <button onClick={() => window.print()} className="print:hidden inline-flex items-center gap-2 px-5 py-2.5 bg-slate-50 hover:bg-slate-100 rounded-full text-sm font-bold text-slate-600 hover:text-primary transition-colors border border-slate-200">
                <Printer className="w-4 h-4" /> Print
              </button>
            </div>
            
            <div className="prose prose-lg max-w-none text-slate-600 space-y-8">
              <p className="text-xl leading-relaxed">
                Complementing Amphray's high-quality products is the resilient and attractive product packing that can withstand the often long and arduous journey across various ports and transit points to the final destination. Amphray products are packed in 250 gram jars upto 200 kg. drums and 25 kg. bags upto 1,000 kg. jumbo bags. 
              </p>
              <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100">
                <p className="text-xl leading-relaxed m-0 text-slate-700 font-medium">
                  Amphray also offers customized packing solutions, which can help you to avoid unnecessary expenses. You may choose from several packing options such as bags, drums, jars, bottles etc. Material can be supplied in containers of your choice exactly as per your individual batch requirements.
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'Q.C. & Q.A.' && (
          <div className="bg-white border border-slate-100 rounded-[2rem] md:rounded-[3rem] p-8 md:p-16 shadow-2xl shadow-slate-200/50 animate-in fade-in slide-in-from-bottom-12 duration-700 relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-primary to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-blue-50 text-primary rounded-2xl flex items-center justify-center shadow-inner">
                  <Microscope className="w-8 h-8" />
                </div>
                <h2 className="font-display text-4xl md:text-5xl font-black text-[#0F172A] tracking-tight">Q.C. & Q.A.</h2>
              </div>
              <button onClick={() => window.print()} className="print:hidden inline-flex items-center gap-2 px-5 py-2.5 bg-slate-50 hover:bg-slate-100 rounded-full text-sm font-bold text-slate-600 hover:text-primary transition-colors border border-slate-200">
                <Printer className="w-4 h-4" /> Print
              </button>
            </div>
            
            <div className="prose prose-lg max-w-none text-slate-600 space-y-8">
              <p className="text-2xl leading-relaxed text-[#0F172A] font-light border-l-4 border-primary pl-8 py-2">
                Superior Quality has been the hallmark of Amphray products consistently for over four decades. This has been achieved through exemplary responsibility exhibited by our Quality Assurance and Quality Control Departments.
              </p>
              
              <div className="grid md:grid-cols-2 gap-8 mt-8">
                <div className="bg-slate-50 rounded-3xl p-10 border border-slate-100">
                  <h3 className="font-display text-2xl font-bold text-[#0F172A] mb-6 flex items-center gap-3">
                    <ShieldCheck className="w-6 h-6 text-primary" /> Quality Assurance
                  </h3>
                  <p className="text-lg leading-relaxed m-0">
                    Experienced professionals have established systems and procedures so that &lsquo;Quality&rsquo; is built into every aspect of Amphray and consequently its products. The QA department continuously evaluates all processes to identify improvements to ensure the effectiveness of our Quality Commitment.
                  </p>
                </div>
                <div className="bg-slate-50 rounded-3xl p-10 border border-slate-100">
                  <h3 className="font-display text-2xl font-bold text-[#0F172A] mb-6 flex items-center gap-3">
                    <Microscope className="w-6 h-6 text-primary" /> Quality Control
                  </h3>
                  <p className="text-lg leading-relaxed m-0">
                    Raw materials are purchased only from Approved Vendors. The best of scientific talent use advanced QC technology to ensure strict adherence to pre-determined quality parameters for incoming materials, in-process manufacturing, finished products, packaging & labeling.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'Logistics' && (
          <div className="bg-white border border-slate-100 rounded-[2rem] md:rounded-[3rem] p-8 md:p-16 shadow-2xl shadow-slate-200/50 animate-in fade-in slide-in-from-bottom-12 duration-700 relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-primary to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-blue-50 text-primary rounded-2xl flex items-center justify-center shadow-inner">
                  <Truck className="w-8 h-8" />
                </div>
                <h2 className="font-display text-4xl md:text-5xl font-black text-[#0F172A] tracking-tight">Logistics</h2>
              </div>
              <button onClick={() => window.print()} className="print:hidden inline-flex items-center gap-2 px-5 py-2.5 bg-slate-50 hover:bg-slate-100 rounded-full text-sm font-bold text-slate-600 hover:text-primary transition-colors border border-slate-200">
                <Printer className="w-4 h-4" /> Print
              </button>
            </div>
            
            <div className="prose prose-lg max-w-none text-slate-600 space-y-8">
              <p className="text-xl leading-relaxed font-medium text-slate-700">
                Amphray's prime strengths include its extensive distribution network and logistical specialization. The company tenders the cargo &lsquo;ready&rsquo; for shipment with immaculate packaging, labeling and completion of documentation required in compliance with stringent government regulations.
              </p>

              <div className="grid md:grid-cols-3 gap-6 mt-8">
                <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100 hover:-translate-y-2 transition-transform duration-500">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm mb-6">
                    <Globe className="w-6 h-6 text-primary" />
                  </div>
                  <h4 className="font-bold text-xl text-[#0F172A] mb-4">Hamburg, Germany</h4>
                  <p className="m-0 text-base leading-relaxed">
                    Centrally located warehouse offers excellent multi-modal connectivity. Ready stock raw material dispatched to any destination worldwide.
                  </p>
                </div>
                <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100 hover:-translate-y-2 transition-transform duration-500">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm mb-6">
                    <Globe className="w-6 h-6 text-primary" />
                  </div>
                  <h4 className="font-bold text-xl text-[#0F172A] mb-4">Mexico City, Mexico</h4>
                  <p className="m-0 text-base leading-relaxed">
                    The first Indian Pharmaceutical Raw Material Manufacturer to set up warehouse facilities in Mexico City in 2002 to serve its Mexican customers.
                  </p>
                </div>
                <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100 hover:-translate-y-2 transition-transform duration-500">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm mb-6">
                    <PackageCheck className="w-6 h-6 text-primary" />
                  </div>
                  <h4 className="font-bold text-xl text-[#0F172A] mb-4">Consolidated Shipments</h4>
                  <p className="m-0 text-base leading-relaxed">
                    For quicker and safer delivery, consolidated shipments of Amphray products as well as products sourced from other Manufacturers can be arranged.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'Regulatory Affairs' && (
          <div className="bg-white border border-slate-100 rounded-[2rem] md:rounded-[3rem] p-8 md:p-16 shadow-2xl shadow-slate-200/50 animate-in fade-in slide-in-from-bottom-12 duration-700 relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-primary to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-blue-50 text-primary rounded-2xl flex items-center justify-center shadow-inner">
                  <ShieldCheck className="w-8 h-8" />
                </div>
                <h2 className="font-display text-4xl md:text-5xl font-black text-[#0F172A] tracking-tight">Regulatory Affairs</h2>
              </div>
              <button onClick={() => window.print()} className="print:hidden inline-flex items-center gap-2 px-5 py-2.5 bg-slate-50 hover:bg-slate-100 rounded-full text-sm font-bold text-slate-600 hover:text-primary transition-colors border border-slate-200">
                <Printer className="w-4 h-4" /> Print
              </button>
            </div>
            <div className="prose prose-lg max-w-none text-slate-600 space-y-8">
              <p className="text-2xl leading-relaxed text-[#0F172A] font-light border-l-4 border-primary pl-8 py-2">
                Amphrays' Regulatory Department plays a crucial role in ensuring complete adherence to the legalities and procedures entailed as also in providing exhaustive documentary support.
              </p>
              
              <div className="bg-slate-50 rounded-3xl p-10 border border-slate-100 mt-8 space-y-6">
                {[
                  "Submission of documents and dossiers required for registration as per specific requirements of customers for approval from the respective Drug Authorities",
                  "Registration of Products for import into India for suppliers",
                  "Registration of Amphray products in various countries so that customers can import them as per the laws of their land",
                  "Drug Master Files are available subject to Secrecy Agreement/ Customer Protection Agreements"
                ].map((text, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-1" />
                    <p className="m-0 text-lg font-medium text-slate-700">{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'Contract Manufacturing' && (
          <div className="bg-white border border-slate-100 rounded-[2rem] md:rounded-[3rem] p-8 md:p-16 shadow-2xl shadow-slate-200/50 animate-in fade-in slide-in-from-bottom-12 duration-700 relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-primary to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-blue-50 text-primary rounded-2xl flex items-center justify-center shadow-inner">
                  <Briefcase className="w-8 h-8" />
                </div>
                <h2 className="font-display text-4xl md:text-5xl font-black text-[#0F172A] tracking-tight">Contract Manufacturing</h2>
              </div>
              <button onClick={() => window.print()} className="print:hidden inline-flex items-center gap-2 px-5 py-2.5 bg-slate-50 hover:bg-slate-100 rounded-full text-sm font-bold text-slate-600 hover:text-primary transition-colors border border-slate-200">
                <Printer className="w-4 h-4" /> Print
              </button>
            </div>
            <div className="prose prose-lg max-w-none text-slate-600">
              <p className="text-xl leading-relaxed p-8 bg-slate-50 rounded-3xl border border-slate-100 font-medium text-slate-700">
                Amphray undertakes contractual manufacturing for its indigenous products as per customer requirements in terms of product specifications, packing, labeling, markings etc.
              </p>
            </div>
          </div>
        )}

        {activeTab === 'Sourcing & Buying' && (
          <div className="bg-white border border-slate-100 rounded-[2rem] md:rounded-[3rem] p-8 md:p-16 shadow-2xl shadow-slate-200/50 animate-in fade-in slide-in-from-bottom-12 duration-700 relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-primary to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-blue-50 text-primary rounded-2xl flex items-center justify-center shadow-inner">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h2 className="font-display text-4xl md:text-5xl font-black text-[#0F172A] tracking-tight">Sourcing & Buying</h2>
              </div>
              <button onClick={() => window.print()} className="print:hidden inline-flex items-center gap-2 px-5 py-2.5 bg-slate-50 hover:bg-slate-100 rounded-full text-sm font-bold text-slate-600 hover:text-primary transition-colors border border-slate-200">
                <Printer className="w-4 h-4" /> Print
              </button>
            </div>
            <div className="prose prose-lg max-w-none text-slate-600 space-y-8">
              <p className="text-xl leading-relaxed text-[#0F172A] font-medium">
                Amphray is an excellent sourcing partner for products from India. The company can also source specialized products from China and Europe. Based on its extensive experience in the pharmaceutical industry, Amphray sources only superior quality products.
              </p>
              
              <div className="bg-slate-50 rounded-3xl p-10 border border-slate-100">
                <p className="text-lg leading-relaxed font-bold text-[#0F172A] mb-8">
                  The company is keen to partner with suppliers/ vendors of high quality raw materials. Regularly sourced raw materials include:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    "Iodine Prills/Flakes Min. 99.5%",
                    "8 Hydroxyquinoline Min. 99.5%",
                    "Piperazine Techincal(Aqueous) 68%/Diethylene Diamine",
                    "Adipic Acid",
                    "Formic Acid 85%",
                    "Potassium Hydroxide Min. 90% Flakes",
                    "Citric Acid Monohydrate/Citric Acid Anhydrous",
                    "Sulfathiazole/Sulphathiazole"
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm hover:border-primary/20 transition-colors">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                      <p className="m-0 text-base font-medium text-slate-700">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'Technology Transfer' && (
          <div className="bg-white border border-slate-100 rounded-[2rem] md:rounded-[3rem] p-8 md:p-16 shadow-2xl shadow-slate-200/50 animate-in fade-in slide-in-from-bottom-12 duration-700 relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-primary to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-blue-50 text-primary rounded-2xl flex items-center justify-center shadow-inner">
                  <Lightbulb className="w-8 h-8" />
                </div>
                <h2 className="font-display text-4xl md:text-5xl font-black text-[#0F172A] tracking-tight">Technology Transfer</h2>
              </div>
              <button onClick={() => window.print()} className="print:hidden inline-flex items-center gap-2 px-5 py-2.5 bg-slate-50 hover:bg-slate-100 rounded-full text-sm font-bold text-slate-600 hover:text-primary transition-colors border border-slate-200">
                <Printer className="w-4 h-4" /> Print
              </button>
            </div>
            <div className="prose prose-lg max-w-none text-slate-600">
              <p className="text-xl leading-relaxed p-8 bg-slate-50 rounded-3xl border border-slate-100 font-medium text-slate-700">
                Amphray is equipped with excellent infrastructure and eminent people to effectively manage Technology Transfer and Implementation of Projects for manufacture and supply of client-specific products. The client is assured of complete confidentiality.
              </p>
            </div>
          </div>
        )}

      </section>
    </div>
  )
}
