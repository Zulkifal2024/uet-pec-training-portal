"use client";

import { useState } from "react";
import Link from "next/link";
import { CalendarDays, MapPin, ArrowRight } from "lucide-react";

const workshops = [
  {
    id: "w1",
    title: "Skills Development Training",
    category: "Technical Training",
    department: "Industrial Engineering",
    date: "2027-01-12T10:00:00.000Z",
    venue: "Main Auditorium, UET Taxila",
    image: "/images/workshop-skills.jpg",
    description: "Develop practical and professional engineering skills.",
  },
  {
    id: "w2",
    title: "AutoCAD Training Session",
    category: "Development Training",
    department: "Civil Engineering",
    date: "2027-01-15T11:00:00.000Z",
    venue: "CAD Lab, Civil Block",
    image: "/images/workshop-autocad.jpg",
    description: "Learn modern computer-aided design techniques.",
  },
  {
    id: "w3",
    title: "Outcome Based Education Conference",
    category: "CPD Conference",
    department: "Computer Science",
    date: "2027-01-22T09:30:00.000Z",
    venue: "Seminar Hall, CS Department",
    image: "/images/workshop-obe.jpg",
    description: "Explore modern teaching and learning methodologies.",
  },
  {
    id: "w4",
    title: "PLC & Automation Workshop",
    category: "Technical Training",
    department: "Electrical Engineering",
    date: "2026-11-18T09:00:00.000Z",
    venue: "Electrical Lab 2, UET Taxila",
    image: "/images/workshop-skills.jpg",
    description: "Hands-on industrial automation and PLC programming.",
  },
];

export default function WorkshopsPage() {
  const [tab, setTab] = useState<"upcoming" | "past">("upcoming");
  const now = new Date();

  const upcoming = workshops
    .filter((w) => new Date(w.date) >= now)
    .sort((a, b) => +new Date(a.date) - +new Date(b.date));

  const past = workshops
    .filter((w) => new Date(w.date) < now)
    .sort((a, b) => +new Date(b.date) - +new Date(a.date));

  const list = tab === "upcoming" ? upcoming : past;

  return (
    <main className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-bold uppercase tracking-widest text-blue-700">
            Workshops & Events
          </p>
          <h1 className="mt-2 text-4xl font-bold text-[#102B4E]">All Workshops</h1>
        </div>

        <Link
          href="/workshop/request"
          className="rounded-lg bg-yellow-500 px-5 py-3 font-bold text-slate-900 hover:bg-yellow-400"
        >
          + Register a Workshop
        </Link>
      </div>

      <div className="mb-8 flex gap-2 border-b">
        {(["upcoming", "past"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-6 py-3 text-sm font-bold capitalize transition ${
              tab === t
                ? "border-b-4 border-blue-700 text-blue-700"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            {t} Workshops ({t === "upcoming" ? upcoming.length : past.length})
          </button>
        ))}
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {list.map((w) => (
          <Link
            key={w.id}
            href={`/workshop/${w.id}`}
            className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-md transition hover:-translate-y-2 hover:shadow-xl"
          >
            <div className="h-56 overflow-hidden">
              <img
                src={w.image}
                alt={w.title}
                className="h-full w-full object-cover transition group-hover:scale-110"
              />
            </div>
            <div className="p-6">
              <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
                {w.category}
              </span>
              <h3 className="mt-4 text-xl font-bold text-[#102B4E]">{w.title}</h3>
              <p className="mt-2 text-xs text-slate-500">{w.department}</p>
              <p className="mt-2 flex items-center gap-1 text-xs text-slate-500">
                <MapPin size={13} /> {w.venue}
              </p>
              <p className="mt-2 flex items-center gap-1 text-xs text-slate-500">
                <CalendarDays size={13} /> {new Date(w.date).toLocaleDateString("en-PK")}
              </p>
              <span className="mt-5 inline-flex items-center gap-2 font-bold text-blue-700 group-hover:text-yellow-600">
                View Details <ArrowRight size={16} />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}