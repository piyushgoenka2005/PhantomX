"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Shield,
  Target,
  Users,
  Award,
  CheckCircle,
  ArrowRight,
  Play,
  Globe,
  Lock,
  Zap,
  BarChart3,
  Settings,
  Clock,
} from "lucide-react"

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

export default function DedicatedLabsPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-20 lg:py-32">
        <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            className="max-w-6xl mx-auto text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Badge className="mb-6 bg-lime-500/10 text-lime-400 border-lime-500/20">DEDICATED LABS</Badge>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 bg-gradient-to-r from-white via-lime-200 to-lime-400 bg-clip-text text-transparent leading-tight">
              Dedicated &<br />
              Practical
              <br />
              Cyber Training
            </h1>

            <p className="text-xl md:text-2xl text-slate-300 mb-12 max-w-4xl mx-auto leading-relaxed">
              Immersive, hands-on cybersecurity training environments tailored to your organization's specific needs and
              security challenges.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
              <Button size="lg" className="bg-lime-500 hover:bg-lime-400 text-black font-semibold px-8 py-4 text-lg">
                Get Started
                <ArrowRight className="ml-2 h-6 w-6" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-slate-600 text-white hover:bg-slate-800 bg-transparent px-8 py-4 text-lg"
              >
                <Play className="mr-2 h-6 w-6" />
                Watch Demo
              </Button>
            </div>

            {/* Trust Indicators */}
            <motion.div
              className="flex flex-wrap justify-center items-center gap-8 opacity-60"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              <div className="text-slate-400 font-semibold">Trusted by</div>
              {["Intel", "Siemens", "Verizon", "Adeptis", "AWS"].map((company) => (
                <div key={company} className="text-slate-500 font-medium text-lg">
                  {company}
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Dedicated Training Section */}
      <section className="py-20 bg-slate-800/50">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-6">Dedicated Training 24/7</h2>
            <p className="text-xl text-slate-300 max-w-4xl mx-auto">
              Access your own private cybersecurity training environment with dedicated resources, custom scenarios, and
              24/7 availability for your team.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            <motion.div variants={fadeInUp} initial="initial" whileInView="animate" viewport={{ once: true }}>
              <Card className="bg-slate-800 border-slate-700 h-full">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-lime-500/20 rounded-lg flex items-center justify-center mb-6">
                    <Globe className="h-8 w-8 text-lime-400" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Private Cloud Environment</h3>
                  <p className="text-slate-300 mb-6">
                    Dedicated cloud infrastructure ensuring maximum performance, security, and isolation for your
                    training activities.
                  </p>
                  <div className="space-y-3">
                    {["Isolated network environment", "Scalable resources", "99.9% uptime guarantee"].map(
                      (feature, index) => (
                        <div key={index} className="flex items-center space-x-3">
                          <CheckCircle className="h-5 w-5 text-lime-400 flex-shrink-0" />
                          <span className="text-slate-300 text-sm">{feature}</span>
                        </div>
                      ),
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp} initial="initial" whileInView="animate" viewport={{ once: true }}>
              <Card className="bg-slate-800 border-slate-700 h-full">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-blue-500/20 rounded-lg flex items-center justify-center mb-6">
                    <Settings className="h-8 w-8 text-blue-400" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Custom Lab Scenarios</h3>
                  <p className="text-slate-300 mb-6">
                    Tailored training scenarios that mirror your organization's infrastructure and specific security
                    challenges.
                  </p>
                  <div className="space-y-3">
                    {["Industry-specific scenarios", "Custom vulnerability sets", "Real-world attack simulations"].map(
                      (feature, index) => (
                        <div key={index} className="flex items-center space-x-3">
                          <CheckCircle className="h-5 w-5 text-blue-400 flex-shrink-0" />
                          <span className="text-slate-300 text-sm">{feature}</span>
                        </div>
                      ),
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp} initial="initial" whileInView="animate" viewport={{ once: true }}>
              <Card className="bg-slate-800 border-slate-700 h-full">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-purple-500/20 rounded-lg flex items-center justify-center mb-6">
                    <Clock className="h-8 w-8 text-purple-400" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">24/7 Availability</h3>
                  <p className="text-slate-300 mb-6">
                    Round-the-clock access to your dedicated training environment with global support and monitoring.
                  </p>
                  <div className="space-y-3">
                    {["Always-on infrastructure", "Global support coverage", "Instant lab provisioning"].map(
                      (feature, index) => (
                        <div key={index} className="flex items-center space-x-3">
                          <CheckCircle className="h-5 w-5 text-purple-400 flex-shrink-0" />
                          <span className="text-slate-300 text-sm">{feature}</span>
                        </div>
                      ),
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Business Needs Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-6">Covering different business needs</h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Comprehensive training solutions designed to address various organizational requirements and skill levels.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div variants={fadeInUp} initial="initial" whileInView="animate" viewport={{ once: true }}>
              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-red-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Shield className="h-6 w-6 text-red-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Offensive Security</h3>
                    <p className="text-slate-300">
                      Advanced penetration testing and red team training with real-world attack scenarios.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Lock className="h-6 w-6 text-blue-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Defensive Security</h3>
                    <p className="text-slate-300">
                      Incident response, threat hunting, and security monitoring training programs.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <BarChart3 className="h-6 w-6 text-purple-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Security Management</h3>
                    <p className="text-slate-300">
                      Leadership and governance training for cybersecurity managers and executives.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-lime-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Users className="h-6 w-6 text-lime-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Team Collaboration</h3>
                    <p className="text-slate-300">
                      Cross-functional security training that promotes collaboration between teams.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div variants={fadeInUp} initial="initial" whileInView="animate" viewport={{ once: true }}>
              <div className="bg-slate-800 rounded-2xl p-8 border border-slate-700">
                <h3 className="text-2xl font-bold mb-6">Training Effectiveness</h3>

                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-slate-300">Skill Improvement</span>
                      <span className="text-lime-400 font-semibold">+67%</span>
                    </div>
                    <div className="w-full bg-slate-700 rounded-full h-3">
                      <div className="bg-lime-400 h-3 rounded-full" style={{ width: "67%" }}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-slate-300">Engagement Rate</span>
                      <span className="text-blue-400 font-semibold">94%</span>
                    </div>
                    <div className="w-full bg-slate-700 rounded-full h-3">
                      <div className="bg-blue-400 h-3 rounded-full" style={{ width: "94%" }}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-slate-300">Certification Success</span>
                      <span className="text-purple-400 font-semibold">87%</span>
                    </div>
                    <div className="w-full bg-slate-700 rounded-full h-3">
                      <div className="bg-purple-400 h-3 rounded-full" style={{ width: "87%" }}></div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-700">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-lime-400">500+</div>
                        <div className="text-sm text-slate-400">Labs Available</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-blue-400">24/7</div>
                        <div className="text-sm text-slate-400">Support</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Key Features Section */}
      <section className="py-20 bg-slate-800/30">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Key Features & Highlights</h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Advanced features designed to maximize learning outcomes and provide comprehensive cybersecurity training.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Target,
                title: "Realistic Scenarios",
                desc: "Real-world attack simulations and defense scenarios",
                color: "red",
              },
              {
                icon: Zap,
                title: "Instant Deployment",
                desc: "Quick lab provisioning and immediate access",
                color: "lime",
              },
              {
                icon: BarChart3,
                title: "Progress Analytics",
                desc: "Detailed tracking and performance insights",
                color: "blue",
              },
              {
                icon: Shield,
                title: "Security Compliance",
                desc: "Meet industry standards and regulations",
                color: "purple",
              },
              {
                icon: Users,
                title: "Team Management",
                desc: "Organize teams and track collective progress",
                color: "lime",
              },
              {
                icon: Award,
                title: "Certifications",
                desc: "Industry-recognized certification paths",
                color: "blue",
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
              >
                <Card className="bg-slate-800 border-slate-700 hover:border-slate-600 transition-colors h-full group">
                  <CardContent className="p-8 text-center">
                    <div
                      className={`w-16 h-16 bg-${feature.color}-500/20 rounded-lg flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform`}
                    >
                      <feature.icon className={`h-8 w-8 text-${feature.color}-400`} />
                    </div>
                    <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
                    <p className="text-slate-400">{feature.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Machine Access Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Access over
              <br />
              <span className="text-lime-400">500 Machines</span>
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Comprehensive library of vulnerable machines covering all skill levels and attack vectors.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8 mb-16">
            {[
              { category: "Web", count: "120+", color: "lime" },
              { category: "Network", count: "85+", color: "blue" },
              { category: "Crypto", count: "65+", color: "purple" },
              { category: "Forensics", count: "45+", color: "red" },
            ].map((category, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                className="text-center"
              >
                <div className={`text-4xl font-bold text-${category.color}-400 mb-2`}>{category.count}</div>
                <div className="text-lg font-semibold">{category.category}</div>
                <div className="text-sm text-slate-400">Machines</div>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="text-center"
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <Button size="lg" className="bg-lime-500 hover:bg-lime-400 text-black font-semibold px-12">
              Explore All Machines
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-lime-500/10 to-green-500/10">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center max-w-4xl mx-auto"
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-6">Deploy and scale seamlessly</h2>
            <p className="text-xl text-slate-300 mb-12">
              Get your dedicated cybersecurity training environment up and running in minutes with our streamlined
              deployment process.
            </p>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {[
                { step: "1", title: "Configure", desc: "Set up your dedicated environment" },
                { step: "2", title: "Deploy", desc: "Launch your private training labs" },
                { step: "3", title: "Train", desc: "Start hands-on cybersecurity training" },
              ].map((step, index) => (
                <div key={index} className="text-center">
                  <div className="w-12 h-12 bg-lime-500 text-black rounded-lg flex items-center justify-center mx-auto mb-4 font-bold text-lg">
                    {step.step}
                  </div>
                  <h3 className="font-semibold mb-2">{step.title}</h3>
                  <p className="text-sm text-slate-400">{step.desc}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button size="lg" className="bg-lime-500 hover:bg-lime-400 text-black font-semibold px-12 py-4 text-lg">
                Get Started Today
                <ArrowRight className="ml-2 h-6 w-6" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-slate-600 text-white hover:bg-slate-800 bg-transparent px-12 py-4 text-lg"
              >
                Schedule Demo
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
