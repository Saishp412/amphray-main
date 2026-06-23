'use client'

import { useState, useEffect } from 'react'
import { Search, X, Package } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

const productCategories = [
  { name: "Iodine & Iodine Compounds", slug: "/products", image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=800" },
  { name: "Piperazine Salts", slug: "/products", image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?q=80&w=800" },
  { name: "Citrates", slug: "/products", image: "https://images.unsplash.com/photo-1576086213369-97a306d36557?q=80&w=800" },
  { name: "Psyllium Husk", slug: "/products", image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?q=80&w=800" },
  { name: "Phthalylsulphathiazole", slug: "/products", image: "https://images.unsplash.com/photo-1579154204601-01588f351e67?q=80&w=800" },
  { name: "Chlorhexidine Gluconate 20%", slug: "/products", image: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?q=80&w=800" },
  { name: "Paracetamol", slug: "/products", image: "https://images.unsplash.com/photo-1518152006812-edab29b069ac?q=80&w=800" },
  { name: "Vitamins", slug: "/products", image: "https://images.unsplash.com/photo-1564325724739-bae0bd08762c?q=80&w=800" },
  { name: "Codeine Phosphate", slug: "/products", image: "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?q=80&w=800" },
  { name: "Others", slug: "/products", image: "https://images.unsplash.com/photo-1563213126-a4273aed2016?q=80&w=800" }
]

interface SearchModalProps {
  isOpen: boolean
  onClose: () => void
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('')

  // Close on escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden' // Prevent background scrolling
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'unset'
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const filteredProducts = productCategories.filter(product => 
    product.name.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-32 px-4 sm:px-6">
      {/* Backdrop overlay */}
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity duration-300"
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-200 animate-in fade-in zoom-in-95 duration-300">
        
        {/* Search Header */}
        <div className="relative flex items-center px-6 py-4 border-b border-slate-100 bg-slate-50/50">
          <Search className="w-6 h-6 text-slate-400 shrink-0" />
          <input
            type="text"
            className="flex-1 w-full bg-transparent border-none px-4 py-3 text-2xl font-display text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-0"
            placeholder="Search products..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
          />
          <button 
            onClick={onClose}
            className="p-2 rounded-full hover:bg-slate-200 transition-colors shrink-0"
          >
            <X className="w-6 h-6 text-slate-500" />
          </button>
        </div>

        {/* Results Area */}
        <div className="max-h-[60vh] overflow-y-auto p-4 custom-scrollbar">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {filteredProducts.map((product, idx) => (
                <Link
                  href={product.slug}
                  key={idx}
                  onClick={onClose}
                  className="flex items-center p-3 rounded-2xl hover:bg-blue-50 border border-transparent hover:border-blue-100 transition-all duration-200 group"
                >
                  <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 relative mr-4 shadow-sm border border-slate-200">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-base font-bold text-slate-900 truncate group-hover:text-blue-600 transition-colors">
                      {product.name}
                    </h4>
                    <p className="text-sm text-slate-500 flex items-center mt-1">
                      <Package className="w-3.5 h-3.5 mr-1" />
                      Product Category
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-4 border border-slate-100">
                <Search className="w-10 h-10 text-slate-300" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">No products found</h3>
              <p className="text-slate-500 max-w-sm">
                We couldn't find any products matching "{query}". Try adjusting your search term.
              </p>
            </div>
          )}
        </div>
        
        {/* Footer */}
        <div className="px-6 py-4 border-t border-slate-100 bg-slate-50 text-xs text-slate-500 flex justify-between items-center font-medium">
          <p>Search over our entire product catalog.</p>
          <p className="hidden sm:block">Press <kbd className="px-2 py-1 bg-white border border-slate-200 rounded-md font-mono text-slate-700 shadow-sm">ESC</kbd> to close</p>
        </div>

      </div>
    </div>
  )
}
