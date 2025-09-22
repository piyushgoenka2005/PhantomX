"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import {
  LayoutDashboard,
  FlaskConical,
  GraduationCap,
  Trophy,
  Users,
  CreditCard,
  Settings,
  LogOut,
  X,
} from "lucide-react"
import { cn } from "@/lib/utils"

const sidebarItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
  { icon: FlaskConical, label: "Labs", href: "/dashboard/labs" },
  { icon: GraduationCap, label: "Academy", href: "/dashboard/academy" },
  { icon: Trophy, label: "Leaderboard", href: "/dashboard/leaderboard" },
  { icon: Users, label: "Teams", href: "/dashboard/teams" },
  { icon: CreditCard, label: "Pricing", href: "/pricing" },
  { icon: Settings, label: "Settings", href: "/dashboard/settings" },
]

interface SidebarProps {
  isOpen: boolean
  setIsOpen: (open: boolean) => void
}

export default function Sidebar({ isOpen, setIsOpen }: SidebarProps) {
  const pathname = usePathname()

  return (
    <>
      {/* Mobile Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={() => setIsOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{
          x: isOpen ? 0 : "-100%",
        }}
        transition={{ type: "spring", damping: 30, stiffness: 300 }}
        className={cn(
          "fixed left-0 top-0 z-50 h-full w-64 bg-slate-900 border-r border-slate-800",
          "lg:relative lg:translate-x-0 lg:z-auto lg:block",
          "sm:w-72", // Slightly wider on small tablets
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 lg:p-6 border-b border-slate-800">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-lime-500 rounded-lg flex items-center justify-center">
              <div className="w-4 h-4 bg-slate-900 rounded-sm" />
            </div>
            <span className="text-white font-bold text-lg">HTB</span>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="lg:hidden text-slate-400 hover:text-white p-2 -mr-2 rounded-lg hover:bg-slate-800 transition-colors"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-3 lg:p-4 overflow-y-auto">
          <ul className="space-y-1 lg:space-y-2">
            {sidebarItems.map((item) => {
              const isActive = pathname === item.href
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-center space-x-3 px-3 py-3 lg:py-2 rounded-lg transition-colors text-sm lg:text-base",
                      "min-h-[44px] lg:min-h-auto", // Minimum touch target size for mobile
                      isActive
                        ? "bg-lime-500/20 text-lime-400 border border-lime-500/30"
                        : "text-slate-300 hover:text-white hover:bg-slate-800",
                    )}
                    onClick={() => setIsOpen(false)}
                  >
                    <item.icon className="w-5 h-5 flex-shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Logout */}
        <div className="p-3 lg:p-4 border-t border-slate-800">
          <button
            className={cn(
              "flex items-center space-x-3 px-3 py-3 lg:py-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 w-full transition-colors text-sm lg:text-base",
              "min-h-[44px] lg:min-h-auto",
            )}
          >
            <LogOut className="w-5 h-5 flex-shrink-0" />
            <span>Logout</span>
          </button>
        </div>
      </motion.aside>
    </>
  )
}
