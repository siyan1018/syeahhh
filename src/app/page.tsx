import { Button } from "@/components/ui/button"
import { ArrowRight, Twitter, Linkedin, Github } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import AnimatedText from "@/components/animated-text"

export default function LandingPage() {
  return (
    <div className="h-screen overflow-y-scroll scroll-smooth snap-y snap-mandatory bg-black text-white relative font-sans">
      {/* Background Images */}
      <div className="fixed inset-0 z-0">
        <Image src="/wireframe-bg.png" alt="Wireframe background" fill className="object-cover opacity-60" priority />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between p-4 sm:p-6 lg:px-12 bg-black/80 backdrop-blur-sm">
          <div className="flex items-center space-x-2">
            <Image src="/logo-white.png" alt="CortexWork Logo" width={32} height={32} />
            <span className="text-xl font-semibold">CortexWork</span>
          </div>
          <Link href="/blog">
            <Button
              variant="outline"
              className="border-gray-600 text-gray-300 hover:bg-gray-700 hover:text-white bg-transparent"
            >
              Blog
            </Button>
          </Link>
        </header>

        {/* Hero Section */}
        <section className="relative px-4 sm:px-6 lg:px-12 text-center max-w-6xl mx-auto h-screen flex flex-col justify-center snap-start snap-always">
          {/* Looper Background - positioned at bottom of hero */}
          <div className="absolute -inset-x-[50vw] -inset-y-[20vh] -z-10">
            <div
              className="absolute inset-0 opacity-60"
              style={{
                backgroundImage: "url(/looper-bg.svg)",
                backgroundSize: "120% 120%",
                backgroundPosition: "center center",
                backgroundRepeat: "no-repeat",
                transform: "translateY(-30px)",
                top: "200px",
              }}
            />
          </div>

          <div className="space-y-4 sm:space-y-6 lg:space-y-8">
            <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-thin mb-4 sm:mb-6 lg:mb-8 leading-tight">
              An{" "}
              <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent font-normal">
                AI Agent
              </span>
              <br />
              built to end <AnimatedText />
            </h1>

            <div className="py-2 sm:py-4">
              <Link href="/">
                <Button className="bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white px-8 py-4 text-lg rounded-full">
                  Join the waitlist
                </Button>
              </Link>
            </div>

            <p className="text-gray-300 text-sm sm:text-base md:text-lg lg:text-xl mb-4 sm:mb-6 lg:mb-8 max-w-4xl mx-auto leading-relaxed px-4">
              An AI Agent for{" "}
              <span className="bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent font-extrabold">
                Project Management
              </span>
              , that sits across your tools, understands context, tracks connections, and delivers real-time
              intelligence everywhere you need it.
            </p>

            <p className="text-gray-400 text-base sm:text-lg md:text-xl lg:text-2xl px-4">
              Build a shared{" "}
              <span className="bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent font-extrabold">
                context
              </span>
              , across tools.
            </p>
          </div>
        </section>

        {/* Invisible by Design Section */}
        <section className="px-4 sm:px-6 lg:px-12 py-10 sm:py-16 lg:py-20 max-w-6xl mx-auto h-screen flex flex-col justify-center snap-start snap-always">
          {/* Centered Heading */}
          <div className="text-left mb-1">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-normal leading-tight">
              <span className="bg-gradient-to-r from-cyan-400 to-cyan-300 bg-clip-text text-transparent">
                Invisible
              </span>{" "}
              <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent font-thin">
                by design
              </span>
            </h2>
          </div>
          <div className="text-right mb-8 sm:mb-12 lg:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-normal leading-tight">
              <span className="bg-gradient-to-r from-cyan-400 to-cyan-300 bg-clip-text text-transparent">
                Impactful
              </span>{" "}
              <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent font-thin">
                by default
              </span>
            </h2>
          </div>

          {/* Two Column Layout */}
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            {/* Left Column - Large "0" */}
            <div className="flex justify-center lg:justify-end order-2 lg:order-1">
              <div className="text-6xl sm:text-8xl md:text-9xl lg:text-[200px] xl:text-[250px] 2xl:text-[180px] font-bold leading-none">
                <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">ZERO</span>
              </div>
            </div>

            {/* Right Column - Content */}
            <div className="space-y-6 sm:space-y-8 lg:space-y-12 order-1 lg:order-2">
              <div>
                <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold mb-2 sm:mb-3 lg:mb-4 text-white">
                  behavioural change
                </h3>
                <p className="text-gray-400 text-sm sm:text-base lg:text-lg leading-relaxed">
                  Your ICs, PMs, and execs keep working the way they already do. We don't expect them to adapt to
                  Cortex. Cortex adapts to them.
                </p>
              </div>

              <div>
                <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold mb-2 sm:mb-3 lg:mb-4 text-white">
                  tools replacement
                </h3>
                <p className="text-gray-400 text-sm sm:text-base lg:text-lg leading-relaxed">
                  Everything stays exactly where it is. Jira, GitHub, Slack - all of it. Cortex just plugs into the
                  flow.
                </p>
              </div>

              <div>
                <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold mb-2 sm:mb-3 lg:mb-4 text-white">
                  overhead
                </h3>
                <p className="text-gray-400 text-sm sm:text-base lg:text-lg leading-relaxed">
                  Engineers build, Agents update. Removes up-to 70 % of manual PM grunt work, pays back in {"<"} 60
                  days.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* AI Agent Stack */}
        <section className="px-4 sm:px-6 lg:px-12 py-10 sm:py-16 lg:py-20 max-w-6xl mx-auto text-center h-screen flex flex-col justify-center snap-start snap-always">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2 sm:mb-4 font-thin">
            <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent font-bold">
              AI Agent{" "}
            </span>
            <span className="font-thin">stack</span>
          </h2>
          <p className="text-gray-400 mb-6 sm:mb-8 lg:mb-12 text-sm sm:text-base">
            Everything you need, nothing you don't.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            {/* Scout Card */}
            <div className="relative rounded-2xl sm:rounded-3xl bg-gradient-to-r from-blue-400 via-purple-500 to-orange-400 p-[2px]">
              <div className="bg-black/80 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 h-full">
                <h3 className="text-lg sm:text-xl lg:text-2xl font-bold mb-4 sm:mb-6 lg:mb-8 text-white">Scout</h3>
                <div className="w-16 h-20 sm:w-20 sm:h-24 lg:w-20 lg:h-40 mx-auto mb-4 sm:mb-6 lg:mb-8 relative flex items-center justify-center">
                  <Image
                    src="/ai-agents-scout.png"
                    alt="Scout Agent - Owl with binoculars"
                    width={80}
                    height={80}
                    className="object-contain sm:w-[100px] sm:h-[100px] lg:w-[160px] lg:h-[160px]"
                  />
                </div>
                <div className="bg-purple-600 text-white px-3 sm:px-4 py-1 sm:py-2 rounded-full text-xs sm:text-sm mb-3 sm:mb-4 lg:mb-6 inline-block">
                  Co-pilot for every IC
                </div>
                <p className="text-gray-400 text-xs sm:text-sm">Finds rotting tickets and hidden blockers</p>
              </div>
            </div>

            {/* Sync Card */}
            <div className="relative rounded-2xl sm:rounded-3xl bg-gradient-to-r from-blue-400 via-purple-500 to-orange-400 p-[2px]">
              <div className="bg-black/80 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 h-full">
                <h3 className="text-lg sm:text-xl lg:text-2xl font-bold mb-4 sm:mb-6 lg:mb-8 text-white">Sync</h3>
                  <div className="w-16 h-20 sm:w-20 sm:h-24 lg:w-30 lg:h-40 mx-auto mb-4 sm:mb-6 lg:mb-8 relative flex items-center justify-center">
                    <Image
                      src="/ai-agents-sync.png"
                      alt="Sync Agent - Octopus with communication tools"
                      width={80}
                      height={80}
                      className="object-contain sm:w-[100px] sm:h-[100px] lg:w-[160px] lg:h-[160px]"
                    />
                  </div>
                <div className="bg-cyan-600 text-white px-3 sm:px-4 py-1 sm:py-2 rounded-full text-xs sm:text-sm mb-3 sm:mb-4 lg:mb-6 inline-block">
                  Assistant to every PM
                </div>
                <p className="text-gray-400 text-xs sm:text-sm">Auto-aligns Jira, GitHub, Slack in real-time</p>
              </div>
            </div>

            {/* Sense Card */}
            <div className="relative rounded-2xl sm:rounded-3xl bg-gradient-to-r from-blue-400 via-purple-500 to-orange-400 p-[2px] sm:col-span-2 lg:col-span-1">
              <div className="bg-black/80 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 h-full">
                <h3 className="text-lg sm:text-xl lg:text-2xl font-bold mb-4 sm:mb-6 lg:mb-8 text-white">Sense</h3>
                <div className="w-16 h-20 sm:w-20 sm:h-24 lg:w-20 lg:h-40 mx-auto mb-4 sm:mb-6 lg:mb-8 relative flex items-center justify-center">
                  <Image
                    src="/ai-agents-sense.png"
                    alt="Sense Agent - Dolphin with heart"
                    width={80}
                    height={80}
                    className="object-contain sm:w-[100px] sm:h-[100px] lg:w-[160px] lg:h-[160px]"
                  />
                </div>
                <div className="bg-red-500 text-white px-3 sm:px-4 py-1 sm:py-2 rounded-full text-xs sm:text-sm mb-3 sm:mb-4 lg:mb-6 inline-block">
                  Control tower for Execs
                </div>
                <p className="text-gray-400 text-xs sm:text-sm">Predicts delays 14+ days before they happen</p>
              </div>
            </div>
          </div>
          <br />
          <br />
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2 sm:mb-4 font-thin">
            
            <span className="font-thin">AI Agents that scales {" "} 
              <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent font-bold">
                One{" "}
              </span>
                PM into {" "}
                <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent font-bold">
                  TEN{" "}
                </span>
              </span>
          </h2>
        </section>

        {/* Cost Savings Section */}
        <section className="px-6 lg:px-12 py-20 max-w-6xl mx-auto h-screen flex flex-col justify-center snap-start snap-always">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-cyan-400 to-green-400 bg-clip-text text-transparent">$$$</span>{" "}
              <span className="font-light">Waste for a </span>
              <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">100</span>{" "}
              <span className="font-light">engineer </span>
              <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">team</span>
            </h2>
            <p className="text-gray-400 mb-8 text-xl">McKinsey's "best-in-class" benchmark</p>
            <p className="text-gray-300 text-sm max-w-2xl mx-auto mb-12">
              McKinsey's 2024 tech productivity study found that high-performers (1 orgs free up 4-30 % of their total
              IT spend through better engineering practices, automation, and tighter cross-functional ways of working
            </p>
          </div>

          <div className="space-y-8">
            {/* Context Hunting Row */}
            <div className="bg-gray-900/30 rounded-lg p-6 backdrop-blur-sm">
              <div className="flex items-center justify-between">
                {/* Column 1: Percentage */}
                <div className="flex items-center justify-center w-20">
                  <span className="text-3xl font-bold text-orange-400">20%</span>
                </div>

                {/* Arrow 1 */}
                <div className="flex items-center justify-center px-4">
                  <ArrowRight className="text-gray-400 w-6 h-6" />
                </div>

                {/* Column 2: Description */}
                <div className="w-64 px-4">
                  <h3 className="font-semibold text-white">Context hunting</h3>
                  <p className="text-gray-400 text-sm">Time spent finding information</p>
                </div>

                {/* Arrow 2 */}
                <div className="flex items-center justify-center px-4">
                  <ArrowRight className="text-gray-400 w-6 h-6" />
                </div>

                {/* Column 3: Before Cost */}
                <div className="flex items-center justify-center w-24">
                  <span className="text-xl font-bold text-red-400 line-through opacity-60">$3.1m</span>
                </div>

                {/* Arrow 3 */}
                <div className="flex items-center justify-center px-4">
                  <ArrowRight className="text-green-400 w-6 h-6" />
                </div>

                {/* Column 4: After Cost */}
                <div className="text-right w-32">
                  <span className="text-2xl font-bold text-green-400">$1.1m</span>
                  <p className="text-xs text-green-400 mt-1">Save $2m</p>
                </div>
              </div>
            </div>

            {/* Meetings Row */}
            <div className="bg-gray-900/30 rounded-lg p-6 backdrop-blur-sm">
              <div className="flex items-center justify-between">
                {/* Column 1: Percentage */}
                <div className="flex items-center justify-center w-20">
                  <span className="text-3xl font-bold text-orange-400">19%</span>
                </div>

                {/* Arrow 1 */}
                <div className="flex items-center justify-center px-4">
                  <ArrowRight className="text-gray-400 w-6 h-6" />
                </div>

                {/* Column 2: Description */}
                <div className="w-64 px-4">
                  <h3 className="font-semibold text-white">Meetings</h3>
                  <p className="text-gray-400 text-sm">Time spent in unproductive meetings</p>
                </div>

                {/* Arrow 2 */}
                <div className="flex items-center justify-center px-4">
                  <ArrowRight className="text-gray-400 w-6 h-6" />
                </div>

                {/* Column 3: Before Cost */}
                <div className="flex items-center justify-center w-24">
                  <span className="text-xl font-bold text-red-400 line-through opacity-60">$3.2m</span>
                </div>

                {/* Arrow 3 */}
                <div className="flex items-center justify-center px-4">
                  <ArrowRight className="text-green-400 w-6 h-6" />
                </div>

                {/* Column 4: After Cost */}
                <div className="text-right w-32">
                  <span className="text-2xl font-bold text-green-400">$1.7m</span>
                  <p className="text-xs text-green-400 mt-1">Save $1.5m</p>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <div className="flex items-center justify-center space-x-4">
              <p className="text-xl font-semibold">
                Total savings:{" "}
                <span className="bg-gradient-to-r from-green-400 to-cyan-400 bg-clip-text text-transparent text-3xl font-bold">
                  $3.5m
                </span>
              </p>
              <div className="bg-green-500/20 border border-green-500/30 rounded-full px-4 py-2">
                <span className="text-green-400 text-sm font-semibold">53% reduction</span>
              </div>
            </div>
          </div>
          {/* Temp Footer */}
          <div className="flex flex-col md:flex-row justify-between items-center max-w-6xl mx-auto">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <Image src="/logo-white.png" alt="CortexWork Logo" width={24} height={24} />
              <span className="font-semibold">CortexWork</span>
            </div>

            {/* <div className="flex items-center space-x-6">
              <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                &nbsp; Privacy Policy
              </Link>
              <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                Terms of Use
              </Link>
              <div className="flex items-center space-x-4">
                <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Twitter className="w-5 h-5" />
                </Link>
                <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Linkedin className="w-5 h-5" />
                </Link>
                <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Github className="w-5 h-5" />
                </Link>
              </div>
            </div> */}
          </div>
        </section>

        {/* Footer with CTA */}
        <footer className="relative snap-start snap-always max-h-screen mt-20">
          {/* Purple gradient CTA section */}
          <div className="bg-gradient-to-r from-purple-600 via-purple-500 to-purple-600 px-6 lg:px-12 py-16 lg:py-20">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
                Ready to End Status Meetings Forever?
              </h2>

              <p className="text-purple-100 text-lg md:text-xl mb-8 max-w-3xl mx-auto">
                Join forward-thinking teams who are already building while their AI PM handles the chaos.
              </p>

              {/* Email signup form */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-6 max-w-2xl mx-auto">
                <input
                  type="email"
                  placeholder="Enter your work email"
                  className="flex-1 px-6 py-4 rounded-full text-gray-800 placeholder-gray-400 text-lg outline-none ring-2 ring-white/50 min-w-0"
                />
                <Button className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold rounded-full whitespace-nowrap">
                  Join Waitlist
                </Button>
              </div>

              <p className="text-purple-200 text-sm">Free Scout scan available immediately. No credit card required.</p>
            </div>
          </div>

          {/* Footer links section */}
          <div className="px-6 lg:px-12 py-12 border-t border-gray-800 bg-black">
            <div className="flex flex-col md:flex-row justify-between items-center max-w-6xl mx-auto">
              <div className="flex items-center space-x-2 mb-4 md:mb-0">
                <Image src="/logo-white.png" alt="CortexWork Logo" width={24} height={24} />
                <span className="font-semibold">CortexWork</span>
              </div>

              <div className="flex items-center space-x-6">
                <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                  Privacy Policy
                </Link>
                <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                  Terms of Use
                </Link>
                <div className="flex items-center space-x-4">
                  <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                    <Twitter className="w-5 h-5" />
                  </Link>
                  <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                    <Linkedin className="w-5 h-5" />
                  </Link>
                  <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                    <Github className="w-5 h-5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}
