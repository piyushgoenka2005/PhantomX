"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader } from "@/components/ui/card"

export default function InviteJoinPage() {
  const [inviteCode, setInviteCode] = useState("")
  const [showCookieBanner, setShowCookieBanner] = useState(true)

  const isFormValid = inviteCode.trim() !== ""

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (isFormValid) {
      // Handle invite code submission logic here
      console.log("Invite code submitted:", inviteCode)
    }
  }

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader className="text-center pb-6">
            {/* HTB Logo */}
            <div className="flex items-center justify-center mb-6">
              <div className="w-8 h-8 bg-lime-500 rounded-sm flex items-center justify-center mr-2">
                <div className="w-4 h-4 border-2 border-slate-900 rounded-sm"></div>
              </div>
              <span className="text-white font-bold text-xl">HACKTHEBOX</span>
            </div>
            <h1 className="text-2xl font-semibold text-white mb-2">Join Hack The Box</h1>
            <p className="text-slate-400 text-sm">Have an invite code? Enter it below to get started.</p>
          </CardHeader>

          <CardContent className="space-y-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Invite Code Field */}
              <div className="space-y-2">
                <Label htmlFor="inviteCode" className="text-slate-300 text-sm">
                  Invite Code
                </Label>
                <Input
                  id="inviteCode"
                  type="text"
                  value={inviteCode}
                  onChange={(e) => setInviteCode(e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-400 focus:border-blue-bright focus:ring-blue-bright"
                  placeholder="Enter your invite code"
                />
              </div>

              {/* Join Now Button */}
              <Button
                type="submit"
                className={`w-full py-3 text-white font-medium transition-all ${
                  isFormValid ? "bg-lime-500 hover:bg-lime-600" : "bg-slate-600 cursor-not-allowed"
                }`}
                disabled={!isFormValid}
              >
                Join Now
              </Button>
            </form>

            {/* Request Invite Link */}
            <div className="text-center pt-4">
              <a
                href="#"
                className="text-blue-sky hover:text-blue-bright text-sm font-medium transition-colors underline"
              >
                Request an Invite
              </a>
            </div>

            {/* Back to Login Link */}
            <div className="text-center">
              <span className="text-slate-400 text-sm">Already have an account? </span>
              <a href="/login" className="text-lime-500 hover:text-lime-400 text-sm font-medium transition-colors">
                Sign In →
              </a>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Cookie Consent Banner */}
      {showCookieBanner && (
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed bottom-0 left-0 right-0 bg-slate-800 border-t border-slate-700 p-4"
        >
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-sm text-slate-300">
              <span>Copyright © 2017-2025 Hack The Box. This site is protected by reCAPTCHA</span>
              <br className="sm:hidden" />
              <span>All Rights Reserved. </span>
              <a href="#" className="text-blue-sky hover:text-blue-bright underline">
                User Agreement
              </a>
              <span>. </span>
              <a href="#" className="text-blue-sky hover:text-blue-bright underline">
                Privacy Notice
              </a>
            </div>
            <div className="flex gap-2 flex-wrap">
              <Button
                size="sm"
                className="bg-blue-bright hover:bg-blue-deep text-white"
                onClick={() => setShowCookieBanner(false)}
              >
                Allow all cookies
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="border-slate-600 text-slate-300 hover:bg-slate-700 bg-transparent"
                onClick={() => setShowCookieBanner(false)}
              >
                Allow selection
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="border-slate-600 text-slate-300 hover:bg-slate-700 bg-transparent"
                onClick={() => setShowCookieBanner(false)}
              >
                Use necessary cookies only
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  )
}
