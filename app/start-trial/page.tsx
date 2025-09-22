'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Rocket, Shield, Users, Zap, CheckCircle, Star, Clock, Calendar } from 'lucide-react'

export default function StartTrialPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    jobTitle: '',
    teamSize: '',
    useCase: '',
    experience: '',
    goals: [] as string[]
  })
  
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const useCases = [
    'Individual Skills Development',
    'Team Training Program', 
    'Certification Preparation',
    'Security Assessment',
    'Enterprise Training',
    'Academic Course'
  ]

  const experienceLevels = [
    'Beginner (0-1 years)',
    'Intermediate (2-5 years)',
    'Advanced (5+ years)',
    'Expert (10+ years)'
  ]

  const goals = [
    'Learn Penetration Testing',
    'Improve Security Skills',
    'Get Certified (CEH, OSCP, etc.)',
    'Team Training',
    'Security Assessment',
    'Career Change to Cybersecurity'
  ]

  const trialFeatures = [
    { icon: Shield, title: '50+ Lab Environments', description: 'Access to hands-on cybersecurity labs' },
    { icon: Users, title: 'Expert Mentorship', description: '1-on-1 guidance from industry professionals' },
    { icon: Zap, title: 'Real-time Progress', description: 'Track your learning journey with detailed analytics' },
    { icon: Star, title: 'Certification Prep', description: 'Materials for CEH, OSCP, and other certifications' }
  ]

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleGoalChange = (goal: string) => {
    setFormData(prev => ({
      ...prev,
      goals: prev.goals.includes(goal)
        ? prev.goals.filter(g => g !== goal)
        : [...prev.goals, goal]
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch('/api/start-trial', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      if (response.ok) {
        setSubmitStatus('success')
        setFormData({
          name: '', email: '', company: '', phone: '', jobTitle: '', teamSize: '', 
          useCase: '', experience: '', goals: [] as string[]
        })
      } else {
        setSubmitStatus('error')
      }
    } catch (error) {
      console.error('Trial signup error:', error)
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  const resetForm = () => {
    setSubmitStatus('idle')
  }

  if (submitStatus === 'success') {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-lg w-full bg-gray-800 rounded-lg p-8 text-center"
        >
          <div className="bg-lime-500 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
            <Rocket className="w-10 h-10 text-black" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">Welcome to PhantomX!</h2>
          <p className="text-gray-300 mb-6">
            Your 14-day free trial has been activated! We've sent login credentials and a welcome guide to your email.
            Start exploring our cybersecurity labs immediately.
          </p>
          <div className="bg-gray-700 rounded-lg p-4 mb-6">
            <h3 className="text-lime-500 font-semibold mb-2">What's Next?</h3>
            <ul className="text-left text-gray-300 space-y-2">
              <li>✅ Check your email for login credentials</li>
              <li>✅ Access 50+ hands-on labs immediately</li>
              <li>✅ Schedule your onboarding call</li>
              <li>✅ Start with our beginner-friendly challenges</li>
            </ul>
          </div>
          <button
            onClick={resetForm}
            className="bg-lime-500 hover:bg-lime-600 text-black px-6 py-3 rounded-lg font-semibold transition-colors"
          >
            Start Another Trial
          </button>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-900 pt-20 pb-12">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="bg-lime-500 text-black text-sm font-bold px-4 py-2 rounded-full inline-block mb-4">
            14-DAY FREE TRIAL
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Start Your <span className="text-lime-500">Cybersecurity Journey</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Get instant access to PhantomX's complete cybersecurity training platform. No credit card required.
          </p>
        </motion.div>

        {/* Trial Features */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
          {trialFeatures.map((feature, index) => (
            <div key={index} className="bg-gray-800 rounded-lg p-6 text-center">
              <feature.icon className="w-10 h-10 text-lime-500 mx-auto mb-3" />
              <h3 className="text-white font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-400 text-sm">{feature.description}</p>
            </div>
          ))}
        </motion.div>

        {/* Sign Up Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gray-800 rounded-lg p-8"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white">Start Your Free Trial</h2>
            <div className="flex items-center text-lime-500">
              <Clock className="w-5 h-5 mr-2" />
              <span className="font-semibold">14 Days Free</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Personal Information */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-white font-semibold mb-2">Full Name *</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-lime-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-white font-semibold mb-2">Email Address *</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-lime-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-white font-semibold mb-2">Company/Organization</label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleInputChange}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-lime-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-white font-semibold mb-2">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-lime-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-white font-semibold mb-2">Job Title</label>
                <input
                  type="text"
                  name="jobTitle"
                  value={formData.jobTitle}
                  onChange={handleInputChange}
                  placeholder="e.g., Security Analyst, IT Manager"
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-lime-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-white font-semibold mb-2">Team Size</label>
                <select
                  name="teamSize"
                  value={formData.teamSize}
                  onChange={handleInputChange}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-lime-500 focus:outline-none"
                >
                  <option value="">Select team size</option>
                  <option value="individual">Individual (Just me)</option>
                  <option value="1-10">Small team (1-10 people)</option>
                  <option value="11-50">Medium team (11-50 people)</option>
                  <option value="51-100">Large team (51-100 people)</option>
                  <option value="100+">Enterprise (100+ people)</option>
                </select>
              </div>
            </div>

            {/* Use Case and Experience */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-white font-semibold mb-2">Primary Use Case</label>
                <select
                  name="useCase"
                  value={formData.useCase}
                  onChange={handleInputChange}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-lime-500 focus:outline-none"
                >
                  <option value="">Select your use case</option>
                  {useCases.map(useCase => (
                    <option key={useCase} value={useCase}>{useCase}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-white font-semibold mb-2">Cybersecurity Experience</label>
                <select
                  name="experience"
                  value={formData.experience}
                  onChange={handleInputChange}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-lime-500 focus:outline-none"
                >
                  <option value="">Select your experience level</option>
                  {experienceLevels.map(level => (
                    <option key={level} value={level}>{level}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Goals */}
            <div>
              <label className="block text-white font-semibold mb-4">Learning Goals (Select all that apply)</label>
              <div className="grid md:grid-cols-2 gap-3">
                {goals.map((goal) => (
                  <label key={goal} className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.goals.includes(goal)}
                      onChange={() => handleGoalChange(goal)}
                      className="sr-only"
                    />
                    <div className={`w-5 h-5 border-2 rounded mr-3 flex items-center justify-center ${
                      formData.goals.includes(goal) 
                        ? 'border-lime-500 bg-lime-500' 
                        : 'border-gray-600'
                    }`}>
                      {formData.goals.includes(goal) && (
                        <CheckCircle className="w-3 h-3 text-white" />
                      )}
                    </div>
                    <span className="text-gray-300">{goal}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Error Message */}
            {submitStatus === 'error' && (
              <div className="bg-red-600/20 border border-red-600 rounded-lg p-4 text-red-400">
                Something went wrong. Please try again or contact our support team.
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-lime-500 hover:bg-lime-600 disabled:opacity-50 disabled:cursor-not-allowed text-black font-bold py-4 rounded-lg transition-colors flex items-center justify-center text-lg"
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-black mr-3"></div>
                  Activating Trial...
                </>
              ) : (
                <>
                  <Rocket className="w-5 h-5 mr-2" />
                  Start Free Trial
                </>
              )}
            </button>

            <p className="text-gray-400 text-center text-sm">
              No credit card required • Cancel anytime • Full access for 14 days
            </p>
          </form>
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-12 grid md:grid-cols-3 gap-6"
        >
          <div className="bg-gray-800 rounded-lg p-6 text-center">
            <Calendar className="w-8 h-8 text-lime-500 mx-auto mb-3" />
            <h3 className="text-white font-semibold mb-2">Instant Access</h3>
            <p className="text-gray-400">Start training immediately after signup</p>
          </div>
          <div className="bg-gray-800 rounded-lg p-6 text-center">
            <Shield className="w-8 h-8 text-lime-500 mx-auto mb-3" />
            <h3 className="text-white font-semibold mb-2">No Commitment</h3>
            <p className="text-gray-400">Cancel anytime during your trial period</p>
          </div>
          <div className="bg-gray-800 rounded-lg p-6 text-center">
            <Users className="w-8 h-8 text-lime-500 mx-auto mb-3" />
            <h3 className="text-white font-semibold mb-2">Expert Support</h3>
            <p className="text-gray-400">Get help from our cybersecurity experts</p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
