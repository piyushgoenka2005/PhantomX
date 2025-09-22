"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import {
  FileText,
  Users,
  Monitor,
  BookOpen,
  Globe,
  Calendar,
  Play,
  Download,
  ArrowRight,
  TrendingUp,
  Award,
  MessageSquare,
} from "lucide-react"

export default function ResourcesPage() {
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
            Cybersecurity Resources
          </motion.h1>
          <motion.p
            className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto text-pretty"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Access comprehensive cybersecurity resources, community support, and educational content to advance your
            skills
          </motion.p>
        </div>
      </section>

      {/* Resource Hub Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
              <h2 className="text-3xl font-bold mb-6">Resource Hub</h2>
              <p className="text-xl text-green-400 mb-4">Educational resources for hackers, schools and teams.</p>
              <p className="text-gray-300 mb-8">
                Comprehensive collection of cybersecurity learning materials, guides, and tools designed to support your
                educational journey and professional development.
              </p>
              <Link
                href="/resources/hub"
                className="inline-flex items-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-600 text-black font-medium rounded-md transition-colors"
              >
                Explore all resources <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>

            <motion.div
              className="bg-slate-800/50 p-8 rounded-lg border border-gray-700"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-400 mb-1">500+</div>
                  <div className="text-sm text-gray-300">Learning Resources</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-400 mb-1">50+</div>
                  <div className="text-sm text-gray-300">Whitepapers</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-400 mb-1">100+</div>
                  <div className="text-sm text-gray-300">Video Tutorials</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-400 mb-1">25+</div>
                  <div className="text-sm text-gray-300">Case Studies</div>
                </div>
              </div>
              <div className="text-center text-sm text-gray-400">Updated weekly with new content</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Learning Resources Section */}
      <section className="py-16 px-4 bg-slate-900/30">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold mb-12 text-center">Learning Resources</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <motion.div
              className="bg-slate-800/50 p-6 rounded-lg border border-gray-700 hover:border-green-500/50 transition-colors"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <FileText className="h-10 w-10 text-green-400 mb-4" />
              <h3 className="text-lg font-semibold mb-3">Blog</h3>
              <p className="text-gray-300 text-sm mb-4">Latest cybersecurity insights and industry trends</p>
              <Link href="/blog" className="text-green-400 hover:text-green-300 flex items-center gap-2 text-sm">
                Read articles <ArrowRight className="h-3 w-3" />
              </Link>
            </motion.div>

            <motion.div
              className="bg-slate-800/50 p-6 rounded-lg border border-gray-700 hover:border-green-500/50 transition-colors"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Users className="h-10 w-10 text-green-400 mb-4" />
              <h3 className="text-lg font-semibold mb-3">Customer Stories</h3>
              <p className="text-gray-300 text-sm mb-4">Success stories and case studies from our community</p>
              <Link
                href="/customer-stories"
                className="text-green-400 hover:text-green-300 flex items-center gap-2 text-sm"
              >
                View stories <ArrowRight className="h-3 w-3" />
              </Link>
            </motion.div>

            <motion.div
              className="bg-slate-800/50 p-6 rounded-lg border border-gray-700 hover:border-green-500/50 transition-colors"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Monitor className="h-10 w-10 text-green-400 mb-4" />
              <h3 className="text-lg font-semibold mb-3">Webinars</h3>
              <p className="text-gray-300 text-sm mb-4">Live and recorded cybersecurity training sessions</p>
              <Link href="/webinars" className="text-green-400 hover:text-green-300 flex items-center gap-2 text-sm">
                Watch now <ArrowRight className="h-3 w-3" />
              </Link>
            </motion.div>

            <motion.div
              className="bg-slate-800/50 p-6 rounded-lg border border-gray-700 hover:border-green-500/50 transition-colors"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <BookOpen className="h-10 w-10 text-green-400 mb-4" />
              <h3 className="text-lg font-semibold mb-3">Whitepapers</h3>
              <p className="text-gray-300 text-sm mb-4">In-depth cybersecurity research and analysis</p>
              <Link href="/whitepapers" className="text-green-400 hover:text-green-300 flex items-center gap-2 text-sm">
                Download <ArrowRight className="h-3 w-3" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Live Sessions Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
              <Play className="h-12 w-12 text-green-400 mb-6" />
              <h2 className="text-3xl font-bold mb-6">Live Sessions</h2>
              <p className="text-gray-300 mb-6">
                Tune in on Twitch for live walkthroughs and interactive cybersecurity training sessions with our expert
                instructors.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <Calendar className="h-5 w-5 text-green-400 flex-shrink-0" />
                  <span className="text-gray-300">Weekly live sessions</span>
                </div>
                <div className="flex items-center gap-3">
                  <MessageSquare className="h-5 w-5 text-green-400 flex-shrink-0" />
                  <span className="text-gray-300">Interactive Q&A sessions</span>
                </div>
                <div className="flex items-center gap-3">
                  <Award className="h-5 w-5 text-green-400 flex-shrink-0" />
                  <span className="text-gray-300">Expert-led demonstrations</span>
                </div>
              </div>
              <Link
                href="/live-sessions"
                className="inline-flex items-center gap-2 px-6 py-3 border border-green-500 text-green-400 hover:bg-green-500/10 font-medium rounded-md transition-colors"
              >
                Join us now <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>

            <motion.div
              className="bg-gradient-to-br from-purple-500/20 to-green-500/20 p-8 rounded-lg border border-green-500/30"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="text-center mb-6">
                <div className="text-lg font-semibold mb-2">Next Live Session</div>
                <div className="text-2xl font-bold text-green-400 mb-2">Advanced Web Exploitation</div>
                <div className="text-gray-300">Friday, 3:00 PM EST</div>
              </div>
              <div className="bg-slate-800/50 p-4 rounded border border-gray-700 mb-4">
                <div className="text-sm text-gray-300">
                  Join us for an in-depth exploration of advanced web application vulnerabilities and exploitation
                  techniques.
                </div>
              </div>
              <div className="text-center">
                <span className="inline-flex items-center gap-2 text-sm text-green-400">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  Live on Twitch
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section className="py-16 px-4 bg-slate-900/30">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold mb-12 text-center">Community</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <motion.div
              className="bg-slate-800/50 p-6 rounded-lg border border-gray-700"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Calendar className="h-10 w-10 text-green-400 mb-4" />
              <h3 className="text-lg font-semibold mb-3">Upcoming Events</h3>
              <p className="text-gray-300 text-sm mb-4">Join cybersecurity conferences, workshops, and meetups</p>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-300">CyberSec Summit 2024</span>
                  <span className="text-green-400">Dec 15</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-300">HTB Meetup NYC</span>
                  <span className="text-green-400">Dec 20</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="bg-slate-800/50 p-6 rounded-lg border border-gray-700"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Users className="h-10 w-10 text-green-400 mb-4" />
              <h3 className="text-lg font-semibold mb-3">Meetups</h3>
              <p className="text-gray-300 text-sm mb-4">Connect with local cybersecurity professionals</p>
              <div className="space-y-2 text-sm">
                <div className="text-gray-300">• Monthly local chapters</div>
                <div className="text-gray-300">• Networking opportunities</div>
                <div className="text-gray-300">• Technical presentations</div>
              </div>
            </motion.div>

            <motion.div
              className="bg-slate-800/50 p-6 rounded-lg border border-gray-700"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Award className="h-10 w-10 text-green-400 mb-4" />
              <h3 className="text-lg font-semibold mb-3">Affiliate Program</h3>
              <p className="text-gray-300 text-sm mb-4">Earn rewards by promoting cybersecurity education</p>
              <Link href="/affiliate" className="text-green-400 hover:text-green-300 flex items-center gap-2 text-sm">
                Join program <ArrowRight className="h-3 w-3" />
              </Link>
            </motion.div>

            <motion.div
              className="bg-slate-800/50 p-6 rounded-lg border border-gray-700"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <TrendingUp className="h-10 w-10 text-green-400 mb-4" />
              <h3 className="text-lg font-semibold mb-3">SME Program</h3>
              <p className="text-gray-300 text-sm mb-4">Share your expertise as a subject matter expert</p>
              <Link href="/sme-program" className="text-green-400 hover:text-green-300 flex items-center gap-2 text-sm">
                Apply now <ArrowRight className="h-3 w-3" />
              </Link>
            </motion.div>

            <motion.div
              className="bg-slate-800/50 p-6 rounded-lg border border-gray-700"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <Users className="h-10 w-10 text-green-400 mb-4" />
              <h3 className="text-lg font-semibold mb-3">Ambassador Program</h3>
              <p className="text-gray-300 text-sm mb-4">Represent Hack The Box in your community</p>
              <Link href="/ambassador" className="text-green-400 hover:text-green-300 flex items-center gap-2 text-sm">
                Learn more <ArrowRight className="h-3 w-3" />
              </Link>
            </motion.div>

            <motion.div
              className="bg-slate-800/50 p-6 rounded-lg border border-gray-700"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <Globe className="h-10 w-10 text-green-400 mb-4" />
              <h3 className="text-lg font-semibold mb-3">Parrot OS</h3>
              <p className="text-gray-300 text-sm mb-4">Security-focused Linux distribution for penetration testing</p>
              <Link href="/parrot-os" className="text-green-400 hover:text-green-300 flex items-center gap-2 text-sm">
                Download <ArrowRight className="h-3 w-3" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Support Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold mb-12 text-center">Get Help</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              className="bg-slate-800/50 p-8 rounded-lg border border-gray-700 text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <BookOpen className="h-12 w-12 text-green-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-4">Help Center</h3>
              <p className="text-gray-300 mb-6">Comprehensive documentation, guides, and troubleshooting resources</p>
              <Link
                href="/help"
                className="inline-flex items-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-600 text-black font-medium rounded-md transition-colors"
              >
                Browse docs <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>

            <motion.div
              className="bg-slate-800/50 p-8 rounded-lg border border-gray-700 text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Users className="h-12 w-12 text-green-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-4">Contact Support</h3>
              <p className="text-gray-300 mb-6">Get personalized help from our technical support team</p>
              <Link
                href="/support"
                className="inline-flex items-center gap-2 px-6 py-3 border border-green-500 text-green-400 hover:bg-green-500/10 font-medium rounded-md transition-colors"
              >
                Contact us <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>

            <motion.div
              className="bg-slate-800/50 p-8 rounded-lg border border-gray-700 text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Monitor className="h-12 w-12 text-green-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-4">Trust Center</h3>
              <p className="text-gray-300 mb-6">Platform status, security information, and compliance details</p>
              <Link
                href="/trust"
                className="inline-flex items-center gap-2 px-6 py-3 border border-gray-600 text-white hover:border-green-500 font-medium rounded-md transition-colors"
              >
                View status <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Content Section */}
      <section className="py-16 px-4 bg-slate-900/30">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold mb-12 text-center">From the Blog</h2>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
              <h3 className="text-2xl font-bold mb-4">LLMs adversarial testing with HackerOne: Join the CTF!</h3>
              <p className="text-gray-300 mb-6">
                Explore the latest developments in AI security testing and learn how to participate in our collaborative
                CTF event with HackerOne.
              </p>
              <Link
                href="/blog/llms-adversarial-testing"
                className="text-green-400 hover:text-green-300 flex items-center gap-2"
              >
                Read more articles <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>

            <motion.div
              className="bg-slate-800/50 p-8 rounded-lg border border-gray-700"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h4 className="text-lg font-semibold mb-4">Industry Reports</h4>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <Download className="h-5 w-5 text-green-400 flex-shrink-0 mt-1" />
                  <div>
                    <h5 className="font-medium mb-1">Global Cyber Skills Benchmark Report 2025</h5>
                    <p className="text-sm text-gray-300 mb-2">
                      Insights from the most comprehensive cyber performance assessment for corporate teams.
                    </p>
                    <Link href="/reports/benchmark-2025" className="text-green-400 hover:text-green-300 text-sm">
                      Download report <ArrowRight className="h-3 w-3 inline ml-1" />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
