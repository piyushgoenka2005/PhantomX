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
  TrendingUp,
  Play,
  ArrowRight,
  CheckCircle,
  BarChart3,
  Globe,
  Lock,
} from "lucide-react"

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

export default function HomePage() {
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
            <Badge className="mb-6 bg-lime-500/10 text-lime-400 border-lime-500/20">
              THE #1 CYBERSECURITY UPSKILLING PLATFORM
            </Badge>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 bg-gradient-to-r from-white via-lime-200 to-lime-400 bg-clip-text text-transparent leading-tight">
              The Cyber Performance Center
            </h1>

            <p className="text-xl md:text-2xl text-slate-300 mb-12 max-w-4xl mx-auto leading-relaxed">
              Build cybersecurity talent from within. Develop practical skills through hands-on training, real-world
              scenarios, and industry-recognized certifications.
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

            {/* Partner Logos */}
            <motion.div
              className="flex flex-wrap justify-center items-center gap-8 opacity-60"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              <div className="text-slate-400 font-semibold">Trusted by</div>
              {["Microsoft", "Deloitte", "Accenture", "Siemens", "Intel"].map((company) => (
                <div key={company} className="text-slate-500 font-medium text-lg">
                  {company}
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-slate-800/50">
        <div className="container mx-auto px-4">
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {[
              { number: "50%", label: "Skill improvement", sublabel: "Average increase in cybersecurity skills" },
              { number: "883K+", label: "Security professionals", sublabel: "Trained worldwide" },
              { number: "500+", label: "Hands-on labs", sublabel: "Real-world scenarios" },
              { number: "95%", label: "Completion rate", sublabel: "Industry leading engagement" },
            ].map((stat, index) => (
              <motion.div key={index} variants={fadeInUp} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-lime-400 mb-2">{stat.number}</div>
                <div className="text-lg font-semibold mb-1">{stat.label}</div>
                <div className="text-sm text-slate-400">{stat.sublabel}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Cyber Performance Features */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div className="text-center mb-16" {...fadeInUp}>
            <h2 className="text-4xl md:text-6xl font-bold mb-6">Identify skills gaps, monitor employee development</h2>
            <p className="text-xl text-slate-300 max-w-4xl mx-auto">
              Advanced analytics and reporting tools to track your team's cybersecurity skill development and identify
              areas for improvement.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeInUp}>
              <div className="bg-slate-800 rounded-2xl p-8 border border-slate-700">
                <div className="mb-8">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-2xl font-bold">Performance Dashboard</h3>
                    <Badge className="bg-lime-500/10 text-lime-400 border-lime-500/20">Live</Badge>
                  </div>

                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="bg-slate-700 rounded-lg p-4 text-center">
                      <div className="text-2xl font-bold text-lime-400">127</div>
                      <div className="text-sm text-slate-400">Active Users</div>
                    </div>
                    <div className="bg-slate-700 rounded-lg p-4 text-center">
                      <div className="text-2xl font-bold text-blue-400">89%</div>
                      <div className="text-sm text-slate-400">Completion</div>
                    </div>
                    <div className="bg-slate-700 rounded-lg p-4 text-center">
                      <div className="text-2xl font-bold text-purple-400">92</div>
                      <div className="text-sm text-slate-400">Avg Score</div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Web Application Security</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-24 bg-slate-600 rounded-full h-2">
                          <div className="bg-lime-400 h-2 rounded-full" style={{ width: "85%" }}></div>
                        </div>
                        <span className="text-xs text-lime-400">85%</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Network Security</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-24 bg-slate-600 rounded-full h-2">
                          <div className="bg-blue-400 h-2 rounded-full" style={{ width: "72%" }}></div>
                        </div>
                        <span className="text-xs text-blue-400">72%</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Incident Response</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-24 bg-slate-600 rounded-full h-2">
                          <div className="bg-purple-400 h-2 rounded-full" style={{ width: "91%" }}></div>
                        </div>
                        <span className="text-xs text-purple-400">91%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div className="space-y-8" {...fadeInUp}>
              <div>
                <h3 className="text-3xl font-bold mb-6">Real-time insights into your team's progress</h3>
                <p className="text-slate-300 mb-8 text-lg">
                  Monitor skill development, track completion rates, and identify knowledge gaps with comprehensive
                  analytics and reporting tools.
                </p>

                <div className="space-y-6">
                  {[
                    { icon: BarChart3, title: "Advanced Analytics", desc: "Detailed performance metrics and trends" },
                    { icon: Target, title: "Skill Gap Analysis", desc: "Identify areas needing improvement" },
                    { icon: TrendingUp, title: "Progress Tracking", desc: "Monitor individual and team advancement" },
                    { icon: Award, title: "Certification Paths", desc: "Guide teams toward industry certifications" },
                  ].map((feature, index) => (
                    <div key={index} className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-lime-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <feature.icon className="h-6 w-6 text-lime-400" />
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">{feature.title}</h4>
                        <p className="text-slate-400 text-sm">{feature.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Learning Paths Section */}
      <section className="py-20 bg-slate-800/30">
        <div className="container mx-auto px-4">
          <motion.div className="text-center mb-16" {...fadeInUp}>
            <h2 className="text-4xl md:text-6xl font-bold mb-6">Path-Based Learning</h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Structured learning journeys designed for specific cybersecurity roles and skill levels.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div {...fadeInUp}>
              <Card className="bg-gradient-to-br from-red-900/30 to-red-800/20 border-red-500/20 h-full">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-red-500/20 rounded-lg flex items-center justify-center mb-6">
                    <Shield className="h-8 w-8 text-red-400" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Red Team Path</h3>
                  <p className="text-slate-300 mb-6">
                    Offensive security training focused on penetration testing, exploit development, and attack
                    simulation.
                  </p>
                  <div className="space-y-2 mb-6">
                    {[
                      "Advanced Penetration Testing",
                      "Exploit Development",
                      "Social Engineering",
                      "Red Team Operations",
                    ].map((skill, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-red-400" />
                        <span className="text-sm text-slate-300">{skill}</span>
                      </div>
                    ))}
                  </div>
                  <Button className="w-full bg-red-500 hover:bg-red-400 text-white">Start Path</Button>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div {...fadeInUp}>
              <Card className="bg-gradient-to-br from-blue-900/30 to-blue-800/20 border-blue-500/20 h-full">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-blue-500/20 rounded-lg flex items-center justify-center mb-6">
                    <Shield className="h-8 w-8 text-blue-400" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Blue Team Path</h3>
                  <p className="text-slate-300 mb-6">
                    Defensive security training covering incident response, threat hunting, and security monitoring.
                  </p>
                  <div className="space-y-2 mb-6">
                    {["Incident Response", "Threat Hunting", "SIEM Management", "Digital Forensics"].map(
                      (skill, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <CheckCircle className="h-4 w-4 text-blue-400" />
                          <span className="text-sm text-slate-300">{skill}</span>
                        </div>
                      ),
                    )}
                  </div>
                  <Button className="w-full bg-blue-500 hover:bg-blue-400 text-white">Start Path</Button>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div {...fadeInUp}>
              <Card className="bg-gradient-to-br from-purple-900/30 to-purple-800/20 border-purple-500/20 h-full">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-purple-500/20 rounded-lg flex items-center justify-center mb-6">
                    <Users className="h-8 w-8 text-purple-400" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Management Path</h3>
                  <p className="text-slate-300 mb-6">
                    Leadership training for cybersecurity managers and executives focusing on strategy and governance.
                  </p>
                  <div className="space-y-2 mb-6">
                    {["Risk Management", "Compliance & Governance", "Team Leadership", "Strategic Planning"].map(
                      (skill, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <CheckCircle className="h-4 w-4 text-purple-400" />
                          <span className="text-sm text-slate-300">{skill}</span>
                        </div>
                      ),
                    )}
                  </div>
                  <Button className="w-full bg-purple-500 hover:bg-purple-400 text-white">Start Path</Button>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div className="text-center mb-16" {...fadeInUp}>
            <h2 className="text-4xl md:text-6xl font-bold mb-6">Solutions for every organization</h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Tailored cybersecurity training solutions for individuals, teams, schools, and enterprises.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Users,
                title: "For Individuals",
                desc: "Personal skill development and career advancement",
                color: "lime",
              },
              {
                icon: Shield,
                title: "For Teams",
                desc: "Corporate training and team skill building",
                color: "blue",
              },
              {
                icon: Globe,
                title: "For Schools",
                desc: "Educational programs and curriculum integration",
                color: "purple",
              },
              {
                icon: Lock,
                title: "For Enterprise",
                desc: "Large-scale deployment and custom solutions",
                color: "red",
              },
            ].map((solution, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
              >
                <Card className="bg-slate-800 border-slate-700 hover:border-slate-600 transition-colors h-full group cursor-pointer">
                  <CardContent className="p-8 text-center">
                    <div
                      className={`w-16 h-16 bg-${solution.color}-500/20 rounded-lg flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform`}
                    >
                      <solution.icon className={`h-8 w-8 text-${solution.color}-400`} />
                    </div>
                    <h3 className="text-xl font-bold mb-4">{solution.title}</h3>
                    <p className="text-slate-400 mb-6">{solution.desc}</p>
                    <Button variant="outline" className="border-slate-600 text-white hover:bg-slate-700 bg-transparent">
                      Learn More
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-lime-500/10 to-green-500/10">
        <div className="container mx-auto px-4">
          <motion.div className="text-center max-w-4xl mx-auto" {...fadeInUp}>
            <h2 className="text-4xl md:text-6xl font-bold mb-6">Ready to get started?</h2>
            <p className="text-xl text-slate-300 mb-12">
              Join thousands of cybersecurity professionals who trust Hack The Box for their skill development.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button size="lg" className="bg-lime-500 hover:bg-lime-400 text-black font-semibold px-12 py-4 text-lg">
                Start Free Trial
                <ArrowRight className="ml-2 h-6 w-6" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-slate-600 text-white hover:bg-slate-800 bg-transparent px-12 py-4 text-lg"
              >
                Contact Sales
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
