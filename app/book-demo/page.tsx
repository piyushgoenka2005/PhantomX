'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, Clock, Users, Video, Phone, MessageSquare, CheckCircle } from 'lucide-react'
import Header from '@/components/Header'
import MobileMenu from '@/components/MobileMenu'
import { useScrollPosition } from '@/hooks/useScrollPosition'

export default function BookDemoPage() {
  const { isScrolled } = useScrollPosition()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const handleMobileMenuToggle = () => setIsMobileMenuOpen(true)
  const handleMobileMenuClose = () => setIsMobileMenuOpen(false)

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    jobTitle: '',
    teamSize: '',
    demoType: 'individual',
    preferredDate: '',
    preferredTime: '',
    interests: [] as string[],
    message: ''
  })
  
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const demoTypes = [
    { id: 'individual', name: 'Individual Demo', icon: Users, description: '1-on-1 personalized demo' },
    { id: 'team', name: 'Team Demo', icon: Video, description: 'Demo for your team (up to 10 people)' },
    { id: 'enterprise', name: 'Enterprise Demo', icon: Phone, description: 'Full enterprise solution demo' }
  ]

  const interests = [
    'Penetration Testing Labs',
    'Security Training Programs', 
    'Enterprise Security Platform',
    'Team Skills Assessment',
    'Certification Programs',
    'Custom Training Solutions'
  ]

  const timeSlots = [
    '9:00 AM - 10:00 AM',
    '10:00 AM - 11:00 AM', 
    '11:00 AM - 12:00 PM',
    '2:00 PM - 3:00 PM',
    '3:00 PM - 4:00 PM',
    '4:00 PM - 5:00 PM'
  ]

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleInterestChange = (interest: string) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch('/api/book-demo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      if (response.ok) {
        setSubmitStatus('success')
        setFormData({
          name: '', email: '', company: '', phone: '', jobTitle: '', teamSize: '', 
          demoType: 'individual', preferredDate: '', preferredTime: '', interests: [] as string[], message: ''
        })
      } else {
        setSubmitStatus('error')
      }
    } catch (error) {
      console.error('Demo booking error:', error)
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
          className="max-w-md w-full bg-gray-800 rounded-lg p-8 text-center"
        >
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-4">Demo Booked Successfully!</h2>
          <p className="text-gray-300 mb-6">
            Thank you for booking a demo with PhantomX! We've sent a confirmation email with next steps.
            Our team will contact you within 24 hours to confirm your demo session.
          </p>
          <button
            onClick={resetForm}
            className="bg-lime-500 hover:bg-lime-600 text-black px-6 py-2 rounded-lg font-semibold transition-colors"
          >
            Book Another Demo
          </button>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-900 pt-20 pb-12">
      <Header 
        isScrolled={isScrolled} 
        onMobileMenuToggle={handleMobileMenuToggle} 
      />
      
      <MobileMenu 
        isOpen={isMobileMenuOpen} 
        onClose={handleMobileMenuClose} 
      />
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Book Your <span className="text-lime-500">PhantomX Demo</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            See PhantomX in action. Get a personalized demo tailored to your cybersecurity training needs.
          </p>
        </motion.div>

        {/* Demo Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gray-800 rounded-lg p-8"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Demo Type Selection */}
            <div>
              <label className="block text-white font-semibold mb-4">Choose Demo Type</label>
              <div className="grid md:grid-cols-3 gap-4">
                {demoTypes.map((type) => (
                  <div
                    key={type.id}
                    className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                      formData.demoType === type.id
                        ? 'border-lime-500 bg-lime-500/10'
                        : 'border-gray-600 hover:border-gray-500'
                    }`}
                    onClick={() => setFormData(prev => ({ ...prev, demoType: type.id }))}
                  >
                    <type.icon className="w-8 h-8 text-lime-500 mb-2" />
                    <h3 className="text-white font-semibold">{type.name}</h3>
                    <p className="text-gray-400 text-sm">{type.description}</p>
                  </div>
                ))}
              </div>
            </div>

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
                  <option value="1-10">1-10 people</option>
                  <option value="11-50">11-50 people</option>
                  <option value="51-100">51-100 people</option>
                  <option value="101-500">101-500 people</option>
                  <option value="500+">500+ people</option>
                </select>
              </div>
            </div>

            {/* Scheduling */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-white font-semibold mb-2">Preferred Date</label>
                <input
                  type="date"
                  name="preferredDate"
                  value={formData.preferredDate}
                  onChange={handleInputChange}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-lime-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-white font-semibold mb-2">Preferred Time (IST)</label>
                <select
                  name="preferredTime"
                  value={formData.preferredTime}
                  onChange={handleInputChange}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-lime-500 focus:outline-none"
                >
                  <option value="">Select time slot</option>
                  {timeSlots.map(slot => (
                    <option key={slot} value={slot}>{slot}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Interests */}
            <div>
              <label className="block text-white font-semibold mb-4">What are you interested in? (Select all that apply)</label>
              <div className="grid md:grid-cols-2 gap-3">
                {interests.map((interest) => (
                  <label key={interest} className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.interests.includes(interest)}
                      onChange={() => handleInterestChange(interest)}
                      className="sr-only"
                    />
                    <div className={`w-5 h-5 border-2 rounded mr-3 flex items-center justify-center ${
                      formData.interests.includes(interest) 
                        ? 'border-lime-500 bg-lime-500' 
                        : 'border-gray-600'
                    }`}>
                      {formData.interests.includes(interest) && (
                        <CheckCircle className="w-3 h-3 text-white" />
                      )}
                    </div>
                    <span className="text-gray-300">{interest}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Message */}
            <div>
              <label className="block text-white font-semibold mb-2">Additional Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                rows={4}
                placeholder="Tell us about your specific needs or questions..."
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-lime-500 focus:outline-none resize-none"
              />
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
              className="w-full bg-lime-500 hover:bg-lime-600 disabled:opacity-50 disabled:cursor-not-allowed text-black font-bold py-4 rounded-lg transition-colors flex items-center justify-center"
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-black mr-3"></div>
                  Booking Demo...
                </>
              ) : (
                <>
                  <Calendar className="w-5 h-5 mr-2" />
                  Book Demo
                </>
              )}
            </button>
          </form>
        </motion.div>

        {/* Info Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-12 grid md:grid-cols-3 gap-6"
        >
          <div className="bg-gray-800 rounded-lg p-6 text-center">
            <Clock className="w-8 h-8 text-lime-500 mx-auto mb-3" />
            <h3 className="text-white font-semibold mb-2">30-Minute Demo</h3>
            <p className="text-gray-400">Comprehensive overview of PhantomX platform</p>
          </div>
          <div className="bg-gray-800 rounded-lg p-6 text-center">
            <Video className="w-8 h-8 text-lime-500 mx-auto mb-3" />
            <h3 className="text-white font-semibold mb-2">Live Screen Share</h3>
            <p className="text-gray-400">Interactive demo with our cybersecurity experts</p>
          </div>
          <div className="bg-gray-800 rounded-lg p-6 text-center">
            <MessageSquare className="w-8 h-8 text-lime-500 mx-auto mb-3" />
            <h3 className="text-white font-semibold mb-2">Q&A Session</h3>
            <p className="text-gray-400">Get answers to all your security training questions</p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
