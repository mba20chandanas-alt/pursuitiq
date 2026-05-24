"use client"

import { useLandingStore } from "@/store/landingStore"

export default function ComingSoonModal() {
  const {
    activeModal,
    closeModal,
  } = useLandingStore()

  if (!activeModal) return null

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-md">
      <div className="w-full max-w-lg rounded-3xl border border-cyan-500/20 bg-[#07111f] p-8 shadow-2xl">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">
              PursuitIQ
            </p>

            <h2 className="mt-3 text-3xl font-bold text-white">
              {activeModal}
            </h2>
          </div>

          <button
            onClick={closeModal}
            className="rounded-xl border border-white/10 px-3 py-1 text-sm text-gray-300 hover:bg-white/5"
          >
            Close
          </button>
        </div>

        <div className="mt-8 rounded-2xl border border-white/10 bg-black/20 p-6">
          <p className="text-lg text-gray-200">
            This capability is currently under active development.
          </p>

          <p className="mt-4 leading-7 text-gray-400">
            PursuitIQ is progressively building enterprise AI orchestration,
            institutional bid intelligence,
            and governed pursuit workflows.
          </p>
        </div>

        <button
          onClick={closeModal}
          className="mt-8 w-full rounded-2xl bg-cyan-400 py-4 font-semibold text-black transition-all hover:bg-cyan-300"
        >
          Back to Platform
        </button>
      </div>
    </div>
  )
}