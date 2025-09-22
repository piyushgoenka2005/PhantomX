"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import {
  Users,
  GraduationCap,
  BookOpen,
  Target,
  Shield,
  Gamepad2,
  Search,
  ArrowRight,
  CheckCircle,
  Star,
} from "lucide-react"

export default function ProductsPage() {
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
            Cybersecurity Products & Solutions
          </motion.h1>
          <motion.p
            className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto text-pretty"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Comprehensive cybersecurity training and assessment solutions for teams, schools, and individuals
          </motion.p>
        </div>
      </section>

      {/* Solutions For Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold mb-12 text-center">Solutions for</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              className="bg-slate-800/50 p-8 rounded-lg border border-gray-700 hover:border-green-500/50 transition-colors"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Users className="h-12 w-12 text-green-400 mb-4" />
              <h3 className="text-xl font-semibold mb-4">Teams</h3>
              <p className="text-gray-300 mb-6">
                Empower your cybersecurity teams with hands-on training and real-world scenarios
              </p>
              <Link href="/products/teams" className="text-green-400 hover:text-green-300 flex items-center gap-2">
                Learn more <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>

            <motion.div
              className="bg-slate-800/50 p-8 rounded-lg border border-gray-700 hover:border-green-500/50 transition-colors"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <GraduationCap className="h-12 w-12 text-green-400 mb-4" />
              <h3 className="text-xl font-semibold mb-4">Schools</h3>
              <p className="text-gray-300 mb-6">
                Educational cybersecurity programs designed for academic institutions
              </p>
              <Link href="/products/schools" className="text-green-400 hover:text-green-300 flex items-center gap-2">
                Learn more <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>

            <motion.div
              className="bg-slate-800/50 p-8 rounded-lg border border-gray-700 hover:border-green-500/50 transition-colors"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Users className="h-12 w-12 text-green-400 mb-4" />
              <h3 className="text-xl font-semibold mb-4">Individuals</h3>
              <p className="text-gray-300 mb-6">Personal cybersecurity skill development and certification paths</p>
              <Link
                href="/products/individuals"
                className="text-green-400 hover:text-green-300 flex items-center gap-2"
              >
                Learn more <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Products We Offer Section */}
      <section className="py-16 px-4 bg-slate-900/30">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold mb-12 text-center">Products we offer</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <motion.div
              className="bg-slate-800/50 p-6 rounded-lg border border-gray-700"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <BookOpen className="h-10 w-10 text-green-400 mb-4" />
              <h3 className="text-lg font-semibold mb-3">Courses & Certifications</h3>
              <p className="text-gray-300 text-sm">
                Comprehensive learning paths with industry-recognized certifications
              </p>
            </motion.div>

            <motion.div
              className="bg-slate-800/50 p-6 rounded-lg border border-gray-700"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Target className="h-10 w-10 text-green-400 mb-4" />
              <h3 className="text-lg font-semibold mb-3">Cyber Ranges</h3>
              <p className="text-gray-300 text-sm">Realistic cybersecurity training environments and simulations</p>
            </motion.div>

            <motion.div
              className="bg-slate-800/50 p-6 rounded-lg border border-gray-700"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Shield className="h-10 w-10 text-green-400 mb-4" />
              <h3 className="text-lg font-semibold mb-3">Enterprise Attack Simulations</h3>
              <p className="text-gray-300 text-sm">Advanced threat simulation for enterprise security testing</p>
            </motion.div>

            <motion.div
              className="bg-slate-800/50 p-6 rounded-lg border border-gray-700"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Gamepad2 className="h-10 w-10 text-green-400 mb-4" />
              <h3 className="text-lg font-semibold mb-3">Gamified Team Assessments</h3>
              <p className="text-gray-300 text-sm">Engaging team-based cybersecurity challenges and competitions</p>
            </motion.div>

            <motion.div
              className="bg-slate-800/50 p-6 rounded-lg border border-gray-700"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <Users className="h-10 w-10 text-green-400 mb-4" />
              <h3 className="text-lg font-semibold mb-3">Workforce Exercises</h3>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs bg-green-500 text-black px-2 py-1 rounded font-medium">NEW</span>
              </div>
              <p className="text-gray-300 text-sm">Large-scale cybersecurity training exercises for organizations</p>
            </motion.div>

            <motion.div
              className="bg-slate-800/50 p-6 rounded-lg border border-gray-700"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <Search className="h-10 w-10 text-green-400 mb-4" />
              <h3 className="text-lg font-semibold mb-3">Talent Sourcing</h3>
              <p className="text-gray-300 text-sm">Identify and recruit top cybersecurity talent through assessments</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Academy for Business Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
              <h2 className="text-3xl font-bold mb-6">Academy for Business</h2>
              <h3 className="text-xl font-semibold mb-4 text-green-400">Build cybersecurity talent from within.</h3>
              <p className="text-gray-300 mb-8 text-pretty">
                An interactive and guided skills development platform for corporate teams looking to master offensive,
                defensive, and general security domains.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0" />
                  <span className="text-gray-300">Hands-on practical training</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0" />
                  <span className="text-gray-300">Real-world scenarios</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0" />
                  <span className="text-gray-300">Progress tracking and analytics</span>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/academy"
                  className="px-6 py-3 bg-green-500 hover:bg-green-600 text-black font-medium rounded-md transition-colors text-center"
                >
                  Read more
                </Link>
                <Link
                  href="/trial"
                  className="px-6 py-3 border border-green-500 text-green-400 hover:bg-green-500/10 font-medium rounded-md transition-colors text-center"
                >
                  Start a free trial
                </Link>
              </div>
            </motion.div>

            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="bg-gradient-to-br from-green-400/20 to-blue-500/20 p-8 rounded-lg border border-green-500/30">
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-slate-800/50 p-4 rounded border border-gray-700">
                    <Target className="h-8 w-8 text-green-400 mb-2" />
                    <div className="text-sm font-medium">Offensive Security</div>
                  </div>
                  <div className="bg-slate-800/50 p-4 rounded border border-gray-700">
                    <Shield className="h-8 w-8 text-blue-400 mb-2" />
                    <div className="text-sm font-medium">Defensive Security</div>
                  </div>
                  <div className="bg-slate-800/50 p-4 rounded border border-gray-700">
                    <BookOpen className="h-8 w-8 text-purple-400 mb-2" />
                    <div className="text-sm font-medium">General Security</div>
                  </div>
                  <div className="bg-slate-800/50 p-4 rounded border border-gray-700">
                    <Star className="h-8 w-8 text-yellow-400 mb-2" />
                    <div className="text-sm font-medium">Certifications</div>
                  </div>
                </div>
                <div className="text-center text-sm text-gray-300">Interactive Learning Platform</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-slate-900/50">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.h2
            className="text-3xl font-bold mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Ready to enhance your cybersecurity skills?
          </motion.h2>
          <motion.p
            className="text-xl text-gray-300 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Join thousands of cybersecurity professionals who trust Hack The Box
          </motion.p>
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Link
              href="/register"
              className="px-8 py-3 bg-green-500 hover:bg-green-600 text-black font-medium rounded-md transition-colors"
            >
              Get Started
            </Link>
            <Link
              href="/pricing"
              className="px-8 py-3 border border-gray-600 text-white hover:border-green-500 font-medium rounded-md transition-colors"
            >
              View Pricing
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
