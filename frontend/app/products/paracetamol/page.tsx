'use client'

import { Navbar } from '@/components/Navbar'
import { Button } from '@/components/ui/button'
import { Download, FileText, FileBadge } from 'lucide-react'
import Link from 'next/link'

export default function ParacetamolPage() {
  const tableData = [
    { code: 'A 001', name: 'Acetaminophen', quality: 'USP', cas: '103-90-2', hsCode: '29222933' },
    { code: 'P 013', name: 'Paracetamol', quality: 'BP/EP', cas: '103-90-2', hsCode: '29222933' },
  ]

  const dmfList = [
    "Drug Master File No. 5910 of FDA, USA for Acetaminophen USP",
    "DMF No. 1028 from Netherlands",
    "DMF No. TT60-243-13-1 from New Zealand and Taiwan",
    "Certificate of Suitability, Registration No. CEP-96-56 for the European Community"
  ]

  return (
    <div className="min-h-screen bg-background elegant-bg pb-20">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-40 pb-16 overflow-hidden flex flex-col items-center justify-center">
        <div className="absolute inset-0 bg-primary/5 dark:bg-primary/10 hero-gradient z-0 pointer-events-none" />
        <div className="container relative z-10 px-4 text-center">
          <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
            <span className="text-sm font-bold tracking-wider uppercase">Active Pharmaceutical Ingredient</span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight">
            Paracetamol / <span className="gradient-text">Acetaminophen</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto font-medium leading-relaxed bg-sky-50/30 dark:bg-black/30 backdrop-blur-sm p-6 rounded-2xl border border-blue-200/50 dark:border-white/10 shadow-sm mb-12">
            <span className="text-primary font-bold">Amphray</span> was the first Indian Company to have the US Drug Master File for Acetaminophen.
          </p>
          
          <div className="bg-sky-50/50 dark:bg-black/30 backdrop-blur-sm border border-blue-200/50 dark:border-white/10 rounded-3xl p-8 max-w-3xl mx-auto text-left shadow-lg">
            <h3 className="font-display text-2xl font-bold mb-4 border-b border-primary/10 pb-4">Drug Master Files in Possession</h3>
            <ul className="space-y-4">
              {dmfList.map((dmf, index) => (
                <li key={index} className="flex items-start">
                  <FileBadge className="w-5 h-5 text-primary shrink-0 mr-3 mt-0.5" />
                  <span className="text-foreground/90 font-medium">{dmf}</span>
                </li>
              ))}
            </ul>
          </div>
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
