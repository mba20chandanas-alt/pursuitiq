"use client"

export default function WorkspacePanel() {
  return (
    <div className="h-full rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold">
            Active Workspace
          </h2>

          <p className="mt-1 text-sm text-gray-400">
            AI orchestration execution surface
          </p>
        </div>

        <div className="rounded-full bg-cyan-500/20 px-4 py-2 text-sm text-cyan-300 border border-cyan-400/20">
          Active Agent
        </div>
      </div>

      <div className="mt-8 space-y-4">
        <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
          <p className="text-sm text-gray-400">
            SYSTEM
          </p>

          <p className="mt-2">
            RFP uploaded successfully.
            Initial orchestration pipeline
            prepared.
          </p>
        </div>

        <div className="rounded-2xl border border-cyan-400/20 bg-cyan-500/10 p-5">
          <p className="text-sm text-cyan-300">
            RFP READER AGENT
          </p>

          <p className="mt-2">
            Parsing uploaded RFP document and
            extracting pursuit requirements...
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
          <p className="text-sm text-gray-400">
            UPCOMING
          </p>

          <p className="mt-2 text-gray-300">
            Bid Planner Agent waiting for
            approval gate.
          </p>
        </div>
      </div>
    </div>
  )
}