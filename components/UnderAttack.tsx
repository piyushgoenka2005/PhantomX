"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { AlertTriangle, Phone, Shield, FileText, MessageSquare } from "lucide-react";

export default function UnderAttack() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const emergencyActions = [
    {
      icon: Phone,
      title: "Emergency Contact",
      description: "24/7 SOC hotline & Chatbot",
      action: "Call Now: +91 9098523694",
      urgent: true
    },
    {
      icon: Shield,
      title: "Rapid Response Team",
      description: "PhantomX Command Unit",
      action: "Deploy Now",
      urgent: true
    },
    {
      icon: FileText,
      title: "Immediate Actions",
      description: "Guides: what to do if breached",
      action: "View Guide",
      urgent: false
    },
    {
      icon: MessageSquare,
      title: "Incident Report Form",
      description: "Report breach details",
      action: "File Report",
      urgent: false
    }
  ];

  return (
    <section id="under-attack" className="py-16 sm:py-24 bg-red-950/20 border-t border-red-500/30 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          {/* Alert Icon */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex justify-center mb-6"
          >
            <div className="w-20 h-20 bg-red-500/20 rounded-full flex items-center justify-center animate-pulse">
              <AlertTriangle className="w-10 h-10 text-red-400" />
            </div>
          </motion.div>

          {/* Title */}
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6"
          >
            <span className="text-red-400">Under Attack?</span>
          </motion.h2>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg sm:text-xl text-blue-cerulean mb-12 leading-relaxed max-w-4xl mx-auto"
          >
            Don't panic. PhantomX Command Unit is your emergency strike force — ready 24/7 to contain breaches and restore order.
          </motion.p>
        </motion.div>

        {/* Emergency Actions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {emergencyActions.map((action, index) => (
            <motion.div
              key={action.title}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              className={`bg-gray-800/50 border rounded-2xl p-6 text-center hover:border-red-400/50 transition-all duration-300 group ${
                action.urgent ? 'border-red-500/50 bg-red-950/20' : 'border-gray-700'
              }`}
            >
              {/* Icon */}
              <div className="flex justify-center mb-4">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                  action.urgent ? 'bg-red-500/20' : 'bg-blue-bright/20'
                } group-hover:scale-110 transition-transform`}>
                  <action.icon className={`w-6 h-6 ${
                    action.urgent ? 'text-red-400' : 'text-blue-bright'
                  }`} />
                </div>
              </div>

              {/* Title */}
              <h3 className="text-lg font-bold text-white mb-2 group-hover:text-red-400 transition-colors">
                {action.title}
              </h3>

              {/* Description */}
              <p className="text-blue-cerulean text-sm mb-4 leading-relaxed">
                {action.description}
              </p>

              {/* Action Button */}
              <button className={`w-full py-2 px-4 rounded-lg font-semibold text-sm transition-all ${
                action.urgent 
                  ? 'bg-red-600 hover:bg-red-700 text-white' 
                  : 'bg-blue-bright hover:bg-blue-sky text-white'
              }`}>
                {action.action}
              </button>
            </motion.div>
          ))}
        </div>

        {/* Emergency Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="bg-gradient-to-r from-red-900/50 to-red-800/50 border border-red-500/50 rounded-2xl p-6 sm:p-8 text-center"
        >
          <div className="flex items-center justify-center mb-4">
            <AlertTriangle className="w-6 h-6 text-red-400 mr-2" />
            <span className="text-red-400 font-bold text-lg">EMERGENCY HOTLINE</span>
          </div>
          <p className="text-white text-xl sm:text-2xl font-bold mb-2">1930</p>
          <p className="text-red-200 text-sm">Available 24/7 • Response within 15 minutes</p>
        </motion.div>
      </div>
    </section>
  );
}
