"use client"

import { motion } from "framer-motion"
import { Clock, Trophy, Target, BookOpen } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const activities = [
  {
    id: 1,
    type: "machine",
    title: "Completed machine 'Legacy'",
    time: "2 hours ago",
    icon: Trophy,
    color: "text-lime-400",
  },
  {
    id: 2,
    type: "challenge",
    title: "Solved 'Web - Templated' challenge",
    time: "5 hours ago",
    icon: Target,
    color: "text-blue-400",
  },
  {
    id: 3,
    type: "academy",
    title: "Started 'Introduction to Web Applications'",
    time: "1 day ago",
    icon: BookOpen,
    color: "text-purple-400",
  },
  {
    id: 4,
    type: "login",
    title: "Logged in from new device",
    time: "2 days ago",
    icon: Clock,
    color: "text-slate-400",
  },
]

export default function ActivityFeed() {
  return (
    <Card className="bg-slate-800 border-slate-700">
      <CardHeader>
        <CardTitle className="text-white">Recent Activity</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {activities.map((activity, index) => (
          <motion.div
            key={activity.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1, duration: 0.3 }}
            className="flex items-center space-x-3 p-3 rounded-lg hover:bg-slate-700/50 transition-colors"
          >
            <div className={`p-2 rounded-lg bg-slate-700 ${activity.color}`}>
              <activity.icon className="w-4 h-4" />
            </div>
            <div className="flex-1">
              <p className="text-white text-sm font-medium">{activity.title}</p>
              <p className="text-slate-400 text-xs">{activity.time}</p>
            </div>
          </motion.div>
        ))}
      </CardContent>
    </Card>
  )
}
