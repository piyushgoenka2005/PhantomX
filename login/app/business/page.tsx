"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import {
  Building,
  Target,
  Briefcase,
  Users,
  Shield,
  TrendingUp,
  CheckCircle,
  ArrowRight,
  Award,
  Globe,
  Zap,
} from "lucide-react"

export default function BusinessPage() {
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
            Enterprise Cybersecurity Solutions
          </motion.h1>
          <motion.p
            className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto text-pretty"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Comprehensive cybersecurity training and assessment solutions designed for enterprise organizations and
            large-scale deployments
          </motion.p>
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Link
              href="/contact/sales"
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

      {/* Enterprise Solutions Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold mb-12 text-center">Enterprise Solutions</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              className="bg-slate-800/50 p-8 rounded-lg border border-gray-700 hover:border-green-500/50 transition-colors"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Building className="h-12 w-12 text-green-400 mb-4" />
              <h3 className="text-xl font-semibold mb-4">Enterprise Training</h3>
              <p className="text-gray-300 mb-6">
                Large-scale cybersecurity training programs designed for enterprise organizations with hundreds or
                thousands of employees
              </p>
              <div className="space-y-2 mb-6">
                <div className="flex items-center gap-2 text-sm text-gray-300">
                  <CheckCircle className="h-4 w-4 text-green-400" />
                  Scalable training infrastructure
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-300">
                  <CheckCircle className="h-4 w-4 text-green-400" />
                  Advanced analytics and reporting
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-300">
                  <CheckCircle className="h-4 w-4 text-green-400" />
                  Custom learning paths
                </div>
              </div>
              <Link
                href="/business/enterprise-training"
                className="text-green-400 hover:text-green-300 flex items-center gap-2"
              >
                Learn more <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>

            <motion.div
              className="bg-slate-800/50 p-8 rounded-lg border border-gray-700 hover:border-green-500/50 transition-colors"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Target className="h-12 w-12 text-green-400 mb-4" />
              <h3 className="text-xl font-semibold mb-4">Custom Solutions</h3>
              <p className="text-gray-300 mb-6">
                Tailored cybersecurity programs designed to meet your organization's specific requirements and security
                objectives
              </p>
              <div className="space-y-2 mb-6">
                <div className="flex items-center gap-2 text-sm text-gray-300">
                  <CheckCircle className="h-4 w-4 text-green-400" />
                  Bespoke training content
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-300">
                  <CheckCircle className="h-4 w-4 text-green-400" />
                  Industry-specific scenarios
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-300">
                  <CheckCircle className="h-4 w-4 text-green-400" />
                  Custom integrations
                </div>
              </div>
              <Link
                href="/business/custom-solutions"
                className="text-green-400 hover:text-green-300 flex items-center gap-2"
              >
                Learn more <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>

            <motion.div
              className="bg-slate-800/50 p-8 rounded-lg border border-gray-700 hover:border-green-500/50 transition-colors"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Briefcase className="h-12 w-12 text-green-400 mb-4" />
              <h3 className="text-xl font-semibold mb-4">Professional Services</h3>
              <p className="text-gray-300 mb-6">
                Expert consulting and support services to help you implement and optimize your cybersecurity training
                programs
              </p>
              <div className="space-y-2 mb-6">
                <div className="flex items-center gap-2 text-sm text-gray-300">
                  <CheckCircle className="h-4 w-4 text-green-400" />
                  Implementation consulting
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-300">
                  <CheckCircle className="h-4 w-4 text-green-400" />
                  Ongoing support
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-300">
                  <CheckCircle className="h-4 w-4 text-green-400" />
                  Training optimization
                </div>
              </div>
              <Link
                href="/business/professional-services"
                className="text-green-400 hover:text-green-300 flex items-center gap-2"
              >
                Learn more <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Enterprise Section */}
      <section className="py-16 px-4 bg-slate-900/30">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
              <h2 className="text-3xl font-bold mb-6">Why Choose Hack The Box for Enterprise?</h2>
              <p className="text-gray-300 mb-8">
                Trusted by Fortune 500 companies and government organizations worldwide to deliver comprehensive
                cybersecurity training at scale.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Shield className="h-6 w-6 text-green-400 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold mb-1">Enterprise-Grade Security</h4>
                    <p className="text-gray-300 text-sm">
                      SOC 2 compliant platform with enterprise security controls and data protection
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <TrendingUp className="h-6 w-6 text-green-400 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold mb-1">Proven ROI</h4>
                    <p className="text-gray-300 text-sm">
                      Measurable improvements in security posture and incident response capabilities
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Users className="h-6 w-6 text-green-400 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold mb-1">Scalable Platform</h4>
                    <p className="text-gray-300 text-sm">
                      Support for thousands of concurrent users with global deployment capabilities
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Award className="h-6 w-6 text-green-400 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold mb-1">Industry Recognition</h4>
                    <p className="text-gray-300 text-sm">
                      Award-winning platform recognized by industry leaders and analysts
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="bg-slate-800/50 p-8 rounded-lg border border-gray-700"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h3 className="text-xl font-semibold mb-6 text-center">Trusted by Industry Leaders</h3>
              <div className="grid grid-cols-2 gap-6 mb-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-400 mb-1">500+</div>
                  <div className="text-sm text-gray-300">Enterprise Customers</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-400 mb-1">2M+</div>
                  <div className="text-sm text-gray-300">Users Trained</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-400 mb-1">50+</div>
                  <div className="text-sm text-gray-300">Countries</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-400 mb-1">99.9%</div>
                  <div className="text-sm text-gray-300">Uptime SLA</div>
                </div>
              </div>
              <div className="text-center">
                <Link
                  href="/case-studies"
                  className="text-green-400 hover:text-green-300 flex items-center gap-2 justify-center"
                >
                  View case studies <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold mb-12 text-center">Enterprise Features</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <motion.div
              className="bg-slate-800/50 p-6 rounded-lg border border-gray-700"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Globe className="h-8 w-8 text-green-400 mb-3" />
              <h3 className="font-semibold mb-2">Global Deployment</h3>
              <p className="text-gray-300 text-sm">Multi-region deployment with local data residency options</p>
            </motion.div>

            <motion.div
              className="bg-slate-800/50 p-6 rounded-lg border border-gray-700"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Shield className="h-8 w-8 text-green-400 mb-3" />
              <h3 className="font-semibold mb-2">SSO Integration</h3>
              <p className="text-gray-300 text-sm">Seamless integration with enterprise identity providers</p>
            </motion.div>

            <motion.div
              className="bg-slate-800/50 p-6 rounded-lg border border-gray-700"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <TrendingUp className="h-8 w-8 text-green-400 mb-3" />
              <h3 className="font-semibold mb-2">Advanced Analytics</h3>
              <p className="text-gray-300 text-sm">Comprehensive reporting and business intelligence</p>
            </motion.div>

            <motion.div
              className="bg-slate-800/50 p-6 rounded-lg border border-gray-700"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Zap className="h-8 w-8 text-green-400 mb-3" />
              <h3 className="font-semibold mb-2">API Access</h3>
              <p className="text-gray-300 text-sm">Full API access for custom integrations and automation</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-slate-900/30">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.h2
            className="text-3xl font-bold mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Ready to transform your cybersecurity training?
          </motion.h2>
          <motion.p
            className="text-xl text-gray-300 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Join hundreds of enterprise organizations that trust Hack The Box for their cybersecurity training needs
          </motion.p>
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Link
              href="/contact/sales"
              className="px-8 py-3 bg-green-500 hover:bg-green-600 text-black font-medium rounded-md transition-colors"
            >
              Contact Sales Team
            </Link>
            <Link
              href="/demo"
              className="px-8 py-3 border border-gray-600 text-white hover:border-green-500 font-medium rounded-md transition-colors"
            >
              Schedule Demo
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
