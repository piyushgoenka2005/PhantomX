'use client'

import { useScrollPosition } from '@/hooks/useScrollPosition'
import { motion } from 'framer-motion'
import { Rocket, Shield, Users } from 'lucide-react'
import { useState } from 'react'
import { Header, MobileMenu } from '@/components'

export default function DiscoverUnstoppablePage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { isScrolled } = useScrollPosition()

  const handleMobileMenuToggle = () => setIsMobileMenuOpen(true)
  const handleMobileMenuClose = () => setIsMobileMenuOpen(false)

  return (
    <div className="min-h-screen bg-gray-900 pt-20 pb-12">
      <Header 
          isScrolled={isScrolled} 
          onMobileMenuToggle={handleMobileMenuToggle} 
        />
        
        <MobileMenu 
          isOpen={isMobileMenuOpen} 
          onClose={handleMobileMenuClose} 
        />
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12 mt-12"
        >
          <div className="bg-lime-500 text-black text-sm font-bold px-4 py-2 rounded-full inline-block mb-4">
            BECOME UNSTOPPABLE
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Discover How We Make You <span className="text-lime-500">Unstoppable</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Take our comprehensive assessment to get a personalized cybersecurity learning path that transforms you into an unstoppable security professional.
          </p>
        </motion.div>

        {/* Three Main Offerings */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16"
        >
          {/* 1. The Everyday Defender */}
          <div className="bg-gradient-to-br from-red-500/10 via-red-600/5 to-red-700/10 border border-red-500/20 rounded-2xl p-8 hover:border-red-400/40 transition-all duration-300 group flex flex-col h-full">
            <div className="text-center mb-6 flex-shrink-0">
              <div className="bg-red-500/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-red-500/30 transition-colors">
                <Shield className="w-8 h-8 text-red-400" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">The Everyday Defender</h2>
              <h3 className="text-lg font-semibold text-red-300 mb-3 italic leading-tight">Be Fearless Online. We make safety feel like a game.</h3>
              <p className="text-gray-300 text-sm leading-relaxed h-12 flex items-center justify-center">
                PhantomX turns cyber defense into daily wins—simple, multilingual, and friendly for every age.
              </p>
            </div>
            
            <div className="mb-6 flex-grow">
              <h4 className="text-white font-semibold mb-3 text-center">What you get</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start">
                  <span className="text-red-400 mr-2">•</span>
                  <span className="text-gray-300"><strong>1-Tap Safety Scan (30s)</strong></span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-400 mr-2">•</span>
                  <span className="text-gray-300"><strong>Scam Radar</strong></span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-400 mr-2">•</span>
                  <span className="text-gray-300"><strong>Private Browser</strong></span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-400 mr-2">•</span>
                  <span className="text-gray-300"><strong>Family Shield</strong></span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-400 mr-2">•</span>
                  <span className="text-gray-300"><strong>Offline AI</strong></span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-400 mr-2">•</span>
                  <span className="text-gray-300"><strong>Multilingual UI</strong></span>
                </li>
              </ul>
            </div>
            
            <div className="text-center mt-auto">
              <button className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors group-hover:scale-105 transform">
                Start Family Shield
              </button>
            </div>
          </div>

          {/* 2. The Business Guardian */}
          <div className="bg-gradient-to-br from-yellow-500/10 via-yellow-600/5 to-yellow-700/10 border border-yellow-500/20 rounded-2xl p-8 hover:border-yellow-400/40 transition-all duration-300 group flex flex-col h-full">
            <div className="text-center mb-6 flex-shrink-0">
              <div className="bg-yellow-500/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-yellow-500/30 transition-colors">
                <Users className="w-8 h-8 text-yellow-400" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">The Business Guardian</h2>
              <h3 className="text-lg font-semibold text-yellow-300 mb-3 italic leading-tight">Turn your company into a Digital Fortress.</h3>
              <p className="text-gray-300 text-sm leading-relaxed h-12 flex items-center justify-center">
                Fraud defense, employee readiness, and audit-ready proof—without slowing the business.
              </p>
            </div>
            
            <div className="mb-6 flex-grow">
              <h4 className="text-white font-semibold mb-3 text-center">What you get</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start">
                  <span className="text-yellow-400 mr-2">•</span>
                  <span className="text-gray-300"><strong>Risk Audit</strong></span>
                </li>
                <li className="flex items-start">
                  <span className="text-yellow-400 mr-2">•</span>
                  <span className="text-gray-300"><strong>Invoice/GST Validator</strong></span>
                </li>
                <li className="flex items-start">
                  <span className="text-yellow-400 mr-2">•</span>
                  <span className="text-gray-300"><strong>Payment Link Verifier</strong></span>
                </li>
                <li className="flex items-start">
                  <span className="text-yellow-400 mr-2">•</span>
                  <span className="text-gray-300"><strong>QR Authenticity Check</strong></span>
                </li>
                <li className="flex items-start">
                  <span className="text-yellow-400 mr-2">•</span>
                  <span className="text-gray-300"><strong>Team Shield App</strong></span>
                </li>
                <li className="flex items-start">
                  <span className="text-yellow-400 mr-2">•</span>
                  <span className="text-gray-300"><strong>Threat Dashboard</strong></span>
                </li>
              </ul>
            </div>
            
            <div className="text-center mt-auto">
              <button className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors group-hover:scale-105 transform">
                Book a Demo
              </button>
            </div>
          </div>

          {/* 3. PHANTOMX ACADEMY */}
          <div className="bg-gradient-to-br from-green-500/10 via-green-600/5 to-green-700/10 border border-green-500/20 rounded-2xl p-8 hover:border-green-400/40 transition-all duration-300 group flex flex-col h-full">
            <div className="text-center mb-6 flex-shrink-0">
              <div className="bg-green-500/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-green-500/30 transition-colors">
                <Rocket className="w-8 h-8 text-green-400" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">PHANTOMX ACADEMY</h2>
              <h3 className="text-lg font-semibold text-green-300 mb-3 leading-tight">Crafting next gen cyber leaders</h3>
              <p className="text-gray-300 text-sm leading-relaxed h-12 flex items-center justify-center">
                Campus-scale protection, citizen-grade privacy, and a talent pipeline that strengthens your ecosystem.
              </p>
            </div>
            
            <div className="mb-6 flex-grow">
              <h4 className="text-white font-semibold mb-3 text-center">What you get</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">•</span>
                  <span className="text-gray-300">Beginner → Advanced Cybersecurity Tracks</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">•</span>
                  <span className="text-gray-300">Startup Development Track</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">•</span>
                  <span className="text-gray-300">Hybrid Bootcamps & Monthly Offline Labs</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">•</span>
                  <span className="text-gray-300">Mentored Cohorts & Office Hours</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">•</span>
                  <span className="text-gray-300">Micro-certifications with verified badges</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">•</span>
                  <span className="text-gray-300">Core Learning Model</span>
                </li>
              </ul>
            </div>
            
            <div className="text-center mt-auto">
              <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors group-hover:scale-105 transform">
                Join Academy
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
