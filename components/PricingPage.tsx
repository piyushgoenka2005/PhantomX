"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useState } from "react";
import { 
  Check, 
  Star,
  Users,
  Shield,
  Target,
  Zap,
  Brain,
  Phone,
  Mail,
  MessageSquare,
  ChevronDown,
  ChevronUp
} from "lucide-react";

export default function PricingPage() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('yearly');
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  // Pricing tiers
  const pricingTiers = [
    {
      name: "Build",
      subtitle: "For Teams",
      description: "Perfect for small teams and startups getting started with cybersecurity",
      monthlyPrice: 19,
      yearlyPrice: 199,
      popular: false,
      color: "blue",
      features: [
        "Up to 10 team members",
        "Basic threat monitoring",
        "Essential security training",
        "Email support",
        "Basic reporting",
        "Community access"
      ],
      cta: "Contact Sales"
    },
    {
      name: "Grow",
      subtitle: "For Business",
      description: "Advanced security features and dedicated support for growing businesses",
      monthlyPrice: 49,
      yearlyPrice: 499,
      popular: true,
      color: "green",
      features: [
        "Up to 100 team members",
        "Advanced threat detection",
        "Comprehensive training library",
        "24/7 priority support",
        "Advanced analytics",
        "Custom integrations",
        "Dedicated account manager",
        "Compliance reporting"
      ],
      cta: "Contact Sales"
    },
    {
      name: "Scale",
      subtitle: "Enterprise",
      description: "Full enterprise security suite with custom solutions and premium support",
      monthlyPrice: 99,
      yearlyPrice: 999,
      popular: false,
      color: "purple",
      features: [
        "Unlimited team members",
        "AI-powered threat intelligence",
        "Custom security scenarios",
        "White-glove onboarding",
        "Real-time monitoring",
        "API access",
        "Custom reporting",
        "SLA guarantees",
        "Dedicated security consultant"
      ],
      cta: "Contact Sales"
    }
  ];

  // Feature categories
  const featureCategories = [
    {
      title: "Skills Development",
      icon: Brain,
      features: [
        "Interactive learning modules",
        "Hands-on labs and simulations",
        "Skill assessment and certification",
        "Progress tracking and analytics",
        "Custom learning paths",
        "Gamified learning experience"
      ]
    },
    {
      title: "Optimized Experience",
      icon: Zap,
      features: [
        "Advanced threat detection",
        "Real-time security monitoring",
        "Automated incident response",
        "Mobile app access",
        "Intuitive dashboard",
        "AI-powered insights"
      ]
    },
    {
      title: "Team Management",
      icon: Users,
      features: [
        "Centralized team dashboard",
        "Role-based access control",
        "Team performance analytics",
        "Collaboration tools",
        "Training assignment",
        "Progress monitoring"
      ]
    },
    {
      title: "Lab Access",
      icon: Target,
      features: [
        "500+ virtual machines",
        "Realistic attack scenarios",
        "On-demand lab provisioning",
        "Custom environment setup",
        "Industry-specific challenges",
        "24/7 lab availability"
      ]
    }
  ];

  // Additional services
  const additionalServices = [
    {
      title: "Talent Search",
      description: "Find and recruit top cybersecurity talent with our comprehensive talent search platform.",
      features: ["Candidate screening", "Skills assessment", "Interview tools"],
      cta: "Learn More"
    },
    {
      title: "Crisis Control",
      description: "24/7 incident response and crisis management services for critical security events.",
      features: ["Emergency response", "Forensic analysis", "Recovery assistance"],
      cta: "Learn More"
    },
    {
      title: "Event Credits",
      description: "Flexible credits for accessing premium training events, workshops, and conferences.",
      features: ["Premium workshops", "Expert sessions", "Certification events"],
      cta: "Learn More"
    },
    {
      title: "Custom Machine",
      description: "Tailor-made training environments that replicate your specific infrastructure.",
      features: ["Custom scenarios", "Environment replication", "Dedicated support"],
      cta: "Learn More"
    }
  ];

  // FAQ data
  const faqs = [
    {
      question: "What is the free trial length?",
      answer: "We offer a 14-day free trial for all our plans. You can access all features during the trial period with no credit card required. After the trial, you can choose to upgrade to a paid plan or continue with our free tier."
    },
    {
      question: "Can I change my plan anytime?",
      answer: "Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately, and billing adjustments are prorated. You'll only pay for what you use."
    },
    {
      question: "Do you offer custom enterprise solutions?",
      answer: "Absolutely! Our Enterprise plan includes custom solutions tailored to your specific needs. We work with you to create custom training scenarios, integrate with your existing systems, and provide dedicated support."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards (Visa, MasterCard, American Express), bank transfers, and can accommodate invoice-based billing for enterprise customers. All payments are processed securely through our encrypted payment system."
    },
    {
      question: "Is there a setup fee?",
      answer: "No, there are no setup fees for any of our plans. You only pay the monthly or yearly subscription fee. Our team will help you get started at no additional cost."
    }
  ];

  const getPrice = (tier: typeof pricingTiers[0]) => {
    return billingCycle === 'monthly' ? tier.monthlyPrice : tier.yearlyPrice;
  };

  const getSavings = (tier: typeof pricingTiers[0]) => {
    const yearlyTotal = tier.monthlyPrice * 12;
    const savings = yearlyTotal - tier.yearlyPrice;
    return Math.round((savings / yearlyTotal) * 100);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 leading-tight"
            >
              Pricing & Plans
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto"
            >
              The #1 plan providing top-quality training content for cybersecurity professionals
            </motion.p>

            {/* Billing Toggle */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex items-center justify-center mb-12"
            >
              <div className="bg-gray-800 rounded-lg p-1 flex">
                <button
                  onClick={() => setBillingCycle('monthly')}
                  className={`px-6 py-2 rounded-lg font-medium transition-all ${
                    billingCycle === 'monthly'
                      ? 'bg-green-500 text-white'
                      : 'text-gray-300 hover:text-white'
                  }`}
                >
                  Monthly
                </button>
                <button
                  onClick={() => setBillingCycle('yearly')}
                  className={`px-6 py-2 rounded-lg font-medium transition-all ${
                    billingCycle === 'yearly'
                      ? 'bg-green-500 text-white'
                      : 'text-gray-300 hover:text-white'
                  }`}
                >
                  Yearly
                </button>
              </div>
              {billingCycle === 'yearly' && (
                <span className="ml-4 bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm font-medium">
                  Save up to 17%
                </span>
              )}
            </motion.div>
          </motion.div>

          {/* Pricing Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            {pricingTiers.map((tier, index) => (
              <motion.div
                key={tier.name}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.1 * index }}
                className={`relative bg-gray-800 rounded-2xl p-8 border transition-all duration-300 hover:shadow-2xl flex flex-col ${
                  tier.popular 
                    ? 'border-green-500 shadow-green-500/20 scale-105' 
                    : 'border-gray-700 hover:border-green-500/50'
                }`}
              >
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-green-500 text-white px-4 py-2 rounded-full text-sm font-bold flex items-center">
                      <Star className="w-4 h-4 mr-1" />
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-white mb-2">{tier.name}</h3>
                  <p className="text-green-400 text-sm font-medium mb-4">{tier.subtitle}</p>
                  <p className="text-gray-300 text-sm mb-6">{tier.description}</p>

                  <div className="mb-6">
                    <div className="text-4xl font-bold text-white mb-2">
                      ${getPrice(tier)}
                      <span className="text-lg font-normal text-gray-400">
                        /{billingCycle === 'monthly' ? 'month' : 'year'}
                      </span>
                    </div>
                    {billingCycle === 'yearly' && (
                      <div className="text-green-400 text-sm">
                        Save {getSavings(tier)}% annually
                      </div>
                    )}
                  </div>
                </div>

                <ul className="space-y-4 mb-8 flex-grow">
                  {tier.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-white">
                      <Check className="w-5 h-5 text-green-400 mr-3 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button 
                  className={`w-full py-3 px-6 rounded-lg font-bold transition-all duration-300 ${
                    tier.popular
                      ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/25 hover:bg-green-500 hover:shadow-green-500/25'
                      : 'bg-gray-700 text-white hover:bg-green-500 hover:text-white hover:shadow-lg hover:shadow-green-500/25'
                  }`}
                  style={{
                    backgroundColor: tier.popular ? '#3b82f6' : '#374151',
                    color: '#ffffff'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#10b981';
                    e.currentTarget.style.color = '#ffffff';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = tier.popular ? '#3b82f6' : '#374151';
                    e.currentTarget.style.color = '#ffffff';
                  }}
                >
                  {tier.cta}
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Exclusive Features Section */}
      <section className="py-20 bg-gray-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-white mb-4">
              Exclusive features for all teams
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Comprehensive cybersecurity training and protection tools included in every plan
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {featureCategories.map((category, index) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-gray-800 rounded-2xl p-8 border border-gray-700"
              >
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center mr-4">
                    <category.icon className="w-6 h-6 text-green-400" />
                  </div>
                  <h3 className="text-xl font-bold text-white">{category.title}</h3>
                </div>

                <ul className="space-y-3">
                  {category.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-gray-300">
                      <Check className="w-4 h-4 text-green-400 mr-3 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Products & Services */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-white mb-4">
              Boost your cyber performance
            </h2>
            <p className="text-2xl text-white mb-2">
              with additional products & services
            </p>
            <p className="text-gray-300">
              Explore our comprehensive cybersecurity solutions designed to enhance your organization's security posture.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {additionalServices.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-gray-800 rounded-2xl p-6 border border-gray-700 hover:border-green-500/50 transition-all"
              >
                <h3 className="text-lg font-bold text-white mb-3">{service.title}</h3>
                <p className="text-gray-300 text-sm mb-4">{service.description}</p>
                
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-gray-400 text-sm">
                      <Check className="w-3 h-3 text-green-400 mr-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-800/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-white mb-4">FAQ</h2>
            <p className="text-gray-300">
              Frequently asked questions and comprehensive information about our platform.
            </p>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gray-800 rounded-lg border border-gray-700"
              >
                <button
                  onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <span className="text-white font-medium">{faq.question}</span>
                  {expandedFaq === index ? (
                    <ChevronUp className="w-5 h-5 text-gray-400" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-400" />
                  )}
                </button>
                
                {expandedFaq === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="px-6 pb-6"
                  >
                    <p className="text-gray-300 leading-relaxed">{faq.answer}</p>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
