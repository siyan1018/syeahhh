"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Check, Loader2, Mail, ArrowRight } from "lucide-react"
import { submitWaitlist } from "@/app/actions/waitlist"

interface WaitlistSignupProps {
  className?: string
  variant?: "default" | "footer"
}

export function WaitlistSignup({ className = "", variant = "default" }: WaitlistSignupProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const [email, setEmail] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState("")
  const [hasJoined, setHasJoined] = useState(false)

  // Check if user has already joined in this session
  useEffect(() => {
    const joined = sessionStorage.getItem("cortex-waitlist-joined")
    if (joined) {
      setHasJoined(true)
      setIsSuccess(true)
    }
  }, [])

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!email.trim()) {
      setError("Email is required")
      return
    }

    if (!validateEmail(email)) {
      setError("Please enter a valid email address")
      return
    }

    setIsSubmitting(true)
    setError("")

    try {
      const result = await submitWaitlist({
        email: email.trim(),
        timestamp: new Date().toISOString(),
        source: "landing-page",
      })

      if (result.success) {
        setIsSuccess(true)
        setHasJoined(true)
        sessionStorage.setItem("cortex-waitlist-joined", "true")

        // Reset form after a delay
        setTimeout(() => {
          setEmail("")
        }, 3000)
      } else {
        setError(result.error || "Something went wrong. Please try again.")
      }
    } catch (err) {
      setError("Network error. Please check your connection and try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleExpand = () => {
    if (!hasJoined) {
      setIsExpanded(true)
    }
  }

  const handleCollapse = () => {
    if (!isSubmitting && !isSuccess) {
      setIsExpanded(false)
      setEmail("")
      setError("")
    }
  }

  // Success state - Welcome message
  if (hasJoined && isSuccess) {
    return (
      <div className={`inline-flex flex-col items-center space-y-3 ${className}`}>
        <div className="flex items-center space-x-3 bg-green-500/10 border border-green-500/20 rounded-full px-8 py-4 text-green-600 dark:text-green-400 animate-in fade-in-0 slide-in-from-bottom-4 duration-500">
          <Check className="w-6 h-6" />
          <span className="font-semibold text-lg">Welcome to the waitlist! 🎉</span>
        </div>
        {variant === "default" && (
          <div className="text-sm text-gray-600 dark:text-gray-400 animate-in fade-in-0 delay-300 duration-500">
            Check your email for confirmation
          </div>
        )}
      </div>
    )
  }

  // Expanded form state - Animated text field
  if (isExpanded) {
    return (
      <div className={`space-y-4 ${className}`}>
        <form onSubmit={handleSubmit} className="max-w-md mx-auto">
          <div className="relative animate-in fade-in-0 slide-in-from-top-2 duration-300">
            {/* Email Input with Enter Icon */}
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Mail className="h-5 w-5 text-gray-400" />
            </div>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && email.trim() && validateEmail(email)) {
                  handleSubmit(e)
                }
              }}
              placeholder="Enter your work email"
              className="w-full pl-12 pr-12 py-4 rounded-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-lg"
              disabled={isSubmitting}
              autoFocus
            />

            {/* Right side icon - Loading or Enter */}
            <div className="absolute inset-y-0 right-0 pr-4 flex items-center">
              {isSubmitting ? (
                <Loader2 className="w-5 h-5 animate-spin text-purple-500" />
              ) : (
                <ArrowRight
                  className={`w-5 h-5 transition-all duration-200 ${
                    email.trim() && validateEmail(email)
                      ? "text-purple-500 opacity-100 scale-100"
                      : "text-gray-300 opacity-50 scale-90"
                  }`}
                />
              )}
            </div>
          </div>
        </form>

        {/* Error Message */}
        {error && (
          <div className="text-red-500 text-sm text-center bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg px-4 py-2 max-w-md mx-auto animate-in fade-in-0 slide-in-from-bottom-2 duration-200">
            {error}
          </div>
        )}

        {/* Cancel Option */}
        <div className="text-center animate-in fade-in-0 delay-150 duration-300">
          <button
            type="button"
            onClick={handleCollapse}
            className="text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
            disabled={isSubmitting}
          >
            Cancel
          </button>
        </div>
      </div>
    )
  }

  // Default button state - Animated button
  return (
    <Button
      onClick={handleExpand}
      className={`bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white px-8 py-4 text-lg rounded-full transition-all duration-300 transform hover:scale-105 active:scale-95 ${className}`}
    >
      Join the waitlist
    </Button>
  )
}
