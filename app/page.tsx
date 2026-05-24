"use client"

import BackgroundFX from "@/components/landing/BackgroundFX"
import ComingSoonModal from "@/components/landing/ComingSoonModal"
import Hero from "@/components/landing/Hero"
import Navbar from "@/components/landing/Navbar"

export default function LandingPage() {
  const products = [
    {
      title:
        "PursuitIQ Core",
      desc:
        "AI orchestration platform governing enterprise bid workflows.",
    },
    {
      title:
        "Bid Intelligence",
      desc:
        "Institutional memory engine for enterprise pursuit strategy.",
    },
    {
      title:
        "Governance AI",
      desc:
        "Human + AI approval systems for controlled enterprise execution.",
    },
    {
      title:
        "Proposal Studio",
      desc:
        "AI-assisted proposal generation and structured document workflows.",
    },
  ]

  return (
    <main className="relative overflow-hidden text-white">
      <BackgroundFX />

      <Navbar />

      {/* HERO */}
      <section id="home">
        <Hero />
      </section>

      {/* WORKFLOW */}
      <section
        id="workflow"
        className="mx-auto max-w-7xl px-6 py-32"
      >
        <div className="text-center">
          <p className="text-sm uppercase tracking-[0.35em] text-[#C9A66B]">
            Pursuit Lifecycle
          </p>

          <h2 className="mx-auto mt-8 max-w-5xl text-6xl font-semibold leading-[1.1] tracking-[-0.04em]">
            AI orchestration across the enterprise pursuit lifecycle.
          </h2>
        </div>

        {/* FLOW */}
        <div className="mt-24 overflow-hidden rounded-[40px] border border-white/10 bg-white/[0.03] p-10 backdrop-blur-2xl">
          <div className="grid gap-6 lg:grid-cols-6">
            {[
              "RFP Intake",
              "Requirement Intelligence",
              "Bid Strategy",
              "Solutioning",
              "Governance",
              "Proposal Studio",
            ].map((item, index) => (
              <button
                key={item}
                className="group rounded-[28px] border border-white/10 bg-black/20 p-6 text-left transition-all hover:-translate-y-1 hover:border-[#C9A66B]/40 hover:bg-white/[0.04]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] text-sm text-slate-300">
                  0{index + 1}
                </div>

                <h3 className="mt-8 text-2xl font-medium leading-tight">
                  {item}
                </h3>

                <p className="mt-5 text-sm leading-7 text-slate-400">
                  AI-enabled orchestration layer across enterprise bid execution.
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* CORE PRODUCTS */}
      <section
        id="products"
        className="mx-auto max-w-7xl px-6 py-32"
      >
        <div className="flex items-end justify-between gap-10">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-[#C9A66B]">
              Core Products
            </p>

            <h2 className="mt-8 max-w-4xl text-6xl font-semibold leading-[1.1] tracking-[-0.04em]">
              A unified AI ecosystem for enterprise pursuit operations.
            </h2>
          </div>
        </div>

        {/* PRODUCT GRID */}
        <div className="mt-20 grid gap-8 lg:grid-cols-2">
          {products.map((item) => (
            <button
              key={item.title}
              onClick={() =>
                alert(
                  `${item.title} coming soon`
                )
              }
              className="group overflow-hidden rounded-[36px] border border-white/10 bg-white/[0.03] p-10 text-left backdrop-blur-xl transition-all hover:-translate-y-1 hover:border-[#C9A66B]/30 hover:bg-white/[0.05]"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-500">
                  Product
                </p>

                <div className="h-3 w-3 rounded-full bg-[#C9A66B]" />
              </div>

              <h3 className="mt-10 text-4xl font-semibold leading-tight transition-all group-hover:translate-x-1">
                {item.title}
              </h3>

              <p className="mt-8 max-w-xl text-lg leading-8 text-slate-400">
                {item.desc}
              </p>

              <div className="mt-10 flex items-center gap-3 text-sm tracking-[0.25em] text-[#C9A66B]">
                EXPLORE PRODUCT →
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* VISION */}
      <section
        id="vision"
        className="mx-auto max-w-7xl px-6 py-32"
      >
        <div className="rounded-[48px] border border-white/10 bg-white/[0.03] p-16 backdrop-blur-2xl">
          <p className="text-sm uppercase tracking-[0.35em] text-[#C9A66B]">
            Vision
          </p>

          <h2 className="mt-10 max-w-5xl text-7xl font-semibold leading-[1.05] tracking-[-0.04em]">
            Building the institutional intelligence layer for enterprise pursuits.
          </h2>

          <div className="mt-24 grid gap-12 lg:grid-cols-3">
            {[
              {
                title:
                  "AI Pursuit Orchestration",
                desc:
                  "Transforming fragmented bid lifecycles into governed AI execution systems.",
              },
              {
                title:
                  "Enterprise Bid Intelligence",
                desc:
                  "Building institutional pursuit memory and strategic delivery intelligence.",
              },
              {
                title:
                  "Human + AI Governance",
                desc:
                  "Combining AI acceleration with enterprise-grade operational trust layers.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="border-l border-white/10 pl-8"
              >
                <h3 className="text-3xl font-semibold">
                  {item.title}
                </h3>

                <p className="mt-8 leading-8 text-slate-400">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="mx-auto max-w-7xl px-6 py-32"
      >
        <div className="grid items-center gap-24 lg:grid-cols-[0.7fr_1fr]">
          {/* IMAGE */}
          <div className="flex justify-center">
            <img
              src="/founder.png"
              alt="Founder"
              className="h-[540px] rounded-[40px] object-cover"
            />
          </div>

          {/* CONTENT */}
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-[#C9A66B]">
              Founder
            </p>

            <h2 className="mt-8 text-6xl font-semibold leading-tight tracking-[-0.04em]">
              Sairam Charan Kumar
            </h2>

            <p className="mt-8 max-w-2xl text-2xl leading-10 text-slate-400">
              Founder • Enterprise Presales Strategist • AI Pursuit Operations
            </p>

            <div className="mt-16 space-y-6 text-xl text-slate-300">
              <p>
                cheriworld@hotmail.com
              </p>

              <p>
                +91 9490009945
              </p>

              <a
                href="https://www.linkedin.com/in/sairam-charan-kumar-8b1673133/"
                target="_blank"
                className="inline-block text-white transition-all hover:translate-x-1"
              >
                LinkedIn →
              </a>
            </div>
          </div>
        </div>
      </section>

      <ComingSoonModal />
    </main>
  )
}