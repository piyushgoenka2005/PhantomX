"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useState, useEffect } from "react";
import { 
  ArrowRight, 
  Shield, 
  Cloud, 
  Target, 
  Globe, 
  Building2,
  MessageCircle,
  FileText,
  QrCode,
  Eye,
  Brain,
  MapPin,
  CheckCircle,
  Star,
  Download,
  Play,
  TrendingUp,
  Activity,
  AlertTriangle,
  Clock
} from "lucide-react";

// Animated Counter Component
const AnimatedCounter = ({ end, duration = 2000, suffix = "" }: { end: number; duration?: number; suffix?: string }) => {
  const [count, setCount] = useState(0);
  const { ref, inView } = useInView({ triggerOnce: true });

  useEffect(() => {
    if (inView) {
      let start = 0;
      const increment = end / (duration / 16);
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [inView, end, duration]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
};

export default function ModernProductsPage() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  // Mobile Features from product.md
  const mobileFeatures = [
    {
      icon: MessageCircle,
      title: "AI-Powered SMS Fraud Detection",
      description: "Locally trained NLP model scans incoming SMS in real-time",
      stats: "99.7% accuracy",
      color: "from-green-400 to-emerald-500"
    },
    {
      icon: FileText,
      title: "Smart File & Link Scanner",
      description: "Static analysis with VirusTotal API integration",
      stats: "< 100ms scan",
      color: "from-blue-400 to-cyan-500"
    },
    {
      icon: QrCode,
      title: "Secure QR Code Scanner",
      description: "Verifies codes against dynamic scam domains",
      stats: "Real-time protection",
      color: "from-purple-400 to-violet-500"
    },
    {
      icon: Globe,
      title: "Private Web Browser",
      description: "Security-first architecture with real-time detection",
      stats: "Zero tracking",
      color: "from-orange-400 to-red-500"
    },
    {
      icon: Eye,
      title: "Threat Monitoring",
      description: "Visual insights with detailed analytics",
      stats: "24/7 monitoring",
      color: "from-pink-400 to-rose-500"
    },
    {
      icon: Brain,
      title: "Offline AI Engine",
      description: "All detection runs locally on device",
      stats: "100% private",
      color: "from-indigo-400 to-blue-500"
    }
  ];

  // Enterprise Products
  const enterpriseProducts = [
    {
      icon: Shield,
      title: "PhantomX SmartShield",
      subtitle: "Endpoint Protection",
      description: "AI-driven endpoint protection that prevents breaches and isolates threats instantly.",
      features: ["Real-time malware prevention", "Behavior-based detection", "One-click isolation"],
      price: "Custom",
      popular: false
    },
    {
      icon: Cloud,
      title: "PhantomX CloudGuard",
      subtitle: "Cloud Security",
      description: "Your Cloud. Secured. Without Compromise. Multi-cloud protection platform.",
      features: ["Zero Trust Access", "Misconfiguration Detection", "Compliance Automation"],
      price: "Custom",
      popular: true
    },
    {
      icon: Target,
      title: "PhantomX ThreatVision",
      subtitle: "SIEM + XDR",
      description: "Your Cyber Command Center. See, detect, and stop threats in real time.",
      features: ["AI Threat Detection", "Automated Response", "Threat Hunting"],
      price: "Custom",
      popular: false
    }
  ];

  // Stats
  const stats = [
    { label: "Active Users", value: 1000, suffix: "+" },
    { label: "Threats Blocked", value: 5000, suffix: "+" },
    { label: "Countries Protected", value: 10, suffix: "+" },
    { label: "Uptime", value: 99.9, suffix: "%" }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        {/* Background Grid */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-green-900/20">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 25px 25px, rgba(255,255,255,0.05) 2px, transparent 0)`,
            backgroundSize: '50px 50px'
          }} />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center bg-green-500/10 border border-green-500/20 rounded-full px-6 py-2 mb-8"
            >
              <span className="bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full mr-3">
                NEW
              </span>
              <span className="text-green-400 text-sm font-medium">
                Enterprise-Level Security for Everyone
              </span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6 leading-tight"
            >
              Build cybersecurity
              <br />
              <span className="bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
                talent from within
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl sm:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed"
            >
              From mobile-first India to enterprise-grade global security. 
              Comprehensive protection powered by AI, designed for the modern threat landscape.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <a href="/start-trial" className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all transform hover:scale-105 flex items-center shadow-lg shadow-green-500/25">
                <Download className="w-5 h-5 mr-2" />
                Get Started Free
              </a>
              <a href="/book-demo" className="border border-gray-600 hover:border-green-500 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all flex items-center">
                <Play className="w-5 h-5 mr-2" />
                Watch Demo
              </a>
            </motion.div>
          </motion.div>

          {/* Dashboard Mockup */}
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.6 }}
            className="relative max-w-6xl mx-auto"
          >
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl border border-gray-700 p-6 shadow-2xl">
              {/* Dashboard Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold">PhantomX Dashboard</h3>
                    <p className="text-gray-400 text-sm">Real-time threat monitoring</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-green-400 text-sm font-medium">Live</span>
                </div>
              </div>

              {/* Mock Dashboard Content */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Threats Blocked */}
                <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-gray-400 text-sm">Threats Blocked Today</span>
                    <TrendingUp className="w-4 h-4 text-green-400" />
                  </div>
                  <div className="text-2xl font-bold text-green-400">
                    <AnimatedCounter end={2847} />
                  </div>
                  <div className="text-xs text-gray-500">+12% from yesterday</div>
                </div>

                {/* Active Monitoring */}
                <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-gray-400 text-sm">Active Devices</span>
                    <Activity className="w-4 h-4 text-blue-400" />
                  </div>
                  <div className="text-2xl font-bold text-blue-400">
                    <AnimatedCounter end={156} />
                  </div>
                  <div className="text-xs text-gray-500">All systems secure</div>
                </div>

                {/* Response Time */}
                <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-gray-400 text-sm">Avg Response Time</span>
                    <Clock className="w-4 h-4 text-yellow-400" />
                  </div>
                  <div className="text-2xl font-bold text-yellow-400">
                    <AnimatedCounter end={15} />ms
                  </div>
                  <div className="text-xs text-gray-500">Under SLA threshold</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Partner Logos */}
      <section className="py-16 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-gray-400 mb-8">Trusted by organizations worldwide</p>
          <div className="flex justify-center items-center space-x-12 opacity-60">
            {['Microsoft', 'AWS', 'Google', 'IBM', 'Oracle'].map((company) => (
              <div key={company} className="text-gray-500 font-bold text-lg">
                {company}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mobile App Features */}
      <section className="py-20 bg-gradient-to-b from-gray-900 to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center bg-green-500/10 border border-green-500/20 rounded-full px-4 py-2 mb-6">
              <MapPin className="w-4 h-4 text-orange-500 mr-2" />
              <span className="text-orange-500 font-bold text-sm">Made in India, For India</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              Flexible, top-quality
              <br />
              <span className="text-green-400">cybersecurity upskilling</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              AI-powered mobile security designed for the Indian threat landscape. 
              Protecting against regional scams and fraud patterns.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mobileFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="group relative"
              >
                <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700 hover:border-green-500/50 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-green-500/10">
                  {/* Icon with gradient background */}
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${feature.color} p-3 mb-4`}>
                    <feature.icon className="w-full h-full text-white" />
                  </div>
                  
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-green-400 transition-colors">
                    {feature.title}
                  </h3>
                  
                  <p className="text-gray-300 text-sm mb-4 leading-relaxed">
                    {feature.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="text-green-400 font-bold text-sm">
                      {feature.stats}
                    </span>
                    <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-green-400 transition-colors" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-green-500/5 border-y border-green-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              Unrivaled learning
              <br />
              <span className="text-green-400">service flexibility</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-green-400 mb-2">
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-gray-300 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Enterprise Products */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              Enterprise Security
              <br />
              <span className="text-green-400">Solutions</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Comprehensive cybersecurity suite designed for modern enterprises facing evolving threats.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {enterpriseProducts.map((product, index) => (
              <motion.div
                key={product.title}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className={`relative bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border transition-all duration-300 hover:shadow-2xl ${
                  product.popular 
                    ? 'border-green-500 shadow-green-500/20' 
                    : 'border-gray-700 hover:border-green-500/50'
                }`}
              >
                {product.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-green-500 text-white px-4 py-2 rounded-full text-sm font-bold flex items-center">
                      <Star className="w-4 h-4 mr-1" />
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mr-4">
                    <product.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">{product.title}</h3>
                    <p className="text-green-400 text-sm">{product.subtitle}</p>
                  </div>
                </div>

                <p className="text-gray-300 mb-6 leading-relaxed">
                  {product.description}
                </p>

                <ul className="space-y-3 mb-8">
                  {product.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-white">
                      <CheckCircle className="w-5 h-5 text-green-400 mr-3 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex items-center justify-between mb-6">
                  <div>
                    <span className="text-2xl font-bold text-white">{product.price}</span>
                    <p className="text-gray-400 text-sm">Contact for pricing</p>
                  </div>
                </div>

                <button className={`w-full py-3 px-6 rounded-lg font-bold transition-all ${
                  product.popular
                    ? 'bg-green-500 hover:bg-green-600 text-white shadow-lg shadow-green-500/25'
                    : 'bg-gray-700 hover:bg-gray-600 text-white'
                }`}>
                  Contact Sales
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Indian Context Section */}
      <section className="py-20 bg-gradient-to-br from-orange-500/10 to-green-500/10 border-y border-orange-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center bg-orange-500/10 border border-orange-500/20 rounded-full px-6 py-2 mb-6">
              <MapPin className="w-4 h-4 text-orange-500 mr-2" />
              <span className="text-orange-500 font-bold">🇮🇳 Made in India, For India</span>
            </div>
            <h2 className="text-4xl font-bold mb-6">
              Protecting Against
              <br />
              <span className="text-green-400">Real Indian Threats</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="group">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <MessageCircle className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Phishing SMS</h3>
              <p className="text-gray-400 text-sm">Hindi/Hinglish fraud messages</p>
            </div>

            <div className="group">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-violet-500 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <QrCode className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Fake QR Codes</h3>
              <p className="text-gray-400 text-sm">Malicious UPI scams</p>
            </div>

            <div className="group">
              <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <FileText className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Malicious Files</h3>
              <p className="text-gray-400 text-sm">Infected APKs & PDFs</p>
            </div>

            <div className="group">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Globe className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Phishing Sites</h3>
              <p className="text-gray-400 text-sm">Fake banking portals</p>
            </div>
          </div>

          <div className="mt-16 text-center">
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700 max-w-4xl mx-auto">
              <h3 className="text-2xl font-bold text-white mb-4">
                Regional Language Support
              </h3>
              <div className="flex flex-wrap justify-center gap-4 mb-6">
                {['Hindi', 'Hinglish', 'Marathi', 'Bengali', 'Tamil', 'Telugu'].map((lang) => (
                  <span key={lang} className="bg-green-500/20 border border-green-500/30 text-green-400 px-4 py-2 rounded-full text-sm font-medium">
                    {lang}
                  </span>
                ))}
              </div>
              <p className="text-gray-300">
                PhantomX is trained on regional language scam patterns specific to India, including terms like 
                "KYC blocked," "Gas subsidy refund," and "Paytm cashback."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Section */}
      <section className="py-20 bg-red-950/20 border-y border-red-500/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center bg-red-500/10 border border-red-500/20 rounded-full px-6 py-2 mb-8">
              <AlertTriangle className="w-5 h-5 text-red-400 mr-2 animate-pulse" />
              <span className="text-red-400 font-bold">UNDER ATTACK?</span>
            </div>

            <h2 className="text-4xl font-bold text-white mb-6">
              Don't panic. PhantomX Command Unit is ready.
            </h2>

            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
              24/7 emergency strike force ready to contain breaches and restore order. 
              Response within 15 minutes.
            </p>

            <div className="bg-gradient-to-r from-red-900/50 to-red-800/50 border border-red-500/50 rounded-2xl p-8 max-w-2xl mx-auto">
              <div className="text-3xl font-bold text-white mb-2">1930</div>
              <p className="text-red-200 mb-6">Emergency Hotline • Available 24/7</p>
              <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all transform hover:scale-105">
                Activate Emergency Response
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-br from-green-500 to-emerald-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Ready to Experience Enterprise-Level Security?
          </h2>
          <p className="text-xl text-green-100 mb-8 max-w-3xl mx-auto">
            Join millions who trust PhantomX for comprehensive digital protection. 
            From mobile-first India to global enterprises.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-white text-green-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors flex items-center shadow-lg">
              <Download className="w-5 h-5 mr-2" />
              Download Mobile App
            </button>
            <button className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white hover:text-green-600 transition-all flex items-center">
              <Building2 className="w-5 h-5 mr-2" />
              Get Enterprise Demo
            </button>
          </div>

          <p className="text-green-100 text-sm mt-6 opacity-80">
            Free mobile app • Enterprise solutions available • 24/7 support
          </p>
        </div>
      </section>
    </div>
  );
}
