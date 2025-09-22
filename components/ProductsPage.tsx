"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { 
  ArrowRight, 
  Shield, 
  Smartphone, 
  Cloud, 
  Target, 
  Zap, 
  Globe, 
  User,
  Building2,
  GraduationCap,
  MessageCircle,
  FileText,
  QrCode,
  Eye,
  Brain,
  MapPin,
  CheckCircle,
  Star,
  Download,
  Play
} from "lucide-react";
import ServicesSection from "./ServicesSection";

export default function ProductsPage() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  // Mobile App Features from product.md
  const mobileFeatures = [
    {
      icon: MessageCircle,
      title: "AI-Powered SMS Fraud Detection",
      description: "Locally trained NLP model scans incoming SMS in real-time, protecting against sophisticated fraud attempts.",
      features: [
        "Phishing links and malicious URLs detection",
        "UPI fraud messages and fake payment alerts",
        "Impersonation attempts from fake banks/government",
        "Fake OTP requests and security alerts"
      ],
      highlight: "All SMS analysis done on-device — no messages sent to servers"
    },
    {
      icon: FileText,
      title: "Smart File & Link Scanner",
      description: "Combines static file analysis with on-device AI signature engine plus VirusTotal API integration.",
      features: [
        "Malicious APKs and executable files detection",
        "PDF-based scams (invoice traps, e-mandate tricks)",
        "Fake forms (KYC or PAN scams)",
        "Embedded phishing links in documents"
      ],
      highlight: "Lightning fast analysis in milliseconds"
    },
    {
      icon: QrCode,
      title: "Secure QR Code Scanner",
      description: "Built-in QR scanner verifies every code against dynamic scam domains and checks UPI payment legitimacy.",
      features: [
        "Fake payment QR codes and UPI scams",
        "Phishing links disguised as legitimate QR codes",
        "Redirects to malware-hosting websites",
        "Social engineering attacks via disguised codes"
      ],
      highlight: "Smart warning system before opening links or payments"
    },
    {
      icon: Globe,
      title: "Private & Secure Web Browser",
      description: "Security-first architecture with real-time threat detection and privacy protection.",
      features: [
        "Real-time phishing & malware detection",
        "Built-in ad-blocking & tracker prevention",
        "Link scanner integrated into address bar",
        "Incognito browsing by default"
      ],
      highlight: "No ad-network connections"
    },
    {
      icon: Eye,
      title: "Real-Time Threat Monitoring",
      description: "Visual insights into blocked threats with detailed analytics and categorized reports.",
      features: [
        "Live analytics of blocked phishing attempts",
        "History of scanned files, messages, and links",
        "Categorized threat reports: SMS / Files / QR / Web",
        "Educational scam alerts designed for India"
      ],
      highlight: "Weekly UPI scam trend reports"
    },
    {
      icon: Brain,
      title: "Offline AI Engine",
      description: "All detection runs locally on device with advanced AI - zero cloud dependency.",
      features: [
        "No internet connection required for protection",
        "Zero user data uploaded to any server",
        "No third-party server involvement",
        "Works in rural areas with low connectivity"
      ],
      highlight: "Your data stays yours. Always."
    }
  ];

  // Enterprise Products from content.md
  const enterpriseProducts = [
    {
      icon: Shield,
      title: "PhantomX SmartShield",
      category: "Endpoint Protection",
      description: "AI-driven endpoint protection that prevents breaches, isolates threats instantly, and gives security teams one-click recovery.",
      features: [
        "Real-time malware & ransomware prevention",
        "Behavior-based attack detection",
        "Endpoint Isolation & Containment",
        "Incident Timeline & Root Cause",
        "File sandboxing & detonation",
        "Rapid rollback / system restore"
      ],
      cta: "Get SmartShield",
      color: "blue"
    },
    {
      icon: Cloud,
      title: "PhantomX CloudGuard",
      category: "Cloud Security",
      description: "Your Cloud. Secured. Without Compromise. Ensures your cloud stays impenetrable, compliant, and resilient.",
      features: [
        "Cloud Threat Protection",
        "Zero Trust Access",
        "Misconfiguration Detection",
        "Data Loss Prevention",
        "Compliance Automation",
        "Multi-cloud support"
      ],
      cta: "Secure My Cloud",
      color: "green"
    },
    {
      icon: Target,
      title: "PhantomX ThreatVision",
      category: "SIEM + XDR",
      description: "Your Cyber Command Center. One platform. One brain. One screen. See, detect, and stop threats in real time.",
      features: [
        "Log Collection & Correlation",
        "AI Threat Detection",
        "Automated Response (XDR)",
        "Threat Hunting Dashboard",
        "Incident Management",
        "Executive dashboards"
      ],
      cta: "Book Live Demo",
      color: "red"
    },
    {
      icon: Shield,
      title: "PhantomX Vault",
      category: "Data Protection",
      description: "Your Digital Fortress of Data. Military-grade encryption and backup ensuring data is always secure and recoverable.",
      features: [
        "Military-Grade Encryption",
        "Automated Cloud Backup",
        "Ransomware Protection",
        "Zero-Knowledge Security",
        "Multi-Device Sync",
        "Disaster Recovery"
      ],
      cta: "Secure My Data",
      color: "purple"
    },
    {
      icon: Zap,
      title: "PhantomX Sentinel",
      category: "AI Defense",
      description: "The AI General Guarding Your Digital Empire. 24/7 AI-powered defense that predicts and neutralizes threats.",
      features: [
        "AI Threat Prediction",
        "Autonomous Response",
        "Behavioral Analysis",
        "Adaptive Defense",
        "Unified Defense",
        "Global threat learning"
      ],
      cta: "Deploy Sentinel",
      color: "orange"
    },
    {
      icon: User,
      title: "PhantomX SecureID",
      category: "Identity & Access",
      description: "Identity is the new firewall. Prevent unauthorized logins before they become breaches.",
      features: [
        "Multi-Factor Authentication",
        "Single Sign-On (SSO)",
        "Privileged Access Management",
        "Role-Based Access Control",
        "Adaptive Authentication",
        "Passwordless Login"
      ],
      cta: "Secure Identity",
      color: "teal"
    }
  ];

  // Product tiers
  const productTiers = [
    {
      name: "PhantomX Mobile",
      target: "Individuals & Families",
      icon: Smartphone,
      price: "Free",
      description: "Complete mobile security for personal protection",
      features: [
        "AI-powered SMS fraud detection",
        "Smart file & link scanner",
        "Secure QR code scanner",
        "Private web browser",
        "Real-time threat monitoring",
        "Offline AI engine"
      ],
      highlight: "Made in India, For India",
      cta: "Download Free App",
      popular: false
    },
    {
      name: "PhantomX Enterprise",
      target: "Businesses & Organizations",
      icon: Building2,
      price: "Custom",
      description: "Comprehensive enterprise security suite",
      features: [
        "All mobile app features",
        "SmartShield endpoint protection",
        "CloudGuard multi-cloud security",
        "ThreatVision SIEM + XDR",
        "Vault data protection",
        "Sentinel AI defense"
      ],
      highlight: "24/7 SOC included",
      cta: "Get Enterprise Demo",
      popular: true
    },
    {
      name: "PhantomX Education",
      target: "Schools & Universities",
      icon: GraduationCap,
      price: "Special Pricing",
      description: "Cybersecurity training and protection for education",
      features: [
        "PhantomX Academy access",
        "Student mobile protection",
        "Campus network security",
        "Cyber range simulations",
        "Faculty training programs",
        "Certification courses"
      ],
      highlight: "Hack-the-box inspired learning",
      cta: "Explore Education",
      popular: false
    }
  ];

  return (
    <div className="min-h-screen bg-gray-900">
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
              <span className="blue-gradient">PhantomX</span> Product Suite
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-xl sm:text-2xl text-blue-cerulean mb-8 max-w-4xl mx-auto leading-relaxed"
            >
              From mobile-first India to enterprise-grade global security. 
              Comprehensive cybersecurity solutions powered by AI.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <button className="blue-button text-lg px-8 py-4 flex items-center">
                <Download className="w-5 h-5 mr-2" />
                Download Mobile App
              </button>
              <button className="blue-button-secondary text-lg px-8 py-4 flex items-center">
                <Play className="w-5 h-5 mr-2" />
                Watch Product Demo
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Product Tiers Overview */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Security for Every Need
            </h2>
            <p className="text-lg text-blue-cerulean max-w-3xl mx-auto">
              Choose the right PhantomX solution for your protection requirements
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {productTiers.map((tier, index) => (
              <motion.div
                key={tier.name}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className={`relative bg-gray-800 rounded-2xl p-8 border transition-all duration-300 hover:shadow-2xl ${
                  tier.popular 
                    ? 'border-blue-bright shadow-blue-bright/20' 
                    : 'border-gray-700 hover:border-blue-bright/50'
                }`}
              >
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-blue-bright text-white px-4 py-2 rounded-full text-sm font-bold flex items-center">
                      <Star className="w-4 h-4 mr-1" />
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-blue-bright rounded-lg flex items-center justify-center mr-4">
                    <tier.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">{tier.name}</h3>
                    <p className="text-blue-cerulean text-sm">{tier.target}</p>
                  </div>
                </div>

                <div className="mb-6">
                  <div className="text-3xl font-bold text-white mb-2">{tier.price}</div>
                  <p className="text-blue-cerulean">{tier.description}</p>
                </div>

                <ul className="space-y-3 mb-8">
                  {tier.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-white">
                      <CheckCircle className="w-5 h-5 text-blue-bright mr-3 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="bg-blue-bright/10 border border-blue-bright/20 rounded-lg p-3 mb-6">
                  <p className="text-blue-bright text-sm font-medium text-center">
                    {tier.highlight}
                  </p>
                </div>

                <button className={`w-full py-3 px-6 rounded-lg font-semibold transition-all ${
                  tier.popular
                    ? 'bg-blue-bright hover:bg-blue-sky text-white'
                    : 'bg-gray-700 hover:bg-gray-600 text-white'
                }`}>
                  {tier.cta}
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mobile App Features */}
      <section className="py-16 bg-gray-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <div className="flex items-center justify-center mb-4">
              <Smartphone className="w-8 h-8 text-blue-bright mr-3" />
              <h2 className="text-3xl sm:text-4xl font-bold text-white">
                PhantomX Mobile App
              </h2>
            </div>
            <p className="text-lg text-blue-cerulean max-w-3xl mx-auto mb-6">
              Enterprise-level cybersecurity, right on your smartphone. 
              Designed for mobile-first India, powered by AI.
            </p>
            <div className="flex items-center justify-center space-x-2 mb-8">
              <MapPin className="w-5 h-5 text-orange-500" />
              <span className="text-orange-500 font-bold">Made in India, For India</span>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mobileFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-gray-800 rounded-2xl p-6 border border-gray-700 hover:border-blue-bright/50 transition-all duration-300"
              >
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-blue-bright/20 rounded-lg flex items-center justify-center mr-3">
                    <feature.icon className="w-5 h-5 text-blue-bright" />
                  </div>
                  <h3 className="text-lg font-bold text-white">{feature.title}</h3>
                </div>

                <p className="text-blue-cerulean mb-4 text-sm leading-relaxed">
                  {feature.description}
                </p>

                <ul className="space-y-2 mb-4">
                  {feature.features.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start text-white text-sm">
                      <span className="text-blue-bright mr-2 mt-1">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-3">
                  <p className="text-green-400 text-xs font-medium text-center">
                    ✅ {feature.highlight}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-center mt-12"
          >
            <div className="bg-gradient-to-r from-orange-500/10 to-green-500/10 border border-orange-500/20 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-white mb-4">
                🇮🇳 Protecting Against Real Indian Threats
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div>
                  <MessageCircle className="w-8 h-8 text-blue-bright mx-auto mb-2" />
                  <p className="text-white font-semibold">Phishing SMS</p>
                  <p className="text-blue-cerulean text-sm">Hindi/Hinglish fraud</p>
                </div>
                <div>
                  <QrCode className="w-8 h-8 text-blue-bright mx-auto mb-2" />
                  <p className="text-white font-semibold">Fake QR Codes</p>
                  <p className="text-blue-cerulean text-sm">Malicious UPI scams</p>
                </div>
                <div>
                  <FileText className="w-8 h-8 text-blue-bright mx-auto mb-2" />
                  <p className="text-white font-semibold">Malicious Files</p>
                  <p className="text-blue-cerulean text-sm">Infected APKs & PDFs</p>
                </div>
                <div>
                  <Globe className="w-8 h-8 text-blue-bright mx-auto mb-2" />
                  <p className="text-white font-semibold">Phishing Sites</p>
                  <p className="text-blue-cerulean text-sm">Fake banking portals</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Enterprise Products */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <div className="flex items-center justify-center mb-4">
              <Building2 className="w-8 h-8 text-blue-bright mr-3" />
              <h2 className="text-3xl sm:text-4xl font-bold text-white">
                Enterprise Security Suite
              </h2>
            </div>
            <p className="text-lg text-blue-cerulean max-w-3xl mx-auto">
              Comprehensive cybersecurity solutions for modern enterprises facing evolving threats
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {enterpriseProducts.map((product, index) => (
              <motion.div
                key={product.title}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-gray-800 rounded-2xl p-6 border border-gray-700 hover:border-blue-bright/50 transition-all duration-300 group"
              >
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-blue-bright/20 rounded-lg flex items-center justify-center mr-3 group-hover:bg-blue-bright/30 transition-colors">
                    <product.icon className="w-5 h-5 text-blue-bright" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white group-hover:text-blue-bright transition-colors">
                      {product.title}
                    </h3>
                    <p className="text-blue-cerulean text-sm">{product.category}</p>
                  </div>
                </div>

                <p className="text-blue-cerulean mb-4 text-sm leading-relaxed">
                  {product.description}
                </p>

                <ul className="space-y-2 mb-6">
                  {product.features.slice(0, 4).map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start text-white text-sm">
                      <CheckCircle className="w-4 h-4 text-blue-bright mr-2 mt-0.5 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                  {product.features.length > 4 && (
                    <li className="text-blue-cerulean text-sm italic">
                      +{product.features.length - 4} more features...
                    </li>
                  )}
                </ul>

                <button className="w-full bg-blue-bright hover:bg-blue-sky text-white py-2 px-4 rounded-lg font-semibold transition-all flex items-center justify-center">
                  {product.cta}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-16 bg-gray-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Why Choose PhantomX?
            </h2>
            <p className="text-lg text-blue-cerulean max-w-3xl mx-auto">
              See how PhantomX stands out from the competition
            </p>
          </motion.div>

          <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700 overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="text-left py-4 px-4 text-white font-bold">Feature</th>
                  <th className="text-center py-4 px-4 text-blue-bright font-bold">PhantomX ✅</th>
                  <th className="text-center py-4 px-4 text-gray-400 font-bold">Others ❌</th>
                </tr>
              </thead>
              <tbody className="text-white">
                {[
                  "On-device AI Detection",
                  "UPI/Indian SMS Pattern Trained",
                  "QR Code Phishing Protection",
                  "File Scan + VirusTotal Integration",
                  "Privacy-first (No tracking)",
                  "Regional Language Fraud AI",
                  "Enterprise Suite Integration",
                  "24/7 SOC Services",
                  "Zero Trust Architecture"
                ].map((feature, index) => (
                  <tr key={feature} className="border-b border-gray-700/50">
                    <td className="py-3 px-4">{feature}</td>
                    <td className="text-center py-3 px-4">
                      <CheckCircle className="w-5 h-5 text-green-400 mx-auto" />
                    </td>
                    <td className="text-center py-3 px-4">
                      <span className="text-red-400 text-xl">❌</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <ServicesSection />

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-blue-deep to-blue-bright">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Ready to Experience Enterprise-Level Security?
            </h2>
            <p className="text-xl text-blue-pale mb-8 max-w-3xl mx-auto">
              Join thousands of Indians and global enterprises who trust PhantomX 
              for comprehensive digital protection.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button className="bg-white text-blue-bright px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors flex items-center">
                <Download className="w-5 h-5 mr-2" />
                Download Mobile App
              </button>
              <button className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white hover:text-blue-bright transition-all flex items-center">
                <Building2 className="w-5 h-5 mr-2" />
                Get Enterprise Demo
              </button>
            </div>

            <p className="text-blue-pale text-sm mt-6">
              Coming Soon to Google Play Store • Enterprise Solutions Available Now
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
