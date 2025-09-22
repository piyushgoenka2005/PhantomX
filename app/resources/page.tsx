'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { 
  FileText, 
  Users, 
  BookOpen, 
  ArrowRight,
  Award,
} from 'lucide-react'
import { Header, MobileMenu } from '@/components'
import { useScrollPosition } from '@/hooks/useScrollPosition'

export default function ResourcesPage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { isScrolled } = useScrollPosition()

  const handleMobileMenuToggle = () => setIsMobileMenuOpen(true)
  const handleMobileMenuClose = () => setIsMobileMenuOpen(false)
  const resourceCategories = [
    {
      icon: FileText,
      title: 'Documentation & Guides',
      description: 'Comprehensive guides and documentation for all our platforms',
      items: ['Getting Started Guide', 'API Documentation', 'Best Practices', 'Troubleshooting'],
      color: 'blue'
    },
    {
      icon: Users,
      title: 'Community',
      description: 'Connect with fellow cybersecurity professionals',
      items: ['Discussion Forums', 'Discord Community', 'User Groups', 'Expert AMAs'],
      color: 'green'
    },
    {
      icon: BookOpen,
      title: 'Learning Materials',
      description: 'Educational content and training resources',
      items: ['Video Tutorials', 'Webinars', 'Case Studies', 'White Papers'],
      color: 'purple'
    },
    {
      icon: Award,
      title: 'Certifications',
      description: 'Professional certifications and assessments',
      items: ['CWES Certification', 'Skill Assessments', 'Badge Programs', 'Certificate Validation'],
      color: 'yellow'
    }
  ]

  const latestResources = [
    {
      type: 'Blog Post',
      title: 'On-Device, Offline, Untouchable: The Privacy Advantage That Wins Trust',
      description: 'See why keeping sensitive data on-device—and offline—creates unbreakable trust with customers',
      date: '2025-01-15',
      readTime: '8 min read'
    },
    {
      type: 'Blog Post',
      title: 'Stop the Swap: How QR & Payment-First Security Will Save India’s Small Businesses',
      description: 'Discover how securing digital payments protects MSMEs from scams that drain trust and revenue',
      date: '2025-01-12',
      readTime: '45 min watch'
    },
    {
      type: 'Blog Post',
      title: 'Gamified Defense: Why Training People Beats Buying More Tools',
      description: 'Learn how interactive, gamified security drills make your team the strongest firewall you can build',
      date: '2025-01-10',
      readTime: '15 min read'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Header 
        isScrolled={isScrolled} 
        onMobileMenuToggle={handleMobileMenuToggle} 
      />
      
      <MobileMenu 
        isOpen={isMobileMenuOpen} 
        onClose={handleMobileMenuClose} 
      />

      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 mt-16">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            Cybersecurity <span className="text-lime-400">Resources</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto"
          >
            Access comprehensive cybersecurity resources, community support, 
            and educational content to advance your skills and knowledge.
          </motion.p>
        </div>
      </section>

      {/* Resource Categories */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-3xl font-bold text-center mb-12"
          >
            Explore Our Resources
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {resourceCategories.map((category, index) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gray-800 rounded-2xl p-8 border border-gray-700 hover:border-gray-600 transition-colors"
              >
                <div className="flex items-center mb-6">
                  <div className={`p-3 rounded-lg bg-${category.color}-500/20 mr-4`}>
                    <category.icon className={`w-8 h-8 text-${category.color}-400`} />
                  </div>
                  <h3 className="text-2xl font-bold">{category.title}</h3>
                </div>
                <p className="text-gray-300 mb-6">{category.description}</p>
                <ul className="space-y-2">
                  {category.items.map((item, idx) => (
                    <li key={idx} className="flex items-center">
                      <ArrowRight className="w-4 h-4 text-lime-400 mr-3" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Resources */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-800">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-3xl font-bold text-center mb-12"
          >
            Latest Resources
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {latestResources.map((resource, index) => (
              <motion.div
                key={resource.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gray-900 rounded-2xl p-6 border border-gray-700 hover:border-gray-600 transition-colors"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="bg-lime-500/20 text-lime-400 px-3 py-1 rounded-full text-sm font-semibold">
                    {resource.type}
                  </span>
                  <span className="text-gray-400 text-sm">{resource.readTime}</span>
                </div>
                <h3 className="text-xl font-bold mb-3">{resource.title}</h3>
                <p className="text-gray-300 mb-4">{resource.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400 text-sm">{resource.date}</span>
                  <Link
                    href="#"
                    className="text-lime-400 hover:text-lime-300 transition-colors flex items-center"
                  >
                    Read More
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl font-bold mb-6">
              Ready to Start Learning?
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Join thousands of cybersecurity professionals advancing their skills with PhantomX.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/get-started"
                className="bg-lime-500 hover:bg-lime-600 text-black px-8 py-4 rounded-lg font-semibold transition-colors flex items-center justify-center"
              >
                Get Started
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
              <Link
                href="/login"
                className="border border-gray-600 hover:border-gray-400 text-white px-8 py-4 rounded-lg font-semibold transition-colors flex items-center justify-center"
              >
                Sign In
                <Users className="w-5 h-5 ml-2" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}


