import { Button } from "@/components/ui/button"
import { Twitter, Linkedin, Github, Menu } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import AnimatedText from "@/components/animated-text"
import { ThemeToggle } from "@/components/theme-toggle"
import { WaitlistSignup } from "@/components/waitlist-signup"

export default function LandingPage() {
  return (
    <div className="h-screen overflow-y-scroll scroll-smooth snap-y snap-mandatory bg-white dark:bg-black text-gray-900 dark:text-white relative font-sans theme-transition">
      {/* Background Images */}
      <div className="fixed inset-0 z-0">
        <Image
          src="/wireframe-bg.png"
          alt="Wireframe background"
          fill
          className="object-cover opacity-20 dark:opacity-60"
          priority
        />
        <div className="absolute inset-0 bg-white/80 dark:bg-black/70" />
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between p-4 sm:p-6 lg:px-12 bg-white/90 dark:bg-black/80 backdrop-blur-sm theme-transition">
          <div className="flex items-center space-x-2">
            <Image src="/logo-white.png" alt="CortexWork Logo" width={32} height={32} className="dark:block hidden" />
            <Image
              src="/logo-white.png"
              alt="CortexWork Logo"
              width={32}
              height={32}
              className="dark:hidden block invert"
            />
            <span className="text-xl font-semibold">CortexWork</span>
          </div>
          <div className="flex items-center space-x-4">
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-4">
              <Link href="/blog">
                <Button
                  variant="outline"
                  className="border-border text-gray-600 dark:text-gray-300 hover:bg-accent hover:text-accent-foreground bg-transparent theme-transition"
                >
                  Blog
                </Button>
              </Link>
              <ThemeToggle />
            </div>
            {/* Mobile Menu Button */}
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

        {/* Hero Section */}
        <section className="relative px-4 sm:px-6 lg:px-12 text-center max-w-6xl mx-auto h-screen flex flex-col justify-center snap-start snap-always">
          {/* Looper Background */}
          <div className="absolute -inset-x-[50vw] -inset-y-[20vh] -z-10">
            <div
              className="absolute inset-0 opacity-20 dark:opacity-100"
              style={{
                backgroundImage: "url(/looper-bg.svg)",
                backgroundSize: "120% 120%",
                backgroundPosition: "center center",
                backgroundRepeat: "no-repeat",
                transform: "translateY(-30px) rotate(-25deg)",
                top: "200px",
              }}
            />
          </div>

          <div className="space-y-4 sm:space-y-6 lg:space-y-8">
            <h1 className="text-5xl sm:text-5xl md:text-5xl lg:text-6xl xl:text-6xl font-thin mb-4 sm:mb-6 lg:mb-8 leading-tight">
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

            <div className="py-2 sm:py-4">
              <WaitlistSignup />
            </div>

            <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base md:text-lg lg:text-xl mb-4 sm:mb-6 lg:mb-8 max-w-4xl mx-auto leading-relaxed px-4">
              An AI Agent for{" "}
              <span className="bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent font-extrabold">
                Project Management
              </span>
              , that sits across your tools, understands context, tracks connections, and delivers real-time
              intelligence everywhere you need it.
            </p>

            <p className="text-gray-600 dark:text-gray-300/80 text-base sm:text-lg md:text-xl lg:text-2xl px-4">
              Build a shared{" "}
              <span className="bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent font-extrabold">
                context
              </span>
              , across tools.
            </p>
          </div>
        </section>

        {/* Footer with CTA */}
        <footer className="relative snap-start snap-always max-h-screen mt-20">
          {/* Purple gradient CTA section */}
          <div className="bg-gradient-to-r from-purple-600 via-purple-500 to-purple-600 px-6 lg:px-12 py-16 lg:py-20">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-4 md:mb-6 leading-tight">
                Ready to End{" "}
                <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                  Status Meetings
                </span>{" "}
                Forever?
              </h2>

              <p className="text-purple-100 text-base md:text-lg lg:text-xl mb-6 md:mb-8 max-w-3xl mx-auto px-4">
                Join forward-thinking teams who are already building while their AI PM handles the chaos.
              </p>

              {/* Waitlist Signup */}
              <div className="mb-4 md:mb-6">
                <WaitlistSignup variant="footer" />
              </div>

              <p className="text-purple-200 text-sm">
                Free Scout scan available <span className="text-cyan-400 font-semibold">immediately</span>. No credit
                card required.
              </p>
            </div>
          </div>

          {/* Footer links section */}
          <div className="px-6 lg:px-12 py-8 md:py-12 border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-black theme-transition">
            <div className="flex flex-col md:flex-row justify-between items-center max-w-6xl mx-auto">
              <div className="flex items-center space-x-2 mb-4 md:mb-0">
                <Image
                  src="/logo-white.png"
                  alt="CortexWork Logo"
                  width={24}
                  height={24}
                  className="dark:block hidden"
                />
                <Image
                  src="/logo-white.png"
                  alt="CortexWork Logo"
                  width={24}
                  height={24}
                  className="dark:hidden block invert"
                />
                <span className="font-semibold">CortexWork</span>
              </div>

              <div className="flex items-center space-x-6">
                <Link
                  href="#"
                  className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors text-sm md:text-base"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="#"
                  className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors text-sm md:text-base"
                >
                  Terms of Use
                </Link>
                <div className="flex items-center space-x-4">
                  <Link
                    href="#"
                    className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
                  >
                    <Twitter className="w-4 h-4 md:w-5 md:h-5" />
                  </Link>
                  <Link
                    href="#"
                    className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
                  >
                    <Linkedin className="w-4 h-4 md:w-5 md:h-5" />
                  </Link>
                  <Link
                    href="#"
                    className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
                  >
                    <Github className="w-4 h-4 md:w-5 md:h-5" />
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
