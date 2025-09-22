'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, MessageSquare, Building, Users, DollarSign, CheckCircle, Calendar, Clock } from 'lucide-react'

export default function ContactSalesPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    jobTitle: '',
    companySize: '',
    budget: '',
    timeline: '',
    requirements: [] as string[],
    currentSolution: '',
    message: ''
  })
  
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const companySizes = [
    '1-50 employees',
    '51-200 employees', 
    '201-1000 employees',
    '1001-5000 employees',
    '5000+ employees'
  ]

  const budgetRanges = [
    'Under $10,000',
    '$10,000 - $50,000',
    '$50,000 - $100,000',
    '$100,000 - $500,000',
    '$500,000+'
  ]

  const timelines = [
    'Immediate (within 1 month)',
    'Short-term (1-3 months)',
    'Medium-term (3-6 months)',
    'Long-term (6+ months)',
    'Just exploring options'
  ]

  const requirements = [
    'Enterprise Security Training',
    'Team Skills Assessment',
    'Custom Training Content',
    'Compliance Training',
    'Security Awareness Programs',
    'Certification Programs',
    'Managed Training Services',
    'Integration with LMS',
    'Dedicated Support',
    'Custom Reporting'
  ]

  const salesFeatures = [
    { icon: Phone, title: 'Priority Support', description: 'Dedicated account manager and 24/7 enterprise support' },
    { icon: Building, title: 'Custom Solutions', description: 'Tailored cybersecurity training for your organization' },
    { icon: Users, title: 'Volume Discounts', description: 'Special pricing for teams of 100+ users' },
    { icon: DollarSign, title: 'Flexible Billing', description: 'Annual contracts with enterprise payment terms' }
  ]

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleRequirementChange = (requirement: string) => {
    setFormData(prev => ({
      ...prev,
      requirements: prev.requirements.includes(requirement)
        ? prev.requirements.filter(r => r !== requirement)
        : [...prev.requirements, requirement]
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch('/api/contact-sales', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      if (response.ok) {
        setSubmitStatus('success')
        setFormData({
          name: '', email: '', company: '', phone: '', jobTitle: '', companySize: '', 
          budget: '', timeline: '', requirements: [] as string[], currentSolution: '', message: ''
        })
      } else {
        setSubmitStatus('error')
      }
    } catch (error) {
      console.error('Sales contact error:', error)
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
            <CheckCircle className="w-10 h-10 text-black" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">Thank You!</h2>
          <p className="text-gray-300 mb-6">
            Your sales inquiry has been received. Our enterprise sales team will contact you within 24 hours to discuss your cybersecurity training needs.
          </p>
          <div className="bg-gray-700 rounded-lg p-4 mb-6">
            <h3 className="text-lime-500 font-semibold mb-2">What Happens Next?</h3>
            <ul className="text-left text-gray-300 space-y-2">
              <li>✅ Sales team will call you within 24 hours</li>
              <li>✅ Custom proposal based on your requirements</li>
              <li>✅ Personalized demo for your team</li>
              <li>✅ Flexible enterprise pricing options</li>
            </ul>
          </div>
          <button
            onClick={resetForm}
            className="bg-lime-500 hover:bg-lime-600 text-black px-6 py-3 rounded-lg font-semibold transition-colors"
          >
            Submit Another Inquiry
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
            ENTERPRISE SALES
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Scale <span className="text-lime-500">Cybersecurity Training</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Get enterprise-grade cybersecurity training solutions with custom pricing, dedicated support, and tailored content for your organization.
          </p>
        </motion.div>

        {/* Enterprise Features */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
          {salesFeatures.map((feature, index) => (
            <div key={index} className="bg-gray-800 rounded-lg p-6 text-center">
              <feature.icon className="w-10 h-10 text-lime-500 mx-auto mb-3" />
              <h3 className="text-white font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-400 text-sm">{feature.description}</p>
            </div>
          ))}
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gray-800 rounded-lg p-8"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white">Contact Enterprise Sales</h2>
            <div className="flex items-center text-lime-500">
              <Clock className="w-5 h-5 mr-2" />
              <span className="font-semibold">24hr Response</span>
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
                <label className="block text-white font-semibold mb-2">Company Name *</label>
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
                <label className="block text-white font-semibold mb-2">Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  required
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
                  placeholder="e.g., CISO, IT Director, HR Manager"
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-lime-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-white font-semibold mb-2">Company Size *</label>
                <select
                  name="companySize"
                  required
                  value={formData.companySize}
                  onChange={handleInputChange}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-lime-500 focus:outline-none"
                >
                  <option value="">Select company size</option>
                  {companySizes.map(size => (
                    <option key={size} value={size}>{size}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Project Details */}
            <div className="grid md:grid-cols-2 gap-6">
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
            </div>

            {/* Current Solution */}
            <div>
              <label className="block text-white font-semibold mb-2">Current Training Solution</label>
              <input
                type="text"
                name="currentSolution"
                value={formData.currentSolution}
                onChange={handleInputChange}
                placeholder="e.g., KnowBe4, Proofpoint, Internal training, None"
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-lime-500 focus:outline-none"
              />
            </div>

            {/* Requirements */}
            <div>
              <label className="block text-white font-semibold mb-4">Requirements (Select all that apply)</label>
              <div className="grid md:grid-cols-2 gap-3">
                {requirements.map((requirement) => (
                  <label key={requirement} className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.requirements.includes(requirement)}
                      onChange={() => handleRequirementChange(requirement)}
                      className="sr-only"
                    />
                    <div className={`w-5 h-5 border-2 rounded mr-3 flex items-center justify-center ${
                      formData.requirements.includes(requirement) 
                        ? 'border-lime-500 bg-lime-500' 
                        : 'border-gray-600'
                    }`}>
                      {formData.requirements.includes(requirement) && (
                        <CheckCircle className="w-3 h-3 text-white" />
                      )}
                    </div>
                    <span className="text-gray-300">{requirement}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Message */}
            <div>
              <label className="block text-white font-semibold mb-2">Additional Details</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                rows={4}
                placeholder="Tell us about your specific cybersecurity training needs, challenges, or objectives..."
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-lime-500 focus:outline-none resize-none"
              />
            </div>

            {/* Error Message */}
            {submitStatus === 'error' && (
              <div className="bg-red-600/20 border border-red-600 rounded-lg p-4 text-red-400">
                Something went wrong. Please try again or call us directly at +91 XXX XXX XXXX.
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
                  Sending Inquiry...
                </>
              ) : (
                <>
                  <MessageSquare className="w-5 h-5 mr-2" />
                  Contact Sales Team
                </>
              )}
            </button>

            <p className="text-gray-400 text-center text-sm">
              Our enterprise sales team will contact you within 24 hours • Custom pricing available • Dedicated account manager included
            </p>
          </form>
        </motion.div>

        {/* Contact Information */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-12 grid md:grid-cols-3 gap-6"
        >
          <div className="bg-gray-800 rounded-lg p-6 text-center">
            <Phone className="w-8 h-8 text-lime-500 mx-auto mb-3" />
            <h3 className="text-white font-semibold mb-2">Call Us Directly</h3>
            <p className="text-gray-400">+91 9098523694</p>
            <p className="text-gray-400 text-sm">Mon-Fri, 9 AM - 6 PM IST</p>
          </div>
          <div className="bg-gray-800 rounded-lg p-6 text-center">
            <Mail className="w-8 h-8 text-lime-500 mx-auto mb-3" />
            <h3 className="text-white font-semibold mb-2">Email Sales</h3>
            <p className="text-gray-400">info@phantomx.tech</p>
            <p className="text-gray-400 text-sm">Response within 4 hours</p>
          </div>
          <div className="bg-gray-800 rounded-lg p-6 text-center">
            <Calendar className="w-8 h-8 text-lime-500 mx-auto mb-3" />
            <h3 className="text-white font-semibold mb-2">Schedule Meeting</h3>
            <p className="text-gray-400">Book a call with our experts</p>
            <p className="text-gray-400 text-sm">30-minute consultation</p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
