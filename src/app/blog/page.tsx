import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden font-sans">
      {/* Background Images */}
      <div className="fixed inset-0 z-0">
        <Image src="/wireframe-bg.png" alt="Wireframe background" fill className="object-cover opacity-30" priority />
        <div className="absolute inset-0 bg-black/70" />
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <header className="flex items-center justify-between p-6 lg:px-12">
          <Link href="/" className="flex items-center space-x-2">
            <Image src="/logo-white.png" alt="CortexWork Logo" width={32} height={32} />
            <span className="text-xl font-semibold">CortexWork</span>
          </Link>
          <Link href="/">
            <Button
              variant="outline"
              className="border-gray-600 text-gray-300 hover:bg-gray-700 hover:text-white bg-transparent flex items-center space-x-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </Button>
          </Link>
        </header>

        {/* Blog Content */}
        <article className="max-w-4xl mx-auto px-6 lg:px-12 py-12">
          {/* Blog Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                CortexWork
              </span>
              <br />
              <span className="font-light">Why, What & How</span>
            </h1>
            <p className="text-gray-400 text-lg">The missing cerebral cortex for your organization</p>
          </div>

          {/* Totally According to Plan */}
          <section className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                Totally according to the plan
              </span>
            </h2>
            <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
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
              <p className="text-xl font-semibold text-white">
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
            <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
              <p>{"So let's break this down - how work flows in every organization."}</p>

              <div className="bg-gray-900/30 rounded-lg p-6 backdrop-blur-sm">
                <p>
                  At the very top, we define <strong className="text-white">strategy and goals</strong>. These are the
                  big bets the leadership wants to place for the year - ambitious, clear, and inspiring.
                </p>
              </div>

              <p>
                Those goals get broken down into <strong className="text-white">initiatives</strong>. These are handled
                by different business units. Each BU picks up what's relevant to them and starts planning how to deliver
                on those goals.
              </p>

              <p>
                And then comes the bottom layer - where the actual <strong className="text-white">work items</strong>{" "}
                live. This is where the real day-to-day work happens: tasks, tickets, deliverables, bugs, deadlines -
                all of it.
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

              <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-6">
                <p className="text-red-300">
                  <strong>Now if we talk scale</strong> - imagine 5 strategic goals can easily explode into 1,500 work
                  items at the execution level. It grows massively and exponentially at the bottom. And here's the
                  truth: <strong>this is where strategy dies.</strong>
                </p>
              </div>

              <p>
                {
                  "Why? Because the execution layer gets messy. Data isn't updated. Multiple tools create multiple sources of truth. Visibility is lost. The link between strategy and execution - it breaks down."
                }
              </p>

              <div className="text-center py-8">
                <span className="text-4xl font-bold bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
                  83% of strategies fail due to execution leaks
                </span>
              </div>
            </div>
          </section>

          {/* Chaos, Burnout, Waste */}
          <section className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              <span className="bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
                Chaos. Burnout. Waste
              </span>
            </h2>
            <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
              <p>
                And this mess at the bottom? It leads to chaos, burnout, and waste - and the pain is more acute for
                Product and Engineering teams.
              </p>

              <p>
                They work across a jungle of tools -{" "}
                <strong className="text-white">
                  GitHub, Jira, Slack, Figma, Notion, Salesforce, ServiceNow, HR systems, spreadsheets
                </strong>
                . Each one holds a tiny piece of the puzzle. And that puzzle only makes sense when you bring everything
                together.
              </p>

              <div className="bg-gray-900/30 rounded-lg p-6 backdrop-blur-sm">
                <p>
                  {
                    "But here's the problem: the more tools you have, the harder it becomes to stitch together a clear picture. Teams end up spending countless hours just trying to connect the dots - mapping updates, syncing statuses, formatting reports - all to build some form of a 'single source of truth.'"
                  }
                </p>
              </div>

              <p>
                And how do we try to solve this? By throwing people at the problem. For every 30–50 engineers or
                designers, we deploy 1-2 project or program managers - whose sole job is to make some sense of the
                chaos, to run behind updates, and to prepare for meetings.
              </p>

              <p>
                We create processes, we set up PMOs, we schedule reviews, stand-ups, retros, status updates - and before
                we know it, we're stuck in an infinite loop of meetings to prep for meetings, which are prepping for
                even more meetings.
              </p>

              <div className="bg-yellow-900/20 border border-yellow-500/30 rounded-lg p-6">
                <p className="text-yellow-300">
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
              <div className="my-12 flex justify-center">
                <Image
                  src="/illusion-alignment.png"
                  alt="The Illusion of Alignment - Multiple tools creating chaos"
                  width={800}
                  height={400}
                  className="rounded-lg"
                />
              </div>
            </div>
          </section>

          {/* McKinsey Benchmark */}
          <section className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">
              <span className="bg-gradient-to-r from-green-400 to-cyan-400 bg-clip-text text-transparent">
                {'McKinsey\'s "best-in-class" benchmark'}
              </span>
            </h2>
            <div className="text-center mb-8">
              <p className="text-gray-300 text-lg">
                {
                  "McKinsey's 2024 tech-productivity study found that high-performer IT orgs free up ≈ 30% of their total IT spend through better engineering practices, automation, and tighter cross-functional ways of working"
                }
              </p>
            </div>

            <div className="bg-gradient-to-r from-green-900/20 to-cyan-900/20 border border-green-500/30 rounded-lg p-8">
              <h3 className="text-2xl font-bold mb-4 text-center">
                <span className="bg-gradient-to-r from-green-400 to-cyan-400 bg-clip-text text-transparent">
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

              <div className="text-xs text-gray-400 mt-6 space-y-1">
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
            <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
              <p>{"Let's understand this using a human body analogy."}</p>
              <p>
                <strong className="text-white">Think of your organization as a human body.</strong>
              </p>

              <div className="grid md:grid-cols-3 gap-6 my-8">
                <div className="bg-blue-900/20 border border-blue-500/30 rounded-lg p-6">
                  <h3 className="text-xl font-bold text-blue-400 mb-3">The Muscles</h3>
                  <p className="text-sm">
                    {
                      "Jira, ClickUp, Linear, Plane - strong, powerful tools built to execute. They know how to move when told but don't know why."
                    }
                  </p>
                </div>

                <div className="bg-green-900/20 border border-green-500/30 rounded-lg p-6">
                  <h3 className="text-xl font-bold text-green-400 mb-3">The Nerves</h3>
                  <p className="text-sm">
                    {
                      "Glean - brilliant at sensing and delivering information. But not wired to act on that information."
                    }
                  </p>
                </div>

                <div className="bg-orange-900/20 border border-orange-500/30 rounded-lg p-6">
                  <h3 className="text-xl font-bold text-orange-400 mb-3">The Reflexes</h3>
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

              <div className="bg-purple-900/20 border border-purple-500/30 rounded-lg p-8">
                <h3 className="text-2xl font-bold text-purple-400 mb-4">{"What's Missing: The Cerebral Cortex"}</h3>
                <p>
                  {
                    "In a human body, the cortex gives you consciousness, context, and coordination. It connects what you see, to what you do, to why you're doing it."
                  }
                </p>
                <p className="mt-4">
                  <strong className="text-white">
                    {"In our organizational analogy, this cortex doesn't exist yet."}
                  </strong>
                </p>
                <p className="mt-4">
                  {
                    "We have powerful systems doing isolated tasks, but we don't have context stitching - no system that connects a PRD to a developer's code to QA testing to the final deployment and its real-world impact."
                  }
                </p>
                <p className="mt-4 text-xl font-semibold text-purple-300">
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
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-center">
              <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">How?</span>
            </h2>

            <div className="space-y-12">
              <div className="bg-gray-900/30 rounded-lg p-8 backdrop-blur-sm">
                <h3 className="text-2xl font-bold text-cyan-400 mb-4">1. Fix the Foundation</h3>
                <p className="text-gray-300 text-lg mb-4">
                  We start with the bottom layer - your work items, your raw data.
                </p>
                <ul className="space-y-2 text-gray-300 list-disc list-inside">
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
                <p className="text-yellow-300 mt-4 font-semibold">
                  {"If we don't fix this, any automation or intelligence we build on top will be unreliable."}
                </p>
              </div>

              <div className="bg-gray-900/30 rounded-lg p-8 backdrop-blur-sm">
                <h3 className="text-2xl font-bold text-purple-400 mb-4">2. Build a Reactive Engine</h3>
                <p className="text-gray-300 text-lg mb-4">With the foundation in place, we move to coordination.</p>
                <ul className="space-y-2 text-gray-300 list-disc list-inside">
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
                <p className="text-purple-300 mt-4 font-semibold">
                  {
                    "This is the nervous system part - where signals flow automatically and the body (your org) responds without delay."
                  }
                </p>
              </div>

              <div className="bg-gray-900/30 rounded-lg p-8 backdrop-blur-sm">
                <h3 className="text-2xl font-bold text-green-400 mb-4">3. Strategic Execution</h3>
                <p className="text-gray-300 text-lg mb-4">Now comes the most powerful layer - strategic execution.</p>
                <ul className="space-y-2 text-gray-300 list-disc list-inside">
                  <li>
                    Once everything is clean and reactive, we layer in planning, monitoring, and early warning systems.
                  </li>
                  <li>You can track goals, anticipate risks, and intervene before things go off-track.</li>
                  <li>
                    This is where the Cortex becomes truly intelligent - moving from just sensing and reacting, to
                    guiding and optimizing.
                  </li>
                </ul>
                <p className="text-green-300 mt-4 font-semibold">
                  {
                    "You're no longer stuck in reactive firefighting mode. You're delivering proactively and strategically."
                  }
                </p>
              </div>
            </div>
            <div className="my-12 flex justify-center">
              <Image
                src="/solution-pyramid.png"
                alt="CortexWork's three-layer solution approach"
                width={800}
                height={600}
                className="rounded-lg"
              />
            </div>
          </section>

          {/* AI Agents */}
          <section className="mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-center">
              <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                AI Agents
              </span>
            </h2>
            <p className="text-gray-300 text-lg text-center mb-12">
              Let me introduce you to the core of our execution engine - a trio of AI agents that work across every
              layer of the organization.
            </p>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-gradient-to-r from-blue-400 via-purple-500 to-orange-400 p-[2px] rounded-3xl">
                <div className="bg-black/80 backdrop-blur-sm rounded-3xl p-8 h-full">
                  <h3 className="text-2xl font-bold mb-4 text-purple-400">Scout</h3>
                  <div className="bg-purple-600 text-white px-4 py-2 rounded-full text-sm mb-6 inline-block">
                    The Foundation (for ICs)
                  </div>
                  <ul className="space-y-2 text-gray-300 text-sm list-disc list-inside">
                    <li>Operates at the very bottom of the org - where day-to-day execution happens</li>
                    <li>{"Constantly scans for rotting tickets, duplicate work, or blockers that no one's noticed"}</li>
                    <li>Think of Scout as a co-pilot for every individual contributor</li>
                  </ul>
                </div>
              </div>

              <div className="bg-gradient-to-r from-blue-400 via-purple-500 to-orange-400 p-[2px] rounded-3xl">
                <div className="bg-black/80 backdrop-blur-sm rounded-3xl p-8 h-full">
                  <h3 className="text-2xl font-bold mb-4 text-cyan-400">Sync</h3>
                  <div className="bg-cyan-600 text-white px-4 py-2 rounded-full text-sm mb-6 inline-block">
                    Coordination (for PMs)
                  </div>
                  <ul className="space-y-2 text-gray-300 text-sm list-disc list-inside">
                    <li>Our coordination layer, built for PMs</li>
                    <li>Auto-aligns updates across Jira, GitHub, and Slack - in real time</li>
                    <li>Instead of PMs chasing status in meetings, Sync becomes their always-on assistant</li>
                  </ul>
                </div>
              </div>

              <div className="bg-gradient-to-r from-blue-400 via-purple-500 to-orange-400 p-[2px] rounded-3xl">
                <div className="bg-black/80 backdrop-blur-sm rounded-3xl p-8 h-full">
                  <h3 className="text-2xl font-bold mb-4 text-red-400">Sense</h3>
                  <div className="bg-red-500 text-white px-4 py-2 rounded-full text-sm mb-6 inline-block">
                    Strategy (for Execs)
                  </div>
                  <ul className="space-y-2 text-gray-300 text-sm list-disc list-inside">
                    <li>Our strategic layer, designed for leadership</li>
                    <li>Predicts delays more than 14 days before they happen and flags risks early</li>
                    <li>
                      Acts as a control tower for executives - offering live foresight instead of lagging dashboards
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* No Visible Footprints */}
          <section className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              <span className="bg-gradient-to-r from-green-400 to-cyan-400 bg-clip-text text-transparent">
                No visible footprints
              </span>
            </h2>
            <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
              <p>{"So here's something we have been very careful about while designing CortexWork"}</p>
              <p>
                <strong className="text-white">{"CortexWork doesn't ask your team to change anything"}</strong> - no new
                tools, no new habits, no new dashboards to learn.
              </p>
              <p className="text-xl font-semibold text-cyan-300">
                {"It's invisible by design - and that's intentional."}
              </p>

              <div className="grid md:grid-cols-3 gap-6 my-8">
                <div className="bg-gray-900/30 rounded-lg p-6 backdrop-blur-sm">
                  <h3 className="text-xl font-bold text-green-400 mb-3">Zero behavioral change</h3>
                  <p className="text-sm">
                    {
                      "Your ICs, PMs, and execs keep working the way they already do. We don't expect them to adapt to Cortex. Cortex adapts to them."
                    }
                  </p>
                </div>

                <div className="bg-gray-900/30 rounded-lg p-6 backdrop-blur-sm">
                  <h3 className="text-xl font-bold text-blue-400 mb-3">Zero tool replacement</h3>
                  <p className="text-sm">
                    Everything stays exactly where it is. Jira, GitHub, Slack - all of it. Cortex just plugs into the
                    flow.
                  </p>
                </div>

                <div className="bg-gray-900/30 rounded-lg p-6 backdrop-blur-sm">
                  <h3 className="text-xl font-bold text-purple-400 mb-3">Zero cognitive load</h3>
                  <p className="text-sm">
                    No extra dashboards, no toggling between tabs, no overhead. Cortex silently does the heavy lifting
                    in the background.
                  </p>
                </div>
              </div>

              <div className="bg-gradient-to-r from-cyan-900/20 to-purple-900/20 border border-cyan-500/30 rounded-lg p-8 text-center">
                <p className="text-xl font-semibold text-cyan-300 mb-4">{"That's why we say:"}</p>
                <p className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                  {
                    "It fits so seamlessly, you'll forget it's even there... but you'll feel the difference - every single day."
                  }
                </p>
                <p className="text-gray-300 mt-4">
                  {
                    "Because for the first time, work starts to feel smoother, cleaner, and less chaotic - without you even realizing why."
                  }
                </p>
              </div>
            </div>
          </section>

          {/* Conclusion */}
          <section className="mb-16">
            <div className="bg-gradient-to-r from-purple-900/20 to-cyan-900/20 border border-purple-500/30 rounded-lg p-12 text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                  So, here is the pitch.
                </span>
              </h2>
              <div className="space-y-6 text-gray-300 text-lg">
                <p>The world has too many dashboards and too little clarity.</p>
                <p>
                  <strong className="text-white">
                    {"We're not just visualizing broken data - we're fixing it at the source."}
                  </strong>
                </p>
                <p>By connecting fragmented work systems, we turn chaos into clarity, and data into decisions.</p>
                <p>{"In a world drowning in tools, we're the one that makes sense of them all."}</p>

                <div className="pt-8">
                  <p className="text-2xl font-bold text-white mb-4">The real question is:</p>
                  <p className="text-3xl font-bold bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">
                    Will you invest in more noise - or the signal that cuts through it?
                  </p>
                </div>
              </div>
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
