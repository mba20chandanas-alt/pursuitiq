import AgentFlow from "@/components/orchestration/AgentFlow"
import WorkspacePanel from "@/components/orchestration/WorkspacePanel"

export default function Home() {
  return (
    <main className="min-h-screen bg-[#020817] text-white overflow-hidden">
      {/* Background FX */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#0ea5e920,transparent_25%)]" />

      {/* Header */}
      <header className="relative z-10 border-b border-white/10 backdrop-blur-xl">
        <div className="flex items-center justify-between px-8 py-5">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              PursuitIQ
            </h1>

            <p className="text-sm text-gray-400 mt-1">
              AI Agent Orchestration Workspace
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm hover:bg-white/10 transition-all">
              Documentation
            </button>

            <button className="rounded-xl bg-cyan-400 text-black px-5 py-2 font-semibold hover:bg-cyan-300 transition-all">
              New Pursuit
            </button>
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <section className="relative z-10 grid grid-cols-12 gap-6 p-6 h-[calc(100vh-88px)]">
        {/* LEFT */}
        <aside className="col-span-3 rounded-3xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl">
          <h2 className="text-xl font-semibold">
            Agent Flow
          </h2>

          <p className="text-sm text-gray-400 mt-1">
            Sequential orchestration pipeline
          </p>

          <div className="mt-6">
            <AgentFlow />
          </div>
        </aside>

        {/* CENTER */}
        <section className="col-span-6">
          <WorkspacePanel />
        </section>

        {/* RIGHT */}
        <aside className="col-span-3 rounded-3xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl">
          <h2 className="text-xl font-semibold">
            Outputs & Reviews
          </h2>

          <p className="text-sm text-gray-400 mt-1">
            AI-generated structured artifacts
          </p>

          <div className="mt-6 rounded-2xl border border-white/10 bg-black/20 p-4">
            <h3 className="font-medium">
              Executive Summary
            </h3>

            <p className="text-sm text-gray-400 mt-2">
              Generated pursuit outputs will
              appear here.
            </p>

            <div className="mt-4 flex gap-2">
              <button className="rounded-lg bg-cyan-400 px-3 py-1 text-sm font-medium text-black">
                Approve
              </button>

              <button className="rounded-lg border border-white/10 px-3 py-1 text-sm">
                Regenerate
              </button>
            </div>
          </div>
        </aside>
      </section>
    </main>
  )
}