"use client"

export default function AgentFlow() {
  const agents = [
    "RFP Reader",
    "Bid Planner",
    "Solutioning",
    "Commercial",
    "Governance",
    "Proposal Generator",
  ]

  return (
    <div className="space-y-4">
      {agents.map((agent, index) => (
        <div
          key={agent}
          className={`
            rounded-2xl
            border
            p-4
            transition-all
            ${
              index === 0
                ? "border-cyan-400/30 bg-cyan-500/10"
                : "border-white/10 bg-white/[0.03]"
            }
          `}
        >
          <div className="flex items-center justify-between">
            <h3 className="font-medium">
              {agent}
            </h3>

            <div
              className={`
                h-3 w-3 rounded-full
                ${
                  index === 0
                    ? "bg-cyan-400 animate-pulse"
                    : "bg-gray-600"
                }
              `}
            />
          </div>

          <p className="mt-2 text-sm text-gray-400">
            AI orchestration node
          </p>
        </div>
      ))}
    </div>
  )
}