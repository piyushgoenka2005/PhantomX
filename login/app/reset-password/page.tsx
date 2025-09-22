"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { Eye, EyeOff } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader } from "@/components/ui/card"

export default function ResetPasswordPage() {
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [showCookieBanner, setShowCookieBanner] = useState(true)

  const isFormValid =
    newPassword.trim() !== "" &&
    confirmPassword.trim() !== "" &&
    newPassword === confirmPassword &&
    newPassword.length >= 8

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (isFormValid) {
      // Handle password reset logic here
      console.log("Password reset submitted")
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
            <h1 className="text-2xl font-semibold text-white">Reset Your Password</h1>
          </CardHeader>

          <CardContent className="space-y-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* New Password Field */}
              <div className="space-y-2">
                <Label htmlFor="newPassword" className="text-slate-300 text-sm">
                  New Password
                </Label>
                <div className="relative">
                  <Input
                    id="newPassword"
                    type={showNewPassword ? "text" : "password"}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-400 focus:border-blue-bright focus:ring-blue-bright pr-10"
                    placeholder=""
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-300"
                    aria-label={showNewPassword ? "Hide password" : "Show password"}
                  >
                    {showNewPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {newPassword.length > 0 && newPassword.length < 8 && (
                  <p className="text-red-400 text-sm">Password must be at least 8 characters</p>
                )}
              </div>

              {/* Confirm New Password Field */}
              <div className="space-y-2">
                <Label htmlFor="confirmPassword" className="text-slate-300 text-sm">
                  Confirm New Password
                </Label>
                <div className="relative">
                  <Input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-400 focus:border-blue-bright focus:ring-blue-bright pr-10"
                    placeholder=""
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-300"
                    aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                  >
                    {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {newPassword !== confirmPassword && confirmPassword.length > 0 && (
                  <p className="text-red-400 text-sm">Passwords do not match</p>
                )}
              </div>

              {/* Reset Password Button */}
              <Button
                type="submit"
                className={`w-full py-3 text-white font-medium transition-all ${
                  isFormValid ? "bg-blue-bright hover:bg-blue-deep" : "bg-slate-600 cursor-not-allowed"
                }`}
                disabled={!isFormValid}
              >
                Reset Password
              </Button>
            </form>

            {/* Back to Sign In Link */}
            <div className="text-center pt-4">
              <a href="/login" className="text-lime-500 hover:text-lime-400 text-sm font-medium transition-colors">
                Back to Sign In →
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
