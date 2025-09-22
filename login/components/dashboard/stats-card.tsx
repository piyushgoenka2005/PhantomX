"use client"

import { motion } from "framer-motion"
import type { LucideIcon } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

interface StatsCardProps {
  title: string
  value: string | number
  icon: LucideIcon
  trend?: {
    value: number
    isPositive: boolean
  }
  index: number
}

export default function StatsCard({ title, value, icon: Icon, trend, index }: StatsCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ scale: 1.02 }}
      className="h-full"
    >
      <Card className="bg-slate-800 border-slate-700 hover:border-lime-500/50 transition-colors h-full">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm font-medium">{title}</p>
              <p className="text-2xl font-bold text-white mt-2">{value}</p>
              {trend && (
                <p className={`text-sm mt-1 ${trend.isPositive ? "text-lime-400" : "text-red-400"}`}>
                  {trend.isPositive ? "+" : ""}
                  {trend.value}% from last week
                </p>
              )}
            </div>
            <div className="bg-lime-500/20 p-3 rounded-lg">
              <Icon className="w-6 h-6 text-lime-400" />
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
