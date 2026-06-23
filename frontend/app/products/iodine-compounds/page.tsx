'use client'

import { Navbar } from '@/components/Navbar'
import { Button } from '@/components/ui/button'
import { Download, FileText } from 'lucide-react'
import Link from 'next/link'

export default function IodineCompoundsPage() {
  const tableData = [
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

  return (
    <div className="min-h-screen bg-background elegant-bg pb-20">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-40 pb-16 overflow-hidden flex flex-col items-center justify-center">
        <div className="absolute inset-0 bg-primary/5 dark:bg-primary/10 hero-gradient z-0 pointer-events-none" />
        <div className="container relative z-10 px-4 text-center">
          <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
            <span className="text-sm font-bold tracking-wider uppercase">Product Category</span>
          </div>
          <h1 className="font-display text-4xl md:text-6xl font-bold mb-6 tracking-tight">
            Iodine & <span className="gradient-text">Iodine Compounds</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto font-medium leading-relaxed bg-sky-50/30 dark:bg-black/30 backdrop-blur-sm p-6 rounded-2xl border border-blue-200/50 dark:border-white/10 shadow-sm">
            <span className="text-primary font-bold">Amphray</span> has been India's leading manufacturer of Iodine Derivatives / Compounds for more than 40 years.
          </p>
        </div>
      </section>

      {/* Data Table Section */}
      <section className="container max-w-[1400px] mx-auto px-4 relative z-10">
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
