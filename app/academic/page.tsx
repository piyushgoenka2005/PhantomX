'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { 
  Award, 
  Users, 
  BookOpen, 
  Shield, 
  Target, 
  Clock, 
  CheckCircle, 
  Star,
  ArrowRight,
  Play,
  Calendar,
  Globe,
  TrendingUp,
  User,
  Building2,
  Mail,
  Phone,
  Briefcase,
  GraduationCap,
  Trophy,
  Brain,
  Lightbulb
} from 'lucide-react'
import { Header, MobileMenu } from '@/components'
import { useScrollPosition } from '@/hooks/useScrollPosition'

export default function FellowshipPage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState<'student' | 'institute'>('student')
  const [isEnrollmentOpen, setIsEnrollmentOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    educationalBackground: '',
    expectedStudents: ''
  })
  const { isScrolled } = useScrollPosition()

  const handleMobileMenuToggle = () => setIsMobileMenuOpen(true)
  const handleMobileMenuClose = () => setIsMobileMenuOpen(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus('idle')

    try {
      const response = await fetch('/api/fellowship/enroll', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          planType: selectedPlan,
          educationalBackground: formData.educationalBackground,
          expectedStudents: formData.expectedStudents
        }),
      })

      const result = await response.json()

      if (response.ok) {
        setSubmitStatus('success')
        setFormData({
          name: '',
          email: '',
          phone: '',
          educationalBackground: '',
          expectedStudents: ''
        })
      } else {
        setSubmitStatus('error')
        console.error('Enrollment failed:', result.error)
      }
    } catch (error) {
      setSubmitStatus('error')
      console.error('Enrollment error:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const resetModal = () => {
    setIsEnrollmentOpen(false)
    setSubmitStatus('idle')
    setFormData({
      name: '',
      email: '',
      phone: '',
      educationalBackground: '',
      expectedStudents: ''
    })
  }

  const fellowshipFeatures = [
    {
      icon: Shield,
      title: "Hack-to-Learn Methodology",
      description: "Train like hackers, defend like pros with hands-on cybersecurity challenges and real-world scenarios."
    },
    {
      icon: BookOpen,
      title: "Comprehensive Curriculum",
      description: "From basic security concepts to advanced penetration testing and incident response."
    },
    {
      icon: Users,
      title: "Expert Mentorship",
      description: "Learn from industry professionals and certified ethical hackers with years of experience."
    },
    {
      icon: Award,
      title: "Industry Certification",
      description: "Earn recognized certificates that boost your cybersecurity career prospects."
    },
    {
      icon: Target,
      title: "Practical Labs",
      description: "Access to virtual labs with real vulnerabilities and attack scenarios."
    },
    {
      icon: Clock,
      title: "Flexible Learning",
      description: "Self-paced learning with live sessions and 24/7 access to resources."
    }
  ]

  const curriculumModules = [
    {
      module: "Module 1",
      title: "Cybersecurity Fundamentals",
      duration: "4 weeks",
      topics: ["Security Principles", "Threat Landscape", "Risk Assessment", "Compliance Basics"]
    },
    {
      module: "Module 2", 
      title: "Network Security",
      duration: "6 weeks",
      topics: ["Network Protocols", "Firewalls & IDS", "VPN Security", "Network Monitoring"]
    },
    {
      module: "Module 3",
      title: "Web Application Security",
      duration: "8 weeks", 
      topics: ["OWASP Top 10", "SQL Injection", "XSS Attacks", "Secure Coding"]
    },
    {
      module: "Module 4",
      title: "Penetration Testing",
      duration: "10 weeks",
      topics: ["Reconnaissance", "Vulnerability Assessment", "Exploitation", "Reporting"]
    },
    {
      module: "Module 5",
      title: "Incident Response",
      duration: "6 weeks",
      topics: ["Incident Handling", "Digital Forensics", "Malware Analysis", "Recovery Planning"]
    },
    {
      module: "Module 6",
      title: "Capstone Project",
      duration: "4 weeks",
      topics: ["Real-world Assessment", "Portfolio Development", "Presentation", "Certification"]
    }
  ]

  const stats = [
    { number: "5000+", label: "Students Trained" },
    { number: "500+", label: "Partner Institutes" },
    { number: "95%", label: "Job Placement Rate" },
    { number: "50+", label: "Industry Partners" }
  ]

  const unstoppableFeatures = [
    { icon: Brain, title: 'AI-Powered Learning Path', description: 'Personalized curriculum based on your goals and current skills' },
    { icon: Target, title: 'Real-World Scenarios', description: 'Practice with actual attack vectors and defense strategies' },
    { icon: Trophy, title: 'Achievement System', description: 'Gamified progression with badges, leaderboards, and rewards' },
    { icon: Users, title: 'Expert Mentorship', description: '1-on-1 guidance from certified cybersecurity professionals' },
    { icon: Lightbulb, title: 'Adaptive Challenges', description: 'Difficulty adjusts to your skill level for optimal learning' },
    { icon: Shield, title: 'Industry Recognition', description: 'Certificates valued by top employers and organizations' }
  ]

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Header 
        isScrolled={isScrolled} 
        onMobileMenuToggle={handleMobileMenuToggle} 
      />
      
      <MobileMenu 
        isOpen={isMobileMenuOpen} 
        onClose={handleMobileMenuClose} 
      />

      {/* Hero Section */}
      <section className="pt-20 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center px-4 py-2 bg-lime-500/20 rounded-full mb-6">
              <Award className="w-5 h-5 text-lime-400 mr-2" />
              <span className="text-lime-400 font-semibold">Elite Fellowship Program</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              PhantomX Academy <span className="text-lime-400">Fellowship</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
              Transform into a cybersecurity expert through our comprehensive fellowship program. 
              Learn from industry leaders, tackle real-world challenges, and launch your career in cybersecurity.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => setIsEnrollmentOpen(true)}
                className="bg-lime-500 hover:bg-lime-600 text-black px-8 py-4 rounded-lg font-semibold transition-colors flex items-center"
              >
                Enroll Now
                <ArrowRight className="w-5 h-5 ml-2" />
              </button>
              <Link
                href="#curriculum"
                className="border border-gray-600 hover:border-gray-500 text-white px-8 py-4 rounded-lg font-semibold transition-colors flex items-center"
              >
                View Curriculum
                <BookOpen className="w-5 h-5 ml-2" />
              </Link>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20"
          >
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-lime-400 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-400">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-800/50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Why Choose PhantomX <span className="text-lime-400">Fellowship?</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Our fellowship program combines theoretical knowledge with practical experience, 
              ensuring you're job-ready from day one.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {fellowshipFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gray-800 rounded-2xl p-8 border border-gray-700 hover:border-gray-600 transition-colors"
              >
                <div className="w-16 h-16 bg-lime-500/20 rounded-xl flex items-center justify-center mb-6">
                  <feature.icon className="w-8 h-8 text-lime-400" />
                </div>
                <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
                <p className="text-gray-300">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Unstoppable Features */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Unstoppable <span className="text-lime-400">Features</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Experience the next generation of cybersecurity education with our advanced learning platform.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
          >
            {unstoppableFeatures.map((feature, index) => (
              <div key={index} className="bg-gray-800 rounded-lg p-6 text-center">
                <feature.icon className="w-10 h-10 text-lime-500 mx-auto mb-3" />
                <h3 className="text-white font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm">{feature.description}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Curriculum Section */}
      <section id="curriculum" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Fellowship <span className="text-lime-400">Curriculum</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              A comprehensive 38-week program covering all aspects of cybersecurity from fundamentals to advanced techniques.
            </p>
          </motion.div>

          <div className="space-y-6">
            {curriculumModules.map((module, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gray-800 rounded-2xl p-8 border border-gray-700"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
                  <div>
                    <div className="text-lime-400 font-semibold mb-2">{module.module}</div>
                    <h3 className="text-2xl font-bold mb-2">{module.title}</h3>
                    <div className="flex items-center text-gray-400">
                      <Clock className="w-4 h-4 mr-2" />
                      <span>{module.duration}</span>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {module.topics.map((topic, topicIndex) => (
                    <div
                      key={topicIndex}
                      className="bg-gray-700/50 rounded-lg p-3 text-sm text-gray-300"
                    >
                      {topic}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-800/50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Fellowship <span className="text-lime-400">Pricing</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Flexible pricing options for students and educational institutes.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Student Pricing */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-gray-800 rounded-2xl p-8 border border-gray-700 hover:border-lime-500/50 transition-colors"
            >
              <div className="text-center mb-8">
                <GraduationCap className="w-16 h-16 text-lime-400 mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-4">Individual Student</h3>
                <div className="text-4xl font-bold text-lime-400 mb-2">₹3,999</div>
                <div className="text-gray-400">Complete Fellowship Program</div>
              </div>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-lime-400 mr-3" />
                  <span>Full curriculum access</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-lime-400 mr-3" />
                  <span>Virtual lab environment</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-lime-400 mr-3" />
                  <span>Expert mentorship</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-lime-400 mr-3" />
                  <span>Industry certification</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-lime-400 mr-3" />
                  <span>Career placement support</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-lime-400 mr-3" />
                  <span>Lifetime community access</span>
                </div>
              </div>

              <button
                onClick={() => {
                  setSelectedPlan('student')
                  setIsEnrollmentOpen(true)
                }}
                className="w-full bg-lime-500 hover:bg-lime-600 text-black py-3 rounded-lg font-semibold transition-colors"
              >
                Enroll as Student
              </button>
            </motion.div>

            {/* Institute Pricing */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-gray-800 rounded-2xl p-8 border border-gray-700 hover:border-lime-500/50 transition-colors relative"
            >
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <div className="bg-lime-500 text-black px-4 py-2 rounded-full text-sm font-semibold">
                  Most Popular
                </div>
              </div>
              
              <div className="text-center mb-8">
                <Building2 className="w-16 h-16 text-lime-400 mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-4">Educational Institute</h3>
                <div className="text-4xl font-bold text-lime-400 mb-2">Custom</div>
                <div className="text-gray-400">Contact for bulk pricing</div>
              </div>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-lime-400 mr-3" />
                  <span>Bulk enrollment discounts</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-lime-400 mr-3" />
                  <span>Dedicated support manager</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-lime-400 mr-3" />
                  <span>Custom curriculum integration</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-lime-400 mr-3" />
                  <span>Faculty training programs</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-lime-400 mr-3" />
                  <span>Student progress tracking</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-lime-400 mr-3" />
                  <span>Certification management</span>
                </div>
              </div>

              <button
                onClick={() => {
                  setSelectedPlan('institute')
                  setIsEnrollmentOpen(true)
                }}
                className="w-full bg-lime-500 hover:bg-lime-600 text-black py-3 rounded-lg font-semibold transition-colors"
              >
                Contact for Institute Pricing
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Ready to Start Your <span className="text-lime-400">Cybersecurity Journey?</span>
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Join thousands of professionals who have transformed their careers through PhantomX Academy Fellowship.
            </p>
            <button
              onClick={() => setIsEnrollmentOpen(true)}
              className="bg-lime-500 hover:bg-lime-600 text-black px-8 py-4 rounded-lg font-semibold transition-colors inline-flex items-center text-lg"
            >
              Start Your Fellowship Today
              <ArrowRight className="w-5 h-5 ml-2" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Enrollment Modal */}
      {isEnrollmentOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="bg-gray-800 rounded-2xl p-8 max-w-md w-full border border-gray-700"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold">
                {selectedPlan === 'student' ? 'Student Enrollment' : 'Institute Partnership'}
              </h3>
              <button
                onClick={resetModal}
                className="text-gray-400 hover:text-white"
              >
                ✕
              </button>
            </div>

{submitStatus === 'success' ? (
              <div className="text-center py-8">
                <CheckCircle className="w-16 h-16 text-lime-400 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-lime-400 mb-4">Application Submitted!</h3>
                <p className="text-gray-300 mb-6">
                  Thank you for your interest in PhantomX Academy Fellowship. 
                  We have received your application and sent a confirmation email to {formData.email}.
                </p>
                <p className="text-sm text-gray-400 mb-6">
                  Course curriculum, program structure, and fee payment details will be shared with you via email within 24-48 hours.
                </p>
                <button
                  onClick={resetModal}
                  className="bg-lime-500 hover:bg-lime-600 text-black px-6 py-3 rounded-lg font-semibold transition-colors"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    {selectedPlan === 'student' ? 'Full Name' : 'Institute Name'}
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-lime-500"
                    placeholder={selectedPlan === 'student' ? 'Enter your full name' : 'Enter institute name'}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-lime-500"
                    placeholder="Enter your email"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-lime-500"
                    placeholder="Enter your phone number"
                  />
                </div>

                {selectedPlan === 'student' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Educational Background</label>
                    <select 
                      name="educationalBackground"
                      value={formData.educationalBackground}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-lime-500"
                    >
                      <option value="">Select your background</option>
                      <option value="undergraduate">Undergraduate Student</option>
                      <option value="graduate">Graduate Student</option>
                      <option value="professional">Working Professional</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                )}

                {selectedPlan === 'institute' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Expected Students</label>
                    <select 
                      name="expectedStudents"
                      value={formData.expectedStudents}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-lime-500"
                    >
                      <option value="">Select range</option>
                      <option value="1-50">1-50 students</option>
                      <option value="51-100">51-100 students</option>
                      <option value="101-500">101-500 students</option>
                      <option value="500+">500+ students</option>
                    </select>
                  </div>
                )}

                {submitStatus === 'error' && (
                  <div className="bg-red-500/20 border border-red-500/50 rounded-lg p-4 text-red-400">
                    Something went wrong. Please try again later.
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-lime-500 hover:bg-lime-600 disabled:bg-gray-600 disabled:cursor-not-allowed text-black py-3 rounded-lg font-semibold transition-colors"
                >
                  {isSubmitting 
                    ? 'Submitting...' 
                    : selectedPlan === 'student' 
                      ? 'Submit Enrollment' 
                      : 'Request Partnership Info'
                  }
                </button>
              </form>
            )}
          </motion.div>
        </div>
      )}

    </div>
  )
}
