"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Building, Target, Users, Globe, ArrowRight, CheckCircle } from "lucide-react"

export default function AboutPage() {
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
            <Building className="h-16 w-16 text-green-400 mx-auto mb-6" />
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">About Hack The Box</h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto text-pretty">
              We're on a mission to create a safer cyber world by making cybersecurity training fun and accessible to
              everyone
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
              <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
              <p className="text-gray-300 mb-8 text-lg">
                To democratize cybersecurity education and create a global community of ethical hackers who can defend
                against evolving cyber threats.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0" />
                  <span>Making cybersecurity training accessible worldwide</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0" />
                  <span>Building a community of ethical hackers</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0" />
                  <span>Advancing cybersecurity through education</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="bg-slate-800/50 p-8 rounded-lg border border-gray-700"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Target className="h-12 w-12 text-green-400 mb-4" />
              <h3 className="text-xl font-semibold mb-4">Our Vision</h3>
              <p className="text-gray-300">
                A world where cybersecurity knowledge is accessible to everyone, creating a safer digital environment
                for individuals and organizations globally.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 px-4 bg-slate-900/30">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold mb-12 text-center">Our Values</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <motion.div
              className="bg-slate-800/50 p-6 rounded-lg border border-gray-700"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Users className="h-10 w-10 text-green-400 mb-4" />
              <h3 className="text-lg font-semibold mb-3">Community First</h3>
              <p className="text-gray-300 text-sm">
                We believe in the power of community and collaborative learning to advance cybersecurity knowledge.
              </p>
            </motion.div>

            <motion.div
              className="bg-slate-800/50 p-6 rounded-lg border border-gray-700"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Globe className="h-10 w-10 text-green-400 mb-4" />
              <h3 className="text-lg font-semibold mb-3">Global Impact</h3>
              <p className="text-gray-300 text-sm">
                Our mission extends worldwide, breaking down barriers to cybersecurity education across all regions.
              </p>
            </motion.div>

            <motion.div
              className="bg-slate-800/50 p-6 rounded-lg border border-gray-700"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Target className="h-10 w-10 text-green-400 mb-4" />
              <h3 className="text-lg font-semibold mb-3">Excellence</h3>
              <p className="text-gray-300 text-sm">
                We strive for excellence in everything we do, from platform development to educational content.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-6">Join our mission</h2>
          <p className="text-xl text-gray-300 mb-8">
            Be part of the global movement to make cybersecurity accessible to everyone
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/careers"
              className="px-8 py-3 bg-green-500 hover:bg-green-600 text-black font-medium rounded-md transition-colors"
            >
              Join Our Team
            </Link>
            <Link
              href="/register"
              className="inline-flex items-center gap-2 px-8 py-3 border border-gray-600 text-white hover:border-green-500 font-medium rounded-md transition-colors"
            >
              Start Learning <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
