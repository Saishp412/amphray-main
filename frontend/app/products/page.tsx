'use client'

import { Navbar } from '@/components/Navbar'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ChevronRight, Download, CheckCircle2, ShieldCheck, Award, FileText, Sparkles, Beaker } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useState } from 'react'

export default function ProductsPage() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  const factFile = [
    { title: "Largest Producer", desc: "Largest producer of Iodine Derivatives & Compounds in India.", icon: Award },
    { title: "Market Leader", desc: "Largest producer of Phthalylsulphathiazole in India.", icon: TrendingUp },
    { title: "Flagship Expertise", desc: "Expertise in Iodine Derivatives, Piperazine Salts, Citrates, Paracetamol.", icon: Beaker },
    { title: "Specialization", desc: "Manufacture of Paracetamol & Potassium Iodide Tablets/Caplets.", icon: ShieldCheck },
    { title: "High Purity", desc: "Ingredients offered as per ACS/ AR/ LR/JIS standards.", icon: CheckCircle2 },
    { title: "Custom Production", desc: "Products 'made to order' as per specific customer requirements.", icon: FileText }
  ]

  const productCategories = [
    { name: "Iodine & Iodine Compounds", slug: "/products/iodine-compounds", image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=800" },
    { name: "Piperazine Salts", slug: "/products/piperazine-salts", image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?q=80&w=800" },
    { name: "Citrates", slug: "/products/citrates", image: "https://images.unsplash.com/photo-1576086213369-97a306d36557?q=80&w=800" },
    { name: "Psyllium Husk", slug: "/products/psyllium-husk", image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?q=80&w=800" },
    { name: "Phthalylsulphathiazole", slug: "/products/phthalylsulphathiazole", image: "https://images.unsplash.com/photo-1579154204601-01588f351e67?q=80&w=800" },
    { name: "Chlorhexidine Gluconate 20%", slug: "/products/chlorhexidine", image: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?q=80&w=800" },
    { name: "Paracetamol", slug: "/products/paracetamol", image: "https://images.unsplash.com/photo-1518152006812-edab29b069ac?q=80&w=800" },
    { name: "Vitamins", slug: "/products/vitamins", image: "https://images.unsplash.com/photo-1564325724739-bae0bd08762c?q=80&w=800" },
    { name: "Codeine Phosphate", slug: "/products/codeine-phosphate", image: "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?q=80&w=800" },
    { name: "Others", slug: "/products/others", image: "https://images.unsplash.com/photo-1563213126-a4273aed2016?q=80&w=800" }
  ]

  return (
    <div className="min-h-screen bg-[#F8FAFC] selection:bg-primary selection:text-white pb-32">
      <Navbar />

      {/* Cinematic Massive Hero (High Contrast Dark Edition) */}
      <section className="relative min-h-[85vh] flex items-center pt-56 pb-12 overflow-hidden border-b border-white/5 bg-[#0F172A]">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?q=80&w=2000&auto=format&fit=crop" 
            className="w-full h-[120%] object-cover opacity-30 mix-blend-luminosity transform scale-105" 
            alt="Chemicals" 
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0F172A]/90 via-[#0F172A]/60 to-[#0F172A]" />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/30 to-cyan-500/10 mix-blend-overlay" />
        </div>

        <div className="container relative z-10 px-8 md:px-16 lg:px-24 xl:px-32 mx-auto max-w-[1800px]">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
            
            {/* Left Content */}
            <div className="lg:w-1/2 max-w-3xl">
              <div className={`inline-flex items-center gap-3 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 font-bold tracking-[0.2em] text-xs uppercase mb-8 transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                <Sparkles className="w-4 h-4" /> Comprehensive Portfolio
              </div>
              <h1 className={`font-display text-7xl md:text-8xl lg:text-[9rem] leading-[0.9] font-black text-white mb-8 tracking-tighter transition-all duration-1000 delay-150 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                The <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Formulas.</span>
              </h1>
              <p className={`text-2xl md:text-3xl text-slate-300 font-light leading-relaxed max-w-xl transition-all duration-1000 delay-300 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                Discover our comprehensive range of high-quality pharmaceutical ingredients and specialized compounds.
              </p>
            </div>

            {/* Right Side - Flagship Products List */}
            <div className={`hidden lg:block lg:w-5/12 relative transition-all duration-[1500ms] delay-500 ${mounted ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}>
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-transparent pointer-events-none" />
                
                <h3 className="text-cyan-400 font-bold tracking-widest uppercase text-xs mb-8 flex items-center">
                  <ShieldCheck className="w-4 h-4 mr-2" /> Flagship Products
                </h3>

                <div className="space-y-5 relative z-10">
                  {[
                    "Iodine Derivatives & Compounds",
                    "Phthalylsulphathiazole",
                    "Piperazine Salts",
                    "Paracetamol / Acetaminophen",
                    "Citrates"
                  ].map((product, idx) => (
                    <div key={idx} className="flex items-center group cursor-default">
                      <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mr-4 group-hover:bg-cyan-500/20 group-hover:border-cyan-500/30 transition-colors">
                        <span className="text-cyan-400 text-xs font-bold">{idx + 1}</span>
                      </div>
                      <span className="text-slate-300 font-medium group-hover:text-white transition-colors text-lg">
                        {product}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 pt-6 border-t border-white/10">
                  <Link href="#categories" className="text-white text-sm font-bold tracking-widest uppercase hover:text-cyan-400 transition-colors flex items-center">
                    Explore All <ChevronRight className="w-4 h-4 ml-1" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Massive glowing blur orb */}
        <div className="absolute top-1/4 right-0 w-[800px] h-[800px] bg-blue-500/20 rounded-full blur-[120px] pointer-events-none translate-x-1/3" />
      </section>

      {/* Product Fact File - Bento Layout (Light Edition) */}
      <section className="py-32 relative z-10">
        <div className="container max-w-[1800px] mx-auto px-8 md:px-16 lg:px-24 xl:px-32 relative">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-black/10 pb-8">
            <div>
              <h2 className="font-display text-4xl md:text-6xl font-black text-[#0F172A] tracking-tighter uppercase">
                Product <span className="text-primary italic font-light normal-case">Fact File.</span>
              </h2>
            </div>
            <div className="hidden md:block w-32 h-1 bg-gradient-to-r from-blue-600 to-primary rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(260px,auto)]">
            {factFile.map((fact, i) => {
              const Icon = fact.icon;
              
              // Define dynamic Bento Grid classes for each index
              // Alternating wide and narrow cards to avoid massive empty voids
              const bentoClasses = [
                "md:col-span-2 md:row-span-1", // 0: Wide
                "md:col-span-1 md:row-span-1", // 1: Narrow
                "md:col-span-1 md:row-span-1", // 2: Narrow
                "md:col-span-2 md:row-span-1", // 3: Wide
                "md:col-span-2 md:row-span-1", // 4: Wide
                "md:col-span-1 md:row-span-1"  // 5: Narrow
              ];

              return (
                <div 
                  key={i} 
                  className={`group relative p-6 md:p-8 shadow-xl shadow-slate-200/50 border border-slate-100 rounded-[2rem] overflow-hidden transition-all duration-700 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20 ${bentoClasses[i]} ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
                  style={{ transitionDelay: `${i * 100}ms` }}
                >
                  {/* Dynamic Hover Gradient Background */}
                  <div className="absolute inset-0 bg-white group-hover:bg-gradient-to-br group-hover:from-white group-hover:to-blue-50/80 transition-colors duration-700 z-0" />
                  
                  {/* Floating Background Icon */}
                  <div className="absolute top-0 right-0 p-8 opacity-[0.02] group-hover:opacity-[0.06] transition-all duration-700 transform group-hover:scale-[1.5] group-hover:-rotate-12 group-hover:-translate-y-4 z-0">
                    <Icon className="w-40 h-40 text-primary" />
                  </div>
                  
                  <div className="relative z-10 flex flex-col h-full justify-start">
                    <div className="w-14 h-14 bg-primary/5 rounded-2xl flex items-center justify-center mb-5 border border-primary/10 group-hover:bg-primary group-hover:shadow-[0_0_40px_rgba(37,99,235,0.4)] group-hover:scale-110 transition-all duration-700">
                      <Icon className="w-7 h-7 text-primary group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="font-bold text-[#0F172A] mb-2 tracking-tight group-hover:text-primary transition-colors text-2xl">{fact.title}</h3>
                    <p className="text-slate-600 leading-relaxed font-medium text-base mt-2">{fact.desc}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Select Product Category - Clean White Grid */}
      <section className="py-24 relative overflow-hidden bg-white">
        <div className="absolute top-1/2 left-0 w-[1000px] h-[1000px] bg-blue-100/40 rounded-full blur-[150px] pointer-events-none -translate-y-1/2 -translate-x-1/2" />
        
        <div className="container max-w-[1800px] mx-auto px-8 md:px-16 lg:px-24 xl:px-32 relative z-10">
          <div className="text-center mb-20">
            <h2 className="font-display text-5xl md:text-7xl font-black mb-6 text-[#0F172A] tracking-tighter">
              Explore <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-primary">Categories</span>
            </h2>
            <p className="text-xl text-slate-500 font-light max-w-2xl mx-auto">Select a category below to explore our detailed specifications and offerings.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {productCategories.map((category, index) => (
              <Link href={category.slug} key={index} className={`block h-[340px] group transition-all duration-[1000ms] ease-out ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'}`} style={{ transitionDelay: `${index * 50}ms` }}>
                <Card className="h-full bg-white border-slate-200 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/20 transition-all duration-700 relative overflow-hidden rounded-[2rem] p-0 flex flex-col group hover:-translate-y-2">
                  
                  {/* High Quality Image Top Section */}
                  <div className="relative h-[65%] w-full overflow-hidden bg-slate-100">
                    <img 
                      src={category.image} 
                      alt={category.name}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-[1500ms] ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                  </div>

                  {/* Text Bottom Section */}
                  <div className="relative z-10 h-[35%] px-6 py-4 flex flex-col justify-center bg-white border-t border-slate-100">
                    <h3 className="text-lg font-bold text-[#0F172A] group-hover:text-primary transition-colors leading-tight mb-2 line-clamp-2">
                      {category.name}
                    </h3>
                    <div className="inline-flex items-center text-[10px] font-bold uppercase tracking-widest text-slate-500 group-hover:text-primary transition-colors mt-auto">
                      Explore Series <ChevronRight className="w-3 h-3 ml-1 transform group-hover:translate-x-2 transition-transform" />
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Massive Download Footer CTA (Dark Contrast Block) */}
      <section className="py-24 relative overflow-hidden bg-[#F8FAFC]">
        <div className="container max-w-[1800px] mx-auto px-8 md:px-16 lg:px-24 xl:px-32 text-center z-10 relative">
          <div className="bg-[#0F172A] border border-blue-900 rounded-[3rem] p-16 md:p-24 shadow-2xl relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-transparent opacity-50 pointer-events-none" />
            
            <h2 className="relative z-10 font-display text-5xl md:text-7xl font-black mb-8 text-white tracking-tighter">
              Get the <span className="text-primary italic font-light">Complete List.</span>
            </h2>
            <p className="relative z-10 text-2xl text-slate-400 mb-12 max-w-3xl mx-auto font-light">
              Download our comprehensive product catalog for detailed information on our complete range of offerings.
            </p>
            
            <Button className="relative z-10 bg-primary hover:bg-blue-600 text-white px-10 py-8 text-lg rounded-full font-bold uppercase tracking-widest shadow-xl shadow-primary/20 transition-all duration-500 hover:scale-105 group/btn border-none">
              <Download className="w-6 h-6 mr-3 group-hover/btn:-translate-y-1 transition-transform" />
              Download Product List
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

function TrendingUp(props: any) {
  return <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>
}
