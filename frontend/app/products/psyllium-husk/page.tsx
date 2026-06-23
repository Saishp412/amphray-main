'use client'

import { Navbar } from '@/components/Navbar'
import { Button } from '@/components/ui/button'
import { Download, FileText, CheckCircle2 } from 'lucide-react'
import Link from 'next/link'

export default function PsylliumHuskPage() {
  const tableData = [
    { code: 'P 011', name: 'Psyllium Husk Whole/Powder', quality: 'BP/USP/EP', cas: '84961-55-7', hsCode: '12119015' }
  ]

  const quickFacts = [
    { label: "Botanical Name (Latin)", value: "Plantago Psyllium" },
    { label: "Sanskrit Name", value: "Sat Isabgol" },
    { label: "Common Name (English)", value: "Psyllium Seed Husks" },
    { label: "Type of Herb", value: "Ayurvedic" },
    { label: "Plant Part Used", value: "Husk" }
  ]

  return (
    <div className="min-h-screen bg-background elegant-bg pb-20">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-40 pb-16 overflow-hidden flex flex-col items-center justify-center">
        <div className="absolute inset-0 bg-primary/5 dark:bg-primary/10 hero-gradient z-0 pointer-events-none" />
        <div className="container relative z-10 px-4 text-center">
          <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
            <span className="text-sm font-bold tracking-wider uppercase">Natural Herbal Medicine</span>
          </div>
          <h1 className="font-display text-4xl md:text-6xl font-bold mb-6 tracking-tight">
            Psyllium <span className="gradient-text">Husk</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto font-medium leading-relaxed bg-sky-50/30 dark:bg-black/30 backdrop-blur-sm p-6 rounded-2xl border border-blue-200/50 dark:border-white/10 shadow-sm">
            <span className="text-primary font-bold">Amphray</span> offers Psyllium Husk in any Purity, Quality & Mesh Size. Packed in woven sacks, drums, or up to one-ton big bags to meet our customers' exact requirements.
          </p>
        </div>
      </section>

      {/* Quick Facts Grid */}
      <section className="container max-w-5xl mx-auto px-4 mb-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {quickFacts.map((fact, index) => (
            <div key={index} className="bg-sky-50/50 dark:bg-black/30 backdrop-blur-sm border border-blue-200/50 dark:border-white/10 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
              <div className="text-sm text-muted-foreground font-semibold uppercase tracking-wider mb-1">{fact.label}</div>
              <div className="text-lg font-bold text-foreground/90">{fact.value}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <div className="bg-sky-50/50 dark:bg-black/30 backdrop-blur-sm border border-blue-200/50 dark:border-white/10 rounded-2xl p-5 shadow-sm">
            <div className="text-sm text-primary font-semibold uppercase tracking-wider mb-2">Pharmacological Action</div>
            <div className="text-foreground/80 font-medium">Laxative, Demulcent, Expectorant, Emollient, Astringent</div>
          </div>
          <div className="bg-sky-50/50 dark:bg-black/30 backdrop-blur-sm border border-blue-200/50 dark:border-white/10 rounded-2xl p-5 shadow-sm">
            <div className="text-sm text-primary font-semibold uppercase tracking-wider mb-2">Indications (Uses)</div>
            <div className="text-foreground/80 font-medium">Chronic Constipation, Colitis, Diarrhea, Dysentery, Urethritis, Cystitis, Ulcers, Gastritis, Blood Cholesterol LDL Level, High Triglycerides, Irritable Bowel Syndrome</div>
          </div>
        </div>
      </section>

      {/* Comprehensive Information Sections */}
      <section className="container max-w-5xl mx-auto px-4 mb-24 relative z-10 space-y-12">
        <div className="prose prose-lg dark:prose-invert max-w-none">
          <p className="text-xl leading-relaxed text-foreground/90 text-justify">
            Psyllium seed husk (PSH) is obtained from plants of the Plantago genera. <span className="italic">Plantago ovata</span> (also known as Isapghula), cultivated mainly in India, is the most abundant source of the world psyllium seed husk. Psyllium Seeds, Psyllium husk and Psyllium husk powder are categorized under Natural Herbal medicine. These herbs cure in a natural way without disturbing the natural balance of the body.
          </p>

          <p className="text-lg leading-relaxed text-foreground/80 text-justify mt-6">
            PSH has a high content of mucilage polysaccharide that gels over a wide range of concentrations. PSH has long been used as a laxative because of this gelling property. PSH is gaining popularity in the functional and nutraceutical food market because of its hypocholesterolemic effects. Studies have shown that intake of 10.2 g of PSH per day as part of a diet low in saturated fat and cholesterol significantly lowers the total cholesterol and LDL-cholesterol levels in the blood.
          </p>
          
          <div className="bg-primary/5 border-l-4 border-primary p-6 my-8 rounded-r-2xl">
            <p className="m-0 font-medium text-foreground/80 italic">
              "In October 1998, the US Food and Drug Administration approved the health claim that there is an association between consumption of PSH and reduction in risk of coronary heart disease."
            </p>
          </div>

          <h3 className="font-display text-2xl font-bold text-slate-800 dark:text-slate-100 mt-12 mb-4">History & Research</h3>
          <p className="text-base text-foreground/80 text-justify leading-relaxed">
            Recent interest in psyllium has arisen primarily due to its use in high fiber breakfast cereals and from claims that these high fiber cereals containing psyllium are effective in reducing cholesterol. Several studies point to cholesterol reduction - attributed to a diet that includes dietary fiber such as psyllium. Research reported in The American Journal of Clinical Nutrition concludes that the use of soluble-fiber cereals is an effective and well-tolerated part of a prudent diet for the treatment of mild to moderate Hypercholesterolemia. Research also indicates that psyllium incorporated into food products is more effective at reducing blood glucose response than use of a soluble fiber supplement that is separate from the food.
          </p>

          <h3 className="font-display text-2xl font-bold text-slate-800 dark:text-slate-100 mt-12 mb-6">Primary Uses & Industries</h3>
          
          <div className="space-y-6">
            <div className="flex gap-4">
              <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-lg m-0 mb-1">Laxative & Natural Dietary Fiber</h4>
                <p className="text-base text-foreground/80 m-0">The milled seed mucilage is a white fibrous material that is hydrophilic. The purely mechanical action of psyllium mucilage absorbs excess water while stimulating normal bowel elimination. The United States is the world's largest importer of psyllium "husk" with over 60% of total imports going to pharmaceutical firms.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-lg m-0 mb-1">Food Processing Industry</h4>
                <p className="text-base text-foreground/80 m-0">Psyllium mucilage possesses several other desirable properties. As a thickener, it has been used in ice cream and frozen deserts. The viscosity of psyllium mucilage dispersions are relatively unaffected between temperatures of 68 to 122°F, by pH from 2 to 10 and by salt concentrations, leading to increased use by the food processing industry.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-lg m-0 mb-1">Plant Growth & Animal Feed</h4>
                <p className="text-base text-foreground/80 m-0">Technical grade psyllium has been used as a hydro colloidal agent to improve water retention for newly seeded grass areas. The dehusked seed that remains after the seed coat is milled off is rich in starch and fatty acids and is used in India as chicken and cattle feed.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Data Table Section */}
      <section className="container max-w-[1400px] mx-auto px-4 relative z-10">
        <h3 className="font-display text-2xl font-bold text-center mb-8">Product Specifications</h3>
        <div className="bg-sky-50/60 dark:bg-black/40 backdrop-blur-md rounded-3xl border border-blue-200/50 dark:border-white/10 shadow-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-primary/10 text-foreground font-display text-sm uppercase tracking-wider">
                  <th className="p-5 font-bold border-b border-primary/20">Code</th>
                  <th className="p-5 font-bold border-b border-primary/20">Name</th>
                  <th className="p-5 font-bold border-b border-primary/20">Quality</th>
                  <th className="p-5 font-bold border-b border-primary/20">CAS</th>
                  <th className="p-5 font-bold border-b border-primary/20 whitespace-nowrap">H.S. Code</th>
                  <th className="p-5 font-bold border-b border-primary/20 text-center">Specs. / CoA</th>
                  <th className="p-5 font-bold border-b border-primary/20 text-center">MSDS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200/50 dark:divide-white/10 text-sm md:text-base">
                {tableData.map((row, i) => (
                  <tr 
                    key={i} 
                    className="hover:bg-primary/5 transition-colors duration-200 group"
                  >
                    <td className="p-5 font-semibold text-primary">{row.code}</td>
                    <td className="p-5 font-medium text-foreground/90">{row.name}</td>
                    <td className="p-5 text-muted-foreground">{row.quality}</td>
                    <td className="p-5 text-muted-foreground bg-black/5 dark:bg-white/5 font-mono text-sm">{row.cas}</td>
                    <td className="p-5 text-muted-foreground font-mono text-sm">{row.hsCode}</td>
                    
                    {/* Specs / CoA Column */}
                    <td className="p-5 text-center">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="rounded-full shadow-sm glass hover:bg-white/50 group-hover:border-primary/40 transition-all text-xs h-8"
                      >
                        <FileText className="w-3.5 h-3.5 mr-1.5 text-blue-500" />
                        PDF
                      </Button>
                    </td>
                    
                    {/* MSDS Column */}
                    <td className="p-5 text-center">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="rounded-full shadow-sm glass hover:bg-white/50 group-hover:border-primary/40 transition-all text-xs h-8"
                      >
                        <Download className="w-3.5 h-3.5 mr-1.5 text-green-500" />
                        PDF
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        
        <div className="mt-8 flex justify-center">
          <Link href="/products">
            <Button variant="ghost" className="hover:bg-primary/10 rounded-full font-medium">
              &larr; Back to All Products
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
