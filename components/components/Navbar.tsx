"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, GraduationCap } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/workshop", label: "Workshops" },
  { href: "/archive", label: "Previous Workshops" },
  { href: "/calendar", label: "Calendar" },
  { href: "/departments", label: "Departments" },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#102B4E] text-white shadow-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#102B4E]">
            <GraduationCap size={29} />
          </div>
          <div>
            <h1 className="text-lg font-bold leading-tight">PEC TRAINING</h1>
            <p className="text-xs text-blue-200">UET Taxila Portal</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium lg:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-yellow-400">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/login"
            className="rounded-lg border border-white px-4 py-2 text-sm hover:bg-white hover:text-[#102B4E]"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="rounded-lg bg-yellow-500 px-4 py-2 text-sm font-bold text-slate-900 hover:bg-yellow-400"
          >
            Sign Up
          </Link>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden"
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={27} /> : <Menu size={27} />}
        </button>
      </div>

      {menuOpen && (
        <div className="space-y-3 border-t border-blue-800 px-6 py-5 lg:hidden">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="block"
            >
              {l.label}
            </Link>
          ))}
          <Link href="/login" className="block text-yellow-400">Login</Link>
          <Link href="/register" className="block text-yellow-400">Sign Up</Link>
        </div>
      )}
    </header>
  );
}