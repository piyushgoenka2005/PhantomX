"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { 
  ArrowRight, 
  Shield, 
  Eye, 
  Target, 
  AlertTriangle, 
  CheckCircle2, 
  Users, 
  Clock,
  Globe,
  Award,
  FileText,
  Zap
} from "lucide-react";

export default function ServicesSection() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  // Services from content.md
  const services = [
    {
      icon: Shield,
      title: "PhantomX Managed Security Services (MSSP)",
      category: "24/7 Protection",
      description: "Your 24/7 Cybersecurity Department – On Demand. Complete security management outsourced to experts.",
      features: [
        "24/7 Security Monitoring",
        "Threat Detection & Response",
        "Log Management & SIEM Integration",
        "Patch & Vulnerability Management",
        "Compliance Assistance",
        "Cost Efficiency vs in-house team"
      ],
      highlight: "AI + human experts + PhantomX ecosystem tools",
      cta: "Get MSSP Coverage",
      urgent: false
    },
    {
      icon: Eye,
      title: "PhantomX 24/7 Security Operations Center",
      category: "SOC-as-a-Service",
      description: "Your Eyes and Ears Against Cyber Threats – Around the Clock. Enterprise-grade SOC without enterprise costs.",
      features: [
        "Real-Time Threat Monitoring",
        "Advanced Threat Detection",
        "Immediate Incident Response",
        "Comprehensive Reporting",
        "Integration with Existing Tools",
        "Cost-Effective SOC"
      ],
      highlight: "AI-powered analysis + expert human analysts",
      cta: "Start 24/7 Protection",
      urgent: true
    },
    {
      icon: Target,
      title: "PhantomX Penetration Testing & Ethical Hacking",
      category: "Offensive Security",
      description: "We Break In So Hackers Can't. Test your defenses like real-world hackers do.",
      features: [
        "Comprehensive Security Testing",
        "Real-World Attack Simulation",
        "Vulnerability Assessment & Reporting",
        "Compliance & Standards Alignment",
        "Continuous Improvement",
        "Expert Ethical Hackers + AI Assistance"
      ],
      highlight: "Don't just find problems—guide fixes",
      cta: "Schedule Ethical Hacking",
      urgent: false
    },
    {
      icon: AlertTriangle,
      title: "PhantomX Incident Response & Digital Forensics",
      category: "Emergency Response",
      description: "React Fast. Investigate Smarter. Recover Stronger. Complete incident response and forensics.",
      features: [
        "Rapid Threat Detection & Containment",
        "Root Cause Analysis",
        "Evidence Collection & Chain of Custody",
        "Remediation Guidance",
        "Post-Incident Reporting",
        "AI-Powered Threat Correlation"
      ],
      highlight: "Real-time response, reduced downtime",
      cta: "Activate Emergency Response",
      urgent: true
    },
    {
      icon: CheckCircle2,
      title: "PhantomX Compliance & Risk Assessment",
      category: "Governance",
      description: "Stay Compliant. Stay Secure. Comprehensive compliance and risk management.",
      features: [
        "Regulatory Alignment",
        "Risk Identification",
        "Gap Analysis & Recommendations",
        "Automated Reporting",
        "Continuous Monitoring",
        "Multi-standard support"
      ],
      highlight: "GDPR, ISO 27001, HIPAA, SOC2 ready",
      cta: "Schedule Compliance Audit",
      urgent: false
    },
    {
      icon: Users,
      title: "PhantomX Virtual CISO (vCISO) Advisory",
      category: "Executive Leadership",
      description: "Executive-Level Cybersecurity, On Demand. Strategic security leadership without full-time hiring.",
      features: [
        "Strategic Security Leadership",
        "Risk Assessment & Mitigation",
        "Compliance Oversight",
        "Incident Response Planning",
        "Executive Reporting & Advisory",
        "Cost-Effective CISO Access"
      ],
      highlight: "Board-level expertise on demand",
      cta: "Engage Virtual CISO",
      urgent: false
    }
  ];

  return (
    <section className="py-16 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center mb-4">
            <Zap className="w-8 h-8 text-blue-bright mr-3" />
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              PhantomX <span className="blue-gradient">Services</span>
            </h2>
          </div>
          <p className="text-lg text-blue-cerulean max-w-3xl mx-auto">
            Expert cybersecurity services to complement your security infrastructure. 
            From 24/7 monitoring to incident response and strategic guidance.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className={`bg-gray-800 rounded-2xl p-6 border transition-all duration-300 group hover:shadow-2xl ${
                service.urgent 
                  ? 'border-red-500/50 bg-red-950/10 hover:border-red-400' 
                  : 'border-gray-700 hover:border-blue-bright/50'
              }`}
            >
              {/* Header */}
              <div className="flex items-center mb-4">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center mr-3 ${
                  service.urgent 
                    ? 'bg-red-500/20 group-hover:bg-red-500/30' 
                    : 'bg-blue-bright/20 group-hover:bg-blue-bright/30'
                } transition-colors`}>
                  <service.icon className={`w-5 h-5 ${
                    service.urgent ? 'text-red-400' : 'text-blue-bright'
                  }`} />
                </div>
                <div>
                  <h3 className={`text-lg font-bold transition-colors ${
                    service.urgent 
                      ? 'text-white group-hover:text-red-400' 
                      : 'text-white group-hover:text-blue-bright'
                  }`}>
                    {service.title}
                  </h3>
                  <p className="text-blue-cerulean text-sm">{service.category}</p>
                </div>
              </div>

              {/* Urgent Badge */}
              {service.urgent && (
                <div className="bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-1 mb-4">
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 text-red-400 mr-2" />
                    <span className="text-red-400 text-xs font-bold">24/7 AVAILABLE</span>
                  </div>
                </div>
              )}

              {/* Description */}
              <p className="text-blue-cerulean mb-4 text-sm leading-relaxed">
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-2 mb-4">
                {service.features.slice(0, 4).map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start text-white text-sm">
                    <CheckCircle2 className={`w-4 h-4 mr-2 mt-0.5 flex-shrink-0 ${
                      service.urgent ? 'text-red-400' : 'text-blue-bright'
                    }`} />
                    <span>{feature}</span>
                  </li>
                ))}
                {service.features.length > 4 && (
                  <li className="text-blue-cerulean text-sm italic">
                    +{service.features.length - 4} more features...
                  </li>
                )}
              </ul>

              {/* Highlight */}
              <div className={`border rounded-lg p-3 mb-4 ${
                service.urgent 
                  ? 'bg-red-500/10 border-red-500/20' 
                  : 'bg-blue-bright/10 border-blue-bright/20'
              }`}>
                <p className={`text-xs font-medium text-center ${
                  service.urgent ? 'text-red-400' : 'text-blue-bright'
                }`}>
                  🎯 {service.highlight}
                </p>
              </div>

              {/* CTA Button */}
              <button className={`w-full py-2 px-4 rounded-lg font-semibold transition-all flex items-center justify-center ${
                service.urgent
                  ? 'bg-red-600 hover:bg-red-700 text-white'
                  : 'bg-blue-bright hover:bg-blue-sky text-white'
              }`}>
                {service.cta}
                <ArrowRight className="w-4 h-4 ml-2" />
              </button>
            </motion.div>
          ))}
        </div>

        {/* Service Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16"
        >
          <div className="bg-gray-800 rounded-2xl p-8 border border-gray-700">
            <h3 className="text-2xl font-bold text-white text-center mb-8">
              Why Choose PhantomX Services?
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-bright/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-blue-bright" />
                </div>
                <h4 className="text-lg font-bold text-white mb-2">Expert Team</h4>
                <p className="text-blue-cerulean text-sm">
                  Certified security professionals with real-world experience in enterprise environments.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Globe className="w-8 h-8 text-green-400" />
                </div>
                <h4 className="text-lg font-bold text-white mb-2">Global + Local</h4>
                <p className="text-blue-cerulean text-sm">
                  International expertise combined with deep understanding of Indian threat landscape.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-orange-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-orange-400" />
                </div>
                <h4 className="text-lg font-bold text-white mb-2">Proven Results</h4>
                <p className="text-blue-cerulean text-sm">
                  Track record of successful incident responses and compliance achievements.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Emergency CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-12"
        >
          <div className="bg-gradient-to-r from-red-900/50 to-red-800/50 border border-red-500/50 rounded-2xl p-6 text-center">
            <div className="flex items-center justify-center mb-4">
              <AlertTriangle className="w-6 h-6 text-red-400 mr-2 animate-pulse" />
              <span className="text-red-400 font-bold text-lg">UNDER ATTACK?</span>
            </div>
            <p className="text-white text-xl font-bold mb-2">Emergency Hotline: +91 9098523694</p>
            <p className="text-red-200 text-sm mb-4">24/7 Incident Response • 15-minute response time</p>
            <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg font-bold transition-all">
              Activate Emergency Response
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
