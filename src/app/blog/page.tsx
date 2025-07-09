import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { ThemeToggle } from "@/components/theme-toggle"

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-black text-gray-900 dark:text-white relative overflow-hidden font-sans theme-transition">
      {/* Background Images */}
      <div className="fixed inset-0 z-0">
        <Image
          src="/wireframe-bg.png"
          alt="Wireframe background"
          fill
          className="object-cover opacity-20 dark:opacity-30"
          priority
        />
        <div className="absolute inset-0 bg-white/80 dark:bg-black/70" />
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between p-6 lg:px-12 bg-white/90 dark:bg-black/80 backdrop-blur-sm theme-transition">
          <Link href="/" className="flex items-center space-x-2">
            <Image src="/logo-white.png" alt="CortexWork Logo" width={32} height={32} className="dark:block hidden" />
            <Image
              src="/logo-white.png"
              alt="CortexWork Logo"
              width={32}
              height={32}
              className="dark:hidden block invert"
            />
            <span className="text-xl font-semibold">CortexWork</span>
          </Link>
          <div className="flex items-center space-x-4">
            <Link href="/">
              <Button
                variant="outline"
                className="border-border text-gray-600 dark:text-gray-300 hover:bg-accent hover:text-accent-foreground bg-transparent theme-transition flex items-center space-x-2"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Home</span>
              </Button>
            </Link>
            <ThemeToggle />
          </div>
        </header>

        {/* Blog Content */}
        <article className="max-w-4xl mx-auto px-6 lg:px-12 py-12 pt-24">
          {/* Blog Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                CortexWork
              </span>
              <br />
              <span className="font-light">Why, What & How</span>
            </h1>
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              The missing cerebral cortex for your organization
            </p>
          </div>

          {/* Totally According to Plan */}
          <section className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                Totally according to the plan
              </span>
            </h2>
            <div className="space-y-6 text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
              <p>{"Let me start with something we've all seen - and probably laughed at a few times too."}</p>
              <div className="my-12 flex justify-center">
                <Image
                  src="/plan-vs-reality.png"
                  alt="Plan vs Reality - Clean highway vs chaotic terrain"
                  width={800}
                  height={400}
                  className="rounded-lg"
                />
              </div>
              <p>
                The project plan always looks like this clean, straight highway - clear goals, neat timelines, defined
                milestones.
              </p>
              <p>But the reality? It looks more like what we see on the right.</p>
              <p>
                {
                  "It's chaotic. People are falling into holes, riding uphill, rerouting around roadblocks - all just trying to reach that mythical final version."
                }
              </p>
              <p className="text-xl font-semibold text-gray-900 dark:text-white">
                {"This isn't just a meme. It's a real reflection of how work actually happens."}
              </p>
            </div>
          </section>

          {/* The Org Structure */}
          <section className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                The Org structure
              </span>
            </h2>
            <div className="space-y-6 text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
              <p>{"So let's break this down - how work flows in every organization."}</p>

              <div className="bg-white/60 dark:bg-gray-900/30 rounded-lg p-6 backdrop-blur-sm border border-border theme-transition">
                <p>
                  At the very top, we define{" "}
                  <strong className="text-gray-900 dark:text-white">strategy and goals</strong>. These are the big bets
                  the leadership wants to place for the year - ambitious, clear, and inspiring.
                </p>
              </div>

              <p>
                Those goals get broken down into <strong className="text-gray-900 dark:text-white">initiatives</strong>.
                These are handled by different business units. Each BU picks up what is relevant to them and starts
                planning how to deliver on those goals.
              </p>

              <p>
                And then comes the bottom layer - where the actual{" "}
                <strong className="text-gray-900 dark:text-white">work items</strong> live. This is where the real
                day-to-day work happens: tasks, tickets, deliverables, bugs, deadlines - all of it.
              </p>
              <div className="my-12 flex justify-center">
                <Image
                  src="/org-pyramid.png"
                  alt="Organizational pyramid showing Strategy/Goals, Initiatives, and Work Items"
                  width={700}
                  height={500}
                  className="rounded-lg"
                />
              </div>

              <div className="bg-red-100 dark:bg-red-900/20 border border-red-300 dark:border-red-500/30 rounded-lg p-6 theme-transition">
                <p className="text-red-700 dark:text-red-300">
                  <strong>Now if we talk scale</strong> - imagine 5 strategic goals can easily explode into 1,500 work
                  items at the execution level. It grows massively and exponentially at the bottom. And here is the
                  truth: <strong>this is where strategy dies.</strong>
                </p>
              </div>

              <p>
                {
                  "Why? Because the execution layer gets messy. Data isn't updated. Multiple tools create multiple sources of truth. Visibility is lost. The link between strategy and execution - it breaks down."
                }
              </p>
            </div>
          </section>

          {/* Chaos, Burnout, Waste */}
          <section className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              <span className="bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
                Chaos. Burnout. Waste
              </span>
            </h2>
            <div className="space-y-6 text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
              <p>
                And this mess at the bottom? It leads to chaos, burnout, and waste - and the pain is more acute for
                Product and Engineering teams.
              </p>

              <p>
                They work across a jungle of tools -{" "}
                <strong className="text-gray-900 dark:text-white">
                  GitHub, Jira, Slack, Figma, Notion, Salesforce, ServiceNow, HR systems, spreadsheets
                </strong>
                . Each one holds a tiny piece of the puzzle. And that puzzle only makes sense when you bring everything
                together.
              </p>

              <div className="bg-red-100 dark:bg-red-900/20 border border-red-300 dark:border-red-500/30 rounded-lg p-6 theme-transition">
                <p className="text-red-700 dark:text-red-300">
                  But here is the problem: the more tools you have, the harder it becomes to stitch together a clear
                  picture. Teams end up spending countless hours just trying to connect the dots - mapping updates,
                  syncing statuses, formatting reports - all to build some form of a single source of truth.
                </p>
              </div>

              <p>
                And how do we try to solve this? By throwing people at the problem. For every 30–50 engineers or
                designers, we deploy 1-2 project or program managers - whose sole job is to make some sense of the
                chaos, to run behind updates, and to prepare for meetings.
              </p>

              <p>
                We create processes, we set up PMOs, we schedule reviews, stand-ups, retros, status updates - and before
                we know it, we are stuck in an infinite loop of meetings to prep for meetings, which are prepping for
                even more meetings.
              </p>
              <div className="my-12 flex justify-center">
                <Image
                  src="/illusion-alignment.png"
                  alt="The Illusion of Alignment - Multiple tools creating chaos"
                  width={800}
                  height={400}
                  className="rounded-lg"
                />
              </div>

              <div className="bg-yellow-100 dark:bg-yellow-900/20 border border-yellow-300 dark:border-yellow-500/30 rounded-lg p-6 theme-transition">
                <p className="text-yellow-800 dark:text-yellow-300">
                  <strong>{"We call this alignment - but in reality, it's just an illusion of alignment."}</strong>
                </p>
                <ul className="mt-4 space-y-2 list-disc list-inside">
                  <li>{"We're working on stale data."}</li>
                  <li>We rely on gut feel over real-time progress.</li>
                  <li>
                    {
                      "And we accept vague phrases like 'almost done', 'we're tracking well', '70% complete' - without any baseline to compare it to."
                    }
                  </li>
                </ul>
                <p className="mt-4">{"This illusion is comforting - but it's fragile, misleading, and expensive."}</p>
              </div>
            </div>
          </section>

          {/* McKinsey Benchmark */}
          <section className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-left">
              <span className="bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
                {'McKinsey\'s "best-in-class" benchmark'}
              </span>
            </h2>
            <div className="text-left mb-8">
              <p className="text-gray-600 dark:text-gray-300 text-lg">
                {
                  "McKinsey's 2024 tech-productivity study found that high-performer IT orgs free up ≈ 30% of their total IT spend through better engineering practices, automation, and tighter cross-functional ways of working"
                }
              </p>
            </div>

            <div className="bg-gradient-to-r from-green-100 to-cyan-100 dark:from-green-900/20 dark:to-cyan-900/20 border border-green-300 dark:border-green-500/30 rounded-lg p-8 theme-transition">
              <h3 className="text-2xl font-bold mb-4 text-center">
                <span className="bg-gradient-to-r from-green-600 to-cyan-600 dark:from-green-400 dark:to-cyan-400 bg-clip-text text-transparent">
                  $$$ Waste for a 100 engineer shop (plus 2 human PMs)
                </span>
              </h3>
              <div className="my-12 flex justify-center">
                <Image
                  src="/waste-breakdown.png"
                  alt="McKinsey waste breakdown - Context-hunting, Zombie meetings, Rework"
                  width={800}
                  height={300}
                  className="rounded-lg"
                />
              </div>

              <div className="text-xs text-gray-500 dark:text-gray-400 mt-6 space-y-1">
                <p>* Conservative payroll: 100 engineers @ $160k fully-loaded + 2 PMs @ $180k → $16.36M / yr.</p>
                <p>† Assumes 10 medium projects/yr @ $1M labour each; 45% over-run hits just one project.</p>
              </div>
            </div>
          </section>

          {/* Human Body Analogy */}
          <section className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                Why is this an opportunity?
              </span>
            </h2>
            <div className="space-y-6 text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
              <p>{"Let's understand this using a human body analogy."}</p>
              <p>
                <strong className="text-gray-900 dark:text-white">Think of your organization as a human body.</strong>
              </p>

              <div className="grid md:grid-cols-3 gap-6 my-8">
                <div className="bg-blue-100 dark:bg-blue-900/20 border border-blue-300 dark:border-blue-500/30 rounded-lg p-6 theme-transition">
                  <h3 className="text-xl font-bold text-blue-600 dark:text-blue-400 mb-3">The Muscles</h3>
                  <p className="text-sm">
                    {
                      "Jira, ClickUp, Linear, Plane - strong, powerful tools built to execute. They know how to move when told but don't know why."
                    }
                  </p>
                </div>

                <div className="bg-green-100 dark:bg-green-900/20 border border-green-300 dark:border-green-500/30 rounded-lg p-6 theme-transition">
                  <h3 className="text-xl font-bold text-green-600 dark:text-green-400 mb-3">The Nerves</h3>
                  <p className="text-sm">
                    {
                      "Glean - brilliant at sensing and delivering information. But not wired to act on that information."
                    }
                  </p>
                </div>

                <div className="bg-orange-100 dark:bg-orange-900/20 border border-orange-300 dark:border-orange-500/30 rounded-lg p-6 theme-transition">
                  <h3 className="text-xl font-bold text-orange-600 dark:text-orange-400 mb-3">The Reflexes</h3>
                  <p className="text-sm">
                    {
                      "Zapier, Workato, Relevance AI - automate tasks and respond to inputs. Fast and repeatable, but don't ask why."
                    }
                  </p>
                </div>
              </div>
              <div className="my-12 flex justify-center">
                <Image
                  src="/human-body-analogy.png"
                  alt="Human body analogy showing CortexWork as the cerebral cortex"
                  width={800}
                  height={600}
                  className="rounded-lg"
                />
              </div>

              <div className="bg-purple-100 dark:bg-purple-900/20 border border-purple-300 dark:border-purple-500/30 rounded-lg p-8 theme-transition">
                <h3 className="text-2xl font-bold text-purple-600 dark:text-purple-400 mb-4">
                  {"What's Missing: The Cerebral Cortex"}
                </h3>
                <p>
                  {
                    "In a human body, the cortex gives you consciousness, context, and coordination. It connects what you see, to what you do, to why you're doing it."
                  }
                </p>
                <p className="mt-4">
                  <strong className="text-gray-900 dark:text-white">
                    {"In our organizational analogy, this cortex doesn't exist yet."}
                  </strong>
                </p>
                <p className="mt-4">
                  {
                    "We have powerful systems doing isolated tasks, but we don't have context stitching - no system that connects a PRD to a developer's code to QA testing to the final deployment and its real-world impact."
                  }
                </p>
                <p className="mt-4 text-xl font-semibold text-purple-600 dark:text-purple-300">
                  {"We can search, we can automate, we can execute - but we can't connect."}
                </p>
              </div>

              <div className="text-center py-8">
                <p className="text-2xl font-bold">
                  <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                    {"That's the opportunity. To be the cortex."}
                  </span>
                </p>
              </div>
            </div>
          </section>

          {/* How Section */}
          <section className="mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-left">
              <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">How?</span>
            </h2>

            <div className="space-y-12">
              <div className="bg-white/60 dark:bg-gray-900/30 rounded-lg p-8 backdrop-blur-sm border border-border theme-transition">
                <h3 className="text-2xl font-bold text-cyan-600 dark:text-cyan-400 mb-4">1. Fix the Foundation</h3>
                <p className="text-gray-600 dark:text-gray-300 text-lg mb-4">
                  We start with the bottom layer - your work items, your raw data.
                </p>
                <div className="my-12 flex justify-center">
                  <Image
                    src="/solution-pyramid.png"
                    alt="CortexWork's three-layer solution approach"
                    width={800}
                    height={600}
                    className="rounded-lg"
                  />
                </div>
                <ul className="space-y-2 text-gray-600 dark:text-gray-300 list-disc list-inside">
                  <li>
                    Right now, this layer is full of garbage: duplicate tickets, outdated issues, disconnected tasks
                    scattered across teams and tools.
                  </li>
                  <li>So first, we need to clean it up. Consolidate, deduplicate, and reconnect everything.</li>
                  <li>
                    The goal is to create a unified, reliable source of truth - one that the Cortex can actually reason
                    over.
                  </li>
                </ul>
                <p className="text-yellow-600 dark:text-yellow-300 mt-4 font-semibold">
                  {"If we don't fix this, any automation or intelligence we build on top will be unreliable."}
                </p>
              </div>

              <div className="bg-white/60 dark:bg-gray-900/30 rounded-lg p-8 backdrop-blur-sm border border-border theme-transition">
                <h3 className="text-2xl font-bold text-purple-600 dark:text-purple-400 mb-4">
                  2. Build a Reactive Engine
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-lg mb-4">
                  With the foundation in place, we move to coordination.
                </p>
                <ul className="space-y-2 text-gray-600 dark:text-gray-300 list-disc list-inside">
                  <li>
                    This is where we build a reactive engine - one that continuously monitors all changes across systems
                    like Jira, GitHub, and more.
                  </li>
                  <li>
                    Whenever something changes - an issue moves status, a PR gets merged - the system auto-adjusts
                    everything that depends on it.
                  </li>
                  <li>No more waiting for sync meetings or status updates.</li>
                </ul>
                <p className="text-purple-600 dark:text-purple-300 mt-4 font-semibold">
                  {
                    "This is the nervous system part - where signals flow automatically and the body (your org) responds without delay."
                  }
                </p>
              </div>

              <div className="bg-white/60 dark:bg-gray-900/30 rounded-lg p-8 backdrop-blur-sm border border-border theme-transition">
                <h3 className="text-2xl font-bold text-green-600 dark:text-green-400 mb-4">3. Strategic Execution</h3>
                <p className="text-gray-600 dark:text-gray-300 text-lg mb-4">
                  Now comes the most powerful layer - strategic execution.
                </p>
                <ul className="space-y-2 text-gray-600 dark:text-gray-300 list-disc list-inside">
                  <li>
                    Once everything is clean and reactive, we layer in planning, monitoring, and early warning systems.
                  </li>
                  <li>You can track goals, anticipate risks, and intervene before things go off-track.</li>
                  <li>
                    This is where the Cortex becomes truly intelligent - moving from just sensing and reacting, to
                    guiding and optimizing.
                  </li>
                </ul>
                <p className="text-green-600 dark:text-green-300 mt-4 font-semibold">
                  {
                    "You're no longer stuck in reactive firefighting mode. You're delivering proactively and strategically."
                  }
                </p>
              </div>
            </div>
          </section>

          {/* Conclusion */}
          <section className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                Conclusion
              </span>
            </h2>
            <div className="space-y-6 text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
              <p>
                CortexWork solves the fundamental problem plaguing modern organizations - the disconnect between
                strategy and execution caused by fragmented tools and systems. While teams juggle dozens of disconnected
                platforms like Jira, GitHub, Slack, and Figma, spending 30% of their time on manual coordination and
                working with 48-hour-old data, CortexWork acts as the missing organizational brain that connects
                everything without disrupting anything. Our three-layer solution transforms chaos into clarity:
                Foundation (cleaning up fragmented data across all systems), Coordination (providing real-time reactive
                intelligence that auto-adjusts dependencies), and Strategy (enabling predictive execution with 180-day
                forecasting and early warning systems).
              </p>
              <p>
                Through three AI agents - Scout for cleanup, Sync for coordination, and Sense for strategy - we deliver
                zero-disruption intelligence that adapts to your culture, learns your patterns, and compounds in value
                over time. The result is organizations moving from reactive firefighting to proactive strategic
                execution, making one PM feel like ten while eliminating the meetings-about-meetings cycle that burns
                out teams and wastes resources. We are not building another dashboard - we are building the missing
                nervous system that makes sense of all your existing tools.
              </p>
            </div>
          </section>

          {/* CTA */}
          <div className="text-center py-12">
            <Link href="/">
              <Button className="bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white px-8 py-4 text-lg rounded-full">
                Join the waitlist
              </Button>
            </Link>
          </div>
        </article>
      </div>
    </div>
  )
}
