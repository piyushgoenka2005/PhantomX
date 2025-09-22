"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Shield, Monitor, Search, AlertTriangle, ArrowRight, CheckCircle } from "lucide-react"

export default function BlueTeamsPage() {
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
            <Shield className="h-16 w-16 text-blue-400 mx-auto mb-6" />
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">Blue Team Training</h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto text-pretty">
              Comprehensive defensive security training for SOC analysts, incident responders, and security defenders
            </p>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
              <h2 className="text-3xl font-bold mb-6">Defensive Security Excellence</h2>
              <p className="text-gray-300 mb-8">
                Build robust defensive capabilities through threat detection, incident response, and security monitoring
                training.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-blue-400 flex-shrink-0" />
                  <span>Threat hunting and detection</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-blue-400 flex-shrink-0" />
                  <span>Incident response procedures</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-blue-400 flex-shrink-0" />
                  <span>Security monitoring and SIEM</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-blue-400 flex-shrink-0" />
                  <span>Forensic analysis techniques</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="grid grid-cols-2 gap-4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="bg-slate-800/50 p-6 rounded-lg border border-blue-500/30">
                <Monitor className="h-8 w-8 text-blue-400 mb-3" />
                <h3 className="font-semibold mb-2">SOC Operations</h3>
                <p className="text-sm text-gray-300">Security operations center management</p>
              </div>
              <div className="bg-slate-800/50 p-6 rounded-lg border border-blue-500/30">
                <Search className="h-8 w-8 text-blue-400 mb-3" />
                <h3 className="font-semibold mb-2">Threat Hunting</h3>
                <p className="text-sm text-gray-300">Proactive threat detection and analysis</p>
              </div>
              <div className="bg-slate-800/50 p-6 rounded-lg border border-blue-500/30">
                <AlertTriangle className="h-8 w-8 text-blue-400 mb-3" />
                <h3 className="font-semibold mb-2">Incident Response</h3>
                <p className="text-sm text-gray-300">Rapid response to security incidents</p>
              </div>
              <div className="bg-slate-800/50 p-6 rounded-lg border border-blue-500/30">
                <Shield className="h-8 w-8 text-blue-400 mb-3" />
                <h3 className="font-semibold mb-2">Digital Forensics</h3>
                <p className="text-sm text-gray-300">Evidence collection and analysis</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-slate-900/50">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-6">Strengthen your defenses</h2>
          <p className="text-xl text-gray-300 mb-8">
            Build world-class defensive security capabilities for your organization
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-3 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-md transition-colors"
          >
            Start Training <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}
