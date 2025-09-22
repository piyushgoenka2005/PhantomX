"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Layers, Users, Target, Shield, ArrowRight, CheckCircle } from "lucide-react"

export default function PurpleTeamsPage() {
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
            <Layers className="h-16 w-16 text-purple-400 mx-auto mb-6" />
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">Purple Team Training</h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto text-pretty">
              Collaborative security training that combines offensive and defensive techniques for comprehensive
              cybersecurity excellence
            </p>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
              <h2 className="text-3xl font-bold mb-6">Unified Security Approach</h2>
              <p className="text-gray-300 mb-8">
                Bridge the gap between offensive and defensive security through collaborative training that enhances
                overall security posture.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-purple-400 flex-shrink-0" />
                  <span>Cross-functional team collaboration</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-purple-400 flex-shrink-0" />
                  <span>Integrated attack and defense scenarios</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-purple-400 flex-shrink-0" />
                  <span>Continuous improvement methodologies</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-purple-400 flex-shrink-0" />
                  <span>Holistic security understanding</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="grid grid-cols-2 gap-4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="bg-slate-800/50 p-6 rounded-lg border border-purple-500/30">
                <Users className="h-8 w-8 text-purple-400 mb-3" />
                <h3 className="font-semibold mb-2">Team Collaboration</h3>
                <p className="text-sm text-gray-300">Cross-functional security teamwork</p>
              </div>
              <div className="bg-slate-800/50 p-6 rounded-lg border border-purple-500/30">
                <Target className="h-8 w-8 text-purple-400 mb-3" />
                <h3 className="font-semibold mb-2">Attack Simulation</h3>
                <p className="text-sm text-gray-300">Realistic threat scenario exercises</p>
              </div>
              <div className="bg-slate-800/50 p-6 rounded-lg border border-purple-500/30">
                <Shield className="h-8 w-8 text-purple-400 mb-3" />
                <h3 className="font-semibold mb-2">Defense Optimization</h3>
                <p className="text-sm text-gray-300">Continuous security improvement</p>
              </div>
              <div className="bg-slate-800/50 p-6 rounded-lg border border-purple-500/30">
                <Layers className="h-8 w-8 text-purple-400 mb-3" />
                <h3 className="font-semibold mb-2">Integrated Training</h3>
                <p className="text-sm text-gray-300">Combined offensive and defensive skills</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-slate-900/50">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-6">Unite your security teams</h2>
          <p className="text-xl text-gray-300 mb-8">
            Create a collaborative security culture that maximizes both offensive and defensive capabilities
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-3 bg-purple-500 hover:bg-purple-600 text-white font-medium rounded-md transition-colors"
          >
            Start Training <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}
