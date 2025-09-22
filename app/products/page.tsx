'use client'

import { useState } from 'react'
import { Header, MobileMenu, Footer } from '@/components'
import ModernProductsPage from '@/components/ModernProductsPage'
import { useScrollPosition } from '@/hooks/useScrollPosition'

export default function ProductsPageRoute() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { isScrolled } = useScrollPosition()

  const handleMobileMenuToggle = () => setIsMobileMenuOpen(true)
  const handleMobileMenuClose = () => setIsMobileMenuOpen(false)

  return (
    <main className="min-h-screen overflow-x-hidden">
      <Header 
        isScrolled={isScrolled} 
        onMobileMenuToggle={handleMobileMenuToggle} 
      />
      
      <MobileMenu 
        isOpen={isMobileMenuOpen} 
        onClose={handleMobileMenuClose} 
      />

      <ModernProductsPage />
    </main>
  )
}
