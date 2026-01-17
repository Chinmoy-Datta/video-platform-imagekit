"use client"
import React from 'react'
import { User } from 'next-auth'
import { useSession } from 'next-auth/react'
import { signOut } from 'next-auth/react'

function Navbar() {
  const { data: session } = useSession()

  const user: User = session?.user as User

  return (
    <div className="w-full bg-slate-900 text-white">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
        {/* Left: logo/title */}
        <a
          href="#"
          className="text-lg font-semibold tracking-tight hover:text-sky-300 transition-colors"
        >
          Video With Ai
        </a>

        {/* Middle: welcome text (only when logged in) */}
        {session && (
          <div className="hidden sm:block text-sm text-slate-200">
            <span className="px-3 py-1 rounded-full bg-slate-800/70">
              Welcome {user?.email}
            </span>
          </div>
        )}

        {/* Right: sign out button */}
        <button
          onClick={() => signOut({callbackUrl: "/login"})}
          className="text-sm font-medium px-3 py-1.5 rounded-md border border-sky-400/70 
                     bg-sky-500 hover:bg-sky-400 text-slate-900 
                     shadow-sm transition-colors"
        >
          Sign Out
        </button>
      </nav>
    </div>
  )
}

export default Navbar
