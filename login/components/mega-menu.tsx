"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  ChevronDown,
  Shield,
  Target,
  Users,
  GraduationCap,
  Building,
  BookOpen,
  Code,
  Trophy,
  Search,
  FileText,
  Zap,
  Lock,
  Bug,
  Briefcase,
  Award,
  Layers,
  Monitor,
  Gamepad2,
  Globe,
} from "lucide-react"

export type MegaMenuItem = {
  id: number
  label: string
  subMenus?: {
    title: string
    items: {
      label: string
      description: string
      icon: React.ElementType
    }[]
  }[]
  link?: string
}

export interface MegaMenuProps extends React.HTMLAttributes<HTMLUListElement> {
  items: MegaMenuItem[]
  className?: string
}

const MegaMenu = React.forwardRef<HTMLUListElement, MegaMenuProps>(({ items, className, ...props }, ref) => {
  const [openMenu, setOpenMenu] = React.useState<string | null>(null)
  const [isHover, setIsHover] = React.useState<number | null>(null)

  const handleHover = (menuLabel: string | null) => {
    setOpenMenu(menuLabel)
  }

  return (
    <ul ref={ref} className={`relative flex items-center space-x-8 ${className || ""}`} {...props}>
      {items.map((navItem) => (
        <li
          key={navItem.label}
          className="relative"
          onMouseEnter={() => handleHover(navItem.label)}
          onMouseLeave={() => handleHover(null)}
        >
          <button
            className="relative flex cursor-pointer items-center justify-center gap-1 py-4 px-0 text-sm text-gray-300 transition-colors duration-300 hover:text-green-400 group"
            onMouseEnter={() => setIsHover(navItem.id)}
            onMouseLeave={() => setIsHover(null)}
          >
            <span className="font-medium">{navItem.label}</span>
            {navItem.subMenus && (
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-300 ${
                  openMenu === navItem.label ? "rotate-180 text-green-400" : "group-hover:rotate-180"
                }`}
              />
            )}
            {openMenu === navItem.label && (
              <motion.div layoutId="active-indicator" className="absolute bottom-0 left-0 right-0 h-0.5 bg-green-400" />
            )}
          </button>

          <AnimatePresence>
            {openMenu === navItem.label && navItem.subMenus && (
              <div className="absolute left-1/2 top-full pt-2 z-50 -translate-x-1/2">
                <motion.div
                  className="w-screen max-w-7xl border-t border-gray-800 bg-[#1e2431] shadow-2xl overflow-hidden"
                  style={{
                    borderRadius: 0,
                  }}
                  layoutId="menu"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 lg:gap-8 p-6 lg:p-12 max-w-7xl mx-auto">
                    {navItem.subMenus.map((sub) => (
                      <motion.div layout className="w-full min-w-0" key={sub.title}>
                        <h3 className="mb-3 lg:mb-4 text-xs font-medium text-gray-500 uppercase tracking-wider">
                          {sub.title}
                        </h3>
                        <ul className="space-y-1 lg:space-y-2">
                          {sub.items.map((item) => {
                            const Icon = item.icon
                            return (
                              <li key={item.label}>
                                <a
                                  href="#"
                                  className="block py-1 group hover:text-green-400 transition-colors duration-200"
                                >
                                  <div className="text-white text-sm font-normal group-hover:text-green-400 transition-colors duration-200 leading-relaxed">
                                    {item.label}
                                    {item.description && (
                                      <div className="text-xs text-gray-400 mt-1 leading-relaxed">
                                        {item.description}
                                      </div>
                                    )}
                                  </div>
                                </a>
                              </li>
                            )
                          })}
                        </ul>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>
        </li>
      ))}
    </ul>
  )
})

MegaMenu.displayName = "MegaMenu"

export { MegaMenu }

const MegaMenuDemo = () => {
  const NAV_ITEMS: MegaMenuItem[] = [
    {
      id: 1,
      label: "Products",
      subMenus: [
        {
          title: "Solutions for",
          items: [
            {
              label: "Teams",
              description: "",
              icon: Users,
            },
            {
              label: "Schools",
              description: "",
              icon: GraduationCap,
            },
            {
              label: "Individuals",
              description: "",
              icon: Users,
            },
          ],
        },
        {
          title: "Products we offer",
          items: [
            {
              label: "Courses & Certifications",
              description: "",
              icon: BookOpen,
            },
            {
              label: "Cyber Ranges",
              description: "",
              icon: Target,
            },
            {
              label: "Enterprise Attack Simulations",
              description: "",
              icon: Shield,
            },
            {
              label: "Gamified Team Assessments",
              description: "",
              icon: Gamepad2,
            },
            {
              label: "Workforce Exercises",
              description: "",
              icon: Users,
            },
            {
              label: "Talent Sourcing",
              description: "",
              icon: Search,
            },
          ],
        },
        {
          title: "Academy for Business",
          items: [
            {
              label: "Build cybersecurity talent from within.",
              description:
                "An interactive and guided skills development platform for corporate teams looking to master offensive, defensive, and general security domains.",
              icon: Target,
            },
            {
              label: "Read more",
              description: "",
              icon: FileText,
            },
            {
              label: "Start a free trial",
              description: "",
              icon: Zap,
            },
          ],
        },
      ],
    },
    {
      id: 2,
      label: "Solutions",
      subMenus: [
        {
          title: "Job Roles",
          items: [
            {
              label: "Red Teams",
              description: "",
              icon: Bug,
            },
            {
              label: "Blue Teams",
              description: "",
              icon: Shield,
            },
            {
              label: "Purple Teams",
              description: "",
              icon: Layers,
            },
          ],
        },
        {
          title: "Industries",
          items: [
            {
              label: "Government",
              description: "",
              icon: Building,
            },
            {
              label: "Finance",
              description: "",
              icon: Lock,
            },
            {
              label: "Consulting",
              description: "",
              icon: Briefcase,
            },
            {
              label: "Education",
              description: "",
              icon: GraduationCap,
            },
          ],
        },
        {
          title: "Use Cases",
          items: [
            {
              label: "Onboarding and talent development",
              description: "",
              icon: Users,
            },
            {
              label: "Benchmarking and skill gap analysis",
              description: "",
              icon: Target,
            },
            {
              label: "Skill-based hiring and assessments",
              description: "",
              icon: Search,
            },
            {
              label: "Continuous threat exposure management",
              description: "",
              icon: Monitor,
            },
            {
              label: "Code security and risk mitigation",
              description: "",
              icon: Code,
            },
            {
              label: "Governance, risk, and compliance",
              description: "",
              icon: FileText,
            },
            {
              label: "Real-time breach and crisis simulation",
              description: "",
              icon: Zap,
            },
          ],
        },
        {
          title: "Customer Stories",
          items: [
            {
              label: "Toyota & Hack The Box: bridge the knowledge gap between security and cloud.",
              description: "",
              icon: Trophy,
            },
            {
              label: "View all customer stories",
              description: "",
              icon: FileText,
            },
          ],
        },
      ],
    },
    {
      id: 3,
      label: "Resources",
      subMenus: [
        {
          title: "Learning",
          items: [
            {
              label: "Blog",
              description: "Latest cybersecurity insights",
              icon: FileText,
            },
            {
              label: "Customer Stories",
              description: "Success stories and case studies",
              icon: Users,
            },
            {
              label: "Webinars",
              description: "Live and recorded sessions",
              icon: Monitor,
            },
            {
              label: "Whitepapers",
              description: "In-depth security research",
              icon: BookOpen,
            },
          ],
        },
        {
          title: "Community",
          items: [
            {
              label: "Forums",
              description: "Community discussions",
              icon: Users,
            },
            {
              label: "Discord",
              description: "Real-time chat with hackers",
              icon: Users,
            },
            {
              label: "Events",
              description: "Conferences and meetups",
              icon: Globe,
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "Help Center",
              description: "Documentation and guides",
              icon: BookOpen,
            },
            {
              label: "Contact Support",
              description: "Get help from our team",
              icon: Users,
            },
            {
              label: "Status Page",
              description: "Platform status and updates",
              icon: Monitor,
            },
          ],
        },
      ],
    },
    {
      id: 4,
      label: "Company",
      subMenus: [
        {
          title: "Company",
          items: [
            {
              label: "About us",
              description: "",
              icon: Building,
            },
            {
              label: "Careers",
              description: "",
              icon: Briefcase,
            },
            {
              label: "Social Impact",
              description: "",
              icon: Users,
            },
            {
              label: "Brand Guidelines",
              description: "",
              icon: FileText,
            },
            {
              label: "Certificate Validation",
              description: "",
              icon: Award,
            },
            {
              label: "Legal",
              description: "",
              icon: Shield,
            },
          ],
        },
        {
          title: "Contact us",
          items: [
            {
              label: "Press",
              description: "",
              icon: FileText,
            },
            {
              label: "Partners",
              description: "",
              icon: Users,
            },
            {
              label: "Enterprise Sales",
              description: "",
              icon: Briefcase,
            },
          ],
        },
        {
          title: "Connect",
          items: [
            {
              label: "LinkedIn",
              description: "",
              icon: Globe,
            },
            {
              label: "X",
              description: "",
              icon: Globe,
            },
            {
              label: "Youtube",
              description: "",
              icon: Monitor,
            },
            {
              label: "Facebook",
              description: "",
              icon: Globe,
            },
            {
              label: "Discord Server",
              description: "",
              icon: Users,
            },
          ],
        },
        {
          title: "Why Hack The Box?",
          items: [
            {
              label: "Work @ Hack The Box",
              description:
                "Join our mission to create a safer cyber world by making cybersecurity training fun and accessible to everyone. No boundaries, no limitations.",
              icon: Briefcase,
            },
            {
              label: "View open jobs",
              description: "",
              icon: Search,
            },
          ],
        },
        {
          title: "Featured News",
          items: [
            {
              label: "Access specialized courses with the HTB Academy Gold annual plan.",
              description: "",
              icon: Trophy,
            },
            {
              label: "Read more news",
              description: "",
              icon: FileText,
            },
          ],
        },
        {
          title: "Store",
          items: [
            {
              label: "HTB Swag",
              description: "",
              icon: Award,
            },
            {
              label: "Buy Gift Cards",
              description: "",
              icon: Trophy,
            },
          ],
        },
      ],
    },
    {
      id: 5,
      label: "Business",
      subMenus: [
        {
          title: "Enterprise Solutions",
          items: [
            {
              label: "Enterprise Training",
              description: "Large-scale cybersecurity training",
              icon: Building,
            },
            {
              label: "Custom Solutions",
              description: "Tailored cybersecurity programs",
              icon: Target,
            },
            {
              label: "Professional Services",
              description: "Expert consulting and support",
              icon: Briefcase,
            },
          ],
        },
      ],
    },
    { id: 6, label: "Pricing", link: "#" },
  ]

  return (
    <div className="relative flex h-[600px] w-full items-start justify-center bg-[#0f1419] p-10">
      <div className="flex items-center space-x-8">
        {/* HTB Logo */}
        <div className="flex items-center space-x-2 mr-8">
          <div className="w-8 h-8 bg-gradient-to-r from-green-400 to-green-600 rounded-sm flex items-center justify-center">
            <span className="text-black font-bold text-sm">HTB</span>
          </div>
          <span className="text-white font-semibold text-lg">Hack The Box</span>
        </div>

        <MegaMenu items={NAV_ITEMS} />

        {/* Action Buttons */}
        <div className="flex items-center space-x-4 ml-8">
          <button className="px-4 py-2 text-white/70 hover:text-white transition-colors">Login</button>
          <button className="px-6 py-2 bg-green-500 hover:bg-green-600 text-black font-medium rounded-md transition-colors">
            Get Started
          </button>
        </div>
      </div>
    </div>
  )
}

export default MegaMenuDemo
