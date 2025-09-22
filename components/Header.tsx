'use client'

import { motion } from 'framer-motion'
import { Menu, User } from 'lucide-react'
import Link from 'next/link'
import type { HeaderProps } from '@/types'
import { NAV_ITEMS } from '@/constants'
import { useAuth } from '@/contexts/AuthContext'

export default function Header({ isScrolled, onMobileMenuToggle }: HeaderProps) {
  const { user, profile, isHydrated } = useAuth()
  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-gray-900/95 backdrop-blur-sm border-b border-gray-700' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 sm:space-x-3 transition-all duration-300 hover:drop-shadow-[0_0_8px_rgba(59,130,246,0.6)]">
            <img src="/logo.jpg" alt="PhantomX Logo" className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl object-cover shadow-sm" />
            <span className="text-white font-bold text-lg sm:text-xl hover:text-blue-bright transition-colors duration-300"><span className='text-blue-bright'>Phan</span>tomX</span>
          </Link>

                     {/* Desktop Navigation */}
           <nav className="hidden md:flex items-center space-x-6 lg:space-x-8">
             {NAV_ITEMS.map((item) => (
               <div key={item.name} className="relative">
                 <Link
                   href={item.href}
                   className={`font-medium text-sm lg:text-base transition-all duration-300 hover:filter ${
                     item.name === 'Under Attack' 
                       ? 'text-red-500 hover:text-red-400 hover:drop-shadow-[0_0_8px_rgba(239,68,68,0.8)]' 
                       : 'text-white hover:text-blue-bright hover:drop-shadow-[0_0_8px_rgba(59,130,246,0.8)]'
                   }`}
                 >
                   {item.name}
                 </Link>
               </div>
             ))}
           </nav>

                     

          {/* Desktop CTA Buttons */}
          <div className="hidden md:flex items-center space-x-3 lg:space-x-4">
            {!isHydrated ? null : user ? (
              <>
                <Link
                  href="/dashboard"
                  className="flex items-center space-x-2 text-white font-medium text-sm lg:text-base transition-all duration-300 hover:text-blue-bright hover:drop-shadow-[0_0_8px_rgba(59,130,246,0.8)]"
                >
                  <User className="w-4 h-4" />
                  <span>Profile</span>
                </Link>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="text-white font-medium text-sm lg:text-base transition-all duration-300 hover:text-blue-bright hover:drop-shadow-[0_0_8px_rgba(59,130,246,0.8)]"
                >
                  Login
                </Link>
                <Link
                  href="/start-trial"
                  className="bg-blue-bright hover:bg-blue-deep text-white px-4 lg:px-6 py-2 rounded-lg font-semibold transition-all duration-300 flex items-center text-sm lg:text-base hover:shadow-[0_0_12px_rgba(59,130,246,0.5)]"
                >
                  Start Trial
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={onMobileMenuToggle}
            className="md:hidden p-2 rounded-lg bg-gray-800/50 hover:bg-gray-700/50 text-white hover:text-blue-bright transition-colors duration-300 hover:drop-shadow-[0_0_8px_rgba(59,130,246,0.6)]"
            aria-label="Open mobile menu"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>
    </motion.header>
  )
}
