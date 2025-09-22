"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import {
  Building,
  Briefcase,
  Users,
  FileText,
  Award,
  Shield,
  Globe,
  Monitor,
  Trophy,
  ArrowRight,
  CheckCircle,
  Heart,
} from "lucide-react"

export default function CompanyPage() {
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
            About Hack The Box
          </motion.h1>
          <motion.p
            className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto text-pretty"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            We're on a mission to create a safer cyber world by making cybersecurity training fun and accessible to
            everyone
          </motion.p>
        </div>
      </section>

      {/* Company Info Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <motion.div
              className="bg-slate-800/50 p-8 rounded-lg border border-gray-700 hover:border-green-500/50 transition-colors"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Building className="h-12 w-12 text-green-400 mb-4" />
              <h3 className="text-xl font-semibold mb-4">About us</h3>
              <p className="text-gray-300 mb-6">Learn about our mission, values, and the team behind Hack The Box</p>
              <Link href="/company/about" className="text-green-400 hover:text-green-300 flex items-center gap-2">
                Learn more <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>

            <motion.div
              className="bg-slate-800/50 p-8 rounded-lg border border-gray-700 hover:border-green-500/50 transition-colors"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Briefcase className="h-12 w-12 text-green-400 mb-4" />
              <h3 className="text-xl font-semibold mb-4">Careers</h3>
              <p className="text-gray-300 mb-6">Join our team and help shape the future of cybersecurity education</p>
              <Link href="/company/careers" className="text-green-400 hover:text-green-300 flex items-center gap-2">
                View openings <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>

            <motion.div
              className="bg-slate-800/50 p-8 rounded-lg border border-gray-700 hover:border-green-500/50 transition-colors"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Heart className="h-12 w-12 text-green-400 mb-4" />
              <h3 className="text-xl font-semibold mb-4">Social Impact</h3>
              <p className="text-gray-300 mb-6">Our commitment to making cybersecurity accessible to everyone</p>
              <Link
                href="/company/social-impact"
                className="text-green-400 hover:text-green-300 flex items-center gap-2"
              >
                Read more <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>

            <motion.div
              className="bg-slate-800/50 p-8 rounded-lg border border-gray-700 hover:border-green-500/50 transition-colors"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <FileText className="h-12 w-12 text-green-400 mb-4" />
              <h3 className="text-xl font-semibold mb-4">Brand Guidelines</h3>
              <p className="text-gray-300 mb-6">Official brand assets, logos, and usage guidelines</p>
              <Link href="/company/brand" className="text-green-400 hover:text-green-300 flex items-center gap-2">
                Download assets <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>

            <motion.div
              className="bg-slate-800/50 p-8 rounded-lg border border-gray-700 hover:border-green-500/50 transition-colors"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <Award className="h-12 w-12 text-green-400 mb-4" />
              <h3 className="text-xl font-semibold mb-4">Certificate Validation</h3>
              <p className="text-gray-300 mb-6">Verify the authenticity of Hack The Box certificates</p>
              <Link
                href="/company/certificates"
                className="text-green-400 hover:text-green-300 flex items-center gap-2"
              >
                Validate now <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>

            <motion.div
              className="bg-slate-800/50 p-8 rounded-lg border border-gray-700 hover:border-green-500/50 transition-colors"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <Shield className="h-12 w-12 text-green-400 mb-4" />
              <h3 className="text-xl font-semibold mb-4">Legal</h3>
              <p className="text-gray-300 mb-6">Terms of service, privacy policy, and legal information</p>
              <Link href="/company/legal" className="text-green-400 hover:text-green-300 flex items-center gap-2">
                View policies <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 px-4 bg-slate-900/30">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold mb-12 text-center">Contact us</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              className="bg-slate-800/50 p-6 rounded-lg border border-gray-700 text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <FileText className="h-10 w-10 text-green-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-3">Press</h3>
              <p className="text-gray-300 text-sm mb-4">Media inquiries and press resources</p>
              <Link
                href="/press"
                className="text-green-400 hover:text-green-300 flex items-center gap-2 justify-center"
              >
                Contact press <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>

            <motion.div
              className="bg-slate-800/50 p-6 rounded-lg border border-gray-700 text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Users className="h-10 w-10 text-green-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-3">Partners</h3>
              <p className="text-gray-300 text-sm mb-4">Partnership opportunities and collaborations</p>
              <Link
                href="/partners"
                className="text-green-400 hover:text-green-300 flex items-center gap-2 justify-center"
              >
                Become a partner <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>

            <motion.div
              className="bg-slate-800/50 p-6 rounded-lg border border-gray-700 text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Briefcase className="h-10 w-10 text-green-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-3">Enterprise Sales</h3>
              <p className="text-gray-300 text-sm mb-4">Custom solutions for enterprise organizations</p>
              <Link
                href="/contact/sales"
                className="text-green-400 hover:text-green-300 flex items-center gap-2 justify-center"
              >
                Contact sales <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Connect Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold mb-12 text-center">Connect</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
            <motion.a
              href="https://linkedin.com/company/hackthebox"
              className="bg-slate-800/50 p-6 rounded-lg border border-gray-700 hover:border-blue-500/50 transition-colors text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Globe className="h-8 w-8 text-blue-400 mx-auto mb-3" />
              <h3 className="font-semibold">LinkedIn</h3>
            </motion.a>

            <motion.a
              href="https://twitter.com/hackthebox_eu"
              className="bg-slate-800/50 p-6 rounded-lg border border-gray-700 hover:border-gray-400/50 transition-colors text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Globe className="h-8 w-8 text-gray-400 mx-auto mb-3" />
              <h3 className="font-semibold">X</h3>
            </motion.a>

            <motion.a
              href="https://youtube.com/hackthebox"
              className="bg-slate-800/50 p-6 rounded-lg border border-gray-700 hover:border-red-500/50 transition-colors text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Monitor className="h-8 w-8 text-red-400 mx-auto mb-3" />
              <h3 className="font-semibold">Youtube</h3>
            </motion.a>

            <motion.a
              href="https://facebook.com/hackthebox"
              className="bg-slate-800/50 p-6 rounded-lg border border-gray-700 hover:border-blue-600/50 transition-colors text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Globe className="h-8 w-8 text-blue-600 mx-auto mb-3" />
              <h3 className="font-semibold">Facebook</h3>
            </motion.a>

            <motion.a
              href="https://discord.gg/hackthebox"
              className="bg-slate-800/50 p-6 rounded-lg border border-gray-700 hover:border-purple-500/50 transition-colors text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <Users className="h-8 w-8 text-purple-400 mx-auto mb-3" />
              <h3 className="font-semibold">Discord Server</h3>
            </motion.a>
          </div>
        </div>
      </section>

      {/* Work at HTB Section */}
      <section className="py-16 px-4 bg-slate-900/30">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
              <h2 className="text-3xl font-bold mb-6">Why Hack The Box?</h2>
              <div className="bg-slate-800/50 p-8 rounded-lg border border-gray-700 mb-8">
                <Briefcase className="h-12 w-12 text-green-400 mb-4" />
                <h3 className="text-xl font-semibold mb-4">Work @ Hack The Box</h3>
                <p className="text-gray-300 mb-6">
                  Join our mission to create a safer cyber world by making cybersecurity training fun and accessible to
                  everyone. No boundaries, no limitations.
                </p>
                <Link
                  href="/careers"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-600 text-black font-medium rounded-md transition-colors"
                >
                  View open jobs <ArrowRight className="h-4 w-4" />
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
                <span className="text-gray-300">Remote-first culture with global opportunities</span>
              </div>
              <div className="flex items-center gap-4">
                <CheckCircle className="h-6 w-6 text-green-400 flex-shrink-0" />
                <span className="text-gray-300">Work with cutting-edge cybersecurity technology</span>
              </div>
              <div className="flex items-center gap-4">
                <CheckCircle className="h-6 w-6 text-green-400 flex-shrink-0" />
                <span className="text-gray-300">Collaborative and innovative work environment</span>
              </div>
              <div className="flex items-center gap-4">
                <CheckCircle className="h-6 w-6 text-green-400 flex-shrink-0" />
                <span className="text-gray-300">Make a real impact on cybersecurity education</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured News Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold mb-12 text-center">Featured News</h2>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
              <div className="bg-slate-800/50 p-8 rounded-lg border border-gray-700">
                <Trophy className="h-12 w-12 text-yellow-400 mb-6" />
                <h3 className="text-2xl font-bold mb-4">
                  Access specialized courses with the HTB Academy Gold annual plan.
                </h3>
                <p className="text-gray-300 mb-6">
                  Unlock premium cybersecurity training content with our comprehensive Academy Gold subscription,
                  featuring advanced modules and exclusive content.
                </p>
                <Link href="/academy/gold" className="text-green-400 hover:text-green-300 flex items-center gap-2">
                  Read more news <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>

            <motion.div
              className="bg-gradient-to-br from-yellow-500/20 to-green-500/20 p-8 rounded-lg border border-yellow-500/30"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h4 className="text-lg font-semibold mb-4">Store</h4>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <Award className="h-8 w-8 text-green-400 flex-shrink-0" />
                  <div>
                    <h5 className="font-medium mb-2">HTB Swag</h5>
                    <p className="text-sm text-gray-300 mb-3">
                      Official Hack The Box merchandise, apparel, and accessories
                    </p>
                    <Link href="/store/swag" className="text-green-400 hover:text-green-300 text-sm">
                      Shop now <ArrowRight className="h-3 w-3 inline ml-1" />
                    </Link>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Trophy className="h-8 w-8 text-yellow-400 flex-shrink-0" />
                  <div>
                    <h5 className="font-medium mb-2">Buy Gift Cards</h5>
                    <p className="text-sm text-gray-300 mb-3">
                      Give the gift of cybersecurity education with HTB gift cards
                    </p>
                    <Link href="/store/gift-cards" className="text-green-400 hover:text-green-300 text-sm">
                      Purchase <ArrowRight className="h-3 w-3 inline ml-1" />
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
