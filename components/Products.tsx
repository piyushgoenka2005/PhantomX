'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ArrowRight, Shield, Target, Globe, Zap, User } from 'lucide-react'
import Link from 'next/link'
import { PRODUCTS } from '@/constants'

export default function Products() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  // Use products from constants, but take first 6 for display
  const productCategories = PRODUCTS.slice(0, 6);

  return (
    <section className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            <span className="blue-gradient">PhantomX</span> Product Suite
          </h2>
          <p className="text-xl text-blue-cerulean max-w-3xl mx-auto">
            Comprehensive cybersecurity solutions powered by AI, designed to protect, detect, and respond to modern threats across all digital environments.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {productCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="bg-gray-800 rounded-2xl p-8 border border-gray-700 hover:border-blue-bright/50 transition-all duration-300"
            >
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-blue-bright rounded-lg flex items-center justify-center mr-4">
                  <category.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white">{category.title}</h3>
              </div>

              <p className="text-blue-cerulean mb-6 leading-relaxed">
                {category.description}
              </p>

              <ul className="space-y-2 mb-8 max-h-48 overflow-y-auto">
                {category.features.slice(0, 6).map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start text-white text-sm">
                    <span className="text-blue-bright mr-2 mt-1 text-xs">•</span>
                    <span>{feature}</span>
                  </li>
                ))}
                {category.features.length > 6 && (
                  <li className="text-blue-cerulean text-sm italic">
                    +{category.features.length - 6} more features...
                  </li>
                )}
              </ul>

              <Link href="/solutions" className="w-full blue-button flex items-center justify-center">
                {category.cta}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Statistics Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-blue-bright mb-2">3.7M+</div>
            <div className="text-blue-cerulean">Active Users</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-blue-bright mb-2">500+</div>
            <div className="text-blue-cerulean">Labs Available</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-blue-bright mb-2">50+</div>
            <div className="text-blue-cerulean">Certifications</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-blue-bright mb-2">200+</div>
            <div className="text-blue-cerulean">Courses</div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
