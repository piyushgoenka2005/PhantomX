"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Briefcase, MapPin, Clock, ArrowRight, CheckCircle, Users, Globe } from "lucide-react"

export default function CareersPage() {
  const jobOpenings = [
    {
      title: "Senior Frontend Developer",
      department: "Engineering",
      location: "Remote",
      type: "Full-time",
      description: "Build and maintain our web platform using React, TypeScript, and modern web technologies.",
    },
    {
      title: "Cybersecurity Content Creator",
      department: "Education",
      location: "Remote",
      type: "Full-time",
      description: "Create engaging cybersecurity training content and hands-on lab exercises.",
    },
    {
      title: "DevOps Engineer",
      department: "Infrastructure",
      location: "Remote",
      type: "Full-time",
      description: "Manage and scale our cloud infrastructure to support millions of users worldwide.",
    },
  ]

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
            <Briefcase className="h-16 w-16 text-green-400 mx-auto mb-6" />
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">Join Our Team</h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto text-pretty">
              Help us create a safer cyber world by making cybersecurity training fun and accessible to everyone
            </p>
          </motion.div>
        </div>
      </section>

      {/* Why Work Here Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
              <h2 className="text-3xl font-bold mb-6">Why Hack The Box?</h2>
              <p className="text-gray-300 mb-8">
                Join a passionate team dedicated to revolutionizing cybersecurity education and making a real impact on
                global security.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0" />
                  <span>Remote-first culture with global opportunities</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0" />
                  <span>Work with cutting-edge cybersecurity technology</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0" />
                  <span>Collaborative and innovative work environment</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0" />
                  <span>Competitive compensation and benefits</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0" />
                  <span>Professional development opportunities</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="grid grid-cols-2 gap-4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="bg-slate-800/50 p-6 rounded-lg border border-gray-700 text-center">
                <Users className="h-8 w-8 text-green-400 mx-auto mb-3" />
                <div className="text-2xl font-bold text-green-400 mb-1">200+</div>
                <div className="text-sm text-gray-300">Team Members</div>
              </div>
              <div className="bg-slate-800/50 p-6 rounded-lg border border-gray-700 text-center">
                <Globe className="h-8 w-8 text-green-400 mx-auto mb-3" />
                <div className="text-2xl font-bold text-green-400 mb-1">30+</div>
                <div className="text-sm text-gray-300">Countries</div>
              </div>
              <div className="bg-slate-800/50 p-6 rounded-lg border border-gray-700 text-center">
                <Briefcase className="h-8 w-8 text-green-400 mx-auto mb-3" />
                <div className="text-2xl font-bold text-green-400 mb-1">15+</div>
                <div className="text-sm text-gray-300">Open Positions</div>
              </div>
              <div className="bg-slate-800/50 p-6 rounded-lg border border-gray-700 text-center">
                <CheckCircle className="h-8 w-8 text-green-400 mx-auto mb-3" />
                <div className="text-2xl font-bold text-green-400 mb-1">100%</div>
                <div className="text-sm text-gray-300">Remote Friendly</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Open Positions Section */}
      <section className="py-16 px-4 bg-slate-900/30">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold mb-12 text-center">Open Positions</h2>
          <div className="space-y-6">
            {jobOpenings.map((job, index) => (
              <motion.div
                key={index}
                className="bg-slate-800/50 p-6 rounded-lg border border-gray-700 hover:border-green-500/50 transition-colors"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold mb-2">{job.title}</h3>
                    <p className="text-gray-300 mb-4">{job.description}</p>
                    <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                      <div className="flex items-center gap-1">
                        <Briefcase className="h-4 w-4" />
                        {job.department}
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {job.location}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {job.type}
                      </div>
                    </div>
                  </div>
                  <div className="flex-shrink-0">
                    <Link
                      href={`/careers/${job.title.toLowerCase().replace(/\s+/g, "-")}`}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-600 text-black font-medium rounded-md transition-colors"
                    >
                      Apply Now <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-6">Don't see the right role?</h2>
          <p className="text-xl text-gray-300 mb-8">
            We're always looking for talented individuals to join our mission. Send us your resume and let's talk!
          </p>
          <Link
            href="/contact/careers"
            className="inline-flex items-center gap-2 px-8 py-3 border border-green-500 text-green-400 hover:bg-green-500/10 font-medium rounded-md transition-colors"
          >
            Get in Touch <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}
