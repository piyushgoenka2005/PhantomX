"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, Shield, Target, Award, CheckCircle, ArrowRight, Play } from "lucide-react"

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

export default function AcademyForBusinessPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-20">
        <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            className="max-w-4xl mx-auto text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Badge className="mb-6 bg-lime-500/10 text-lime-400 border-lime-500/20">ACADEMY FOR BUSINESS</Badge>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-lime-200 to-lime-400 bg-clip-text text-transparent">
              Build cybersecurity talent from within.
            </h1>

            <p className="text-xl text-slate-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              Develop practical cybersecurity skills through hands-on training. Build a security-first culture with
              interactive learning paths designed for corporate teams.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-lime-500 hover:bg-lime-400 text-black font-semibold px-8">
                Start Free Trial
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-slate-600 text-white hover:bg-slate-800 bg-transparent"
              >
                <Play className="mr-2 h-5 w-5" />
                Watch Demo
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Partner Logos */}
        <motion.div
          className="container mx-auto px-4 mt-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <div className="flex justify-center items-center space-x-8 opacity-60">
            <div className="text-slate-400 font-semibold">Trusted by</div>
            {["Microsoft", "Deloitte", "Accenture", "Siemens", "Intel"].map((company) => (
              <div key={company} className="text-slate-500 font-medium">
                {company}
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Flexible Upskilling Section */}
      <section className="py-20 bg-slate-800/50">
        <div className="container mx-auto px-4">
          <motion.div className="text-center mb-16" {...fadeInUp}>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Flexible, top-quality cybersecurity upskilling</h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Empower your team with practical, hands-on cybersecurity training that adapts to your business needs.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div {...fadeInUp}>
              <div className="bg-slate-800 rounded-2xl p-8 border border-slate-700">
                <div className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-lime-500/10 rounded-lg flex items-center justify-center">
                      <Users className="h-6 w-6 text-lime-400" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold">Team Management</h3>
                      <p className="text-slate-400">Organize and track progress</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-300">Active Users</span>
                      <span className="text-lime-400 font-semibold">127</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-300">Completion Rate</span>
                      <span className="text-lime-400 font-semibold">89%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-300">Avg. Score</span>
                      <span className="text-lime-400 font-semibold">92%</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div className="space-y-8" {...fadeInUp}>
              <div>
                <h3 className="text-2xl font-bold mb-4">Unlimited learning platform access</h3>
                <p className="text-slate-300 mb-6">
                  Give your team unlimited access to our comprehensive cybersecurity training platform with real-world
                  scenarios and hands-on labs.
                </p>

                <div className="space-y-4">
                  {[
                    "Interactive labs and challenges",
                    "Real-world attack simulations",
                    "Progress tracking and analytics",
                    "Custom learning paths",
                    "Team collaboration tools",
                  ].map((feature, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-lime-400 flex-shrink-0" />
                      <span className="text-slate-300">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            className="grid md:grid-cols-4 gap-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {[
              { number: "0", label: "More than", sublabel: "Cybersecurity professionals trained" },
              { number: "500K+", label: "Active learners", sublabel: "Growing every day" },
              { number: "89%", label: "Completion rate", sublabel: "Industry leading" },
              { number: "4.8/5", label: "User rating", sublabel: "Highly rated platform" },
            ].map((stat, index) => (
              <motion.div key={index} variants={fadeInUp} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-lime-400 mb-2">{stat.number}</div>
                <div className="text-lg font-semibold mb-1">{stat.label}</div>
                <div className="text-sm text-slate-400">{stat.sublabel}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Job Role Paths Section */}
      <section className="py-20 bg-slate-800/30">
        <div className="container mx-auto px-4">
          <motion.div className="text-center mb-16" {...fadeInUp}>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Breeze through team and content management</h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">Path-Based Learning</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <motion.div {...fadeInUp}>
              <h3 className="text-3xl font-bold mb-6">Job Role Path</h3>
              <p className="text-slate-300 mb-8">
                Structured learning paths designed for specific cybersecurity roles. Guide your team through
                comprehensive skill development with clear progression milestones.
              </p>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-slate-800 rounded-lg border border-slate-700">
                  <div className="flex items-center space-x-3">
                    <Shield className="h-5 w-5 text-red-400" />
                    <span>Red Team Path</span>
                  </div>
                  <Badge variant="outline" className="border-red-400/30 text-red-400">
                    Advanced
                  </Badge>
                </div>

                <div className="flex items-center justify-between p-4 bg-slate-800 rounded-lg border border-slate-700">
                  <div className="flex items-center space-x-3">
                    <Shield className="h-5 w-5 text-blue-400" />
                    <span>Blue Team Path</span>
                  </div>
                  <Badge variant="outline" className="border-blue-400/30 text-blue-400">
                    Intermediate
                  </Badge>
                </div>
              </div>
            </motion.div>

            <motion.div {...fadeInUp}>
              <h3 className="text-3xl font-bold mb-6">Custom Path</h3>
              <p className="text-slate-300 mb-8">
                Create tailored learning experiences that align with your organization's specific security needs and
                compliance requirements.
              </p>

              <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-semibold">Custom Security Path</span>
                  <Badge className="bg-lime-500/10 text-lime-400 border-lime-500/20">In Progress</Badge>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Progress</span>
                    <span className="text-lime-400">67%</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-2">
                    <div className="bg-lime-400 h-2 rounded-full" style={{ width: "67%" }}></div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div className="text-center mb-16" {...fadeInUp}>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Get your team certified</h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Industry-recognized certifications that validate your team's cybersecurity expertise and enhance your
              organization's security posture.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div {...fadeInUp}>
              <Card className="bg-gradient-to-br from-purple-900/50 to-purple-800/30 border-purple-500/20 overflow-hidden">
                <CardContent className="p-8">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="w-16 h-16 bg-purple-500/20 rounded-lg flex items-center justify-center">
                      <Award className="h-8 w-8 text-purple-400" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold">CJCP</h3>
                      <p className="text-purple-300">Certified Junior Cybersecurity Professional</p>
                    </div>
                  </div>
                  <p className="text-slate-300 mb-6">
                    Entry-level certification covering fundamental cybersecurity concepts and practical skills.
                  </p>
                  <Button className="bg-purple-500 hover:bg-purple-400 text-white">Learn More</Button>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div {...fadeInUp}>
              <Card className="bg-gradient-to-br from-indigo-900/50 to-indigo-800/30 border-indigo-500/20 overflow-hidden">
                <CardContent className="p-8">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="w-16 h-16 bg-indigo-500/20 rounded-lg flex items-center justify-center">
                      <Award className="h-8 w-8 text-indigo-400" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold">CPTS</h3>
                      <p className="text-indigo-300">Certified Penetration Testing Specialist</p>
                    </div>
                  </div>
                  <p className="text-slate-300 mb-6">
                    Advanced certification for penetration testing and ethical hacking expertise.
                  </p>
                  <Button className="bg-indigo-500 hover:bg-indigo-400 text-white">Learn More</Button>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-lime-500/10 to-green-500/10">
        <div className="container mx-auto px-4">
          <motion.div className="text-center max-w-4xl mx-auto" {...fadeInUp}>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Get Started</h2>
            <p className="text-xl text-slate-300 mb-8">
              Transform your team's cybersecurity capabilities with hands-on training and industry-recognized
              certifications.
            </p>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {[
                { title: "Step 1", desc: "Sign up for Academy for Business", icon: Users },
                { title: "Step 2", desc: "Add your team members and assign paths", icon: Target },
                { title: "Step 3", desc: "Track progress and celebrate achievements", icon: Award },
              ].map((step, index) => (
                <div key={index} className="text-center">
                  <div className="w-12 h-12 bg-lime-500/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <step.icon className="h-6 w-6 text-lime-400" />
                  </div>
                  <h3 className="font-semibold mb-2">{step.title}</h3>
                  <p className="text-sm text-slate-400">{step.desc}</p>
                </div>
              ))}
            </div>

            <Button size="lg" className="bg-lime-500 hover:bg-lime-400 text-black font-semibold px-12">
              Start Your Free Trial
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-slate-800/30">
        <div className="container mx-auto px-4">
          <motion.div className="text-center mb-16" {...fadeInUp}>
            <h2 className="text-4xl font-bold mb-6">Frequently asked questions</h2>
            <p className="text-slate-300">
              Maximum cybersecurity management flexibility, advanced skills reporting, and integrated generative
              features. Built to drive to scale. Here's how to get started.
            </p>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-4">
            {[
              "What does the free trial include?",
              "How do I add team members?",
              "Can I customize learning paths?",
              "What certifications are available?",
              "How does billing work?",
              "Can we get dedicated support?",
            ].map((question, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                className="bg-slate-800 rounded-lg p-6 border border-slate-700 cursor-pointer hover:border-slate-600 transition-colors"
              >
                <div className="flex justify-between items-center">
                  <span className="font-medium">{question}</span>
                  <ArrowRight className="h-5 w-5 text-slate-400" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
