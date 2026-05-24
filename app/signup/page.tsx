import Link from "next/link"

import SignupForm from "@/components/auth/SignupForm"

export default function SignupPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#020817] px-6">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-xl">
        <h1 className="text-3xl font-bold text-white">
          Create Account
        </h1>

        <p className="mt-2 text-gray-400">
          Start using PursuitIQ
        </p>

        <div className="mt-8">
          <SignupForm />
        </div>

        <div className="mt-6 text-center text-sm text-gray-400">
          <span>
            Already have an account?
          </span>

          <Link
            href="/login"
            className="ml-2 inline-block text-cyan-300 transition-colors hover:text-cyan-200"
          >
            Login
          </Link>
        </div>
      </div>
    </main>
  )
}