"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { useEffect, useState } from "react"

const sections = [
  {
    id: "home",
    label: "Home",
  },
  {
    id: "workflow",
    label: "Workflow",
  },
  {
    id: "products",
    label: "Products",
  },
  {
    id: "vision",
    label: "Vision",
  },
  {
    id: "contact",
    label: "Contact",
  },
]

export default function Navbar() {
  const [active, setActive] =
    useState("home")

  const [scrolled, setScrolled] =
    useState(false)

  useEffect(() => {
    function handleScroll() {
      const y =
        window.scrollY

      setScrolled(y > 30)

      if (y < 700)
        setActive("home")
      else if (y < 1700)
        setActive("workflow")
      else if (y < 2600)
        setActive("products")
      else if (y < 3600)
        setActive("vision")
      else
        setActive("contact")
    }

    window.addEventListener(
      "scroll",
      handleScroll
    )

    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      )
  }, [])

  return (
    <motion.header
      initial={{
        y: -80,
        opacity: 0,
      }}
      animate={{
        y: 0,
        opacity: 1,
      }}
      transition={{
        duration: 0.7,
      }}
      className="fixed left-0 top-0 z-50 w-full"
    >
      <div
        className={`mx-auto mt-5 flex max-w-7xl items-center justify-between rounded-2xl border px-8 py-4 transition-all duration-500 ${
          scrolled
            ? "border-white/10 bg-black/40 shadow-2xl backdrop-blur-2xl"
            : "border-transparent bg-transparent"
        }`}
      >
        {/* LOGO */}
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-white">
            PursuitIQ
          </h1>

          <p className="mt-1 text-[10px] tracking-[0.35em] text-slate-500">
            AI PURSUIT OPERATING SYSTEM
          </p>
        </div>

        {/* NAV */}
        <nav className="hidden items-center gap-8 lg:flex">
          {sections.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`relative text-sm transition-all ${
                active === item.id
                  ? "text-white"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              {item.label}

              {active ===
                item.id && (
                <motion.div
                  layoutId="nav-indicator"
                  className="absolute -bottom-3 left-0 h-[2px] w-full rounded-full bg-[#C9A66B]"
                />
              )}
            </a>
          ))}
        </nav>

        {/* ACTIONS */}
        <div className="flex items-center gap-3">
          {/* WORKSPACE */}
          <Link
            href="/workspace"
            className="rounded-xl border border-[#C9A66B]/20 bg-[#C9A66B]/10 px-5 py-2 text-sm text-[#E7C58F] transition-all hover:bg-[#C9A66B]/20"
          >
            Workspace
          </Link>

          {/* LOGIN */}
          <Link
            href="/login"
            className="rounded-xl border border-white/10 bg-white/[0.03] px-5 py-2 text-sm text-white transition-all hover:border-white/20 hover:bg-white/[0.06]"
          >
            Login
          </Link>

          {/* SIGNUP */}
          <Link
            href="/signup"
            className="rounded-xl bg-[#C9A66B] px-5 py-2 text-sm font-medium text-black transition-all hover:scale-[1.03]"
          >
            Get Started
          </Link>
        </div>
      </div>
    </motion.header>
  )
}