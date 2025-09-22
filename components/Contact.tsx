'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { CheckCircle } from 'lucide-react'

export default function Contact() {
    const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
    
    const [formData, setFormData] = useState({
        email: '',
        firstName: '',
        lastName: '',
        company: '',
        teamSize: '',
        organizationType: '',
        country: '',
        helpWith: '',
        additionalInfo: ''
    });
    
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            console.log('🚀 Submitting contact form with data:', formData);
            
            const response = await fetch('/api/contact-form', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            console.log('📡 Response status:', response.status);
            const responseData = await response.json();
            console.log('📄 Response data:', responseData);

            if (response.ok) {
                setSubmitStatus('success');
                setFormData({
                    email: '', firstName: '', lastName: '', company: '', teamSize: '', 
                    organizationType: '', country: '', helpWith: '', additionalInfo: ''
                });
            } else {
                console.error('❌ Server error:', responseData);
                setSubmitStatus('error');
            }
        } catch (error) {
            console.error('❌ Contact form error:', error);
            setSubmitStatus('error');
        } finally {
            setIsSubmitting(false);
        }
    };

    const resetForm = () => {
        setSubmitStatus('idle');
    };

    const planIncludes = [
        'Unmatched content library',
        'Workforce development plans',
        'Centralized user management',
        'Advanced analytics & reporting',
        'Source, hire, and retain talent'
    ];

    const fadeUp = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } };

    // Success state
    if (submitStatus === 'success') {
        return (
            <section className="bg-gray-900 text-white font-sans py-12 sm:py-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-gray-800 rounded-lg p-8 border border-gray-700"
                    >
                        <div className="bg-lime-500 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                            <CheckCircle className="w-10 h-10 text-black" />
                        </div>
                        <h2 className="text-3xl font-bold text-white mb-4">Demo Request Received!</h2>
                        <p className="text-gray-300 mb-6">
                            Thank you for your interest in PhantomX! Our team will contact you within 24 hours to schedule your personalized demo and answer all your questions.
                        </p>
                        <div className="bg-gray-700 rounded-lg p-4 mb-6">
                            <h3 className="text-lime-500 font-semibold mb-2">What's Next?</h3>
                            <ul className="text-left text-gray-300 space-y-2">
                                <li>📞 Our specialist will call you within 24 hours</li>
                                <li>🎥 Schedule a live product demo</li>
                                <li>💬 Q&A session about your specific needs</li>
                                <li>📋 Custom solution proposal</li>
                            </ul>
                        </div>
                        <button
                            onClick={resetForm}
                            className="bg-lime-500 hover:bg-lime-600 text-black px-6 py-3 rounded-lg font-semibold transition-colors"
                        >
                            Submit Another Request
                        </button>
                    </motion.div>
                </div>
            </section>
        );
    }

    return (
        <section className="bg-gray-900 text-white font-sans py-12 sm:py-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
            <motion.div
                ref={ref}
                initial="hidden"
                animate={inView ? 'visible' : 'hidden'}
                variants={fadeUp}
                transition={{ duration: 0.6 }}
                className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start bg-gray-800 p-6 sm:p-8 lg:p-10 rounded-xl sm:rounded-2xl border border-gray-700 overflow-hidden"
            >
                {/* Left Column: Form */}
                <motion.div variants={fadeUp} transition={{ duration: 0.6, delay: 0.1 }} className="bg-[#1a1f2c] p-6 sm:p-8 rounded-xl border border-gray-700">
                    <h2 className="text-2xl sm:text-3xl font-bold mb-4">Get a full demo with our team</h2>
                    <p className="text-gray-400 mb-6 sm:mb-8 text-sm sm:text-base">Fill the form to schedule a live product demo and Q&A about our cyber readiness solutions.</p>
                    
                    <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                        <div className="relative">
                            <input 
                                type="email" 
                                name="email"
                                value={formData.email}
                                onChange={handleInputChange}
                                placeholder="Business email*" 
                                required
                                className="w-full bg-[#0e1018] border border-gray-600 rounded-lg p-3 sm:p-4 focus:outline-none focus:ring-2 focus:ring-[#3b82f6] text-sm sm:text-base"
                            />
                            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                                </svg>
                            </span>
                        </div>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                            <input 
                                type="text" 
                                name="firstName"
                                value={formData.firstName}
                                onChange={handleInputChange}
                                placeholder="First name*" 
                                required
                                className="w-full bg-[#0e1018] border border-gray-600 rounded-lg p-3 sm:p-4 focus:outline-none focus:ring-2 focus:ring-[#3b82f6] text-sm sm:text-base"
                            />
                            <input 
                                type="text" 
                                name="lastName"
                                value={formData.lastName}
                                onChange={handleInputChange}
                                placeholder="Last name*" 
                                required
                                className="w-full bg-[#0e1018] border border-gray-600 rounded-lg p-3 sm:p-4 focus:outline-none focus:ring-2 focus:ring-[#3b82f6] text-sm sm:text-base"
                            />
                        </div>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                            <input 
                                type="text"
                                name="company"
                                value={formData.company}
                                onChange={handleInputChange}
                                placeholder="Company*" 
                                required
                                className="w-full bg-[#0e1018] border border-gray-600 rounded-lg p-3 sm:p-4 focus:outline-none focus:ring-2 focus:ring-[#3b82f6] text-sm sm:text-base"
                            />
                            <select 
                                name="teamSize"
                                value={formData.teamSize}
                                onChange={handleInputChange}
                                className="w-full bg-[#0e1018] border border-gray-600 rounded-lg p-3 sm:p-4 focus:outline-none focus:ring-2 focus:ring-[#3b82f6] text-sm sm:text-base text-gray-400"
                            >
                                <option value="">Security / IT team size*</option>
                                <option value="1-10">1-10 people</option>
                                <option value="11-50">11-50 people</option>
                                <option value="51-100">51-100 people</option>
                                <option value="101-500">101-500 people</option>
                                <option value="500+">500+ people</option>
                            </select>
                        </div>
                        
                        <textarea 
                            name="organizationType"
                            value={formData.organizationType}
                            onChange={handleInputChange}
                            placeholder="What best describes your Organization?*" 
                            required
                            className="w-full bg-[#0e1018] border border-gray-600 rounded-lg p-3 sm:p-4 focus:outline-none focus:ring-2 focus:ring-[#3b82f6] text-sm sm:text-base resize-none"
                            rows={3}
                        />
                        
                        <input 
                            type="text"
                            name="country"
                            value={formData.country}
                            onChange={handleInputChange}
                            placeholder="Country*" 
                            required
                            className="w-full bg-[#0e1018] border border-gray-600 rounded-lg p-3 sm:p-4 focus:outline-none focus:ring-2 focus:ring-[#3b82f6] text-sm sm:text-base"
                        />
                        
                        <textarea 
                            name="helpWith"
                            value={formData.helpWith}
                            onChange={handleInputChange}
                            placeholder="I'm looking for help with...*" 
                            required
                            className="w-full bg-[#0e1018] border border-gray-600 rounded-lg p-3 sm:p-4 focus:outline-none focus:ring-2 focus:ring-[#3b82f6] text-sm sm:text-base resize-none"
                            rows={3}
                        />
                        
                        <textarea 
                            name="additionalInfo"
                            value={formData.additionalInfo}
                            onChange={handleInputChange}
                            placeholder="Anything else I should know before we call?" 
                            className="w-full bg-[#0e1018] border border-gray-600 rounded-lg p-3 sm:p-4 focus:outline-none focus:ring-2 focus:ring-[#3b82f6] text-sm sm:text-base resize-none"
                            rows={3}
                        />

                        {/* Error Message */}
                        {submitStatus === 'error' && (
                            <div className="bg-red-600/20 border border-red-600 rounded-lg p-4 text-red-400">
                                Something went wrong. Please try again or contact us directly.
                            </div>
                        )}
                        
                        <button 
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full bg-[#3b82f6] hover:bg-[#60a5fa] disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold px-4 py-3 sm:py-4 rounded-lg text-sm sm:text-base transition-colors flex items-center justify-center"
                        >
                            {isSubmitting ? (
                                <>
                                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                                    Submitting...
                                </>
                            ) : (
                                'Get a demo'
                            )}
                        </button>
                    </form>
                </motion.div>

                {/* Right Column: Content */}
                <motion.div 
                    variants={fadeUp} 
                    transition={{ duration: 0.6, delay: 0.2 }} 
                    className="space-y-6 sm:space-y-8"
                >
                    <div>
                        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-4 sm:mb-6">
                            <span className="text-[#3b82f6]">The #1 platform to build attack-ready teams and organizations</span>
                        </h1>
                        <p className="text-gray-400 text-sm sm:text-base lg:text-lg leading-relaxed">
                            Maximum curriculum management flexibility, enhanced skills reporting, and engaging gamification features. 
                            <strong className="text-white"> Book a demo to see PhantomX in action.</strong>
                        </p>
                    </div>

                    <div>
                        <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">Your plan includes</h3>
                        <ul className="space-y-3 sm:space-y-4">
                            {planIncludes.map((item, index) => (
                                <li key={index} className="flex items-start gap-3">
                                    <svg className="w-5 h-5 text-[#3b82f6] mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                    </svg>
                                    <span className="text-gray-300 text-sm sm:text-base">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </motion.div>
            </motion.div>
        </section>
    );
}