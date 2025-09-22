"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { User, Target, Trophy, BookOpen, ArrowRight, CheckCircle } from "lucide-react"

export default function IndividualsPage() {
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
            <User className="h-16 w-16 text-green-400 mx-auto mb-6" />
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">Personal Cybersecurity Training</h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto text-pretty">
              Advance your cybersecurity career with personalized learning paths, hands-on labs, and industry
              certifications
            </p>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
              <h2 className="text-3xl font-bold mb-6">Personalized Learning Journey</h2>
              <p className="text-gray-300 mb-8">
                Tailor your cybersecurity education to your specific goals and skill level with adaptive learning paths
                and personalized recommendations.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0" />
                  <span>Self-paced learning modules</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0" />
                  <span>Hands-on virtual labs</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0" />
                  <span>Progress tracking and analytics</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0" />
                  <span>Industry-recognized certifications</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="grid grid-cols-2 gap-4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="bg-slate-800/50 p-6 rounded-lg border border-gray-700">
                <Target className="h-8 w-8 text-green-400 mb-3" />
                <h3 className="font-semibold mb-2">Penetration Testing</h3>
                <p className="text-sm text-gray-300">Master ethical hacking techniques</p>
              </div>
              <div className="bg-slate-800/50 p-6 rounded-lg border border-gray-700">
                <Trophy className="h-8 w-8 text-blue-400 mb-3" />
                <h3 className="font-semibold mb-2">Digital Forensics</h3>
                <p className="text-sm text-gray-300">Investigate cyber incidents</p>
              </div>
              <div className="bg-slate-800/50 p-6 rounded-lg border border-gray-700">
                <BookOpen className="h-8 w-8 text-purple-400 mb-3" />
                <h3 className="font-semibold mb-2">Security Analysis</h3>
                <p className="text-sm text-gray-300">Analyze security vulnerabilities</p>
              </div>
              <div className="bg-slate-800/50 p-6 rounded-lg border border-gray-700">
                <User className="h-8 w-8 text-yellow-400 mb-3" />
                <h3 className="font-semibold mb-2">Incident Response</h3>
                <p className="text-sm text-gray-300">Handle security breaches</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-slate-900/50">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-6">Start your cybersecurity journey</h2>
          <p className="text-xl text-gray-300 mb-8">
            Join thousands of professionals advancing their careers with Hack The Box
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/register"
              className="px-8 py-3 bg-green-500 hover:bg-green-600 text-black font-medium rounded-md transition-colors"
            >
              Get Started Free
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 px-8 py-3 border border-gray-600 text-white hover:border-green-500 font-medium rounded-md transition-colors"
            >
              View Plans <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
