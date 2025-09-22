'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Users, Shield, Target, BarChart3, CheckCircle, Star, Calendar, Award, Briefcase, Zap } from 'lucide-react'

export default function ForTeamsPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    jobTitle: '',
    teamSize: '',
    department: '',
    currentTraining: '',
    challenges: [] as string[],
    goals: [] as string[],
    timeline: '',
    budget: '',
    integrations: [] as string[],
    message: ''
  })
  
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const teamSizes = [
    '5-10 people',
    '11-25 people',
    '26-50 people',
    '51-100 people',
    '100-500 people',
    '500+ people'
  ]

  const departments = [
    'IT Security',
    'Information Technology',
    'Risk Management',
    'Compliance',
    'Operations',
    'Human Resources',
    'Engineering',
    'Executive/Leadership'
  ]

  const challenges = [
    'Inconsistent security awareness across team',
    'Lack of hands-on cybersecurity training',
    'Difficulty tracking team progress',
    'Need for compliance training',
    'Skills gap in emerging threats',
    'Budget constraints for training',
    'Time limitations for training',
    'Resistance to security protocols'
  ]

  const goals = [
    'Improve overall security posture',
    'Achieve compliance certifications',
    'Reduce security incidents',
    'Build internal security expertise',
    'Train team on emerging threats',
    'Create security-aware culture',
    'Prepare for security audits',
    'Develop incident response capabilities'
  ]

  const timelines = [
    'Immediate (within 1 month)',
    'Short-term (1-3 months)',
    'Medium-term (3-6 months)',
    'Long-term (6+ months)',
    'Ongoing/Continuous'
  ]

  const budgetRanges = [
    'Under $5,000',
    '$5,000 - $15,000',
    '$15,000 - $50,000',
    '$50,000 - $100,000',
    '$100,000+'
  ]

  const integrations = [
    'HRIS/HR Systems',
    'Learning Management System (LMS)',
    'Active Directory/SSO',
    'Slack/Microsoft Teams',
    'Jira/ServiceNow',
    'Compliance Management Tools'
  ]

  const teamFeatures = [
    { icon: Users, title: 'Team Management', description: 'Centralized dashboard to manage and track all team members' },
    { icon: BarChart3, title: 'Progress Analytics', description: 'Detailed insights into team performance and skill development' },
    { icon: Award, title: 'Team Certifications', description: 'Group certification programs with progress tracking' },
    { icon: Shield, title: 'Custom Content', description: 'Training tailored to your industry and threat landscape' },
    { icon: Target, title: 'Skills Assessment', description: 'Regular evaluations to identify strengths and gaps' },
    { icon: Calendar, title: 'Scheduled Training', description: 'Automated training schedules and reminders' }
  ]

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleMultiSelectChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field as keyof typeof prev].includes(value)
        ? (prev[field as keyof typeof prev] as string[]).filter(item => item !== value)
        : [...(prev[field as keyof typeof prev] as string[]), value]
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch('/api/for-teams', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      if (response.ok) {
        setSubmitStatus('success')
        setFormData({
          name: '', email: '', company: '', phone: '', jobTitle: '', teamSize: '', 
          department: '', currentTraining: '', challenges: [] as string[], goals: [] as string[], timeline: '', 
          budget: '', integrations: [] as string[], message: ''
        })
      } else {
        setSubmitStatus('error')
      }
    } catch (error) {
      console.error('Team inquiry error:', error)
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
            <Users className="w-10 h-10 text-black" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">Team Solution Ready!</h2>
          <p className="text-gray-300 mb-6">
            Thank you for your interest in PhantomX for Teams! Our enterprise team will contact you within 24 hours with a custom solution proposal and demo scheduling.
          </p>
          <div className="bg-gray-700 rounded-lg p-4 mb-6">
            <h3 className="text-lime-500 font-semibold mb-2">What's Next?</h3>
            <ul className="text-left text-gray-300 space-y-2">
              <li>📞 Enterprise specialist will call you within 24 hours</li>
              <li>📊 Custom solution proposal based on your needs</li>
              <li>🎥 Live demo for your team</li>
              <li>📋 Implementation roadmap and pricing</li>
            </ul>
          </div>
          <button
            onClick={resetForm}
            className="bg-lime-500 hover:bg-lime-600 text-black px-6 py-3 rounded-lg font-semibold transition-colors"
          >
            Help Another Team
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
            TEAM SOLUTIONS
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            PhantomX <span className="text-lime-500">For Teams</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Comprehensive cybersecurity training solutions designed to upskill your entire team with centralized management, progress tracking, and custom content.
          </p>
        </motion.div>

        {/* Team Features */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
        >
          {teamFeatures.map((feature, index) => (
            <div key={index} className="bg-gray-800 rounded-lg p-6 text-center">
              <feature.icon className="w-10 h-10 text-lime-500 mx-auto mb-3" />
              <h3 className="text-white font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-400 text-sm">{feature.description}</p>
            </div>
          ))}
        </motion.div>

        {/* Team Inquiry Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gray-800 rounded-lg p-8"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white">Get Team Solution</h2>
            <div className="flex items-center text-lime-500">
              <Briefcase className="w-5 h-5 mr-2" />
              <span className="font-semibold">Enterprise Grade</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Contact Information */}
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
                <label className="block text-white font-semibold mb-2">Business Email *</label>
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
                <label className="block text-white font-semibold mb-2">Company *</label>
                <input
                  type="text"
                  name="company"
                  required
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
                  placeholder="e.g., CISO, IT Director, Training Manager"
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-lime-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-white font-semibold mb-2">Team Size *</label>
                <select
                  name="teamSize"
                  required
                  value={formData.teamSize}
                  onChange={handleInputChange}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-lime-500 focus:outline-none"
                >
                  <option value="">Select team size</option>
                  {teamSizes.map(size => (
                    <option key={size} value={size}>{size}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Organization Details */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-white font-semibold mb-2">Department</label>
                <select
                  name="department"
                  value={formData.department}
                  onChange={handleInputChange}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-lime-500 focus:outline-none"
                >
                  <option value="">Select department</option>
                  {departments.map(dept => (
                    <option key={dept} value={dept}>{dept}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-white font-semibold mb-2">Current Training Solution</label>
                <input
                  type="text"
                  name="currentTraining"
                  value={formData.currentTraining}
                  onChange={handleInputChange}
                  placeholder="e.g., KnowBe4, In-house training, None"
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-lime-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Team Challenges */}
            <div>
              <label className="block text-white font-semibold mb-4">What are your team's biggest security training challenges? (Select all that apply)</label>
              <div className="grid md:grid-cols-2 gap-3">
                {challenges.map((challenge) => (
                  <label key={challenge} className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.challenges.includes(challenge)}
                      onChange={() => handleMultiSelectChange('challenges', challenge)}
                      className="sr-only"
                    />
                    <div className={`w-5 h-5 border-2 rounded mr-3 flex items-center justify-center ${
                      formData.challenges.includes(challenge) 
                        ? 'border-lime-500 bg-lime-500' 
                        : 'border-gray-600'
                    }`}>
                      {formData.challenges.includes(challenge) && (
                        <CheckCircle className="w-3 h-3 text-white" />
                      )}
                    </div>
                    <span className="text-gray-300">{challenge}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Team Goals */}
            <div>
              <label className="block text-white font-semibold mb-4">What are your team training goals? (Select all that apply)</label>
              <div className="grid md:grid-cols-2 gap-3">
                {goals.map((goal) => (
                  <label key={goal} className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.goals.includes(goal)}
                      onChange={() => handleMultiSelectChange('goals', goal)}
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

            {/* Project Details */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-white font-semibold mb-2">Implementation Timeline</label>
                <select
                  name="timeline"
                  value={formData.timeline}
                  onChange={handleInputChange}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-lime-500 focus:outline-none"
                >
                  <option value="">Select timeline</option>
                  {timelines.map(timeline => (
                    <option key={timeline} value={timeline}>{timeline}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-white font-semibold mb-2">Budget Range</label>
                <select
                  name="budget"
                  value={formData.budget}
                  onChange={handleInputChange}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-lime-500 focus:outline-none"
                >
                  <option value="">Select budget range</option>
                  {budgetRanges.map(budget => (
                    <option key={budget} value={budget}>{budget}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Integration Requirements */}
            <div>
              <label className="block text-white font-semibold mb-4">Required Integrations (Select all that apply)</label>
              <div className="grid md:grid-cols-2 gap-3">
                {integrations.map((integration) => (
                  <label key={integration} className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.integrations.includes(integration)}
                      onChange={() => handleMultiSelectChange('integrations', integration)}
                      className="sr-only"
                    />
                    <div className={`w-5 h-5 border-2 rounded mr-3 flex items-center justify-center ${
                      formData.integrations.includes(integration) 
                        ? 'border-lime-500 bg-lime-500' 
                        : 'border-gray-600'
                    }`}>
                      {formData.integrations.includes(integration) && (
                        <CheckCircle className="w-3 h-3 text-white" />
                      )}
                    </div>
                    <span className="text-gray-300">{integration}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Additional Details */}
            <div>
              <label className="block text-white font-semibold mb-2">Additional Requirements</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                rows={4}
                placeholder="Tell us about any specific requirements, compliance needs, or custom training topics..."
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-lime-500 focus:outline-none resize-none"
              />
            </div>

            {/* Error Message */}
            {submitStatus === 'error' && (
              <div className="bg-red-600/20 border border-red-600 rounded-lg p-4 text-red-400">
                Something went wrong. Please try again or contact our team directly at teams@phantomx.com.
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
                  Preparing Team Solution...
                </>
              ) : (
                <>
                  <Users className="w-5 h-5 mr-2" />
                  Get Team Solution
                </>
              )}
            </button>

            <p className="text-gray-400 text-center text-sm">
              Enterprise team will contact you within 24 hours • Custom pricing • Dedicated support included
            </p>
          </form>
        </motion.div>

        {/* Value Propositions */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-12 grid md:grid-cols-3 gap-6"
        >
          <div className="bg-gray-800 rounded-lg p-6 text-center">
            <Zap className="w-8 h-8 text-lime-500 mx-auto mb-3" />
            <h3 className="text-white font-semibold mb-2">Fast Deployment</h3>
            <p className="text-gray-400">Get your team training within 48 hours of setup</p>
          </div>
          <div className="bg-gray-800 rounded-lg p-6 text-center">
            <Star className="w-8 h-8 text-lime-500 mx-auto mb-3" />
            <h3 className="text-white font-semibold mb-2">Proven Results</h3>
            <p className="text-gray-400">95% improvement in security awareness scores</p>
          </div>
          <div className="bg-gray-800 rounded-lg p-6 text-center">
            <Shield className="w-8 h-8 text-lime-500 mx-auto mb-3" />
            <h3 className="text-white font-semibold mb-2">Enterprise Security</h3>
            <p className="text-gray-400">SOC2 compliant with enterprise-grade security</p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
