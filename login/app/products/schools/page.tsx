"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { GraduationCap, BookOpen, Users, Award, ArrowRight } from "lucide-react"

export default function SchoolsPage() {
  return (
    <div className="min-h-screen bg-[#0f1419] text-white">
      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <GraduationCap className="h-16 w-16 text-green-400 mx-auto mb-6" />
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">Cybersecurity Education for Schools</h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto text-pretty">
              Comprehensive cybersecurity curriculum and training programs designed specifically for academic
              institutions
            </p>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <motion.div
              className="bg-slate-800/50 p-6 rounded-lg border border-gray-700"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <BookOpen className="h-10 w-10 text-green-400 mb-4" />
              <h3 className="text-lg font-semibold mb-3">Academic Curriculum</h3>
              <p className="text-gray-300 text-sm">
                Structured learning paths aligned with academic standards and industry requirements
              </p>
            </motion.div>

            <motion.div
              className="bg-slate-800/50 p-6 rounded-lg border border-gray-700"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Users className="h-10 w-10 text-green-400 mb-4" />
              <h3 className="text-lg font-semibold mb-3">Student Management</h3>
              <p className="text-gray-300 text-sm">
                Tools for educators to track student progress and manage classroom activities
              </p>
            </motion.div>

            <motion.div
              className="bg-slate-800/50 p-6 rounded-lg border border-gray-700"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Award className="h-10 w-10 text-green-400 mb-4" />
              <h3 className="text-lg font-semibold mb-3">Certifications</h3>
              <p className="text-gray-300 text-sm">
                Industry-recognized certifications to validate student achievements
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-slate-900/50">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-6">Transform cybersecurity education</h2>
          <p className="text-xl text-gray-300 mb-8">Prepare the next generation of cybersecurity professionals</p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-3 bg-green-500 hover:bg-green-600 text-black font-medium rounded-md transition-colors"
          >
            Request Demo <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}
