"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Building, Users, TrendingUp, Shield, CheckCircle, ArrowRight } from "lucide-react"

export default function EnterpriseTrainingPage() {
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
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">Enterprise Training</h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto text-pretty">
              Large-scale cybersecurity training programs designed for enterprise organizations with comprehensive
              management and reporting capabilities
            </p>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
              <h2 className="text-3xl font-bold mb-6">Scale Your Cybersecurity Training</h2>
              <p className="text-gray-300 mb-8">
                Deploy comprehensive cybersecurity training across your entire organization with enterprise-grade
                infrastructure and management tools.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0" />
                  <span>Support for thousands of concurrent users</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0" />
                  <span>Advanced user management and role-based access</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0" />
                  <span>Comprehensive analytics and reporting</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0" />
                  <span>Custom learning paths and curricula</span>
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
                <Users className="h-8 w-8 text-green-400 mb-3" />
                <h3 className="font-semibold mb-2">User Management</h3>
                <p className="text-sm text-gray-300">Centralized user provisioning and management</p>
              </div>
              <div className="bg-slate-800/50 p-6 rounded-lg border border-gray-700">
                <TrendingUp className="h-8 w-8 text-green-400 mb-3" />
                <h3 className="font-semibold mb-2">Progress Tracking</h3>
                <p className="text-sm text-gray-300">Real-time progress monitoring and analytics</p>
              </div>
              <div className="bg-slate-800/50 p-6 rounded-lg border border-gray-700">
                <Shield className="h-8 w-8 text-green-400 mb-3" />
                <h3 className="font-semibold mb-2">Compliance</h3>
                <p className="text-sm text-gray-300">Meet regulatory and compliance requirements</p>
              </div>
              <div className="bg-slate-800/50 p-6 rounded-lg border border-gray-700">
                <Building className="h-8 w-8 text-green-400 mb-3" />
                <h3 className="font-semibold mb-2">Integration</h3>
                <p className="text-sm text-gray-300">Seamless enterprise system integration</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-slate-900/50">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to scale your training?</h2>
          <p className="text-xl text-gray-300 mb-8">
            Contact our enterprise team to discuss your organization's cybersecurity training needs
          </p>
          <Link
            href="/contact/sales"
            className="inline-flex items-center gap-2 px-8 py-3 bg-green-500 hover:bg-green-600 text-black font-medium rounded-md transition-colors"
          >
            Contact Enterprise Sales <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}
