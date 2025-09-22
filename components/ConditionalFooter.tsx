'use client'

import { usePathname } from 'next/navigation'
import Footer from './Footer'

export function ConditionalFooter() {
  const pathname = usePathname()
  
  // Hide footer on authentication pages
  const hideFooterPaths = ['/login', '/register', '/forgot-password']
  
  if (hideFooterPaths.includes(pathname)) {
    return null
  }
  
  return <Footer />
}
