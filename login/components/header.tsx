"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"
import { MegaMenu, type MegaMenuItem } from "./mega-menu"
import {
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
  { id: 6, label: "Pricing", link: "/pricing" },
]

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-800 bg-[#0f1419]/95 backdrop-blur supports-[backdrop-filter]:bg-[#0f1419]/95">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* HTB Logo */}
          <Link href="/" className="flex items-center space-x-2 flex-shrink-0">
            <div className="w-8 h-8 bg-gradient-to-r from-green-400 to-green-600 rounded-sm flex items-center justify-center">
              <span className="text-black font-bold text-sm">HTB</span>
            </div>
            <span className="text-white font-semibold text-lg hidden sm:block">Hack The Box</span>
            <span className="text-white font-semibold text-base sm:hidden">HTB</span>
          </Link>

          {/* Navigation - Desktop */}
          <nav className="hidden lg:flex flex-1 justify-center">
            <MegaMenu items={NAV_ITEMS} />
          </nav>

          {/* Action Buttons - Desktop */}
          <div className="hidden md:flex items-center space-x-4 flex-shrink-0">
            <Link href="/login" className="px-4 py-2 text-white/70 hover:text-white transition-colors">
              Login
            </Link>
            <Link
              href="/register"
              className="px-6 py-2 bg-green-500 hover:bg-green-600 text-black font-medium rounded-md transition-colors"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-white/70 hover:text-white transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-gray-800 bg-[#0f1419] py-4">
            <nav className="space-y-4">
              {NAV_ITEMS.map((item) => (
                <div key={item.id}>
                  {item.link ? (
                    <Link
                      href={item.link}
                      className="block px-4 py-2 text-white/70 hover:text-green-400 transition-colors"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <div className="px-4">
                      <div className="text-white font-medium mb-2">{item.label}</div>
                      {item.subMenus?.map((subMenu) => (
                        <div key={subMenu.title} className="ml-4 mb-3">
                          <div className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">
                            {subMenu.title}
                          </div>
                          <div className="space-y-1">
                            {subMenu.items.map((subItem) => (
                              <a
                                key={subItem.label}
                                href="#"
                                className="block py-1 text-sm text-white/70 hover:text-green-400 transition-colors"
                                onClick={() => setIsMobileMenuOpen(false)}
                              >
                                {subItem.label}
                              </a>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {/* Mobile Action Buttons */}
              <div className="px-4 pt-4 border-t border-gray-800 space-y-2">
                <Link
                  href="/login"
                  className="block w-full px-4 py-2 text-center text-white/70 hover:text-white transition-colors border border-gray-700 rounded-md"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="block w-full px-4 py-2 text-center bg-green-500 hover:bg-green-600 text-black font-medium rounded-md transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Get Started
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
