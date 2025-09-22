'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Play, Clock, Star, Award, Filter, Search } from 'lucide-react'
import { Header, MobileMenu } from '@/components'
import { useScrollPosition } from '@/hooks/useScrollPosition'

export default function LabsPage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { isScrolled } = useScrollPosition()

  const handleMobileMenuToggle = () => setIsMobileMenuOpen(true)
  const handleMobileMenuClose = () => setIsMobileMenuOpen(false)
  const labs = [
    {
      id: 1,
      title: 'Web Application Pentesting Fundamentals',
      description: 'Learn the basics of web application security testing and vulnerability assessment.',
      difficulty: 'Beginner',
      duration: '45 min',
      category: 'Web Security',
      rating: 4.8,
      students: 1240,
      premium: false
    },
    {
      id: 2,
      title: 'Advanced SQL Injection Techniques',
      description: 'Master advanced SQL injection techniques and defense mechanisms.',
      difficulty: 'Advanced',
      duration: '90 min',
      category: 'Web Security',
      rating: 4.9,
      students: 856,
      premium: true
    },
    {
      id: 3,
      title: 'Network Reconnaissance Lab',
      description: 'Practice network scanning and reconnaissance in a safe environment.',
      difficulty: 'Intermediate',
      duration: '60 min',
      category: 'Network Security',
      rating: 4.7,
      students: 2100,
      premium: false
    },
    {
      id: 4,
      title: 'Cloud Security Assessment',
      description: 'Learn to assess and secure cloud infrastructure configurations.',
      difficulty: 'Intermediate',
      duration: '75 min',
      category: 'Cloud Security',
      rating: 4.6,
      students: 654,
      premium: true
    }
  ]

  const categories = ['All', 'Web Security', 'Network Security', 'Cloud Security', 'Mobile Security', 'Forensics']
  const difficulties = ['All', 'Beginner', 'Intermediate', 'Advanced']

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

      <div className="py-20 px-4 sm:px-6 lg:px-8 mt-16">
        <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Hands-On <span className="text-lime-400">Security Labs</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Practice real-world cybersecurity scenarios in safe, controlled environments. 
            Build practical skills with guided exercises and challenges.
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-8"
        >
          <div className="flex flex-col lg:flex-row gap-4 mb-6">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search labs..."
                className="w-full pl-10 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-lime-500"
              />
            </div>
            
            {/* Category Filter */}
            <select className="px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-lime-500">
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
            
            {/* Difficulty Filter */}
            <select className="px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-lime-500">
              {difficulties.map(difficulty => (
                <option key={difficulty} value={difficulty}>{difficulty}</option>
              ))}
            </select>
          </div>
        </motion.div>

        {/* Labs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {labs.map((lab, index) => (
            <motion.div
              key={lab.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-gray-800 rounded-2xl border border-gray-700 overflow-hidden hover:border-gray-600 transition-colors"
            >
              {/* Lab Header */}
              <div className="p-6 pb-4">
                <div className="flex items-center justify-between mb-3">
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    lab.difficulty === 'Beginner' ? 'bg-green-500/20 text-green-400' :
                    lab.difficulty === 'Intermediate' ? 'bg-yellow-500/20 text-yellow-400' :
                    'bg-red-500/20 text-red-400'
                  }`}>
                    {lab.difficulty}
                  </span>
                  {lab.premium && (
                    <div className="bg-lime-500/20 text-lime-400 px-2 py-1 rounded text-xs font-semibold">
                      PRO
                    </div>
                  )}
                </div>
                
                <h3 className="text-xl font-bold mb-2">{lab.title}</h3>
                <p className="text-gray-300 text-sm mb-4">{lab.description}</p>
                
                <div className="flex items-center gap-4 text-sm text-gray-400 mb-4">
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    {lab.duration}
                  </div>
                  <div className="flex items-center">
                    <Star className="w-4 h-4 mr-1 text-yellow-400" />
                    {lab.rating}
                  </div>
                  <div className="flex items-center">
                    <Award className="w-4 h-4 mr-1" />
                    {lab.students}
                  </div>
                </div>
                
                <div className="text-sm text-lime-400 mb-4">
                  {lab.category}
                </div>
              </div>
              
              {/* Lab Footer */}
              <div className="px-6 pb-6">
                <button className="w-full bg-lime-500 hover:bg-lime-600 text-black font-semibold py-3 px-4 rounded-lg transition-colors flex items-center justify-center">
                  <Play className="w-4 h-4 mr-2" />
                  Start Lab
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-16"
        >
          <h2 className="text-3xl font-bold mb-4">Ready to Practice?</h2>
          <p className="text-xl text-gray-300 mb-8">
            Start with our beginner-friendly labs and work your way up to advanced challenges.
          </p>
          <Link
            href="/get-started"
            className="bg-lime-500 hover:bg-lime-600 text-black px-8 py-4 rounded-lg font-semibold transition-colors inline-flex items-center"
          >
            Get Started
            <Play className="w-5 h-5 ml-2" />
          </Link>
        </motion.div>
        </div>
      </div>
    </div>
  )
}


