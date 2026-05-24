"use client"

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react"

import { supabase } from "@/lib/supabase"

interface AuthContextType {
  user: any
  loading: boolean
}

const AuthContext =
  createContext<AuthContextType>({
    user: null,
    loading: true,
  })

export function AuthProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const [user, setUser] =
    useState<any>(null)

  const [loading, setLoading] =
    useState(true)

  useEffect(() => {
    async function getSession() {
      const {
        data: { session },
      } =
        await supabase.auth.getSession()

      setUser(session?.user ?? null)

      setLoading(false)
    }

    getSession()

    const {
      data: authListener,
    } =
      supabase.auth.onAuthStateChange(
        (_, session) => {
          setUser(
            session?.user ?? null
          )

          setLoading(false)
        }
      )

    return () => {
      authListener.subscription.unsubscribe()
    }
  }, [])

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuthContext() {
  return useContext(AuthContext)
}