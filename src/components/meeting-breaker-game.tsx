"use client"

import { useEffect, useRef, useState, useCallback, useMemo } from "react"
import { Button } from "@/components/ui/button"

interface Meeting {
  id: string
  x: number
  y: number
  width: number
  height: number
  duration: number
  points: number
  color: string
  broken: boolean
  title: string
  time: string
  day: string
}

interface Ball {
  x: number
  y: number
  dx: number
  dy: number
  radius: number
}

interface Paddle {
  x: number
  y: number
  width: number
  height: number
  velocity: number
  targetX: number
}

interface Particle {
  x: number
  y: number
  dx: number
  dy: number
  life: number
  maxLife: number
  color: string
}

interface CollisionRect {
  x: number
  y: number
  width: number
  height: number
}

export function MeetingBreakerGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [gameState, setGameState] = useState<"menu" | "countdown" | "playing" | "victory">("menu")
  const [countdown, setCountdown] = useState(3)
  const [score, setScore] = useState(0)
  const [meetings, setMeetings] = useState<Meeting[]>([])
  const [particles, setParticles] = useState<Particle[]>([])
  const [ballSpeed, setBallSpeed] = useState([1]) // Speed multiplier (0.33 to 3)
  const gameLoopRef = useRef<number>()
  const keysRef = useRef<{ [key: string]: boolean }>({})
  const mouseXRef = useRef<number>(0)
  const isMouseControlRef = useRef<boolean>(false)

  // 👇 SINGLE SIZE CONTROL - Change this number only! 👇
  const GAME_SCALE = 2.4 // 1=small, 2=medium, 3=large, 4=current size, 5=huge

  // Memoize constants to prevent unnecessary re-renders
  const gameConstants = useMemo(() => {
    const BASE_WIDTH = 300
    const BASE_HEIGHT = 200
    const CANVAS_WIDTH = BASE_WIDTH * GAME_SCALE
    const CANVAS_HEIGHT = BASE_HEIGHT * GAME_SCALE
    const PADDLE_WIDTH = 30 * GAME_SCALE
    const PADDLE_HEIGHT = 4 * GAME_SCALE
    const BALL_RADIUS = 2 * GAME_SCALE

    // Calendar layout constants - all scale automatically
    const HEADER_HEIGHT = 20 * GAME_SCALE
    const TIME_COLUMN_WIDTH = 20 * GAME_SCALE
    const DAY_WIDTH = (CANVAS_WIDTH - TIME_COLUMN_WIDTH) / 7
    const HOUR_HEIGHT = 12.5 * GAME_SCALE
    const CALENDAR_START_Y = HEADER_HEIGHT

    return {
      BASE_WIDTH,
      BASE_HEIGHT,
      CANVAS_WIDTH,
      CANVAS_HEIGHT,
      PADDLE_WIDTH,
      PADDLE_HEIGHT,
      BALL_RADIUS,
      HEADER_HEIGHT,
      TIME_COLUMN_WIDTH,
      DAY_WIDTH,
      HOUR_HEIGHT,
      CALENDAR_START_Y,
    }
  }, [GAME_SCALE])

  // Memoize static data
  const staticData = useMemo(() => {
    const days = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"]
    const dates = ["27", "28", "29", "30", "31", "1", "2"]
    const hours = [
      "7 AM",
      "8 AM",
      "9 AM",
      "10 AM",
      "11 AM",
      "12 PM",
      "1 PM",
      "2 PM",
      "3 PM",
      "4 PM",
      "5 PM",
      "6 PM",
      "7 PM",
      "8 PM",
      "9 PM",
    ]

    // Meeting templates with realistic calendar events
    const meetingTemplates = [
      { title: "Daily Standup", duration: 30, points: 30, color: "#1a73e8" },
      { title: "Client Meeting", duration: 60, points: 60, color: "#d93025" },
      { title: "Code Review", duration: 45, points: 45, color: "#137333" },
      { title: "Planning Session", duration: 90, points: 90, color: "#f9ab00" },
      { title: "Team Sync", duration: 30, points: 30, color: "#9c27b0" },
      { title: "All Hands", duration: 60, points: 60, color: "#ff6d01" },
      { title: "1:1 Meeting", duration: 30, points: 30, color: "#00acc1" },
      { title: "Sprint Review", duration: 60, points: 60, color: "#7b1fa2" },
      { title: "Design Review", duration: 45, points: 45, color: "#558b2f" },
      { title: "Retrospective", duration: 60, points: 60, color: "#e91e63" },
      { title: "Architecture Review", duration: 45, points: 45, color: "#795548" },
      { title: "Product Demo", duration: 30, points: 30, color: "#607d8b" },
      { title: "Stakeholder Update", duration: 60, points: 60, color: "#ff5722" },
      { title: "Technical Discussion", duration: 45, points: 45, color: "#3f51b5" },
      { title: "Project Kickoff", duration: 90, points: 90, color: "#009688" },
      { title: "Weekly Check-in", duration: 30, points: 30, color: "#cddc39" },
    ]

    return { days, dates, hours, meetingTemplates }
  }, [])

  const ball = useRef<Ball>({
    x: gameConstants.CANVAS_WIDTH / 2,
    y: gameConstants.CANVAS_HEIGHT - 15 * GAME_SCALE,
    dx: 4 * ballSpeed[0],
    dy: -4 * ballSpeed[0],
    radius: gameConstants.BALL_RADIUS,
  })

  const paddle = useRef<Paddle>({
    x: gameConstants.CANVAS_WIDTH / 2 - gameConstants.PADDLE_WIDTH / 2,
    y: gameConstants.CANVAS_HEIGHT - 8 * GAME_SCALE,
    width: gameConstants.PADDLE_WIDTH,
    height: gameConstants.PADDLE_HEIGHT,
    velocity: 0,
    targetX: gameConstants.CANVAS_WIDTH / 2 - gameConstants.PADDLE_WIDTH / 2,
  })

  // Initialize meetings in calendar format
  const initializeMeetings = useCallback(() => {
    const newMeetings: Meeting[] = []
    let meetingId = 0

    // Create meetings for each day
    staticData.days.forEach((day, dayIndex) => {
      // Skip Sunday (day 0) to make it less crowded
      if (dayIndex === 0) return

      // Add 4-6 meetings per day (increased from 2-4)
      const meetingsPerDay = Math.floor(Math.random() * 3) + 4
      const usedHours = new Set<number>()

      for (let i = 0; i < meetingsPerDay; i++) {
        let hourIndex
        let attempts = 0

        // Simple random distribution across all hours, but avoid bottom 3 hours (6 PM - 9 PM)
        // This creates a safe zone for the ball to start
        do {
          hourIndex = Math.floor(Math.random() * (staticData.hours.length - 5)) // Avoid last 5 hours for safety
          attempts++
        } while (usedHours.has(hourIndex) && attempts < 20)

        // If we couldn't find a slot, skip this meeting
        if (attempts >= 20) continue

        const template = staticData.meetingTemplates[Math.floor(Math.random() * staticData.meetingTemplates.length)]
        const meetingHeight = (template.duration / 60) * gameConstants.HOUR_HEIGHT

        // Mark hours as used based on meeting duration
        usedHours.add(hourIndex)
        if (template.duration > 30) {
          usedHours.add(hourIndex + 1)
        }
        if (template.duration >= 90) {
          usedHours.add(hourIndex + 2)
        }

        const meeting: Meeting = {
          id: `meeting-${meetingId++}`,
          x: gameConstants.TIME_COLUMN_WIDTH + dayIndex * gameConstants.DAY_WIDTH + 4,
          y: gameConstants.CALENDAR_START_Y + hourIndex * gameConstants.HOUR_HEIGHT + 2,
          width: gameConstants.DAY_WIDTH - 8,
          height: meetingHeight - 4,
          duration: template.duration,
          points: template.points,
          color: template.color,
          broken: false,
          title: template.title,
          time: staticData.hours[hourIndex],
          day: day,
        }

        newMeetings.push(meeting)
      }
    })

    setMeetings(newMeetings)
  }, [gameConstants, staticData])

  // Handle keyboard input
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      keysRef.current[e.key] = true
      // Switch to keyboard control when keys are pressed
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        isMouseControlRef.current = false
      }
    }

    const handleKeyUp = (e: KeyboardEvent) => {
      keysRef.current[e.key] = false
    }

    window.addEventListener("keydown", handleKeyDown)
    window.addEventListener("keyup", handleKeyUp)

    return () => {
      window.removeEventListener("keydown", handleKeyDown)
      window.removeEventListener("keyup", handleKeyUp)
    }
  }, [])

  // Handle mouse input
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const canvas = canvasRef.current
      if (!canvas || gameState !== "playing") return

      const rect = canvas.getBoundingClientRect()
      const mouseX = e.clientX - rect.left

      // Convert mouse position to canvas coordinates
      const canvasMouseX = (mouseX / rect.width) * gameConstants.CANVAS_WIDTH

      // Update mouse position and switch to mouse control
      mouseXRef.current = canvasMouseX
      isMouseControlRef.current = true

      // Set target position for smooth mouse following
      paddle.current.targetX = Math.max(
        0,
        Math.min(gameConstants.CANVAS_WIDTH - paddle.current.width, canvasMouseX - paddle.current.width / 2),
      )
    }

    const handleMouseEnter = () => {
      if (gameState === "playing") {
        isMouseControlRef.current = true
      }
    }

    const handleMouseLeave = () => {
      isMouseControlRef.current = false
    }

    const canvas = canvasRef.current
    if (canvas) {
      canvas.addEventListener("mousemove", handleMouseMove)
      canvas.addEventListener("mouseenter", handleMouseEnter)
      canvas.addEventListener("mouseleave", handleMouseLeave)
    }

    return () => {
      if (canvas) {
        canvas.removeEventListener("mousemove", handleMouseMove)
        canvas.removeEventListener("mouseenter", handleMouseEnter)
        canvas.removeEventListener("mouseleave", handleMouseLeave)
      }
    }
  }, [gameState, gameConstants.CANVAS_WIDTH])

  // Collision detection
  const checkCollision = useCallback((rect1: CollisionRect, rect2: CollisionRect) => {
    return (
      rect1.x < rect2.x + rect2.width &&
      rect1.x + rect1.width > rect2.x &&
      rect1.y < rect2.y + rect2.height &&
      rect1.y + rect1.height > rect2.y
    )
  }, [])

  // Create explosion particles
  const createExplosion = useCallback((x: number, y: number, color: string) => {
    const newParticles: Particle[] = []
    const particleCount = 12

    for (let i = 0; i < particleCount; i++) {
      const angle = (i / particleCount) * Math.PI * 2
      const speed = Math.random() * 4 + 2

      newParticles.push({
        x: x,
        y: y,
        dx: Math.cos(angle) * speed,
        dy: Math.sin(angle) * speed,
        life: 30,
        maxLife: 30,
        color: color,
      })
    }

    setParticles((prev) => [...prev, ...newParticles])
  }, [])

  // Draw calendar grid
  const drawCalendarGrid = useCallback(
    (ctx: CanvasRenderingContext2D) => {
      // Background
      ctx.fillStyle = "#202124"
      ctx.fillRect(0, 0, gameConstants.CANVAS_WIDTH, gameConstants.CANVAS_HEIGHT)

      // Header background
      ctx.fillStyle = "#2d2e30"
      ctx.fillRect(0, 0, gameConstants.CANVAS_WIDTH, gameConstants.HEADER_HEIGHT)

      // Draw days header
      ctx.fillStyle = "#e8eaed"
      ctx.font = `${3.5 * GAME_SCALE}px Arial`
      ctx.textAlign = "center"

      staticData.days.forEach((day, index) => {
        const x = gameConstants.TIME_COLUMN_WIDTH + index * gameConstants.DAY_WIDTH + gameConstants.DAY_WIDTH / 2
        ctx.fillText(day, x, 6.25 * GAME_SCALE)

        // Date numbers
        ctx.font = `${6 * GAME_SCALE}px Arial`
        if (index === 5) {
          // Friday (today)
          ctx.fillStyle = "#1a73e8"
          ctx.beginPath()
          ctx.arc(x, 12.5 * GAME_SCALE, 4.5 * GAME_SCALE, 0, Math.PI * 2)
          ctx.fill()
          ctx.fillStyle = "#ffffff"
        } else {
          ctx.fillStyle = "#e8eaed"
        }
        ctx.fillText(staticData.dates[index], x, 13.75 * GAME_SCALE)
        ctx.fillStyle = "#e8eaed"
        ctx.font = `${3.5 * GAME_SCALE}px Arial`
      })

      // GMT timezone
      ctx.fillStyle = "#9aa0a6"
      ctx.font = `${3 * GAME_SCALE}px Arial`
      ctx.textAlign = "left"
      ctx.fillText("GMT+05:30", 2.5 * GAME_SCALE, 5 * GAME_SCALE)

      // Vertical lines (day separators)
      ctx.strokeStyle = "#3c4043"
      ctx.lineWidth = 1
      for (let i = 0; i <= 7; i++) {
        const x = gameConstants.TIME_COLUMN_WIDTH + i * gameConstants.DAY_WIDTH
        ctx.beginPath()
        ctx.moveTo(x, gameConstants.HEADER_HEIGHT)
        ctx.lineTo(x, gameConstants.CANVAS_HEIGHT - 12 * GAME_SCALE) // Leave space for paddle
        ctx.stroke()
      }

      // Horizontal lines (hour separators) and time labels
      ctx.fillStyle = "#9aa0a6"
      ctx.font = `${3 * GAME_SCALE}px Arial`
      ctx.textAlign = "right"

      staticData.hours.forEach((hour, index) => {
        const y = gameConstants.CALENDAR_START_Y + index * gameConstants.HOUR_HEIGHT

        // Hour labels
        ctx.fillText(hour, gameConstants.TIME_COLUMN_WIDTH - 2.5 * GAME_SCALE, y + 3.75 * GAME_SCALE)

        // Horizontal lines
        ctx.strokeStyle = "#3c4043"
        ctx.beginPath()
        ctx.moveTo(gameConstants.TIME_COLUMN_WIDTH, y)
        ctx.lineTo(gameConstants.CANVAS_WIDTH, y)
        ctx.stroke()
      })
    },
    [gameConstants, staticData, GAME_SCALE],
  )

  // Game loop
  const gameLoop = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas || gameState !== "playing") return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Draw calendar grid
    drawCalendarGrid(ctx)

    // Paddle movement logic
    if (isMouseControlRef.current) {
      // Mouse control - smooth interpolation to target
      const lerpFactor = 0.2 // Smooth mouse following
      paddle.current.x += (paddle.current.targetX - paddle.current.x) * lerpFactor

      // Calculate velocity for mouse control (for ball physics)
      paddle.current.velocity = (paddle.current.targetX - paddle.current.x) * lerpFactor * 5
    } else {
      // Keyboard control - physics-based movement
      const acceleration = 0.8 * GAME_SCALE
      const friction = 0.85
      const maxSpeed = 8 * GAME_SCALE

      // Apply acceleration based on input
      if (keysRef.current["ArrowLeft"]) {
        paddle.current.velocity -= acceleration
      }
      if (keysRef.current["ArrowRight"]) {
        paddle.current.velocity += acceleration
      }

      // Apply friction when no input
      if (!keysRef.current["ArrowLeft"] && !keysRef.current["ArrowRight"]) {
        paddle.current.velocity *= friction
      }

      // Limit maximum speed
      paddle.current.velocity = Math.max(-maxSpeed, Math.min(maxSpeed, paddle.current.velocity))

      // Update paddle position
      paddle.current.x += paddle.current.velocity
    }

    // Keep paddle within bounds and stop velocity if hitting edges
    if (paddle.current.x <= 0) {
      paddle.current.x = 0
      paddle.current.velocity = 0
      paddle.current.targetX = 0
    }
    if (paddle.current.x >= gameConstants.CANVAS_WIDTH - paddle.current.width) {
      paddle.current.x = gameConstants.CANVAS_WIDTH - paddle.current.width
      paddle.current.velocity = 0
      paddle.current.targetX = gameConstants.CANVAS_WIDTH - paddle.current.width
    }

    // Update ball position
    ball.current.x += ball.current.dx
    ball.current.y += ball.current.dy

    // Ball collision with walls
    if (ball.current.x <= ball.current.radius || ball.current.x >= gameConstants.CANVAS_WIDTH - ball.current.radius) {
      ball.current.dx = -ball.current.dx
    }
    if (ball.current.y <= ball.current.radius + gameConstants.HEADER_HEIGHT) {
      ball.current.dy = -ball.current.dy
    }

    // Ball collision with paddle
    if (
      checkCollision(
        {
          x: ball.current.x - ball.current.radius,
          y: ball.current.y - ball.current.radius,
          width: ball.current.radius * 2,
          height: ball.current.radius * 2,
        },
        paddle.current,
      )
    ) {
      ball.current.dy = -Math.abs(ball.current.dy)
      const hitPos = (ball.current.x - paddle.current.x) / paddle.current.width
      ball.current.dx = (hitPos - 0.5) * 8 * ballSpeed[0]
    }

    // Ball collision with meetings
    setMeetings((prevMeetings) => {
      const newMeetings = [...prevMeetings]
      let scoreIncrease = 0

      newMeetings.forEach((meeting) => {
        if (
          !meeting.broken &&
          checkCollision(
            {
              x: ball.current.x - ball.current.radius,
              y: ball.current.y - ball.current.radius,
              width: ball.current.radius * 2,
              height: ball.current.radius * 2,
            },
            meeting,
          )
        ) {
          meeting.broken = true
          ball.current.dy = -ball.current.dy
          scoreIncrease += meeting.points

          // Create explosion at meeting center
          createExplosion(meeting.x + meeting.width / 2, meeting.y + meeting.height / 2, meeting.color)
        }
      })

      if (scoreIncrease > 0) {
        setScore((prev) => prev + scoreIncrease)
      }

      return newMeetings
    })

    // Check if all meetings are broken
    const activeMeetings = meetings.filter((m) => !m.broken)
    if (activeMeetings.length === 0 && meetings.length > 0) {
      setGameState("victory")
      return
    }

    // Game over if ball goes below paddle
    if (ball.current.y > gameConstants.CANVAS_HEIGHT) {
      setGameState("menu")
      setScore(0)
      ball.current.x = gameConstants.CANVAS_WIDTH / 2
      ball.current.y = gameConstants.CANVAS_HEIGHT - 15 * GAME_SCALE
      ball.current.dx = 4 * ballSpeed[0]
      ball.current.dy = -4 * ballSpeed[0]
      return
    }

    // Draw meetings
    meetings.forEach((meeting) => {
      if (!meeting.broken) {
        // Meeting block
        ctx.fillStyle = meeting.color
        ctx.fillRect(meeting.x, meeting.y, meeting.width, meeting.height)

        // Meeting border
        ctx.strokeStyle = meeting.color
        ctx.lineWidth = 2
        ctx.strokeRect(meeting.x, meeting.y, meeting.width, meeting.height)

        // Meeting text - adjusted for proper scaling
        ctx.fillStyle = "#ffffff"
        const titleFontSize = Math.max(2 * GAME_SCALE, 8) // Minimum 8px
        ctx.font = `${titleFontSize}px Arial`
        ctx.textAlign = "left"

        // Title - with text wrapping
        const titleY = meeting.y + titleFontSize + 2
        const maxWidth = meeting.width - 8
        ctx.fillText(meeting.title.substring(0, Math.floor(maxWidth / (titleFontSize * 0.6))), meeting.x + 4, titleY)

        // Time and points - only if meeting is tall enough
        if (meeting.height > titleFontSize * 2.5) {
          const detailFontSize = Math.max(1.5 * GAME_SCALE, 6) // Minimum 6px
          ctx.font = `${detailFontSize}px Arial`
          ctx.fillStyle = "#ffffff"
          ctx.fillText(`${meeting.duration}min • ${meeting.points}pts`, meeting.x + 4, titleY + detailFontSize + 2)
        }
      }
    })

    // Update and draw particles
    setParticles((prevParticles) => {
      return prevParticles
        .map((particle) => ({
          ...particle,
          x: particle.x + particle.dx,
          y: particle.y + particle.dy,
          life: particle.life - 1,
          dx: particle.dx * 0.98, // Slow down over time
          dy: particle.dy * 0.98 + 0.1, // Add slight gravity
        }))
        .filter((particle) => particle.life > 0)
    })

    // Draw particles
    particles.forEach((particle) => {
      const alpha = particle.life / particle.maxLife
      ctx.save()
      ctx.globalAlpha = alpha

      // Draw particle as small circle
      ctx.beginPath()
      ctx.arc(particle.x, particle.y, 3, 0, Math.PI * 2)
      ctx.fillStyle = particle.color
      ctx.fill()

      // Add glow effect
      ctx.shadowColor = particle.color
      ctx.shadowBlur = 6
      ctx.beginPath()
      ctx.arc(particle.x, particle.y, 2, 0, Math.PI * 2)
      ctx.fillStyle = "#ffffff"
      ctx.fill()

      ctx.restore()
    })

    // Draw paddle with visual indicator for control method
    ctx.fillStyle = "#ffffff"
    ctx.fillRect(paddle.current.x, paddle.current.y, paddle.current.width, paddle.current.height)

    // Different border color based on control method
    ctx.strokeStyle = isMouseControlRef.current ? "#00ff00" : "#1a73e8" // Green for mouse, blue for keyboard
    ctx.lineWidth = 2
    ctx.strokeRect(paddle.current.x, paddle.current.y, paddle.current.width, paddle.current.height)

    // Draw ball
    ctx.beginPath()
    ctx.arc(ball.current.x, ball.current.y, ball.current.radius, 0, Math.PI * 2)
    ctx.fillStyle = "#ffffff"
    ctx.fill()
    ctx.strokeStyle = "#1a73e8"
    ctx.lineWidth = 2
    ctx.stroke()

    gameLoopRef.current = requestAnimationFrame(gameLoop)
  }, [
    gameState,
    meetings,
    score,
    particles,
    ballSpeed,
    gameConstants,
    drawCalendarGrid,
    checkCollision,
    createExplosion,
    GAME_SCALE,
  ])

  // Start countdown
  const startCountdown = useCallback(() => {
    setGameState("countdown")
    setCountdown(3)
    initializeMeetings()

    // Reset ball with current speed
    ball.current.dx = 4 * ballSpeed[0]
    ball.current.dy = -4 * ballSpeed[0]

    const countdownInterval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(countdownInterval)
          setGameState("playing")
          return 0
        }
        return prev - 1
      })
    }, 1000)
  }, [initializeMeetings, ballSpeed])

  // Reset game
  const resetGame = useCallback(() => {
    setGameState("menu")
    setScore(0)
    setCountdown(3)
    ball.current.x = gameConstants.CANVAS_WIDTH / 2
    ball.current.y = gameConstants.CANVAS_HEIGHT - 15 * GAME_SCALE
    ball.current.dx = 4 * ballSpeed[0]
    ball.current.dy = -4 * ballSpeed[0]
    paddle.current.x = gameConstants.CANVAS_WIDTH / 2 - gameConstants.PADDLE_WIDTH / 2
    paddle.current.velocity = 0
    paddle.current.targetX = gameConstants.CANVAS_WIDTH / 2 - gameConstants.PADDLE_WIDTH / 2
    isMouseControlRef.current = false
    setParticles([])
    if (gameLoopRef.current) {
      cancelAnimationFrame(gameLoopRef.current)
    }
  }, [gameConstants, ballSpeed, GAME_SCALE])

  // Start game loop when playing
  useEffect(() => {
    if (gameState === "playing") {
      gameLoopRef.current = requestAnimationFrame(gameLoop)
    }
    return () => {
      if (gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current)
      }
    }
  }, [gameState, gameLoop])

  // Draw countdown
  useEffect(() => {
    if (gameState === "countdown") {
      const canvas = canvasRef.current
      if (!canvas) return

      const ctx = canvas.getContext("2d")
      if (!ctx) return

      drawCalendarGrid(ctx)

      // Draw meetings during countdown
      meetings.forEach((meeting) => {
        if (!meeting.broken) {
          ctx.fillStyle = meeting.color
          ctx.fillRect(meeting.x, meeting.y, meeting.width, meeting.height)
          ctx.strokeStyle = meeting.color
          ctx.lineWidth = 2
          ctx.strokeRect(meeting.x, meeting.y, meeting.width, meeting.height)

          ctx.fillStyle = "#ffffff"
          const titleFontSize = Math.max(2 * GAME_SCALE, 8)
          ctx.font = `${titleFontSize}px Arial`
          ctx.textAlign = "left"
          const maxWidth = meeting.width - 8
          ctx.fillText(
            meeting.title.substring(0, Math.floor(maxWidth / (titleFontSize * 0.6))),
            meeting.x + 4,
            meeting.y + titleFontSize + 2,
          )

          if (meeting.height > titleFontSize * 2.5) {
            const detailFontSize = Math.max(1.5 * GAME_SCALE, 6)
            ctx.font = `${detailFontSize}px Arial`
            ctx.fillText(
              `${meeting.duration}min • ${meeting.points}pts`,
              meeting.x + 4,
              meeting.y + titleFontSize + detailFontSize + 4,
            )
          }
        }
      })

      // Draw countdown number
      ctx.fillStyle = "#1a73e8"
      ctx.font = `${18 * GAME_SCALE}px Arial`
      ctx.textAlign = "center"
      ctx.fillText(countdown.toString(), gameConstants.CANVAS_WIDTH / 2, gameConstants.CANVAS_HEIGHT / 2)

      // Countdown background
      ctx.fillStyle = "rgba(32, 33, 36, 0.8)"
      ctx.fillRect(
        gameConstants.CANVAS_WIDTH / 2 - 15 * GAME_SCALE,
        gameConstants.CANVAS_HEIGHT / 2 - 15 * GAME_SCALE,
        30 * GAME_SCALE,
        20 * GAME_SCALE,
      )
      ctx.fillStyle = "#ffffff"
      ctx.fillText(countdown.toString(), gameConstants.CANVAS_WIDTH / 2, gameConstants.CANVAS_HEIGHT / 2)
    }
  }, [gameState, countdown, meetings, drawCalendarGrid, gameConstants, GAME_SCALE])

  // Draw victory screen
  useEffect(() => {
    if (gameState === "victory") {
      const canvas = canvasRef.current
      if (!canvas) return

      const ctx = canvas.getContext("2d")
      if (!ctx) return

      drawCalendarGrid(ctx)

      // Victory overlay
      ctx.fillStyle = "rgba(32, 33, 36, 0.9)"
      ctx.fillRect(0, 0, gameConstants.CANVAS_WIDTH, gameConstants.CANVAS_HEIGHT)

      // Graffiti-style victory message
      ctx.fillStyle = "#34a853"
      ctx.font = `bold ${12 * GAME_SCALE}px Arial`
      ctx.textAlign = "center"
      ctx.fillText("CALENDAR", gameConstants.CANVAS_WIDTH / 2, gameConstants.CANVAS_HEIGHT / 2 - 20 * GAME_SCALE)

      ctx.fillStyle = "#ea4335"
      ctx.font = `bold ${12 * GAME_SCALE}px Arial`
      ctx.fillText("CLEARED!", gameConstants.CANVAS_WIDTH / 2, gameConstants.CANVAS_HEIGHT / 2 - 5 * GAME_SCALE)

      ctx.fillStyle = "#1a73e8"
      ctx.font = `${7 * GAME_SCALE}px Arial`
      ctx.fillText(
        `Final Score: ${score}`,
        gameConstants.CANVAS_WIDTH / 2,
        gameConstants.CANVAS_HEIGHT / 2 + 10 * GAME_SCALE,
      )

      ctx.fillStyle = "#fbbc04"
      ctx.font = `${5 * GAME_SCALE}px Arial`
      ctx.fillText(
        "You are now FREE from meetings! 🎉",
        gameConstants.CANVAS_WIDTH / 2,
        gameConstants.CANVAS_HEIGHT / 2 + 20 * GAME_SCALE,
      )
    }
  }, [gameState, score, drawCalendarGrid, gameConstants, GAME_SCALE])

  // Draw menu screen
  useEffect(() => {
    if (gameState === "menu") {
      const canvas = canvasRef.current
      if (!canvas) return

      const ctx = canvas.getContext("2d")
      if (!ctx) return

      drawCalendarGrid(ctx)
    }
  }, [gameState, drawCalendarGrid])

  return (
    <div className="flex flex-col items-center gap-4 p-4">
      <div className="relative">
        <canvas
          ref={canvasRef}
          width={gameConstants.CANVAS_WIDTH}
          height={gameConstants.CANVAS_HEIGHT}
          className="rounded-lg cursor-none"
          style={{ cursor: gameState === "playing" ? "none" : "default" }}
        />

        {/* Start button centered on calendar */}
        {gameState === "menu" && (
          <div className="absolute inset-0 flex items-center justify-center">
            <Button onClick={startCountdown} size="lg" className="bg-blue-600 hover:bg-blue-700">
              Start Breaking Meetings
            </Button>
          </div>
        )}
      </div>

      {/* Ball speed on left, Reset button center, Score on right */}
      <div className="flex justify-between items-center w-full max-w-4xl">
        <div className="flex items-center gap-4">
          <span className="text-white text-sm">Ball Speed:</span>
          <input
            type="range"
            min="0.33"
            max="3"
            step="0.1"
            value={ballSpeed[0]}
            onChange={(e) => setBallSpeed([Number.parseFloat(e.target.value)])}
            className="w-32 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
          />
          {/* <span className="text-white text-sm">{ballSpeed[0].toFixed(1)}x</span> */}
        </div>

        {/* Reset button in center */}
        <div className="flex gap-4">
          {(gameState === "playing" || gameState === "victory") && (
            <Button onClick={resetGame} variant="outline">
              Reset Calendar
            </Button>
          )}
        </div>

        <div className="text-xl font-semibold text-white">Score: {score}</div>
      </div>

      {/* Control instructions */}
      <div className="text-center text-gray-400 text-sm">
        <p>🖱️ Move mouse over game area OR ⌨️ Use arrow keys to control paddle</p>
        <p>
          Paddle border: <span className="text-green-400">Green = Mouse</span> |{" "}
          <span className="text-blue-400">Blue = Keyboard</span>
        </p>
      </div>
    </div>
  )
}
