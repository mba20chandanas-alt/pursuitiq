"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"

import {
  Bell,
  FileText,
  Home,
  LayoutDashboard,
  LogOut,
  ShieldCheck,
  Sparkles,
  Wallet,
} from "lucide-react"

import { supabase } from "@/lib/supabase"

const modules = [
  {
    icon: LayoutDashboard,
    name: "Dashboard",
  },
  {
    icon: FileText,
    name: "RFP Intake",
  },
  {
    icon: Sparkles,
    name: "Bid Strategy",
  },
  {
    icon: Wallet,
    name: "Commercials",
  },
  {
    icon: ShieldCheck,
    name: "Governance",
  },
]

export default function WorkspacePage() {
  const router = useRouter()

  async function handleLogout() {
    await supabase.auth.signOut()

    router.push("/")
  }

  return (
    <main className="flex h-screen overflow-hidden bg-[#050816] text-white">
      {/* SIDEBAR */}
      <aside className="flex w-[280px] flex-col border-r border-white/10 bg-black/20 backdrop-blur-2xl">
        {/* LOGO */}
        <div className="border-b border-white/10 px-8 py-8">
          <h1 className="text-3xl font-semibold">
            PursuitIQ
          </h1>

          <p className="mt-2 text-xs tracking-[0.3em] text-slate-500">
            AI PURSUIT OS
          </p>
        </div>

        {/* NAV */}
        <div className="flex-1 space-y-2 p-5">
          {modules.map((item) => {
            const Icon = item.icon

            return (
              <button
                key={item.name}
                onClick={() =>
                  alert(
                    `${item.name} module coming soon`
                  )
                }
                className="group flex w-full items-center gap-4 rounded-2xl border border-transparent px-5 py-4 text-left transition-all hover:border-[#C9A66B]/30 hover:bg-white/[0.03]"
              >
                <Icon className="h-5 w-5 text-slate-400 transition-all group-hover:text-[#C9A66B]" />

                <span className="text-slate-300">
                  {item.name}
                </span>
              </button>
            )
          })}
        </div>

        {/* USER */}
        <div className="border-t border-white/10 p-5">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <p className="text-sm text-slate-500">
              Logged in as
            </p>

            <p className="mt-2 text-white">
              Enterprise User
            </p>
          </div>
        </div>
      </aside>

      {/* MAIN */}
      <section className="flex flex-1 flex-col overflow-hidden">
        {/* TOPBAR */}
        <header className="flex items-center justify-between border-b border-white/10 px-10 py-6">
          <div>
            <p className="text-sm tracking-[0.3em] text-slate-500">
              WORKSPACE
            </p>

            <h2 className="mt-2 text-3xl font-semibold">
              Enterprise Pursuit Workspace
            </h2>
          </div>

          {/* ACTIONS */}
          <div className="flex items-center gap-3">
            {/* HOME */}
            <Link
              href="/"
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-all hover:border-[#C9A66B]/30 hover:bg-white/[0.05]"
            >
              <Home className="h-5 w-5 text-slate-300" />
            </Link>

            {/* NOTIFICATIONS */}
            <button className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-all hover:border-[#C9A66B]/30 hover:bg-white/[0.05]">
              <Bell className="h-5 w-5 text-slate-300" />
            </button>

            {/* LOGOUT */}
            <button
              onClick={handleLogout}
              className="rounded-2xl border border-red-500/20 bg-red-500/10 p-4 transition-all hover:bg-red-500/20"
            >
              <LogOut className="h-5 w-5 text-red-300" />
            </button>
          </div>
        </header>

        {/* CONTENT */}
        <div className="grid flex-1 gap-8 overflow-auto p-10 lg:grid-cols-[1fr_360px]">
          {/* LEFT */}
          <div className="space-y-8">
            {/* HERO CARD */}
            <div className="overflow-hidden rounded-[36px] border border-white/10 bg-white/[0.03] p-10 backdrop-blur-2xl">
              <p className="text-sm uppercase tracking-[0.3em] text-[#C9A66B]">
                Active Workflow
              </p>

              <h3 className="mt-6 max-w-3xl text-5xl font-semibold leading-[1.1] tracking-[-0.04em]">
                Governed AI orchestration across enterprise bid execution.
              </h3>

              <div className="mt-10 flex flex-wrap gap-5">
                <button className="rounded-2xl bg-[#C9A66B] px-8 py-4 font-medium text-black transition-all hover:scale-[1.02]">
                  Upload RFP
                </button>

                <button className="rounded-2xl border border-white/10 bg-white/[0.03] px-8 py-4 transition-all hover:border-white/20 hover:bg-white/[0.05]">
                  Start Workflow
                </button>
              </div>
            </div>

            {/* FLOW */}
            <div className="grid gap-6 lg:grid-cols-2">
              {[
                "Requirement Intelligence",
                "Bid Strategy",
                "Solutioning",
                "Commercial Structuring",
              ].map((item) => (
                <button
                  key={item}
                  onClick={() =>
                    alert(
                      `${item} coming soon`
                    )
                  }
                  className="group rounded-[32px] border border-white/10 bg-white/[0.03] p-8 text-left transition-all hover:-translate-y-1 hover:border-[#C9A66B]/30 hover:bg-white/[0.05]"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm uppercase tracking-[0.3em] text-slate-500">
                      AI MODULE
                    </p>

                    <div className="h-3 w-3 rounded-full bg-[#C9A66B]" />
                  </div>

                  <h3 className="mt-10 text-3xl font-semibold leading-tight">
                    {item}
                  </h3>

                  <p className="mt-6 leading-8 text-slate-400">
                    Enterprise orchestration module.
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT */}
          <div className="space-y-6">
            {/* INSIGHTS */}
            <div className="rounded-[32px] border border-white/10 bg-white/[0.03] p-8">
              <p className="text-sm uppercase tracking-[0.3em] text-[#C9A66B]">
                AI Insights
              </p>

              <div className="mt-8 space-y-5">
                {[
                  "RFP uploaded successfully",
                  "AI workflow initialized",
                  "Governance pending",
                  "Proposal engine ready",
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-white/10 bg-black/20 p-5 text-slate-300"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* STATUS */}
            <div className="rounded-[32px] border border-white/10 bg-white/[0.03] p-8">
              <p className="text-sm uppercase tracking-[0.3em] text-[#C9A66B]">
                System Status
              </p>

              <div className="mt-8 space-y-5">
                {[
                  "AI Agents Active",
                  "Governance Online",
                  "Proposal Engine Ready",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/20 px-5 py-4"
                  >
                    <span className="text-slate-300">
                      {item}
                    </span>

                    <div className="h-3 w-3 rounded-full bg-emerald-400" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}