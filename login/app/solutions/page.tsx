"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import {
  Bug,
  Shield,
  Layers,
  Building,
  Lock,
  Briefcase,
  GraduationCap,
  Users,
  Target,
  Search,
  Monitor,
  Code,
  FileText,
  Zap,
  Trophy,
  ArrowRight,
  CheckCircle,
} from "lucide-react"

export default function SolutionsPage() {
  return (
    <div className="min-h-screen bg-[#0f1419] text-white">
      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="container mx-auto max-w-6xl text-center">
          <motion.h1
            className="text-4xl md:text-6xl font-bold mb-6 text-balance"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Cybersecurity Solutions
          </motion.h1>
          <motion.p
            className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto text-pretty"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Tailored cybersecurity training and assessment solutions for different job roles, industries, and use cases
          </motion.p>
        </div>
      </section>

      {/* Job Roles Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold mb-12 text-center">Job Roles</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              className="bg-slate-800/50 p-8 rounded-lg border border-gray-700 hover:border-red-500/50 transition-colors"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Bug className="h-12 w-12 text-red-400 mb-4" />
              <h3 className="text-xl font-semibold mb-4">Red Teams</h3>
              <p className="text-gray-300 mb-6">
                Offensive security training for penetration testers and ethical hackers
              </p>
              <Link href="/solutions/red-teams" className="text-red-400 hover:text-red-300 flex items-center gap-2">
                Learn more <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>

            <motion.div
              className="bg-slate-800/50 p-8 rounded-lg border border-gray-700 hover:border-blue-500/50 transition-colors"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Shield className="h-12 w-12 text-blue-400 mb-4" />
              <h3 className="text-xl font-semibold mb-4">Blue Teams</h3>
              <p className="text-gray-300 mb-6">Defensive security training for SOC analysts and incident responders</p>
              <Link href="/solutions/blue-teams" className="text-blue-400 hover:text-blue-300 flex items-center gap-2">
                Learn more <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>

            <motion.div
              className="bg-slate-800/50 p-8 rounded-lg border border-gray-700 hover:border-purple-500/50 transition-colors"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Layers className="h-12 w-12 text-purple-400 mb-4" />
              <h3 className="text-xl font-semibold mb-4">Purple Teams</h3>
              <p className="text-gray-300 mb-6">
                Collaborative security training combining offensive and defensive techniques
              </p>
              <Link
                href="/solutions/purple-teams"
                className="text-purple-400 hover:text-purple-300 flex items-center gap-2"
              >
                Learn more <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-16 px-4 bg-slate-900/30">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold mb-12 text-center">Industries</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <motion.div
              className="bg-slate-800/50 p-6 rounded-lg border border-gray-700 hover:border-green-500/50 transition-colors"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Building className="h-10 w-10 text-green-400 mb-4" />
              <h3 className="text-lg font-semibold mb-3">Government</h3>
              <p className="text-gray-300 text-sm">Specialized training for public sector cybersecurity needs</p>
            </motion.div>

            <motion.div
              className="bg-slate-800/50 p-6 rounded-lg border border-gray-700 hover:border-green-500/50 transition-colors"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Lock className="h-10 w-10 text-green-400 mb-4" />
              <h3 className="text-lg font-semibold mb-3">Finance</h3>
              <p className="text-gray-300 text-sm">Banking and financial services security training</p>
            </motion.div>

            <motion.div
              className="bg-slate-800/50 p-6 rounded-lg border border-gray-700 hover:border-green-500/50 transition-colors"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Briefcase className="h-10 w-10 text-green-400 mb-4" />
              <h3 className="text-lg font-semibold mb-3">Consulting</h3>
              <p className="text-gray-300 text-sm">Professional services and consulting firm training</p>
            </motion.div>

            <motion.div
              className="bg-slate-800/50 p-6 rounded-lg border border-gray-700 hover:border-green-500/50 transition-colors"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <GraduationCap className="h-10 w-10 text-green-400 mb-4" />
              <h3 className="text-lg font-semibold mb-3">Education</h3>
              <p className="text-gray-300 text-sm">Academic institutions and educational organizations</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold mb-12 text-center">Use Cases</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <motion.div
              className="bg-slate-800/50 p-6 rounded-lg border border-gray-700"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Users className="h-8 w-8 text-green-400 mb-3" />
              <h3 className="font-semibold mb-2">Onboarding and talent development</h3>
              <p className="text-gray-300 text-sm">Accelerate new hire training and skill development</p>
            </motion.div>

            <motion.div
              className="bg-slate-800/50 p-6 rounded-lg border border-gray-700"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Target className="h-8 w-8 text-green-400 mb-3" />
              <h3 className="font-semibold mb-2">Benchmarking and skill gap analysis</h3>
              <p className="text-gray-300 text-sm">Assess current capabilities and identify improvement areas</p>
            </motion.div>

            <motion.div
              className="bg-slate-800/50 p-6 rounded-lg border border-gray-700"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Search className="h-8 w-8 text-green-400 mb-3" />
              <h3 className="font-semibold mb-2">Skill-based hiring and assessments</h3>
              <p className="text-gray-300 text-sm">Evaluate candidates with practical cybersecurity challenges</p>
            </motion.div>

            <motion.div
              className="bg-slate-800/50 p-6 rounded-lg border border-gray-700"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Monitor className="h-8 w-8 text-green-400 mb-3" />
              <h3 className="font-semibold mb-2">Continuous threat exposure management</h3>
              <p className="text-gray-300 text-sm">Ongoing security posture assessment and improvement</p>
            </motion.div>

            <motion.div
              className="bg-slate-800/50 p-6 rounded-lg border border-gray-700"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <Code className="h-8 w-8 text-green-400 mb-3" />
              <h3 className="font-semibold mb-2">Code security and risk mitigation</h3>
              <p className="text-gray-300 text-sm">Secure coding practices and vulnerability management</p>
            </motion.div>

            <motion.div
              className="bg-slate-800/50 p-6 rounded-lg border border-gray-700"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <FileText className="h-8 w-8 text-green-400 mb-3" />
              <h3 className="font-semibold mb-2">Governance, risk, and compliance</h3>
              <p className="text-gray-300 text-sm">Meet regulatory requirements and compliance standards</p>
            </motion.div>

            <motion.div
              className="bg-slate-800/50 p-6 rounded-lg border border-gray-700"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
            >
              <Zap className="h-8 w-8 text-green-400 mb-3" />
              <h3 className="font-semibold mb-2">Real-time breach and crisis simulation</h3>
              <p className="text-gray-300 text-sm">Practice incident response in realistic scenarios</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Customer Stories Section */}
      <section className="py-16 px-4 bg-slate-900/30">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold mb-12 text-center">Customer Stories</h2>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
              <div className="bg-slate-800/50 p-8 rounded-lg border border-gray-700">
                <Trophy className="h-12 w-12 text-yellow-400 mb-6" />
                <h3 className="text-2xl font-bold mb-4">Toyota & Hack The Box</h3>
                <p className="text-lg text-green-400 mb-4">Bridge the knowledge gap between security and cloud</p>
                <p className="text-gray-300 mb-6">
                  Learn how Toyota leveraged Hack The Box to enhance their cybersecurity capabilities and bridge the
                  knowledge gap between security and cloud technologies.
                </p>
                <Link
                  href="/case-studies/toyota"
                  className="text-green-400 hover:text-green-300 flex items-center gap-2"
                >
                  Read case study <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>

            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="flex items-center gap-4">
                <CheckCircle className="h-6 w-6 text-green-400 flex-shrink-0" />
                <span className="text-gray-300">Improved security team collaboration</span>
              </div>
              <div className="flex items-center gap-4">
                <CheckCircle className="h-6 w-6 text-green-400 flex-shrink-0" />
                <span className="text-gray-300">Enhanced cloud security knowledge</span>
              </div>
              <div className="flex items-center gap-4">
                <CheckCircle className="h-6 w-6 text-green-400 flex-shrink-0" />
                <span className="text-gray-300">Measurable skill development</span>
              </div>
              <div className="flex items-center gap-4">
                <CheckCircle className="h-6 w-6 text-green-400 flex-shrink-0" />
                <span className="text-gray-300">Reduced security incidents</span>
              </div>
            </motion.div>
          </div>

          <div className="text-center mt-12">
            <Link
              href="/customer-stories"
              className="inline-flex items-center gap-2 px-6 py-3 border border-green-500 text-green-400 hover:bg-green-500/10 font-medium rounded-md transition-colors"
            >
              View all customer stories <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.h2
            className="text-3xl font-bold mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Find the right solution for your organization
          </motion.h2>
          <motion.p
            className="text-xl text-gray-300 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Discover how Hack The Box can address your specific cybersecurity training needs
          </motion.p>
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Link
              href="/contact"
              className="px-8 py-3 bg-green-500 hover:bg-green-600 text-black font-medium rounded-md transition-colors"
            >
              Contact Sales
            </Link>
            <Link
              href="/demo"
              className="px-8 py-3 border border-gray-600 text-white hover:border-green-500 font-medium rounded-md transition-colors"
            >
              Request Demo
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
