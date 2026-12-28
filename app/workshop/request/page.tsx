"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";

export default function RequestWorkshopPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    title: "",
    type: "WORKSHOP",
    department: "Computer Science",
    date: "",
    venue: "",
    fee: "",
    seats: "",
    organizerName: "",
    organizerEmail: "",
    description: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: POST to /api/workshops/request
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <main className="mx-auto max-w-2xl px-5 py-24 text-center">
        <CheckCircle2 size={64} className="mx-auto text-green-600" />
        <h1 className="mt-6 text-3xl font-bold text-[#102B4E]">
          Workshop Request Submitted
        </h1>
        <p className="mt-4 text-slate-600">
          Your workshop <b>{form.title}</b> has been submitted for approval. The PEC
          University Representative will review and approve it. Once approved, you
          can manage registrations, attendance, and certificates.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Link
            href="/workshop"
            className="rounded-lg bg-blue-700 px-6 py-3 font-bold text-white"
          >
            View Workshops
          </Link>
          <Link
            href="/"
            className="rounded-lg border px-6 py-3 font-bold text-slate-700"
          >
            Go Home
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-3xl px-5 py-16">
      <Link
        href="/workshop"
        className="inline-flex items-center gap-2 text-sm font-bold text-blue-700"
      >
        <ArrowLeft size={16} /> Back to Workshops
      </Link>

      <h1 className="mt-4 text-3xl font-bold text-[#102B4E]">
        Register a Workshop / Conference
      </h1>
      <p className="mt-2 text-slate-600">
        Submit your workshop details first. After PEC Coordinator approval, you'll
        be able to manage participants, QR attendance, and certificates.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-10 space-y-6 rounded-2xl border bg-white p-8 shadow-sm"
      >
        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label className="text-sm font-semibold">Workshop Title *</label>
            <input
              required
              name="title"
              value={form.title}
              onChange={handleChange}
              className="mt-1 w-full rounded-lg border px-4 py-2"
            />
          </div>
          <div>
            <label className="text-sm font-semibold">Type *</label>
            <select
              name="type"
              value={form.type}
              onChange={handleChange}
              className="mt-1 w-full rounded-lg border px-4 py-2"
            >
              <option value="WORKSHOP">Workshop</option>
              <option value="CONFERENCE">Conference</option>
              <option value="TRAINING">Training</option>
              <option value="SEMINAR">Seminar</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-semibold">Department *</label>
            <input
              required
              name="department"
              value={form.department}
              onChange={handleChange}
              className="mt-1 w-full rounded-lg border px-4 py-2"
            />
          </div>
          <div>
            <label className="text-sm font-semibold">Date & Time *</label>
            <input
              required
              type="datetime-local"
              name="date"
              value={form.date}
              onChange={handleChange}
              className="mt-1 w-full rounded-lg border px-4 py-2"
            />
          </div>
          <div>
            <label className="text-sm font-semibold">Venue *</label>
            <input
              required
              name="venue"
              value={form.venue}
              onChange={handleChange}
              className="mt-1 w-full rounded-lg border px-4 py-2"
            />
          </div>
          <div>
            <label className="text-sm font-semibold">Fee (Rs.)</label>
            <input
              type="number"
              name="fee"
              value={form.fee}
              onChange={handleChange}
              className="mt-1 w-full rounded-lg border px-4 py-2"
            />
          </div>
          <div>
            <label className="text-sm font-semibold">Seats *</label>
            <input
              required
              type="number"
              name="seats"
              value={form.seats}
              onChange={handleChange}
              className="mt-1 w-full rounded-lg border px-4 py-2"
            />
          </div>
          <div>
            <label className="text-sm font-semibold">Organizer Name *</label>
            <input
              required
              name="organizerName"
              value={form.organizerName}
              onChange={handleChange}
              className="mt-1 w-full rounded-lg border px-4 py-2"
            />
          </div>
          <div className="md:col-span-2">
            <label className="text-sm font-semibold">Organizer Email *</label>
            <input
              required
              type="email"
              name="organizerEmail"
              value={form.organizerEmail}
              onChange={handleChange}
              className="mt-1 w-full rounded-lg border px-4 py-2"
            />
          </div>
          <div className="md:col-span-2">
            <label className="text-sm font-semibold">Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={4}
              className="mt-1 w-full rounded-lg border px-4 py-2"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-blue-700 px-6 py-3 font-bold text-white hover:bg-blue-800"
        >
          Submit Workshop Registration
        </button>
      </form>
    </main>
  );
}