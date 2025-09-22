"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Bug, Target, Shield, Code, ArrowRight, CheckCircle } from "lucide-react"

export default function RedTeamsPage() {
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
            <Bug className="h-16 w-16 text-red-400 mx-auto mb-6" />
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">Red Team Training</h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto text-pretty">
              Advanced offensive security training for penetration testers, ethical hackers, and red team professionals
            </p>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
              <h2 className="text-3xl font-bold mb-6">Offensive Security Mastery</h2>
              <p className="text-gray-300 mb-8">
                Develop advanced penetration testing skills through hands-on labs, real-world scenarios, and
                cutting-edge attack techniques.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-red-400 flex-shrink-0" />
                  <span>Advanced exploitation techniques</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-red-400 flex-shrink-0" />
                  <span>Post-exploitation and persistence</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-red-400 flex-shrink-0" />
                  <span>Social engineering tactics</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-red-400 flex-shrink-0" />
                  <span>Red team methodologies</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="grid grid-cols-2 gap-4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="bg-slate-800/50 p-6 rounded-lg border border-red-500/30">
                <Target className="h-8 w-8 text-red-400 mb-3" />
                <h3 className="font-semibold mb-2">Penetration Testing</h3>
                <p className="text-sm text-gray-300">Comprehensive pentest methodologies</p>
              </div>
              <div className="bg-slate-800/50 p-6 rounded-lg border border-red-500/30">
                <Code className="h-8 w-8 text-red-400 mb-3" />
                <h3 className="font-semibold mb-2">Exploit Development</h3>
                <p className="text-sm text-gray-300">Custom exploit creation and analysis</p>
              </div>
              <div className="bg-slate-800/50 p-6 rounded-lg border border-red-500/30">
                <Shield className="h-8 w-8 text-red-400 mb-3" />
                <h3 className="font-semibold mb-2">Evasion Techniques</h3>
                <p className="text-sm text-gray-300">Bypass security controls and detection</p>
              </div>
              <div className="bg-slate-800/50 p-6 rounded-lg border border-red-500/30">
                <Bug className="h-8 w-8 text-red-400 mb-3" />
                <h3 className="font-semibold mb-2">Vulnerability Research</h3>
                <p className="text-sm text-gray-300">Discover and analyze security flaws</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-slate-900/50">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-6">Master offensive security</h2>
          <p className="text-xl text-gray-300 mb-8">
            Join elite red team professionals and advance your penetration testing skills
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-3 bg-red-500 hover:bg-red-600 text-white font-medium rounded-md transition-colors"
          >
            Start Training <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}
