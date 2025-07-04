"use client"

import { useState, useEffect } from "react"

const textOptions = [
  "status meetings.",
  "chaos.",
  "reports.",
  "sync-ups.",
  "daily standups.",
  "handoff docs.",
  "manual updates.",
  "project trackers.",
  "alignment calls.",
  "status pings.",
]

export default function AnimatedText() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [displayText, setDisplayText] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)
  const [showCursor, setShowCursor] = useState(true)

  useEffect(() => {
    const currentText = textOptions[currentIndex]

    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          // Typing
          if (displayText.length < currentText.length) {
            setDisplayText(currentText.slice(0, displayText.length + 1))
          } else {
            // Finished typing, wait then start deleting
            setTimeout(() => setIsDeleting(true), 1500)
          }
        } else {
          // Deleting
          if (displayText.length > 0) {
            setDisplayText(displayText.slice(0, -1))
          } else {
            // Finished deleting, move to next text
            setIsDeleting(false)
            setCurrentIndex((prevIndex) => (prevIndex + 1) % textOptions.length)
          }
        }
      },
      isDeleting ? 50 : 100,
    ) // Faster deleting, slower typing

    return () => clearTimeout(timeout)
  }, [displayText, isDeleting, currentIndex])

  // Cursor blinking effect
  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor((prev) => !prev)
    }, 500)

    return () => clearInterval(cursorInterval)
  }, [])

  return (
    <span className="relative inline-block">
      <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent font-normal">
        {displayText}
      </span>
      <span
        className={`bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent font-normal ${
          showCursor ? "opacity-100" : "opacity-0"
        } transition-opacity duration-100`}
      >
        |
      </span>
    </span>
  )
}
