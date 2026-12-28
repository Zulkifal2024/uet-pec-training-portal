"use client";

import { useState } from "react";
import Link from "next/link";
import { GraduationCap } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: signIn("credentials", { email, password, callbackUrl: "/dashboard" })
    alert("Login wiring comes in the Auth batch.");
  };

  return (
    <main className="flex min-h-[75vh] items-center justify-center px-5 py-16">
      <div className="w-full max-w-md rounded-2xl border bg-white p-8 shadow-lg">
        <div className="text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#102B4E] text-white">
            <GraduationCap size={28} />
          </div>
          <h1 className="mt-4 text-2xl font-bold text-[#102B4E]">Welcome Back</h1>
          <p className="mt-1 text-sm text-slate-500">Login to your PEC Training Portal account</p>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <div>
            <label className="text-sm font-semibold">Email</label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-lg border px-4 py-3"
            />
          </div>
          <div>
            <label className="text-sm font-semibold">Password</label>
            <input
              required
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-lg border px-4 py-3"
            />
          </div>
          <button type="submit" className="w-full rounded-lg bg-blue-700 px-5 py-3 font-bold text-white hover:bg-blue-800">
            Login
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
          Don&apos;t have an account?{" "}
          <Link href="/register" className="font-bold text-blue-700 hover:text-yellow-600">
            Sign Up
          </Link>
        </p>
      </div>
    </main>
  );
}