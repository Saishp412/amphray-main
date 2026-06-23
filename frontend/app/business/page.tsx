'use client'

import { useState, useEffect, useRef } from 'react'
import { Navbar } from '@/components/Navbar'
import { Building2, Mail, Phone, MapPin, User, FileText, Send, Building, Globe, Briefcase, Target, TrendingUp, Lightbulb } from 'lucide-react'
import { Button } from '@/components/ui/button'

// Captcha Component internal to this file to handle the security verification
function CaptchaBox({ onVerify }: { onVerify: (isValid: boolean) => void }) {
  const [targetCode, setTargetCode] = useState('')
  const [inputCode, setInputCode] = useState('')
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')

  useEffect(() => {
    setTargetCode(Math.random().toString(36).substring(2, 8).toUpperCase())
  }, [])

  const handleVerify = (e: React.MouseEvent) => {
    e.preventDefault()
    if (inputCode.toUpperCase() === targetCode) {
      setStatus('success')
      onVerify(true)
    } else {
      setStatus('error')
      onVerify(false)
      // generate a new one on failure
      setTargetCode(Math.random().toString(36).substring(2, 8).toUpperCase())
      setInputCode('')
    }
  }

  return (
    <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl shadow-sm flex flex-col sm:flex-row items-center gap-6">
      <div className="flex flex-col space-y-2">
        <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Verification Code</span>
        <div className="bg-white py-3 px-8 rounded-xl text-3xl font-bold tracking-[0.2em] text-cyan-600 border border-slate-200 select-none relative overflow-hidden shadow-inner">
          {/* Captcha noise overlay */}
          <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIi8+CjxyZWN0IHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGZpbGw9IiMwMDAiLz4KPC9zdmc+')] mix-blend-multiply" />
          <span className="relative z-10 strike-through line-through decoration-slate-400 decoration-2">{targetCode || '------'}</span>
        </div>
      </div>
      
      <div className="flex-1 w-full relative">
        <input 
          type="text" 
          placeholder="Enter Code..." 
          maxLength={6}
          value={inputCode}
          onChange={(e) => {
            setInputCode(e.target.value)
            if (status !== 'idle') setStatus('idle')
          }}
          disabled={status === 'success'}
          className="w-full h-14 bg-white border border-slate-200 rounded-xl px-5 font-bold text-lg tracking-wider text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent disabled:opacity-50 transition-all shadow-sm"
        />
        {status === 'success' && (
          <div className="absolute right-4 top-1/2 -translate-y-1/2 text-emerald-500">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
          </div>
        )}
      </div>

      <Button 
        onClick={handleVerify}
        disabled={status === 'success'}
        variant={status === 'success' ? 'default' : 'secondary'}
        className={`w-full sm:w-auto h-14 px-8 text-lg font-bold rounded-xl ${status === 'success' ? 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-lg' : 'bg-slate-200 text-slate-700 hover:bg-slate-300'}`}
      >
        {status === 'success' ? 'Verified!' : 'Verify'}
      </Button>
    </div>
  )
}

