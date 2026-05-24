"use client"

import { useState } from "react"
import { supabase } from "@/lib/supabase"
import { useRouter } from "next/navigation"
export default function SignupForm() {
    const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] =
    useState("")
  const [loading, setLoading] =
    useState(false)
  const [message, setMessage] =
    useState("")
  const [error, setError] = useState("")

  async function handleSignup(
    e: React.FormEvent
  ) {
    e.preventDefault()

    setLoading(true)
    setError("")
    setMessage("")

    const { error } =
      await supabase.auth.signUp({
        email,
        password,
      })

    if (error) {
      setError(error.message)
      setLoading(false)
      return
    }

    setMessage(
  "Signup successful."
)

setLoading(false)

router.push("/workspace")
router.refresh()

    setLoading(false)
  }

  return (
    <form
      onSubmit={handleSignup}
      className="space-y-5"
    >
      <div>
        <label className="text-sm text-gray-400">
          Email
        </label>

        <input
          type="email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
          className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 p-3 text-white outline-none"
          required
        />
      </div>

      <div>
        <label className="text-sm text-gray-400">
          Password
        </label>

        <input
          type="password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
          className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 p-3 text-white outline-none"
          required
        />
      </div>

      {error && (
        <p className="text-sm text-red-400">
          {error}
        </p>
      )}

      {message && (
        <p className="text-sm text-green-400">
          {message}
        </p>
      )}

      <button
        disabled={loading}
        className="w-full rounded-xl bg-cyan-400 py-3 font-semibold text-black transition-all hover:bg-cyan-300"
      >
        {loading
          ? "Creating account..."
          : "Create Account"}
      </button>
    </form>
  )
}