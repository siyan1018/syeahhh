"use client"

import { useEffect, useRef } from "react"

export function AnimatedBackground() {
  const particlesContainerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const particlesContainer = particlesContainerRef.current
    if (!particlesContainer) return

    const particleCount = 60

    // Create ambient particles
    for (let i = 0; i < particleCount; i++) {
      createParticle()
    }

    function createParticle() {
      if (!particlesContainer) return

      const particle = document.createElement("div")
      particle.className = "particle ambient-particle"

      // Random size (small)
      const size = Math.random() * 2 + 1
      particle.style.width = `${size}px`
      particle.style.height = `${size}px`

      // Initial position
      resetParticle(particle)

      particlesContainer.appendChild(particle)

      // Animate
      animateParticle(particle)
    }

    function resetParticle(particle: HTMLElement) {
      // Random position
      const posX = Math.random() * 100
      const posY = Math.random() * 100

      particle.style.left = `${posX}%`
      particle.style.top = `${posY}%`
      particle.style.opacity = "0"

      return {
        x: posX,
        y: posY,
      }
    }

    function animateParticle(particle: HTMLElement) {
      // Initial position
      const pos = resetParticle(particle)

      // Random animation properties
      const duration = Math.random() * 8 + 8
      const delay = Math.random() * 3

      // Animate
      setTimeout(() => {
        particle.style.transition = `all ${duration}s linear`
        particle.style.opacity = String(Math.random() * 0.2 + 0.05)

        // Move in a slight direction
        const moveX = pos.x + (Math.random() * 15 - 7.5)
        const moveY = pos.y - Math.random() * 20

        particle.style.left = `${moveX}%`
        particle.style.top = `${moveY}%`

        // Reset after animation completes
        setTimeout(() => {
          animateParticle(particle)
        }, duration * 1000)
      }, delay * 1000)
    }

    // Enhanced mouse interaction with cursor trail
    const handleMouseMove = (e: MouseEvent) => {
      if (!particlesContainer) return

      // Get mouse position relative to the particles container
      const rect = particlesContainer.getBoundingClientRect()
      const mouseX = e.clientX - rect.left
      const mouseY = e.clientY - rect.top

      // Convert to percentages
      const mouseXPercent = (mouseX / rect.width) * 100
      const mouseYPercent = (mouseY / rect.height) * 100

      // Only create particles if mouse is within bounds
      if (mouseXPercent >= 0 && mouseXPercent <= 100 && mouseYPercent >= 0 && mouseYPercent <= 100) {
        // Create cursor trail particles more frequently
        if (Math.random() > 0.6) {
          const particle = document.createElement("div")
          particle.className = "particle cursor-particle"

          // Slightly larger size for cursor particles
          const size = Math.random() * 4 + 2
          particle.style.width = `${size}px`
          particle.style.height = `${size}px`
          particle.style.position = "absolute"

          // Position at exact mouse coordinates
          particle.style.left = `${mouseX}px`
          particle.style.top = `${mouseY}px`
          particle.style.opacity = "0.8"
          particle.style.background = "rgba(168, 85, 247, 0.8)"
          particle.style.boxShadow = "0 0 10px rgba(168, 85, 247, 0.5)"
          particle.style.borderRadius = "50%"
          particle.style.pointerEvents = "none"
          particle.style.zIndex = "10"

          particlesContainer.appendChild(particle)

          // Animate outward with trail effect
          setTimeout(() => {
            particle.style.transition = "all 1.5s ease-out"
            particle.style.left = `${mouseX + (Math.random() * 40 - 20)}px`
            particle.style.top = `${mouseY + (Math.random() * 40 - 20)}px`
            particle.style.opacity = "0"
            particle.style.transform = "scale(0.3)"

            // Remove after animation
            setTimeout(() => {
              if (particle.parentNode) {
                particle.remove()
              }
            }, 1500)
          }, 10)
        }
      }

      // Subtle movement of gradient spheres
      const spheres = document.querySelectorAll(".gradient-sphere")
      const moveX = (e.clientX / window.innerWidth - 0.5) * 5
      const moveY = (e.clientY / window.innerHeight - 0.5) * 5

      spheres.forEach((sphere) => {
        const element = sphere as HTMLElement
        element.style.transform = `translate(${moveX}px, ${moveY}px)`
      })
    }

    document.addEventListener("mousemove", handleMouseMove)

    return () => {
      document.removeEventListener("mousemove", handleMouseMove)
    }
  }, [])

  return (
    <>
      <div className="gradient-background fixed inset-0 -z-10 w-screen h-screen">
        {/* Gradient Spheres - Extended to cover full viewport */}
        <div className="gradient-sphere sphere-1"></div>
        <div className="gradient-sphere sphere-2"></div>
        <div className="gradient-sphere sphere-3"></div>
        <div className="gradient-sphere sphere-4"></div>

        {/* Central Glow */}
        <div className="glow"></div>

        {/* Subtle Grid Overlay */}
        <div className="grid-overlay"></div>

        {/* Noise Texture */}
        <div className="noise-overlay"></div>

        {/* Particles Container */}
        <div className="particles-container" ref={particlesContainerRef}></div>
      </div>

      <style jsx>{`
        .gradient-background {
          overflow: visible !important;
        }

        .gradient-sphere {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
        }

        /* 🟣 PURPLE SPHERES - Adjust these opacity values to control purple intensity */
        .sphere-1 {
          width: 50vw;
          height: 50vw;
          /* 🔧 PURPLE CONTROL: Change 0.6 (higher = more purple, lower = less purple) */
          background: linear-gradient(40deg, rgba(147, 51, 234, 0.6), rgba(168, 85, 247, 0.4));
          top: -50%;
          left: -30%;
          animation: float-1 20s ease-in-out infinite alternate;
        }

        .sphere-3 {
          width: 25vw;
          height: 25vw;
          /* 🔧 PURPLE CONTROL: Change 0.4 (higher = more purple, lower = less purple) */
          background: linear-gradient(120deg, rgba(168, 85, 247, 0.4), rgba(34, 197, 94, 0.3));
          top: 30%;
          left: 5%;
          animation: float-3 30s ease-in-out infinite alternate;
        }

        .sphere-4 {
          width: 40vw;
          height: 40vw;
          /* 🔧 PURPLE CONTROL: Change 0.25 (higher = more purple, lower = less purple) */
          background: linear-gradient(80deg, rgba(59, 130, 246, 0.3), rgba(147, 51, 234, 0.25));
          top: -10%;
          right: 10%;
          animation: float-4 35s ease-in-out infinite alternate;
        }

        /* 🟢 GREEN SPHERES - Adjust these opacity values to control green intensity */
        .sphere-2 {
          width: 45vw;
          height: 45vw;
          /* 🔧 GREEN CONTROL: Change 0.5 (higher = more green, lower = less green) */
          background: linear-gradient(240deg, rgba(34, 197, 94, 0.5), rgba(59, 130, 246, 0.4));
          bottom: -35%;
          right: -30%;
          animation: float-2 25s ease-in-out infinite alternate;
        }

        /* 🟣 CENTRAL PURPLE GLOW - Adjust this for overall purple intensity */
        .glow {
          position: absolute;
          width: 70vw;
          height: 70vh;
          /* 🔧 PURPLE GLOW CONTROL: Change 0.18 (higher = more purple glow, lower = less) */
          background: radial-gradient(circle, rgba(147, 51, 234, 0.18), transparent 70%);
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          z-index: 2;
          animation: pulse 12s infinite alternate;
          filter: blur(40px);
        }

        .grid-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-size: 60px 60px;
          background-image: 
            linear-gradient(to right, rgba(255, 255, 255, 0.02) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.02) 1px, transparent 1px);
          z-index: 2;
        }

        .noise-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          opacity: 0.03;
          z-index: 3;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
        }

        .particles-container {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: 4;
          pointer-events: none;
        }

        .particle {
          position: absolute;
          border-radius: 50%;
          opacity: 0;
          pointer-events: none;
        }

        .ambient-particle {
          background: rgba(255, 255, 255, 0.6);
        }

        .cursor-particle {
          background: rgba(168, 85, 247, 0.8);
          box-shadow: 0 0 10px rgba(168, 85, 247, 0.5);
        }

        @keyframes float-1 {
          0% {
            transform: translate(0, 0) scale(1);
          }
          100% {
            transform: translate(12%, 18%) scale(1.05);
          }
        }

        @keyframes float-2 {
          0% {
            transform: translate(0, 0) scale(1);
          }
          100% {
            transform: translate(-18%, -12%) scale(1.08);
          }
        }

        @keyframes float-3 {
          0% {
            transform: translate(0, 0) scale(1);
            opacity: 0.2;
          }
          100% {
            transform: translate(-12%, 25%) scale(1.03);
            opacity: 0.3;
          }
        }

        @keyframes float-4 {
          0% {
            transform: translate(0, 0) scale(1);
            opacity: 0.15;
          }
          100% {
            transform: translate(8%, -15%) scale(1.06);
            opacity: 0.25;
          }
        }

        @keyframes pulse {
          0% {
            opacity: 0.1;
            transform: translate(-50%, -50%) scale(0.95);
          }
          100% {
            opacity: 0.18;
            transform: translate(-50%, -50%) scale(1.05);
          }
        }
      `}</style>
    </>
  )
}
