'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Search, X } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { SearchModal } from './SearchModal'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  const isProductsActive = pathname.startsWith('/products')
  const isOverviewActive = pathname.startsWith('/overview')
  const isSolutionsActive = pathname.startsWith('/solutions')
  const isIndustriesActive = pathname.startsWith('/industries')
  const isNewsActive = pathname.startsWith('/news')
  const isBusinessActive = pathname.startsWith('/business')
  const isCareersActive = pathname.startsWith('/careers')
  const isContactActive = pathname.startsWith('/contact')
  const isHomeActive = pathname === '/'

  const activeClass = "bg-[#0F172A] text-white shadow-md px-3 py-1.5 rounded-full transition-all duration-300 font-bold text-xs xl:text-[13px] whitespace-nowrap"
  const inactiveClass = "text-[#0F172A]/70 hover:text-[#0F172A] hover:bg-black/5 hover:shadow-sm px-3 py-1.5 rounded-full transition-all duration-300 font-medium text-xs xl:text-[13px] whitespace-nowrap"

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="fixed top-6 left-0 w-full z-50 flex items-center justify-between px-6 lg:px-12 pointer-events-none">
      
      {/* Massive Brand Logo - Left Aligned */}
      <Link href="/" className={`pointer-events-auto flex items-center justify-center bg-white/95 backdrop-blur-md rounded-full shadow-xl border border-white/60 hover:shadow-2xl transition-all duration-500 ease-in-out group/logo cursor-pointer shrink-0 ${
        scrolled ? 'h-14 lg:h-16 px-6 lg:px-8 hover:scale-105 translate-x-12 xl:translate-x-32' : 'h-24 lg:h-28 px-10 lg:px-14 hover:scale-[1.02] translate-x-0'
      }`}>
          <Image 
            src="/download.png" 
            alt="G. Amphray Laboratories" 
            width={480} 
            height={120} 
            className={`w-auto object-contain transition-all duration-500 ease-in-out group-hover:scale-[1.02] ${
              scrolled ? 'h-8 lg:h-10' : 'h-16 lg:h-20'
            }`}
            priority
          />
      </Link>

      {/* Navigation Links - Center Pill */}
      <nav className={`pointer-events-auto transition-all duration-500 rounded-full flex items-center p-2 w-auto hover:shadow-2xl ${
        scrolled 
          ? 'bg-white/80 backdrop-blur-xl shadow-lg border border-white/60' 
          : 'bg-white/60 backdrop-blur-lg border border-white/40 shadow-md'
      }`}>

        {/* Links cluster with its own transparent glass padding */}
        <div className="hidden xl:flex items-center space-x-1 bg-white/40 backdrop-blur-md p-1.5 rounded-full border border-white/60 shadow-inner flex-nowrap shrink overflow-hidden">
          <Link href="/#home" className={isHomeActive ? activeClass : inactiveClass}>Home</Link>
          <Link href="/overview" className={isOverviewActive ? activeClass : inactiveClass}>Overview</Link>
          <Link href="/products" className={isProductsActive ? activeClass : inactiveClass}>Products</Link>
          <Link href="/solutions" className={isSolutionsActive ? activeClass : inactiveClass}>Amphray Solutions</Link>
          <Link href="/industries" className={pathname.startsWith('/industries') ? activeClass : inactiveClass}>Industries Served</Link>
          <Link href="/news" className={isNewsActive ? activeClass : inactiveClass}>News Room</Link>
          <Link href="/business" className={isBusinessActive ? activeClass : inactiveClass}>Business Development</Link>
          <Link href="/careers" className={isCareersActive ? activeClass : inactiveClass}>Careers</Link>
          <Link href="/contact" className={isContactActive ? activeClass : inactiveClass}>Contact Us</Link>
        </div>

        <div className="flex items-center md:space-x-2 shrink-0 md:ml-3">
          {/* CTA Button */}
          <button onClick={() => setIsSearchOpen(true)} className="hidden md:flex items-center relative overflow-hidden group/btn rounded-full px-5 py-2 bg-[#0F172A] hover:bg-primary shadow-lg transition-all hover:-translate-y-0.5 text-white h-10 border-none cursor-pointer">
            <span className="relative z-10 font-bold text-sm tracking-tight">Search Products</span>
            <Search className="w-4 h-4 ml-2 group-hover/btn:rotate-12 group-hover/btn:scale-110 transition-transform relative z-10 text-white" />
          </button>

          {/* Mobile menu button */}
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="xl:hidden rounded-full hover:bg-white/30 transition-colors relative z-50 flex items-center justify-center"
          >
            <div className="w-5 h-3.5 flex flex-col justify-between">
              <div className={`w-full h-[2px] bg-foreground transform transition-all duration-300 origin-left ${isMobileMenuOpen ? 'rotate-45 translate-x-1' : ''}`} />
              <div className={`w-full h-[2px] bg-foreground transform transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : ''}`} />
              <div className={`w-full h-[2px] bg-foreground transform transition-all duration-300 origin-left ${isMobileMenuOpen ? '-rotate-45 translate-x-1' : ''}`} />
            </div>
          </Button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 z-40 bg-[#0F172A]/95 backdrop-blur-xl xl:hidden flex flex-col pt-24 px-8 overflow-y-auto pointer-events-auto transition-all duration-500 origin-top ${isMobileMenuOpen ? 'opacity-100 scale-y-100' : 'opacity-0 scale-y-0 pointer-events-none'}`}>
        
        {/* Explicit Close Button inside overlay */}
        <div className="flex justify-end mb-8">
          <button 
            onClick={() => setIsMobileMenuOpen(false)}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
          >
            <X className="w-8 h-8 text-white" />
          </button>
        </div>

        <div className="flex flex-col space-y-6 pb-12">
          <Link href="/#home" onClick={() => setIsMobileMenuOpen(false)} className={`text-2xl font-display font-bold ${isHomeActive ? 'text-cyan-400' : 'text-white'}`}>Home</Link>
          <Link href="/overview" onClick={() => setIsMobileMenuOpen(false)} className={`text-2xl font-display font-bold ${isOverviewActive ? 'text-cyan-400' : 'text-white'}`}>Overview</Link>
          <Link href="/products" onClick={() => setIsMobileMenuOpen(false)} className={`text-2xl font-display font-bold ${isProductsActive ? 'text-cyan-400' : 'text-white'}`}>Products</Link>
          <Link href="/solutions" onClick={() => setIsMobileMenuOpen(false)} className={`text-2xl font-display font-bold ${isSolutionsActive ? 'text-cyan-400' : 'text-white'}`}>Amphray Solutions</Link>
          <Link href="/industries" onClick={() => setIsMobileMenuOpen(false)} className={`text-2xl font-display font-bold ${pathname.startsWith('/industries') ? 'text-cyan-400' : 'text-white'}`}>Industries Served</Link>
          <Link href="/news" onClick={() => setIsMobileMenuOpen(false)} className={`text-2xl font-display font-bold ${isNewsActive ? 'text-cyan-400' : 'text-white'}`}>News Room</Link>
          <Link href="/business" onClick={() => setIsMobileMenuOpen(false)} className={`text-2xl font-display font-bold ${isBusinessActive ? 'text-cyan-400' : 'text-white'}`}>Business Development</Link>
          <Link href="/careers" onClick={() => setIsMobileMenuOpen(false)} className={`text-2xl font-display font-bold ${isCareersActive ? 'text-cyan-400' : 'text-white'}`}>Careers</Link>
          <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)} className={`text-2xl font-display font-bold ${isContactActive ? 'text-cyan-400' : 'text-white'}`}>Contact Us</Link>
          
          <button onClick={() => { setIsMobileMenuOpen(false); setIsSearchOpen(true); }} className="mt-8 flex items-center justify-center w-full py-4 bg-primary hover:bg-blue-600 transition-colors text-white rounded-2xl font-bold text-lg">
            <Search className="w-5 h-5 mr-2" /> Search Products
          </button>
        </div>
      </div>

      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </div>
  )
}
