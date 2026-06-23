'use client'

import { Navbar } from '@/components/Navbar'
import { Button } from '@/components/ui/button'
import { Download, FileText } from 'lucide-react'
import Link from 'next/link'

export default function CompleteListPage() {
  const productCategories = [
    {
      title: "Iodine & Iodine Compounds",
      data: [
        { code: 'D 001', name: 'Di-iodohydroxyquinoline / Iodoquinol', quality: 'USP', cas: '83-73-8', hsCode: '29334900' },
        { code: 'I 002', name: 'Iodochlorohydroxyquinoline / Clioquinol', quality: 'BP/USP/EP', cas: '130-26-7', hsCode: '29334900' },
        { code: 'I001', name: 'Crude Iodine Prills min. 99.5%', quality: 'BP/USP/EP/ACS', cas: '7553-56-2', hsCode: '28012000' },
        { code: 'P 001', name: 'Potassium Iodide', quality: 'BP/USP/EP', cas: '7681-11-0', hsCode: '28276010' },
        { code: 'P 002', name: 'Potassium Iodide Stabilized/Feed Grade', quality: 'IN HOUSE', cas: '7681-11-0', hsCode: '28276010' },
        { code: 'P 003', name: 'Potassium Iodate', quality: 'FCC', cas: '7758-05-6', hsCode: '28299003' },
        { code: 'S 001', name: 'Sodium Iodide', quality: 'BP/USP/EP', cas: '7681-82-5', hsCode: '28276020' },
        { code: 'C 003', name: 'Calcium Iodate Monohydrate/Anhydrous', quality: 'FCC', cas: '7789-80-2', hsCode: '28299003' },
        { code: 'P 004', name: 'Povidone Iodine', quality: 'BP/USP/EP', cas: '25655-41-8', hsCode: '38084000' },
        { code: 'T 001', name: 'Trimethyloxosulfonium Iodide', quality: 'IN HOUSE', cas: '1774-47-6', hsCode: '29309070' },
        { code: 'C005', name: 'Cuprous Iodide (Copper (I) Iodide)', quality: 'IN HOUSE', cas: '-', hsCode: '28276090' }
      ]
    },
    {
      title: "Piperazine Salts",
      data: [
        { code: 'P 005', name: 'Piperazine Adipate', quality: 'BP/EP', cas: '142-88-1', hsCode: '29333200' },
        { code: 'P 006', name: 'Piperazine Citrate', quality: 'BP/USP/EP', cas: '144-29-6', hsCode: '29333200' },
        { code: 'P 008', name: 'Piperazine Di Hydrochloride/Piperazine Di Hcl', quality: 'BP/EP/USP', cas: '142-64-3', hsCode: '28251010' },
        { code: 'P 007', name: 'Piperazine Hexahydrate/Hydrate', quality: 'BP/EP', cas: '142-63-2', hsCode: '29333909' },
        { code: 'P 009', name: 'Piperazine Phosphate', quality: 'BP//EP', cas: '110-85-0', hsCode: '29162090' }
      ]
    },
    {
      title: "Citrates",
      data: [
        { code: 'F 001', name: 'Ferric Ammonium Citrate', quality: 'BP/EP', cas: '1185-57-5', hsCode: '29181500' },
        { code: 'D 002', name: 'Di-Sodium Hydrogen Citrate', quality: 'BP/EP', cas: '144-33-2', hsCode: '29182910' },
        { code: 'S 002', name: 'Sodium Citrate', quality: 'BP//USP/EP/FCC', cas: '994-36-5', hsCode: '29181520' },
        { code: 'P 010', name: 'Potassium Citrate', quality: 'BP/USP/EP/FCC/JP', cas: '686-84-2', hsCode: '29181510' },
        { code: 'C 001', name: 'Calcium Citrate', quality: 'USP', cas: '813-94-5', hsCode: '29181609' }
      ]
    },
    {
      title: "Psyllium Husk",
      data: [
        { code: 'P 011', name: 'Psyllium Husk Whole/Powder', quality: 'BP/USP/EP', cas: '84961-55-7', hsCode: '12119015' }
      ]
    },
    {
      title: "Phthalylsulphathiazole / Phthalylsufathiazole",
      data: [
        { code: 'P 012', name: 'Phthalylsulphathiazole / Phthalylsufathiazole', quality: 'BP/EP', cas: '85-73-4', hsCode: '29173909' }
      ]
    },
    {
      title: "Chlorhexidine Gluconate 20% Solution",
      data: [
        { code: 'C 002', name: 'Chlorhexidine Gluconate 20% solution', quality: 'BP/USP/EP', cas: '18472-51-0', hsCode: '29212900' }
      ]
    },
    {
      title: "Paracetamol / Acetaminophen",
      data: [
        { code: 'A 001', name: 'Acetaminophen', quality: 'USP', cas: '103-90-2', hsCode: '29222933' },
        { code: 'P 013', name: 'Paracetamol', quality: 'BP/EP', cas: '103-90-2', hsCode: '29222933' }
      ]
    },
    {
      title: "Vitamins",
      data: [
        { code: 'N 001', name: 'Niacin/Nicotinic Acid', quality: 'BP/USP/EP', cas: '59-67-6', hsCode: '29362903' },
        { code: 'N 002', name: 'Niacinamide/Nicotinamide', quality: 'BP/USP/EP', cas: '98-92-0', hsCode: '29362903' }
      ]
    },
    {
      title: "Codeine Phosphate",
      data: [
        { code: 'C 003', name: 'Codeine Phosphate', quality: '-', cas: '52-28-8', hsCode: '30044030' }
      ]
    },
    {
      title: "Others",
      data: [
        { code: 'B 001', name: 'Basic Brilliant Green', quality: 'IN HOUSE', cas: '633-03-4', hsCode: '29362930' },
        { code: 'S 003', name: 'Simvastatin', quality: 'BP/USP/EP', cas: '79902-63-9', hsCode: '84671900' },
        { code: 'M 002', name: 'Metformin Hcl Crystalline/Fine Powder', quality: 'BP/USP/EP', cas: '657-24-9', hsCode: '29211900' },
        { code: 'E 001', name: 'Ethambutol', quality: 'BP/USP/EP', cas: '1070-11-7', hsCode: '30042094' },
        { code: 'P 014', name: 'Pyrazinamide', quality: 'BP/USP/EP', cas: '98-96-4', hsCode: '30042093' },
        { code: 'C 004', name: 'Carvedilol', quality: 'IN HOUSE', cas: '72956-09-03', hsCode: '29222990' },
        { code: 'L 001', name: 'Lisinopril', quality: '-', cas: '83915-83-7', hsCode: '30049071' },
        { code: 'I 004', name: 'Itraconazole Pellets 22%', quality: '-', cas: '84625-61-6', hsCode: '-' },
        { code: 'M 003', name: 'Methyl Paraben', quality: 'BP/USP/EP', cas: '99-76-3', hsCode: '29163101' },
        { code: 'P 015', name: 'Propyl Paraben', quality: 'BP/USP/EP', cas: '94-13-3', hsCode: '29163102' },
        { code: 'I 002', name: 'Isoniazid', quality: 'BP/USP/EP', cas: '54-85-3', hsCode: '29280009' }
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-background elegant-bg pb-20">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-40 pb-16 overflow-hidden flex flex-col items-center justify-center">
        <div className="absolute inset-0 bg-primary/5 dark:bg-primary/10 hero-gradient z-0 pointer-events-none" />
        <div className="container relative z-10 px-4 text-center">
          <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
            <span className="text-sm font-bold tracking-wider uppercase">Master List</span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl lg:text-7xl font-bold mb-6 tracking-tight">
            Complete <span className="gradient-text">Products List</span>
          </h1>
        </div>
      </section>

      {/* Data Tables Wrapper */}
      <div className="container max-w-[1400px] mx-auto px-4 relative z-10 space-y-24">
        {productCategories.map((category, catIndex) => (
          <section key={catIndex}>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-slate-800 dark:text-slate-100 mb-8 border-b-2 border-primary/20 pb-4 inline-block">
              {category.title}
            </h2>
            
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
                    {category.data.map((row, i) => (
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
          </section>
        ))}

        <div className="bg-sky-50/40 dark:bg-black/40 border border-blue-200/50 dark:border-white/10 rounded-3xl p-10 md:p-12 backdrop-blur-md shadow-lg text-center mt-20">
          <p className="text-xl md:text-2xl text-foreground/90 font-medium leading-relaxed max-w-3xl mx-auto">
            The list is not exhaustive and in case you are searching for a product not listed please do not hesitate to contact us.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button size="lg" className="rounded-full px-8 font-bold">Contact Us</Button>
            <Link href="/products">
              <Button variant="outline" size="lg" className="rounded-full px-8 glass hover:bg-sky-50/50 dark:hover:bg-white/10">
                Back to Categories
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
