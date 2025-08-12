"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Twitter,
  Linkedin,
  Github,
  Menu,
} from "lucide-react";

import AnimatedText from "@/components/animated-text";
import { ThemeToggle } from "@/components/theme-toggle";
import { Carousel } from "@/components/carousel";
import { WaitlistSignup } from "@/components/waitlist-signup";
import { AnimatedBackground } from "@/components/animated-background";
import { MeetingBreakerGame } from "@/components/meeting-breaker-game";
import { Button } from "@/components/ui/button";

/**
 * LandingPage
 * Merged + cleaned mobile-first responsive page using the 5 chunks you provided.
 *
 * Key responsive decisions:
 * - Use px-4 on mobile and increase padding with sm: md: lg: for consistent left/right spacing.
 * - Use min-h-screen for major sections to avoid cutting off content on smaller viewports.
 * - Use md:hidden / md:grid toggles for mobile carousel vs desktop grid.
 * - Prevent horizontal overflow by using overflow-x-hidden at root and max-w constraints.
 */

export default function LandingPage(): JSX.Element {
  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-white dark:bg-black text-gray-900 dark:text-white relative font-sans theme-transition">
      {/* Background Images */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <Image
          src="/wireframe-bg.png"
          alt="Wireframe background"
          fill
          className="object-cover opacity-20 dark:opacity-60"
          priority
        />
        <div className="absolute inset-0 bg-white/80 dark:bg-black/70" />
      </div>

      {/* Page content */}
      <div className="relative z-10">

        {/* Header */}
        <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 sm:px-6 lg:px-12 py-3 bg-transparent backdrop-blur-sm theme-transition">
          <div className="flex items-center space-x-3">
            <Image
              src="/logo-white.png"
              alt="CortexWork Logo"
              width={32}
              height={32}
              className="dark:block hidden"
            />
            <Image
              src="/logo-white.png"
              alt="CortexWork Logo"
              width={32}
              height={32}
              className="dark:hidden block invert"
            />
            <span className="text-lg sm:text-xl font-semibold">CortexWork</span>
          </div>

          <div className="flex items-center space-x-4">
            {/* Desktop nav */}
            <div className="hidden md:flex items-center space-x-4">
              <Link href="/blog" className="text-sm">
                <Button
                  variant="outline"
                  className="border-border text-gray-600 dark:text-gray-300 hover:bg-accent hover:text-accent-foreground bg-transparent theme-transition"
                >
                  Blog
                </Button>
              </Link>
              <ThemeToggle />
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <Button
                variant="outline"
                size="icon"
                className="border-border text-gray-600 dark:text-gray-300 hover:bg-accent hover:text-accent-foreground bg-transparent theme-transition"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </header>

        {/* --- HERO SECTION --- */}
        <section className="relative pt-20 pb-12 sm:pt-24 sm:pb-20 px-4 sm:px-6 lg:px-12 text-center max-w-6xl mx-auto min-h-[80vh] flex flex-col justify-center snap-start">
          {/* Animated background */}
          <AnimatedBackground />

          <div className="space-y-4 sm:space-y-6 lg:space-y-8">
            <h1 className="text-4xl sm:text-5xl md:text-5xl lg:text-6xl font-thin leading-tight">
              An{" "}
              <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent font-bold">
                AI Agent
              </span>
              <br />
              built to end
              <br className="sm:hidden" />
              <span className="sm:ml-2">
                <AnimatedText />
              </span>
            </h1>

            <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base md:text-lg lg:text-xl mx-auto max-w-4xl leading-relaxed px-2">
              An AI Agent for{" "}
              <span className="bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent font-extrabold">
                Project Management
              </span>
              , that sits across your tools, understands context, tracks connections, and delivers real-time
              intelligence everywhere you need it.
            </p>

            <p className="text-gray-600 dark:text-gray-300/80 text-base sm:text-lg md:text-xl px-2">
              Build a shared{" "}
              <span className="bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent font-extrabold">
                context
              </span>
              , across tools.
            </p>

            <div className="pt-2 sm:pt-4">
              <WaitlistSignup />
            </div>
          </div>
        </section>

        {/* --- Project Management Chaos Section --- */}
        <section className="px-4 sm:px-6 lg:px-12 py-8 sm:py-12 lg:py-16 max-w-6xl mx-auto min-h-[80vh] flex flex-col justify-center snap-start">
          <div className="container mx-auto px-2 max-w-6xl">
            {/* Main Heading */}
            <div className="text-left md:text-center mb-8 md:mb-16">
              <h2 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-thin mb-2">
                <span className="font-thin">The Project Management </span>
                <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent font-bold">
                  Chaos
                </span>
              </h2>

              <p className="text-base md:text-xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto px-1">
                Your team drowns in context-hunting, meeting drag & rework. For every 30-50 engineers, you hire a{" "}
                <span className="text-purple-400 font-semibold">$90K Project Manager</span> just to chase status
                updates.
              </p>
            </div>

            {/* Problem Cards - Desktop grid */}
            <div className="hidden md:grid md:grid-cols-3 gap-8 mb-12 max-w-5xl mx-auto">
              {/* Chaos */}
              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 rounded-2xl blur-sm opacity-75 group-hover:opacity-100 transition duration-1000" />
                <div className="relative bg-white/95 dark:bg-black/80 backdrop-blur-sm rounded-3xl p-8 text-center border border-border">
                  <div className="w-20 h-20 mx-auto mb-6 flex items-center justify-center text-4xl">🔥</div>
                  <div className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-6 py-2 rounded-full text-sm font-semibold mb-6 inline-block">
                    Data Scattered Everywhere
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-thin text-gray-900 dark:text-white mb-4">Chaos</h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm">
                    Data scattered across GitHub, Jira, Slack, Figma, Notion. Multiple tools, multiple truths, zero
                    clarity.
                  </p>
                </div>
              </div>

              {/* Burnout */}
              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500 rounded-2xl blur-sm opacity-75 group-hover:opacity-100 transition duration-1000" />
                <div className="relative bg-white/95 dark:bg-black/80 backdrop-blur-sm rounded-3xl p-8 text-center border border-border">
                  <div className="w-20 h-20 mx-auto mb-6 flex items-center justify-center text-4xl">😵‍💫</div>
                  <div className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-6 py-2 rounded-full text-sm font-semibold mb-6 inline-block">
                    Meeting Overload
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-thin text-gray-900 dark:text-white mb-4">Burnout</h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm">
                    Endless meetings to prep for meetings. Teams spend more time updating status than building product.
                  </p>
                </div>
              </div>

              {/* Waste */}
              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 rounded-2xl blur-sm opacity-75 group-hover:opacity-100 transition duration-1000" />
                <div className="relative bg-white/95 dark:bg-black/80 backdrop-blur-sm rounded-3xl p-8 text-center border border-border">
                  <div className="w-20 h-20 mx-auto mb-6 flex items-center justify-center text-4xl">💸</div>
                  <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-2 rounded-full text-sm font-semibold mb-6 inline-block">
                    ~30% IT Spend Lost
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-thin text-gray-900 dark:text-white mb-4">Waste</h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm">
                    McKinsey found high-performer IT orgs free up{" "}
                    <span className="text-purple-400 font-semibold">~30% of total IT spend</span> through better
                    practices.
                  </p>
                </div>
              </div>
            </div>

            {/* Mobile Carousel for problem cards */}
            <div className="md:hidden mb-12">
              <Carousel showDots autoPlay autoPlayInterval={4000}>
                {/* Chaos */}
                <div className="mx-2">
                  <div className="relative pt-6 bg-white/95 dark:bg-black/80 backdrop-blur-sm rounded-3xl p-6 text-center border border-border">
                    <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center text-3xl">🔥</div>
                    <div className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-4 py-1 rounded-full text-xs font-semibold mb-4 inline-block">
                      Data Scattered Everywhere
                    </div>
                    <h3 className="text-xl font-thin text-gray-900 dark:text-white mb-3">Chaos</h3>
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm">
                      Data scattered across GitHub, Jira, Slack, Figma, Notion. Multiple tools, multiple truths, zero
                      clarity.
                    </p>
                  </div>
                </div>

                {/* Burnout */}
                <div className="mx-2">
                  <div className="relative bg-white/95 dark:bg-black/80 backdrop-blur-sm rounded-3xl p-6 text-center border border-border">
                    <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center text-3xl">😵‍💫</div>
                    <div className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-4 py-1 rounded-full text-xs font-semibold mb-4 inline-block">
                      Meeting Overload
                    </div>
                    <h3 className="text-xl font-thin text-gray-900 dark:text-white mb-3">Burnout</h3>
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm">
                      Endless meetings to prep for meetings. Teams spend more time updating status than building product.
                    </p>
                  </div>
                </div>

                {/* Waste */}
                <div className="mx-2">
                  <div className="relative bg-white/95 dark:bg-black/80 backdrop-blur-sm rounded-3xl p-6 text-center border border-border">
                    <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center text-3xl">💸</div>
                    <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-1 rounded-full text-xs font-semibold mb-4 inline-block">
                      ~30% IT Spend Lost
                    </div>
                    <h3 className="text-xl font-thin text-gray-900 dark:text-white mb-3">Waste</h3>
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm">
                      McKinsey found high-performer IT orgs free up{" "}
                      <span className="text-purple-400 font-semibold">~30% of total IT spend</span> through better
                      practices.
                    </p>
                  </div>
                </div>
              </Carousel>
            </div>
          </div>
        </section>

        {/* --- Meeting Breaker Game Section --- */}
        <section className="px-4 sm:px-6 lg:px-12 py-8 sm:py-12 lg:py-16 max-w-6xl mx-auto min-h-[60vh] flex flex-col justify-center snap-start">
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-thin mb-2">
              <span className="font-thin">Break Free from</span>
              <br className="sm:hidden" />
              <span className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent font-bold">
                Meeting Hell
              </span>
            </h2>
          </div>

          <MeetingBreakerGame />
        </section>

        {/* --- AI Agent Stack --- */}
        <section className="px-4 sm:px-6 lg:px-12 py-8 sm:py-12 lg:py-16 max-w-6xl mx-auto min-h-[80vh] flex flex-col justify-center snap-start">
          <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-thin mb-2 text-left md:text-center">
            <span className="font-thin">Meet your</span>
            <br className="sm:hidden" />
            <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent font-bold">
              AI Agents
            </span>
          </h2>

          <p className="text-gray-600 dark:text-gray-300 mb-6 sm:mb-8 lg:mb-12 text-sm sm:text-base text-left md:text-center">
            {"Everything you need, nothing you don't."}
          </p>

          {/* Desktop Grid */}
          <div className="hidden md:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {/* Scout */}
            <div className="relative rounded-2xl bg-gradient-to-r from-blue-400 via-purple-500 to-orange-400 p-[2px]">
              <div className="bg-white/95 dark:bg-black/80 backdrop-blur-sm rounded-2xl p-6 h-full">
                <h3 className="text-2xl font-bold mb-2 font-thin">Scout</h3>
                <div className="w-20 h-20 sm:w-24 lg:w-40 mx-auto mb-4 flex items-center justify-center">
                  <Image
                    src="/ai-agents-scout.png"
                    alt="Scout Agent - Owl with binoculars"
                    width={160}
                    height={160}
                    className="object-contain"
                  />
                </div>
                <div className="bg-purple-600 text-white px-3 py-1 rounded-md text-xs sm:text-sm mb-3 inline-block">
                  Co-pilot for every IC
                </div>
                <p className="text-gray-600 dark:text-gray-300 text-xs sm:text-sm">
                  Finds rotting tickets, fix stale data and track hidden blockers
                </p>
              </div>
            </div>

            {/* Sync */}
            <div className="relative rounded-2xl bg-gradient-to-r from-blue-400 via-purple-500 to-orange-400 p-[2px]">
              <div className="bg-white/95 dark:bg-black/80 backdrop-blur-sm rounded-2xl p-6 h-full">
                <h3 className="text-2xl font-bold mb-2 font-thin">Sync</h3>
                <div className="w-20 h-20 sm:w-24 lg:w-40 mx-auto mb-4 flex items-center justify-center">
                  <Image
                    src="/ai-agents-sync.png"
                    alt="Sync Agent - Octopus with communication tools"
                    width={160}
                    height={160}
                    className="object-contain"
                  />
                </div>
                <div className="bg-cyan-600 text-white px-3 py-1 rounded-md text-xs sm:text-sm mb-3 inline-block">
                  Assistant to every PM
                </div>
                <p className="text-gray-600 dark:text-gray-300 text-xs sm:text-sm">
                  Auto-aligns Jira, GitHub, <br /> Slack in real-time
                </p>
              </div>
            </div>

            {/* Sense */}
            <div className="relative rounded-2xl bg-gradient-to-r from-blue-400 via-purple-500 to-orange-400 p-[2px]">
              <div className="bg-white/95 dark:bg-black/80 backdrop-blur-sm rounded-2xl p-6 h-full">
                <h3 className="text-2xl font-bold mb-2 font-thin">Sense</h3>
                <div className="w-20 h-20 sm:w-24 lg:w-40 mx-auto mb-4 flex items-center justify-center">
                  <Image
                    src="/ai-agents-sense.png"
                    alt="Sense Agent - Dolphin with heart"
                    width={160}
                    height={160}
                    className="object-contain"
                  />
                </div>
                <div className="bg-red-500 text-white px-3 py-1 rounded-md text-xs sm:text-sm mb-3 inline-block">
                  Control tower for Execs
                </div>
                <p className="text-gray-600 dark:text-gray-300 text-xs sm:text-sm">
                  Predicts delays <strong>14+ days</strong> before they happen
                </p>
              </div>
            </div>
          </div>

          {/* Mobile Carousel */}
          <div className="md:hidden mb-8">
            <Carousel showDots autoPlay autoPlayInterval={5000}>
              {/* Scout */}
              <div className="rounded-2xl p-[2px] mx-2 bg-gradient-to-r from-blue-400 via-purple-500 to-orange-400">
                <div className="bg-white/95 dark:bg-black/80 backdrop-blur-sm rounded-2xl p-6">
                  <h3 className="text-2xl font-bold mb-4 font-thin">Scout</h3>
                  <div className="w-20 h-24 mx-auto mb-6 flex items-center justify-center">
                    <Image src="/ai-agents-scout.png" alt="Scout" width={120} height={120} className="object-contain" />
                  </div>
                  <div className="bg-purple-600 text-white px-4 py-2 rounded-md text-sm mb-4 inline-block">Co-pilot for every IC</div>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">Finds rotting tickets, fix stale data and track hidden blockers</p>
                </div>
              </div>

              {/* Sync */}
              <div className="rounded-2xl p-[2px] mx-2 bg-gradient-to-r from-blue-400 via-purple-500 to-orange-400">
                <div className="bg-white/95 dark:bg-black/80 backdrop-blur-sm rounded-2xl p-6">
                  <h3 className="text-2xl font-bold mb-4 font-thin">Sync</h3>
                  <div className="w-20 h-24 mx-auto mb-6 flex items-center justify-center">
                    <Image src="/ai-agents-sync.png" alt="Sync" width={120} height={120} className="object-contain" />
                  </div>
                  <div className="bg-cyan-600 text-white px-4 py-2 rounded-md text-sm mb-4 inline-block">Assistant to every PM</div>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">Auto-aligns Jira, GitHub, Slack in real-time</p>
                </div>
              </div>

              {/* Sense */}
              <div className="rounded-2xl p-[2px] mx-2 bg-gradient-to-r from-blue-400 via-purple-500 to-orange-400">
                <div className="bg-white/95 dark:bg-black/80 backdrop-blur-sm rounded-2xl p-6">
                  <h3 className="text-2xl font-bold mb-4 font-thin">Sense</h3>
                  <div className="w-20 h-24 mx-auto mb-6 flex items-center justify-center">
                    <Image src="/ai-agents-sense.png" alt="Sense" width={120} height={120} className="object-contain" />
                  </div>
                  <div className="bg-red-500 text-white px-4 py-2 rounded-md text-sm mb-4 inline-block">Control tower for Execs</div>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">Predicts delays <strong>14+ days</strong> before they happen</p>
                </div>
              </div>
            </Carousel>
          </div>

          <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-2">
            <span className="font-thin">AI Agents that scales </span>
            <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent font-bold">One</span>
            <span className="font-thin"> PM into </span>
            <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent font-bold">TEN</span>
          </h3>
        </section>

        {/* --- Invisible by Design Section --- */}
        <section className="px-4 sm:px-6 lg:px-12 py-8 sm:py-12 lg:py-16 max-w-6xl mx-auto min-h-[80vh] flex flex-col justify-center snap-start">
          {/* Mobile layout */}
          <div className="md:hidden mb-8">
            <div className="text-left mb-6">
              <h2 className="text-3xl sm:text-4xl font-normal leading-tight mb-2">
                <span className="bg-gradient-to-r from-cyan-400 to-cyan-300 bg-clip-text text-transparent">Invisible</span>{" "}
                <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent font-thin">by design</span>
              </h2>
              <h2 className="text-3xl sm:text-4xl font-normal leading-tight">
                <span className="bg-gradient-to-r from-cyan-400 to-cyan-300 bg-clip-text text-transparent">Impactful</span>{" "}
                <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent font-thin">by default</span>
              </h2>
            </div>

            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="text-5xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">Z</div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">behavioural change</h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                    Your ICs, PMs, and execs keep working the way they already do. We do not expect them to adapt to
                    Cortex. Cortex adapts to them.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="text-5xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">E</div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">tools replacement</h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                    Everything stays exactly where it is. Jira, GitHub, Slack - all of it. Cortex just plugs into the
                    flow.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="text-5xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">R</div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">overhead</h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                    Engineers build, Agents update. Removes up-to 70% of manual PM grunt work, pays back in {"<"} 60
                    days.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="text-5xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">O</div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">disruption</h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                    No training, no onboarding, no workflow changes. Cortex learns your patterns and integrates
                    seamlessly.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Desktop layout */}
          <div className="hidden md:block">
            <div className="text-left mb-4">
              <h2 className="text-4xl font-normal leading-tight">
                <span className="bg-gradient-to-r from-cyan-400 to-cyan-300 bg-clip-text text-transparent">Invisible</span>{' '}
                <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent font-thin">by design</span>
              </h2>
            </div>
            <div className="text-left mb-8 sm:mb-12 pl-[18%]">
              <h2 className="text-4xl font-normal leading-tight">
                <span className="bg-gradient-to-r from-cyan-400 to-cyan-300 bg-clip-text text-transparent">Impactful</span>{' '}
                <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent font-thin">by default</span>
              </h2>
            </div>

            <div className="grid grid-cols-[auto_1fr] lg:grid-cols-2 gap-6 lg:gap-16 items-center">
              <div className="flex justify-center lg:justify-end order-1">
                <div className="text-[80px] sm:text-[100px] md:text-[140px] lg:text-[160px] font-bold leading-none">
                  <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent block transform lg:rotate-0 -rotate-90 lg:-rotate-0 origin-center">
                    ZERO
                  </span>
                </div>
              </div>

              <div className="space-y-6 order-2">
                <div>
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-2 text-gray-900 dark:text-white">behavioural change</h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
                    Your ICs, PMs, and execs keep working the way they already do. We don't expect them to adapt to Cortex. Cortex adapts to them.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-2 text-gray-900 dark:text-white">tools replacement</h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
                    Everything stays exactly where it is. Jira, GitHub, Slack - all of it. Cortex just plugs into the flow.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-2 text-gray-900 dark:text-white">overhead</h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
                    Engineers build, Agents update. Removes up-to 70 % of manual PM grunt work, pays back in {"<"} 60 days.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* --- Cost Savings Section --- */}
        <section className="px-6 lg:px-12 py-8 sm:py-12 lg:py-16 max-w-6xl mx-auto min-h-[80vh] snap-start">
          <div className="text-left md:text-center mb-8 md:mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
              <span className="bg-gradient-to-r from-cyan-400 to-green-400 bg-clip-text text-transparent">$$$</span>{' '}
              <span className="font-thin">Waste for a </span>
              <br className="sm:hidden" />
              <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">100</span>{' '}
              <span className="font-thin">engineer </span>
              <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">team</span>
            </h2>

            <p className="text-gray-600 dark:text-gray-300 mb-4 md:mb-8 text-lg md:text-xl">
              {"McKinsey's 'best-in-class' benchmark"}
            </p>

            <p className="text-gray-600 dark:text-gray-300 text-sm max-w-2xl mx-auto mb-8 md:mb-12 px-2">
              {"McKinsey's 2024 tech productivity study found that high-performers orgs free up ≈ 30% of their total IT spend through better engineering practices, automation, and tighter cross-functional ways of working"}
            </p>
          </div>

          {/* Mobile cards */}
          <div className="md:hidden space-y-6">
            <div className="bg-white/60 dark:bg-gray-900/30 rounded-lg p-4 backdrop-blur-sm border border-border">
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl font-bold text-orange-400">20%</span>
                <span className="text-lg font-bold text-red-400 line-through opacity-60">$3.1m</span>
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Context hunting</h3>
              <div className="flex items-center justify-between">
                <span className="text-xl font-bold text-green-400">$1.1m</span>
                <span className="text-xs text-green-400">Save $2m</span>
              </div>
            </div>

            <div className="bg-white/60 dark:bg-gray-900/30 rounded-lg p-4 backdrop-blur-sm border border-border">
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl font-bold text-orange-400">19%</span>
                <span className="text-lg font-bold text-red-400 line-through opacity-60">$3.2m</span>
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Meetings</h3>
              <div className="flex items-center justify-between">
                <span className="text-xl font-bold text-green-400">$1.7m</span>
                <span className="text-xs text-green-400">Save $1.5m</span>
              </div>
            </div>

            <div className="bg-green-500/20 border border-green-500/30 rounded-lg p-4 text-center">
              <p className="text-lg font-semibold mb-2">
                Total savings:{' '}
                <span className="bg-gradient-to-r from-green-400 to-cyan-400 bg-clip-text text-transparent text-2xl font-bold">
                  $3.5m
                </span>
              </p>
              <span className="text-green-400 text-sm font-semibold">53% reduction</span>
            </div>
          </div>

          {/* Desktop savings rows */}
          <div className="hidden md:block space-y-6">
            <div className="bg-white/60 dark:bg-gray-900/30 rounded-lg p-6 backdrop-blur-sm border border-border">
              <div className="flex items-center justify-between">
                <div className="flex items-center justify-center w-24">
                  <span className="text-3xl font-bold text-orange-400">20%</span>
                </div>

                <div className="px-4">
                  <ArrowRight className="text-gray-600 dark:text-gray-300 w-6 h-6" />
                </div>

                <div className="w-64 px-4">
                  <h3 className="font-semibold text-gray-900 dark:text-white">Context hunting</h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">Time spent finding information</p>
                </div>

                <div className="px-4">
                  <ArrowRight className="text-gray-600 dark:text-gray-300 w-6 h-6" />
                </div>

                <div className="flex items-center justify-center w-24">
                  <span className="text-xl font-bold text-red-400 line-through opacity-60">$3.1m</span>
                </div>

                <div className="px-4">
                  <ArrowRight className="text-green-400 w-6 h-6" />
                </div>

                <div className="text-right w-36">
                  <span className="text-2xl font-bold text-green-400">$1.1m</span>
                  <p className="text-xs text-green-400 mt-1">Save $2m</p>
                </div>
              </div>
            </div>

            <div className="bg-white/60 dark:bg-gray-900/30 rounded-lg p-6 backdrop-blur-sm border border-border">
              <div className="flex items-center justify-between">
                <div className="flex items-center justify-center w-24">
                  <span className="text-3xl font-bold text-orange-400">19%</span>
                </div>

                <div className="px-4">
                  <ArrowRight className="text-gray-600 dark:text-gray-300 w-6 h-6" />
                </div>

                <div className="w-64 px-4">
                  <h3 className="font-semibold text-gray-900 dark:text-white">Meetings</h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">Time spent in unproductive meetings</p>
                </div>

                <div className="px-4">
                  <ArrowRight className="text-gray-600 dark:text-gray-300 w-6 h-6" />
                </div>

                <div className="flex items-center justify-center w-24">
                  <span className="text-xl font-bold text-red-400 line-through opacity-60">$3.2m</span>
                </div>

                <div className="px-4">
                  <ArrowRight className="text-green-400 w-6 h-6" />
                </div>

                <div className="text-right w-36">
                  <span className="text-2xl font-bold text-green-400">$1.7m</span>
                  <p className="text-xs text-green-400 mt-1">Save $1.5m</p>
                </div>
              </div>
            </div>

            <div className="text-center mt-8">
              <div className="flex items-center justify-center space-x-4">
                <p className="text-xl font-semibold">
                  Total savings:{' '}
                  <span className="bg-gradient-to-r from-green-400 to-cyan-400 bg-clip-text text-transparent text-3xl font-bold">
                    $3.5m
                  </span>
                </p>
                <div className="bg-green-500/20 border border-green-500/30 rounded-full px-4 py-2">
                  <span className="text-green-400 text-sm font-semibold">53% reduction</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* --- ROI Section --- */}
        <section className="px-6 lg:px-12 py-8 sm:py-12 lg:py-16 max-w-7xl mx-auto min-h-[70vh] relative snap-start">
          <div className="absolute inset-0 opacity-8 pointer-events-none -z-10">
            <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse" />
            <div className="absolute top-40 right-10 w-72 h-72 bg-cyan-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse" />
            <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse" />
          </div>

          <div className="container mx-auto px-4 max-w-7xl relative z-10">
            <div className="text-left md:text-center mb-8 md:mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-thin mb-4">
                The ROI is <br className="sm:hidden" />
                <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 font-bold bg-clip-text text-transparent animate-pulse">
                  Immediate
                </span>
              </h2>
              <p className="text-lg md:text-xl lg:text-2xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto px-2">
                Stop paying <span className="text-red-400 font-thin line-through">$90K</span> for human PMs to chase
                status. <br />
                Get AI PM Agent capabilities at <span className="text-green-400 font-bold">1/10th </span>the cost.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 max-w-6xl mx-auto mb-8">
              {/* 70% */}
              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 via-pink-500 to-purple-600 rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-1000" />
                <div className="relative bg-white/95 dark:bg-gradient-to-br dark:from-gray-900 dark:to-gray-800 backdrop-blur-sm rounded-2xl p-6 text-center border border-border">
                  <div className="text-3xl md:text-5xl font-thin bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">70%</div>
                  <h3 className="text-sm md:text-lg font-normal text-gray-900 dark:text-white mb-1">Reduction in</h3>
                  <p className="text-gray-600 dark:text-gray-300 text-xs md:text-sm">manual PM work</p>
                </div>
              </div>

              {/* $25K */}
              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-1000" />
                <div className="relative bg-white/95 dark:bg-gradient-to-br dark:from-gray-900 dark:to-gray-800 backdrop-blur-sm rounded-2xl p-6 text-center border border-border">
                  <div className="text-3xl md:text-5xl font-thin bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent mb-2">$25K</div>
                  <h3 className="text-sm md:text-lg font-normal text-gray-900 dark:text-white mb-1">Annual cost Vs</h3>
                  <p className="text-gray-600 dark:text-gray-300 text-xs md:text-sm">$90K human PM</p>
                </div>
              </div>

              {/* <60 */}
              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-1000" />
                <div className="relative bg-white/95 dark:bg-gradient-to-br dark:from-gray-900 dark:to-gray-800 backdrop-blur-sm rounded-2xl p-6 text-center border border-border">
                  <div className="text-3xl md:text-5xl font-thin bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-2">{"<60"}</div>
                  <h3 className="text-sm md:text-lg font-normal text-gray-900 dark:text-white mb-1">Days to full</h3>
                  <p className="text-gray-600 dark:text-gray-300 text-xs md:text-sm">ROI payback</p>
                </div>
              </div>

              {/* 14+ */}
              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-1000" />
                <div className="relative bg-white/95 dark:bg-gradient-to-br dark:from-gray-900 dark:to-gray-800 backdrop-blur-sm rounded-2xl p-6 text-center border border-border">
                  <div className="text-3xl md:text-5xl font-thin bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent mb-2">14+</div>
                  <h3 className="text-sm md:text-lg font-normal text-gray-900 dark:text-white mb-1">Days early warning</h3>
                  <p className="text-gray-600 dark:text-gray-300 text-xs md:text-sm">on risks</p>
                </div>
              </div>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center space-x-2 md:space-x-4 bg-card/50 dark:bg-gradient-to-r dark:from-purple-900/50 dark:to-pink-900/50 border border-border dark:border-purple-500/30 rounded-full px-4 md:px-8 py-3 md:py-4">
                <span className="text-gray-600 dark:text-gray-300 text-sm md:text-base">ROI Calculator:</span>
                <span className="text-lg md:text-2xl font-thin bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                  <strong>$78K </strong>saved annually
                </span>
                <span className="text-gray-600 dark:text-gray-300 text-sm md:text-base">per 50 engineers</span>
              </div>
            </div>
          </div>
        </section>

        {/* --- Footer with CTA --- */}
        <footer className="relative snap-start snap-always mt-12">
          <div className="bg-gradient-to-r from-purple-600 via-purple-500 to-purple-600 px-6 lg:px-12 py-12 lg:py-16">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4">Ready to End{" "}
                <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Status Meetings</span>{" "}
                Forever?
              </h2>

              <p className="text-purple-100 text-base md:text-lg lg:text-xl mb-6 max-w-3xl mx-auto px-2">
                Join forward-thinking teams who are already building while their AI PM handles the chaos.
              </p>

              <div className="mb-4 md:mb-6">
                <WaitlistSignup variant="footer" />
              </div>

              <p className="text-purple-200 text-sm">
                Free Scout scan available <span className="text-cyan-400 font-semibold">immediately</span>. No credit card required.
              </p>
            </div>
          </div>

          <div className="px-6 lg:px-12 py-6 md:py-8 border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-black">
            <div className="flex flex-col md:flex-row justify-between items-center max-w-6xl mx-auto">
              <div className="flex items-center space-x-3 mb-4 md:mb-0">
                <Image src="/logo-white.png" alt="CortexWork Logo" width={24} height={24} className="dark:block hidden"/>
                <Image src="/logo-white.png" alt="CortexWork Logo" width={24} height={24} className="dark:hidden block invert"/>
                <span className="font-semibold">CortexWork</span>
              </div>

              <div className="flex items-center space-x-6">
                <Link href="#" className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white text-sm">
                  Privacy Policy
                </Link>
                <Link href="#" className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white text-sm">
                  Terms of Use
                </Link>
                <div className="flex items-center space-x-4">
                  <Link href="#" className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white">
                    <Twitter className="w-4 h-4 md:w-5 md:h-5" />
                  </Link>
                  <Link href="#" className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white">
                    <Linkedin className="w-4 h-4 md:w-5 md:h-5" />
                  </Link>
                  <Link href="#" className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white">
                    <Github className="w-4 h-4 md:w-5 md:h-5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </footer>

      </div>
    </div>
  );
}