export default function BusinessPage() {
  const [mounted, setMounted] = useState(false)
  const [isVerified, setIsVerified] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [visibleElements, setVisibleElements] = useState<string[]>([])
  const observerRef = useRef<IntersectionObserver | null>(null)

  useEffect(() => {
    setMounted(true)
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('data-animate') || ''
            if (id) {
              setVisibleElements((prev) => [...prev, id])
            }
          }
        });
      },
      { threshold: 0.1 }
    )

    const elements = document.querySelectorAll('[data-animate]')
    elements.forEach((el) => observerRef.current?.observe(el))

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect()
      }
    }
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!isVerified) {
      alert("Please complete the verification captcha first.")
      return;
    }
    // Simulate API call
    setTimeout(() => {
      setIsSubmitted(true)
    }, 800)
  }

  return (
    <div className="min-h-screen bg-slate-50 selection:bg-primary selection:text-white pb-32">
      <Navbar />

      {/* Cinematic Massive Hero (High Contrast Dark Edition) */}
      <section className="relative min-h-[85vh] flex items-center pt-56 pb-12 overflow-hidden border-b border-white/5 bg-[#0F172A]">
        <div className="absolute inset-0 z-0">
          <div 
            className="w-full h-[120%] object-cover opacity-30 mix-blend-luminosity transform scale-105"
            style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=2000&auto=format&fit=crop')",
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
                <Briefcase className="w-4 h-4" /> Collaboration
              </div>
              <h1 className={`font-display text-7xl md:text-8xl lg:text-[9rem] leading-[0.9] font-black text-white mb-8 tracking-tighter transition-all duration-1000 delay-150 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                Business <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Dev.</span>
              </h1>
              <p className={`text-2xl md:text-3xl text-slate-300 font-light leading-relaxed max-w-xl transition-all duration-1000 delay-300 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                Partner with us to explore opportunities for <strong className="text-white font-semibold">expansion and growth</strong>.
              </p>
            </div>

            {/* Right Side - Key Focus Areas List */}
            <div className={`hidden lg:block lg:w-5/12 relative transition-all duration-[1500ms] delay-500 ${mounted ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}>
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-transparent pointer-events-none" />
                
                <h3 className="text-cyan-400 font-bold tracking-widest uppercase text-xs mb-8 flex items-center">
                  <Target className="w-4 h-4 mr-2" /> Key Focus Areas
                </h3>

                <div className="space-y-5 relative z-10">
                  {[
                    "Strategic Partnerships",
                    "Supplier Collaborations",
                    "Market Expansion",
                    "Contract Manufacturing",
                    "Raw Material Sourcing"
                  ].map((area, idx) => (
                    <div key={idx} className="flex items-center group cursor-default">
                      <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mr-4 group-hover:bg-cyan-500/20 group-hover:border-cyan-500/30 transition-colors">
                        <span className="text-cyan-400 text-xs font-bold">{idx + 1}</span>
                      </div>
                      <span className="text-slate-300 font-medium group-hover:text-white transition-colors text-lg">
                        {area}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Content Section (Light Theme) */}
      <section className="container max-w-5xl mx-auto px-8 relative z-10 space-y-16 mt-16">
        
        {/* Intro */}
        <div 
          data-animate="business-intro"
          className={`bg-white border border-slate-100 rounded-3xl p-10 lg:p-14 shadow-xl transition-all duration-1000 transform hover:shadow-2xl ${
            visibleElements.includes('business-intro') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          <div className="flex items-start gap-6 mb-6">
             <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center shrink-0">
               <TrendingUp className="w-8 h-8 text-blue-500" />
             </div>
             <h2 className="font-display text-3xl font-bold text-slate-900 mt-3">Mutual Growth</h2>
          </div>
          <p className="text-xl text-slate-600 leading-relaxed font-medium mb-8">
            Amphray excels in identifying the customers' future needs and evolving business strategies in sync with your goals. If you are seeking opportunities for expansion and growth, trust Amphray's four decades of invaluable experience and uncompromising commitment towards Quality to give you the innovative edge in widening your horizons. The company is proactive in its endeavor to nurturing long-term and mutually satisfying relationships with customers and suppliers.
          </p>
          <div className="flex items-start gap-6">
             <div className="w-16 h-16 rounded-2xl bg-cyan-50 flex items-center justify-center shrink-0">
               <Lightbulb className="w-8 h-8 text-cyan-500" />
             </div>
             <p className="text-xl text-slate-600 leading-relaxed font-medium mt-3">
               The company is keen to partner with suppliers/ vendors of high quality raw materials for supply to Amphray's manufacturing units. To partner with Amphray or if you have any other ideas for possible collaboration, please fill this form:
             </p>
          </div>
        </div>

        {/* Form Container */}
        <div 
          id="form-section" 
          data-animate="business-form"
          className={`bg-white border border-slate-100 shadow-2xl rounded-3xl overflow-hidden transition-all duration-1000 transform ${
            visibleElements.includes('business-form') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          <div className="bg-gradient-to-r from-blue-600 to-cyan-500 px-10 py-8">
            <h2 className="font-display text-4xl font-bold text-white flex items-center">
              <Building2 className="w-10 h-10 mr-4 opacity-90" />
              Collaboration Proposal
            </h2>
          </div>
          
          {isSubmitted ? (
            <div className="p-20 text-center bg-white">
              <div className="w-32 h-32 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
                <svg className="w-16 h-16 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
              </div>
              <h3 className="text-4xl font-display font-bold mb-4 text-slate-900">Proposal Submitted!</h3>
              <p className="text-xl text-slate-600 max-w-lg mx-auto leading-relaxed">Your business inquiry has been successfully received. Our partnership team will review your details and contact you shortly.</p>
              <Button onClick={() => window.scrollTo(0,0)} className="mt-10 h-14 px-8 text-lg rounded-full shadow-lg hover:shadow-xl transition-all">Back to top</Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="p-10 lg:p-14 space-y-8 bg-white">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Company Name <span className="text-red-500">*</span></label>
                  <div className="relative group">
                    <Building className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-cyan-500 transition-colors" />
                    <input required type="text" className="w-full h-14 bg-slate-50 border border-slate-200 rounded-xl pl-12 pr-4 text-slate-900 font-medium placeholder-slate-400 focus:bg-white focus:ring-2 focus:ring-cyan-500 focus:border-transparent focus:outline-none transition-all shadow-sm" placeholder="e.g. Acme Corp" />
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Contact Person <span className="text-red-500">*</span></label>
                  <div className="relative group">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-cyan-500 transition-colors" />
                    <input required type="text" className="w-full h-14 bg-slate-50 border border-slate-200 rounded-xl pl-12 pr-4 text-slate-900 font-medium placeholder-slate-400 focus:bg-white focus:ring-2 focus:ring-cyan-500 focus:border-transparent focus:outline-none transition-all shadow-sm" placeholder="John Doe" />
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Phone <span className="text-red-500">*</span></label>
                  <div className="relative group">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-cyan-500 transition-colors" />
                    <input required type="tel" className="w-full h-14 bg-slate-50 border border-slate-200 rounded-xl pl-12 pr-4 text-slate-900 font-medium placeholder-slate-400 focus:bg-white focus:ring-2 focus:ring-cyan-500 focus:border-transparent focus:outline-none transition-all shadow-sm" placeholder="+1 (555) 000-0000" />
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Fax</label>
                  <div className="relative group">
                    <FileText className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-cyan-500 transition-colors" />
                    <input type="text" className="w-full h-14 bg-slate-50 border border-slate-200 rounded-xl pl-12 pr-4 text-slate-900 font-medium placeholder-slate-400 focus:bg-white focus:ring-2 focus:ring-cyan-500 focus:border-transparent focus:outline-none transition-all shadow-sm" placeholder="Optional" />
                  </div>
                </div>

                <div className="space-y-3 col-span-1 md:col-span-2">
                  <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Email <span className="text-red-500">*</span></label>
                  <div className="relative group">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-cyan-500 transition-colors" />
                    <input required type="email" className="w-full h-14 bg-slate-50 border border-slate-200 rounded-xl pl-12 pr-4 text-slate-900 font-medium placeholder-slate-400 focus:bg-white focus:ring-2 focus:ring-cyan-500 focus:border-transparent focus:outline-none transition-all shadow-sm" placeholder="john@company.com" />
                  </div>
                </div>

                <div className="space-y-3 col-span-1 md:col-span-2">
                  <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Website</label>
                  <div className="relative group">
                    <Globe className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-cyan-500 transition-colors" />
                    <input type="url" className="w-full h-14 bg-slate-50 border border-slate-200 rounded-xl pl-12 pr-4 text-slate-900 font-medium placeholder-slate-400 focus:bg-white focus:ring-2 focus:ring-cyan-500 focus:border-transparent focus:outline-none transition-all shadow-sm" placeholder="https://www.company.com" />
                  </div>
                </div>

                <div className="space-y-3 col-span-1 md:col-span-2">
                  <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Address <span className="text-red-500">*</span></label>
                  <div className="relative group">
                    <MapPin className="absolute left-4 top-5 w-5 h-5 text-slate-400 group-focus-within:text-cyan-500 transition-colors" />
                    <textarea required rows={3} className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-12 pr-4 pt-4 pb-4 text-slate-900 font-medium placeholder-slate-400 focus:bg-white focus:ring-2 focus:ring-cyan-500 focus:border-transparent focus:outline-none resize-none transition-all shadow-sm" placeholder="Street address..." />
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">City <span className="text-red-500">*</span></label>
                  <input required type="text" className="w-full h-14 bg-slate-50 border border-slate-200 rounded-xl px-5 text-slate-900 font-medium placeholder-slate-400 focus:bg-white focus:ring-2 focus:ring-cyan-500 focus:border-transparent focus:outline-none transition-all shadow-sm" placeholder="City" />
                </div>
                
                <div className="space-y-3">
                  <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Country <span className="text-red-500">*</span></label>
                  <select required defaultValue="" className="w-full h-14 bg-slate-50 border border-slate-200 rounded-xl px-5 text-slate-900 font-medium focus:bg-white focus:ring-2 focus:ring-cyan-500 focus:border-transparent focus:outline-none transition-all shadow-sm appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%2394a3b8%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E')] bg-[length:12px_12px] bg-no-repeat bg-[position:right_1.5rem_center]">
                    <option value="" disabled>Select a country</option>
                    <option value="India">India</option>
                    <option value="Germany">Germany</option>
                    <option value="USA">United States</option>
                    <option value="UK">United Kingdom</option>
                    <option value="China">China</option>
                    <option value="Japan">Japan</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="space-y-3 col-span-1 md:col-span-2 mt-4">
                  <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Company Details / Plans for Collaboration <span className="text-red-500">*</span></label>
                  <textarea required rows={5} className="w-full bg-slate-50 border border-slate-200 rounded-xl p-5 text-slate-900 font-medium placeholder-slate-400 focus:bg-white focus:ring-2 focus:ring-cyan-500 focus:border-transparent focus:outline-none resize-none transition-all shadow-sm" placeholder="Please describe how we can collaborate..." />
                </div>

              </div>

              <div className="pt-8 mt-8 border-t border-slate-100">
                <CaptchaBox onVerify={(valid) => setIsVerified(valid)} />
              </div>

              <div className="pt-8 flex justify-end">
                <Button 
                  type="submit" 
                  size="lg" 
                  className={`h-16 px-10 text-xl font-bold rounded-xl transition-all shadow-xl group ${isVerified ? 'bg-blue-600 hover:bg-blue-700 text-white hover:-translate-y-1 hover:shadow-2xl' : 'bg-slate-200 text-slate-400 cursor-not-allowed opacity-70 shadow-none'}`}
                >
                  <Send className={`w-6 h-6 mr-3 ${isVerified ? 'group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform' : ''}`} />
                  Submit Proposal
                </Button>
              </div>

            </form>
          )}
        </div>

      </section>
    </div>
  )
}
