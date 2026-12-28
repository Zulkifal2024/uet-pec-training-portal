"use client";

import { useState } from "react";
import Link from "next/link";
import { GraduationCap } from "lucide-react";

export default function RegisterPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    department: "Computer Science",
    phone: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: POST /api/register
    alert("Signup wiring comes in the Auth batch.");
  };

  return (
    <main className="flex min-h-[80vh] items-center justify-center px-5 py-16">
      <div className="w-full max-w-lg rounded-2xl border bg-white p-8 shadow-lg">
        <div className="text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#102B4E] text-white">
            <GraduationCap size={28} />
          </div>
          <h1 className="mt-4 text-2xl font-bold text-[#102B4E]">Create Account</h1>
          <p className="mt-1 text-sm text-slate-500">Join the UET Taxila PEC Training Portal</p>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <div>
            <label className="text-sm font-semibold">Full Name</label>
            <input required name="name" value={form.name} onChange={handleChange} className="mt-1 w-full rounded-lg border px-4 py-3" />
          </div>
          <div>
            <label className="text-sm font-semibold">Email</label>
            <input required type="email" name="email" value={form.email} onChange={handleChange} className="mt-1 w-full rounded-lg border px-4 py-3" />
          </div>
          <div>
            <label className="text-sm font-semibold">Password</label>
            <input required type="password" name="password" value={form.password} onChange={handleChange} className="mt-1 w-full rounded-lg border px-4 py-3" />
          </div>
          <div>
            <label className="text-sm font-semibold">Department</label>
            <select name="department" value={form.department} onChange={handleChange} className="mt-1 w-full rounded-lg border px-4 py-3">
              <option>Industrial Engineering</option>
              <option>Civil Engineering</option>
              <option>Computer Science</option>
              <option>Telecommunication</option>
              <option>Mechanical Engineering</option>
              <option>Electrical Engineering</option>
              <option>Chemical Engineering</option>
              <option>Mechatronics Engineering</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-semibold">Phone</label>
            <input name="phone" value={form.phone} onChange={handleChange} className="mt-1 w-full rounded-lg border px-4 py-3" />
          </div>
          <button type="submit" className="w-full rounded-lg bg-blue-700 px-5 py-3 font-bold text-white hover:bg-blue-800">
            Sign Up
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
          Already have an account?{" "}
          <Link href="/login" className="font-bold text-blue-700 hover:text-yellow-600">
            Login
          </Link>
        </p>
      </div>
    </main>
  );
}