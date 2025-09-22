"use client"

import { motion } from "framer-motion"
import { Server, Target, GraduationCap, Trophy } from "lucide-react"
import StatsCard from "@/components/dashboard/stats-card"
import ActivityFeed from "@/components/dashboard/activity-feed"
import ProgressChart from "@/components/dashboard/progress-chart"

const statsData = [
  {
    title: "Machines Owned",
    value: 42,
    icon: Server,
    trend: { value: 12, isPositive: true },
  },
  {
    title: "Challenges Solved",
    value: 156,
    icon: Target,
    trend: { value: 8, isPositive: true },
  },
  {
    title: "Academy Progress",
    value: "68%",
    icon: GraduationCap,
    trend: { value: 15, isPositive: true },
  },
  {
    title: "Current Rank",
    value: "#1,247",
    icon: Trophy,
    trend: { value: 23, isPositive: true },
  },
]

export default function DashboardPage() {
  return (
    <div className="space-y-4 lg:space-y-6 max-w-7xl mx-auto">
      {/* Welcome Banner */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-gradient-to-r from-slate-800 to-slate-700 rounded-lg p-4 lg:p-6 border border-slate-600"
      >
        <h1 className="text-2xl lg:text-3xl font-bold text-white mb-2">Welcome back, John!</h1>
        <p className="text-slate-300 text-sm lg:text-base">
          Ready to hack the planet? You've made great progress this week. Keep pushing your limits!
        </p>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {statsData.map((stat, index) => (
          <StatsCard key={stat.title} {...stat} index={index} />
        ))}
      </div>

      {/* Activity and Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 lg:gap-6">
        {/* Activity Feed */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="xl:col-span-1"
        >
          <ActivityFeed />
        </motion.div>

        {/* Progress Charts */}
        <div className="xl:col-span-2">
          <ProgressChart />
        </div>
      </div>
    </div>
  )
}
