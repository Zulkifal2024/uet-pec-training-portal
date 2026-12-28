"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, CheckCircle2 } from "lucide-react";

export default function WorkshopRegisterPage() {
  const params = useParams();
  const id = params?.id as string;

  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    regNumber: "",
    cnic: "",
    email: "",
    department: "Computer Science",
    phone: "",
    documentUrl: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: POST to /api/registrations with workshopId: id
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <main className="mx-auto max-w-2xl px-5 py-24 text-center">
        <CheckCircle2 size={64} className="mx-auto text-green-600" />
        <h1 className="mt-6 text-3xl font-bold text-[#102B4E]">
          Registration Submitted
        </h1>
        <p className="mt-4 text-slate-600">
          Your registration for workshop <b>{id}</b> is pending admin approval.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Link
            href="/workshop"
            className="rounded-lg bg-blue-700 px-6 py-3 font-bold text-white"
          >
            Back to Workshops
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-3xl px-5 py-16">
      <Link
        href={`/workshop/${id}`}
        className="inline-flex items-center gap-2 text-sm font-bold text-blue-700"
      >
        <ArrowLeft size={16} /> Back to Workshop
      </Link>

      <h1 className="mt-4 text-3xl font-bold text-[#102B4E]">
        Workshop Registration
      </h1>
      <p className="mt-2 text-slate-600">
        Fill in your details to register for this workshop.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-10 space-y-6 rounded-2xl border bg-white p-8 shadow-sm"
      >
        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label className="text-sm font-semibold">Full Name *</label>
            <input
              required
              name="name"
              value={form.name}
              onChange={handleChange}
              className="mt-1 w-full rounded-lg border px-4 py-2"
            />
          </div>
          <div>
            <label className="text-sm font-semibold">Registration Number *</label>
            <input
              required
              name="regNumber"
              value={form.regNumber}
              onChange={handleChange}
              className="mt-1 w-full rounded-lg border px-4 py-2"
            />
          </div>
          <div>
            <label className="text-sm font-semibold">CNIC *</label>
            <input
              required
              name="cnic"
              value={form.cnic}
              onChange={handleChange}
              className="mt-1 w-full rounded-lg border px-4 py-2"
            />
          </div>
          <div>
            <label className="text-sm font-semibold">Email *</label>
            <input
              required
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="mt-1 w-full rounded-lg border px-4 py-2"
            />
          </div>
          <div>
            <label className="text-sm font-semibold">Department *</label>
            <select
              name="department"
              value={form.department}
              onChange={handleChange}
              className="mt-1 w-full rounded-lg border px-4 py-2"
            >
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
            <label className="text-sm font-semibold">Phone Number *</label>
            <input
              required
              name="phone"
              value={form.phone}
              onChange={handleChange}
              className="mt-1 w-full rounded-lg border px-4 py-2"
            />
          </div>
          <div className="md:col-span-2">
            <label className="text-sm font-semibold">
              Document URL (CNIC / Receipt) — optional placeholder for upload
            </label>
            <input
              name="documentUrl"
              value={form.documentUrl}
              onChange={handleChange}
              placeholder="Will connect to Cloudinary upload"
              className="mt-1 w-full rounded-lg border px-4 py-2"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-blue-700 px-6 py-3 font-bold text-white hover:bg-blue-800"
        >
          Submit Registration
        </button>
      </form>
    </main>
  );
}