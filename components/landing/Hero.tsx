"use client"

import {
  ArrowRight,
} from "lucide-react"

import { useLandingStore } from "@/store/landingStore"

export default function Hero() {
  const { openModal } =
    useLandingStore()

  return (
    <section className="relative overflow-hidden px-6 pb-24 pt-40">
      <div className="mx-auto max-w-7xl">
        {/* TOP LABEL */}
        <div className="flex items-center justify-between">
          <div className="rounded-full border border-white/10 bg-white/[0.03] px-5 py-2 text-sm tracking-[0.25em] text-slate-400 backdrop-blur-xl">
            ENTERPRISE AI PURSUIT ORCHESTRATION
          </div>

          <div className="hidden text-sm tracking-[0.3em] text-slate-500 lg:block">
            GOVERNED • INTELLIGENT • OPERATIONAL
          </div>
        </div>

        {/* HERO CONTENT */}
        <div className="mt-20 grid items-center gap-20 lg:grid-cols-[1.1fr_0.9fr]">
          {/* LEFT */}
          <div>
            <h1 className="max-w-5xl text-8xl font-semibold leading-[0.95] tracking-[-0.06em] text-white">
              Institutional AI
              for enterprise pursuits.
            </h1>

            <p className="mt-12 max-w-2xl text-2xl leading-[1.8] text-slate-400">
              PursuitIQ transforms enterprise pursuit execution into governed AI workflows —
              combining orchestration,
              intelligence,
              governance,
              and proposal operations into a unified execution layer.
            </p>

            {/* CTA */}
            <div className="mt-14 flex flex-wrap gap-5">
              <button
                onClick={() =>
                  openModal(
                    "Platform Experience"
                  )
                }
                className="group flex items-center gap-3 rounded-2xl bg-[#C9A66B] px-8 py-4 text-lg font-medium text-black transition-all hover:scale-[1.02]"
              >
                Explore Platform

                <ArrowRight
                  size={20}
                  className="transition-all group-hover:translate-x-1"
                />
              </button>

              <button
                onClick={() =>
                  openModal(
                    "Core Products"
                  )
                }
                className="rounded-2xl border border-white/10 bg-white/[0.03] px-8 py-4 text-lg text-white transition-all hover:border-white/20 hover:bg-white/[0.05]"
              >
                View Products
              </button>
            </div>
          </div>

          {/* RIGHT */}
          <div className="relative">
            {/* BACK GLOW */}
            <div className="absolute inset-0 rounded-[48px] bg-white/[0.03] blur-3xl" />

            {/* MAIN SURFACE */}
            <div className="relative overflow-hidden rounded-[40px] border border-white/10 bg-white/[0.03] p-8 backdrop-blur-2xl">
              {/* HEADER */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs tracking-[0.3em] text-slate-500">
                    LIVE ORCHESTRATION
                  </p>

                  <h3 className="mt-4 text-3xl font-semibold">
                    Pursuit Workflow
                  </h3>
                </div>

                <div className="h-3 w-3 rounded-full bg-[#C9A66B]" />
              </div>

              {/* FLOW */}
              <div className="mt-12 space-y-6">
                {[
                  "RFP Intake",
                  "Requirement Intelligence",
                  "Bid Strategy",
                  "Solutioning",
                  "Governance",
                  "Proposal Generation",
                ].map((item, index) => (
                  <button
                    key={item}
                    onClick={() =>
                      openModal(item)
                    }
                    className="group flex w-full items-center justify-between rounded-[28px] border border-white/10 bg-black/20 px-6 py-6 text-left transition-all hover:border-[#C9A66B]/30 hover:bg-white/[0.04]"
                  >
                    <div className="flex items-center gap-5">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] text-slate-300">
                        0{index + 1}
                      </div>

                      <div>
                        <p className="text-xl font-medium text-white">
                          {item}
                        </p>

                        <p className="mt-1 text-sm text-slate-500">
                          AI orchestration node
                        </p>
                      </div>
                    </div>

                    <ArrowRight className="text-slate-500 transition-all group-hover:translate-x-1 group-hover:text-white" />
                  </button>
                ))}
              </div>

              {/* FOOTER */}
              <div className="mt-10 flex items-center justify-between border-t border-white/10 pt-6">
                <div>
                  <p className="text-sm text-slate-500">
                    AI + Human Governance
                  </p>

                  <p className="mt-2 text-lg text-white">
                    Enterprise-grade operational trust layer
                  </p>
                </div>

                <div className="rounded-full border border-white/10 px-4 py-2 text-sm text-slate-300">
                  ACTIVE
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}