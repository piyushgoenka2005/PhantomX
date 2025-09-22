"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export default function PricingPage() {
  const [billingType, setBillingType] = useState<"individual" | "commercial">("individual")

  const plans = [
    {
      name: "Build",
      subtitle: "FOR TEAMS",
      price: "$250",
      period: "per month, billed monthly",
      description: "A great place to create and certify your cybersecurity skills.",
      ctaText: "Try it for free",
      ctaSubtext: "Free 30% - 30 days trial with unlimited billing",
      features: [
        "Key features",
        "Unlimited content access",
        "200+ offensive and defensive security labs",
        "Advanced reporting & analytics",
        "Dedicated customer success manager",
      ],
      popular: false,
      cardColor: "bg-slate-800",
    },
    {
      name: "Grow",
      subtitle: "FOR BUSINESS",
      badge: "MOST POPULAR",
      price: "Let's talk",
      period: "Free Online Estimate",
      description: "Expand your security team to world-class offensive and defensive cybersecurity skills.",
      ctaText: "Get a Quote",
      ctaSubtext: "Schedule your assessment with a HTB expert and receive a custom quote within 24 hours",
      features: [
        "Everything in Build, plus:",
        "Every Hack The Box plan",
        "Unlimited users",
        "Configurable team workflows",
        "Advanced team analytics",
        "Dedicated customer success manager",
        "Advanced integrations",
        "Upload your custom VMs",
        "Advanced team creation tools",
        "Dedicated Customer Success Manager",
      ],
      popular: true,
      cardColor: "bg-blue-900",
    },
    {
      name: "Scale",
      subtitle: "FOR ENTERPRISE",
      price: "Let's talk",
      period: "Free Online Estimate",
      description: "Build a comprehensive cybersecurity training program tailored to your organization.",
      ctaText: "Get a Quote",
      ctaSubtext: "Enterprise-level deployment with multi-org management and advanced analytics",
      features: [
        "Everything in Grow, plus:",
        "Training and certification programs",
        "Custom labs, VMs, and content",
        "Advanced enterprise-grade analytics",
        "SSO integrations",
        "Unlimited training and learning paths",
        "Team-based learning sessions",
      ],
      popular: false,
      cardColor: "bg-amber-900",
    },
  ]

  const exclusiveFeatures = [
    {
      title: "Skills development",
      icon: "📚",
      features: [
        "Automated content curation",
        "Hands-on labs, VMs and CTFs",
        "Official certification",
        "Guided learning programs",
        "CVE-guided assessments",
        "Continuous skill tracking",
      ],
    },
    {
      title: "Optimized experience",
      icon: "⚡",
      features: [
        "Unlimited Pwnbox access",
        "Private instances and new challenges",
        "Retired labs",
        "Dedicated Customer Success Manager",
      ],
    },
    {
      title: "Team management",
      icon: "👥",
      features: [
        "Centralized team management",
        "Lab activity management",
        "Advanced analytics and reporting features",
        "Role progression tracking",
        "Advanced team creation tools",
      ],
    },
    {
      title: "Lab access",
      icon: "🔬",
      features: [
        "Monthly Cloud Labs",
        "In-business assessments per month",
        "Advanced enterprise-grade analytics",
        "Additional enterprise-grade scenarios",
        "SSO integrations",
      ],
    },
  ]

  const additionalProducts = [
    {
      title: "Talent Search",
      description:
        "Source, engage & evaluate talent through our platform. Find the best cybersecurity talent for your team.",
      cta: "Learn more",
    },
    {
      title: "Crisis Control",
      description: "Simulate your crisis response capabilities and test your incident response procedures.",
      cta: "Learn more",
    },
    {
      title: "Event Credits",
      description: "Manage and deploy your team across multiple events and competitions.",
      cta: "Purchase now",
    },
    {
      title: "Custom Machine",
      description: "Custom-tailored, targeted scenarios based on your specific infrastructure and requirements.",
      cta: "Let's talk",
    },
  ]

  const faqs = [
    {
      question: "What plans do we have available for businesses?",
      answer:
        "We offer three main business plans: Build (for teams), Grow (for businesses), and Scale (for enterprises). Each plan is designed to meet different organizational needs and scales with your team size and requirements.",
    },
    {
      question: "Can I purchase multiple licenses?",
      answer:
        "Yes, you can purchase multiple licenses for your team. Our business plans are designed to accommodate teams of various sizes, and we offer volume discounts for larger organizations.",
    },
    {
      question: "Will I be billed monthly or annually?",
      answer:
        "We offer both monthly and annual billing options. Annual billing typically comes with a discount compared to monthly billing.",
    },
    {
      question: "How do I get more features?",
      answer:
        "You can upgrade your plan at any time to access more features. Contact our sales team to discuss which plan best fits your needs and to learn about additional features available in higher tiers.",
    },
  ]

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Header Navigation */}
      <header className="border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-8">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-lime-500 rounded flex items-center justify-center">
                  <div className="w-4 h-4 border-2 border-white rounded-sm"></div>
                </div>
                <span className="text-xl font-bold">HACKTHEBOX</span>
              </div>
              <nav className="hidden md:flex space-x-6">
                <a href="#" className="text-slate-300 hover:text-white">
                  Products
                </a>
                <a href="#" className="text-slate-300 hover:text-white">
                  Solutions
                </a>
                <a href="#" className="text-white font-medium">
                  Pricing
                </a>
                <a href="#" className="text-slate-300 hover:text-white">
                  Resources
                </a>
                <a href="#" className="text-slate-300 hover:text-white">
                  Company
                </a>
              </nav>
            </div>
            <div className="flex items-center space-x-4">
              <a href="#" className="text-slate-300 hover:text-white">
                Business
              </a>
              <a href="#" className="text-slate-300 hover:text-white">
                Login
              </a>
              <Button className="bg-lime-500 hover:bg-lime-600 text-black font-medium">Get Started</Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto px-4"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Pricing & Plans</h1>
          <p className="text-xl text-slate-400 mb-8">The #1 platform to build cybersecurity teams and organizations.</p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center space-x-4 mb-12">
            <span className={billingType === "individual" ? "text-white" : "text-slate-400"}>Individual</span>
            <button
              onClick={() => setBillingType(billingType === "individual" ? "commercial" : "individual")}
              className="relative w-12 h-6 bg-slate-700 rounded-full transition-colors duration-200"
            >
              <div
                className={`absolute top-1 w-4 h-4 bg-lime-500 rounded-full transition-transform duration-200 ${
                  billingType === "commercial" ? "translate-x-7" : "translate-x-1"
                }`}
              />
            </button>
            <span className={billingType === "commercial" ? "text-white" : "text-slate-400"}>Commercial</span>
          </div>
        </motion.div>
      </section>

      {/* Pricing Cards */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative"
              >
                <Card
                  className={`${plan.cardColor} border-slate-700 h-full ${plan.popular ? "ring-2 ring-lime-500" : ""}`}
                >
                  {plan.badge && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <span className="bg-lime-500 text-black px-3 py-1 rounded-full text-sm font-medium">
                        {plan.badge}
                      </span>
                    </div>
                  )}
                  <CardHeader className="text-center pb-4">
                    <h3 className="text-2xl font-bold text-white">{plan.name}</h3>
                    <p className="text-slate-400 text-sm">{plan.subtitle}</p>
                    <div className="mt-4">
                      <div className="text-3xl font-bold text-white">{plan.price}</div>
                      <p className="text-slate-400 text-sm">{plan.period}</p>
                    </div>
                    <p className="text-slate-300 text-sm mt-4">{plan.description}</p>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <Button className="w-full bg-lime-500 hover:bg-lime-600 text-black font-medium mb-2">
                      {plan.ctaText}
                    </Button>
                    <p className="text-xs text-slate-400 text-center mb-6">{plan.ctaSubtext}</p>

                    <div className="space-y-3">
                      {plan.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-start space-x-3">
                          <Check className="w-5 h-5 text-lime-500 mt-0.5 flex-shrink-0" />
                          <span className="text-slate-300 text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Exclusive Features */}
      <section className="py-16 bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">
              <span className="text-lime-500">Exclusive features</span> for all teams
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {exclusiveFeatures.map((section, index) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="space-y-4"
              >
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">{section.icon}</span>
                  <h3 className="text-xl font-semibold text-white">{section.title}</h3>
                </div>
                <ul className="space-y-2 ml-11">
                  {section.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="text-slate-300 text-sm">
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <blockquote className="text-lg text-slate-300 mb-8">
              "The excellent client communication was fruitful and trouble-free. What's more impressive is that Hack The
              Box Business environment was designed to match our needs. The Hack The Box team was able to deliver a
              solution that fit our requirements and we are very pleased with the results. We look forward to continuing
              our partnership with Hack The Box."
            </blockquote>
            <div className="flex items-center justify-center space-x-4">
              <div className="text-2xl font-bold">Nordea</div>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-blue-500 rounded-full"></div>
                <div>
                  <div className="text-sm font-medium">Mikael Brandström</div>
                  <div className="text-xs text-slate-400">Head of Cyber Security</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-slate-800">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-slate-700 rounded-lg p-8"
          >
            <h3 className="text-2xl font-bold mb-4">Not sure how to get started?</h3>
            <p className="text-slate-300 mb-6">
              Try the Hack The Box Business offering <strong>FREE for 14 days!</strong>
            </p>
            <ul className="text-left max-w-md mx-auto space-y-2 mb-6">
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-lime-500" />
                <span className="text-sm">100+ offensive and defensive scenarios</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-lime-500" />
                <span className="text-sm">20+ learning paths covering industry use cases or skills</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-lime-500" />
                <span className="text-sm">Advanced analytics and skill development tracking</span>
              </li>
            </ul>
            <Button className="bg-lime-500 hover:bg-lime-600 text-black font-medium">START FREE TRIAL</Button>
          </motion.div>
        </div>
      </section>

      {/* Additional Products */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">
              Boost your cyber performance
              <br />
              with additional products & services
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Penetrate and core sources and more tools to accelerate assessment, breach and crisis simulation,
              benchmarking or broader workforce scenarios.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {additionalProducts.map((product, index) => (
              <motion.div
                key={product.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-slate-800 rounded-lg p-6"
              >
                <h3 className="text-lg font-semibold mb-3">{product.title}</h3>
                <p className="text-slate-400 text-sm mb-4">{product.description}</p>
                <button className="text-lime-500 text-sm font-medium hover:text-lime-400">{product.cta} →</button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-slate-800">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">FAQ</h2>
            <p className="text-slate-400">
              Maximum consultation management flexibility, advanced skills reporting, and inquiry to gamification
              features. Book a demo to see how Hack The Box can help your team.
            </p>
          </motion.div>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="bg-slate-700 rounded-lg px-6 border-none">
                <AccordionTrigger className="text-left hover:no-underline py-6">
                  <span className="text-white font-medium">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="text-slate-300 pb-6">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-lime-500 rounded flex items-center justify-center">
                  <div className="w-4 h-4 border-2 border-white rounded-sm"></div>
                </div>
                <span className="text-xl font-bold">HACKTHEBOX</span>
              </div>
              <p className="text-slate-400 text-sm mb-4">
                The #1 platform to build ethical hacking skills and cybersecurity teams.
              </p>
              <Button className="bg-lime-500 hover:bg-lime-600 text-black font-medium">Get Started</Button>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Products</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>
                  <a href="#" className="hover:text-white">
                    Hack The Box
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Academy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Business
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Universities
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Solutions</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>
                  <a href="#" className="hover:text-white">
                    For Teams
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    For Business
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    For Enterprise
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    For Universities
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>
                  <a href="#" className="hover:text-white">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Press
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-slate-400 text-sm">© 2024 Hack The Box. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-slate-400 hover:text-white">
                <span className="sr-only">Twitter</span>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M6.29 18.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0020 3.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.073 4.073 0 01.8 7.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 010 16.407a11.616 11.616 0 006.29 1.84" />
                </svg>
              </a>
              <a href="#" className="text-slate-400 hover:text-white">
                <span className="sr-only">LinkedIn</span>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M16.338 16.338H13.67V12.16c0-.995-.017-2.277-1.387-2.277-1.39 0-1.601 1.086-1.601 2.207v4.248H8.014v-8.59h2.559v1.174h.037c.356-.675 1.227-1.387 2.526-1.387 2.703 0 3.203 1.778 3.203 4.092v4.711zM5.005 6.575a1.548 1.548 0 11-.003-3.096 1.548 1.548 0 01.003 3.096zm-1.337 9.763H6.34v-8.59H3.667v8.59zM17.668 1H2.328C1.595 1 1 1.581 1 2.298v15.403C1 18.418 1.595 19 2.328 19h15.34c.734 0 1.332-.582 1.332-1.299V2.298C19 1.581 18.402 1 17.668 1z"
                    clipRule="evenodd"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
