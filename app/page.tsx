
"use client";

import { useState } from "react";
import {
  Menu,
  X,
  Search,
  ArrowRight,
  CalendarDays,
  MapPin,
  Clock,
  GraduationCap,
  Building2,
  Users,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const programs = [
  {
    title: "Skills Development Training",
    category: "Technical Training",
    image:
      "https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=800",
    description: "Develop practical and professional engineering skills.",
  },
  {
    title: "AutoCAD Training Session",
    category: "Development Training",
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800",
    description: "Learn modern computer-aided design techniques.",
  },
  {
    title: "Outcome Based Education",
    category: "CPD Conference",
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800",
    description: "Explore modern teaching and learning methodologies.",
  },
];

const departments = [
  {
    name: "Industrial Engineering",
    image:
      "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?w=500",
  },
  {
    name: "Civil Engineering",
    image:
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=500",
  },
  {
    name: "Computer Science",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=500",
  },
  {
    name: "Telecommunication",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=500",
  },
  {
    name: "Mechanical Engineering",
    image:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=500",
  },
  {
    name: "Electrical Engineering",
    image:
      "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=500",
  },
  {
    name: "Chemical Engineering",
    image:
      "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=500",
  },
  {
    name: "Mechatronics Engineering",
    image:
      "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=500",
  },
];

const events = [
  {
    day: 22,
    title: "Technical Skills Development",
    department: "Industrial Engineering",
    time: "10:00 AM",
  },
  {
    day: 24,
    title: "AutoCAD Training Session",
    department: "Civil Engineering",
    time: "11:00 AM",
  },
  {
    day: 28,
    title: "Professional Development Seminar",
    department: "Computer Science",
    time: "09:30 AM",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [month, setMonth] = useState(new Date(2026, 11, 1));
  const [selectedDay, setSelectedDay] = useState<number | null>(null);

  const year = month.getFullYear();
  const monthIndex = month.getMonth();

  const daysInMonth = new Date(
    year,
    monthIndex + 1,
    0
  ).getDate();

  const firstDay = new Date(
    year,
    monthIndex,
    1
  ).getDay();

  const monthName = month.toLocaleString("en-US", {
    month: "long",
    year: "numeric",
  });

  const filteredPrograms = programs.filter((program) =>
    program.title.toLowerCase().includes(search.toLowerCase())
  );

  const selectedEvents = events.filter(
    (event) => event.day === selectedDay
  );

  return (
    <main className="min-h-screen bg-white text-slate-800">

      {/* NAVIGATION */}

      <header className="sticky top-0 z-50 bg-[#102B4E] text-white shadow-lg">

        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">

          <a href="#home" className="flex items-center gap-3">

            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#102B4E]">
              <GraduationCap size={29} />
            </div>

            <div>
              <h1 className="text-lg font-bold leading-tight">
                PEC TRAINING
              </h1>
              <p className="text-xs text-blue-200">
                Professional Development Portal
              </p>
            </div>

          </a>

          <nav className="hidden items-center gap-7 text-sm font-medium lg:flex">
            <a href="#home" className="hover:text-yellow-400">Home</a>
            <a href="#departments" className="hover:text-yellow-400">Departments</a>
            <a href="#workshops" className="hover:text-yellow-400">Workshops</a>
            <a href="#events" className="hover:text-yellow-400">Events</a>
            <a href="#about" className="hover:text-yellow-400">About Us</a>
          </nav>

          <div className="hidden items-center gap-3 md:flex">

            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="rounded-lg p-2 hover:bg-blue-900"
              aria-label="Search"
            >
              <Search size={20} />
            </button>

            <a
              href="/login"
              className="rounded-lg border border-white px-4 py-2 text-sm hover:bg-white hover:text-[#102B4E]"
            >
              Login
            </a>

            <a
              href="/register"
              className="rounded-lg bg-yellow-500 px-4 py-2 text-sm font-bold text-slate-900 hover:bg-yellow-400"
            >
              Sign Up
            </a>

          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={27} /> : <Menu size={27} />}
          </button>

        </div>

        {searchOpen && (
          <div className="border-t border-blue-800 px-5 py-3">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search training programs..."
              className="mx-auto block w-full max-w-2xl rounded-lg px-4 py-3 text-slate-900 outline-none"
            />
          </div>
        )}

        {menuOpen && (
          <div className="space-y-4 border-t border-blue-800 px-6 py-5 lg:hidden">
            <a href="#home" onClick={() => setMenuOpen(false)} className="block">Home</a>
            <a href="#departments" onClick={() => setMenuOpen(false)} className="block">Departments</a>
            <a href="#workshops" onClick={() => setMenuOpen(false)} className="block">Workshops</a>
            <a href="#events" onClick={() => setMenuOpen(false)} className="block">Events</a>
            <a href="#about" onClick={() => setMenuOpen(false)} className="block">About Us</a>
            <a href="/login" className="block text-yellow-400">Login</a>
            <a href="/register" className="block text-yellow-400">Sign Up</a>
          </div>
        )}

      </header>


      {/* HERO SECTION */}

      <section
        id="home"
        className="relative flex min-h-[570px] items-center bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1562774053-701939374585?w=1800')",
        }}
      >

        <div className="absolute inset-0 bg-[#081D35]/70" />

        <div className="relative mx-auto w-full max-w-7xl px-6 py-24 lg:px-8">

          <div className="max-w-3xl">

            <span className="inline-block rounded-full border border-yellow-400 bg-yellow-400/10 px-5 py-2 text-sm font-semibold text-yellow-300">
              LEARN • DEVELOP • GROW
            </span>

            <h2 className="mt-7 text-4xl font-extrabold leading-tight text-white md:text-6xl">
              ADVANCE YOUR
              <span className="block text-yellow-400">
                PROFESSIONAL SKILLS
              </span>
            </h2>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-blue-100">
              Discover Professional Training, Workshops &
              Development Opportunities. Build your expertise
              and prepare for the future of engineering.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">

              <a
                href="#workshops"
                className="flex items-center gap-2 rounded-lg bg-yellow-500 px-7 py-4 font-bold text-slate-900 transition hover:bg-yellow-400"
              >
                Explore Workshops
                <ArrowRight size={19} />
              </a>

              <a
                href="/login"
                className="rounded-lg border-2 border-white px-7 py-4 font-semibold text-white transition hover:bg-white hover:text-[#102B4E]"
              >
                Login / Register
              </a>

            </div>

          </div>

        </div>

      </section>


      {/* STATISTICS */}

      <section className="relative z-10 mx-auto -mt-10 grid max-w-6xl grid-cols-2 gap-4 px-5 md:grid-cols-4">

        {[
          { icon: Building2, number: "08", label: "Departments" },
          { icon: GraduationCap, number: "20+", label: "Training Topics" },
          { icon: Users, number: "Expert", label: "Resource Persons" },
          { icon: CalendarDays, number: "CPD", label: "Events & Conferences" },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl bg-white p-5 text-center shadow-lg"
          >
            <item.icon className="mx-auto text-blue-700" size={27} />
            <h3 className="mt-3 text-2xl font-bold text-[#102B4E]">
              {item.number}
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              {item.label}
            </p>
          </div>
        ))}

      </section>


      {/* TRAINING PROGRAMS */}

      <section id="workshops" className="px-5 py-24 lg:px-8">

        <div className="mx-auto max-w-7xl">

          <div className="mb-12 text-center">

            <p className="font-bold uppercase tracking-widest text-blue-700">
              Learning Opportunities
            </p>

            <h2 className="mt-3 text-3xl font-bold text-[#102B4E] md:text-4xl">
              Available Training Programs
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-slate-500">
              Explore technical training, professional development
              and specialized workshops designed to improve your skills.
            </p>

          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

            {filteredPrograms.map((program) => (

              <article
                key={program.title}
                className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >

                <div className="h-56 overflow-hidden">
                  <img
                    src={program.image}
                    alt={program.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />
                </div>

                <div className="p-6">

                  <span className="rounded-full bg-blue-50 px-4 py-2 text-xs font-bold text-blue-700">
                    {program.category}
                  </span>

                  <h3 className="mt-5 text-xl font-bold text-[#102B4E]">
                    {program.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-500">
                    {program.description}
                  </p>

                  <a
                    href="/workshops"
                    className="mt-6 inline-flex items-center gap-2 font-bold text-blue-700 hover:text-yellow-600"
                  >
                    View Details
                    <ArrowRight size={18} />
                  </a>

                </div>

              </article>

            ))}

            {filteredPrograms.length === 0 && (
              <p className="col-span-full text-center text-slate-500">
                No training programs found.
              </p>
            )}

          </div>

        </div>

      </section>


      {/* CPD CONFERENCE BANNER */}

      <section className="px-5 pb-20 lg:px-8">

        <div
          className="relative mx-auto flex min-h-[330px] max-w-7xl items-center overflow-hidden rounded-3xl bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1800')",
          }}
        >

          <div className="absolute inset-0 bg-[#102B4E]/80" />

          <div className="relative max-w-3xl px-8 py-16 md:px-16">

            <p className="font-bold uppercase tracking-widest text-yellow-400">
              Professional Development
            </p>

            <h2 className="mt-4 text-3xl font-bold text-white md:text-4xl">
              CPD Conferences & Professional Development Events
            </h2>

            <p className="mt-5 leading-7 text-blue-100">
              Connect with professionals, exchange technical
              knowledge and participate in learning opportunities
              that support your professional growth.
            </p>

            <a
              href="#events"
              className="mt-7 inline-flex items-center gap-2 rounded-lg bg-yellow-500 px-6 py-3 font-bold text-slate-900 hover:bg-yellow-400"
            >
              Explore Events
              <ArrowRight size={18} />
            </a>

          </div>

        </div>

      </section>


      {/* DEPARTMENTS */}

      <section id="departments" className="bg-slate-50 px-5 py-24 lg:px-8">

        <div className="mx-auto max-w-7xl">

          <div className="mb-14 text-center">

            <p className="font-bold uppercase tracking-widest text-blue-700">
              Academic Disciplines
            </p>

            <h2 className="mt-3 text-3xl font-bold text-[#102B4E] md:text-4xl">
              Explore Our Departments
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-slate-500">
              Discover department-specific training sessions,
              technical workshops and professional development programs.
            </p>

          </div>

          <div className="grid grid-cols-2 gap-x-5 gap-y-12 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">

            {departments.map((department) => (

              <div
                key={department.name}
                className="group flex flex-col items-center text-center"
              >

                <div className="h-36 w-36 overflow-hidden rounded-full border-4 border-white shadow-lg transition duration-300 group-hover:scale-105 group-hover:border-yellow-400 md:h-44 md:w-44">

                  <img
                    src={department.image}
                    alt={department.name}
                    className="h-full w-full object-cover"
                  />

                </div>

                <h3 className="mt-5 min-h-12 font-bold text-[#102B4E]">
                  {department.name}
                </h3>

                <a
                  href={`/departments/${encodeURIComponent(department.name.toLowerCase().replaceAll(" ", "-"))}`}
                  className="mt-2 rounded-full bg-blue-700 px-5 py-3 text-xs font-bold text-white transition hover:bg-yellow-500 hover:text-slate-900 md:text-sm"
                >
                  Explore Department
                </a>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* CALENDAR */}

      <section id="events" className="px-5 py-24 lg:px-8">

        <div className="mx-auto max-w-7xl">

          <div className="mb-12 text-center">

            <p className="font-bold uppercase tracking-widest text-blue-700">
              Important Dates
            </p>

            <h2 className="mt-3 text-3xl font-bold text-[#102B4E] md:text-4xl">
              Events & Training Calendar
            </h2>

          </div>

          <div className="grid gap-8 lg:grid-cols-5">

            <div className="rounded-2xl border bg-white p-6 shadow-sm lg:col-span-3">

              <div className="mb-7 flex items-center justify-between">

                <button
                  onClick={() => {
                    setMonth(new Date(year, monthIndex - 1, 1));
                    setSelectedDay(null);
                  }}
                  className="rounded-lg bg-slate-100 p-3 hover:bg-blue-100"
                  aria-label="Previous month"
                >
                  <ChevronLeft size={20} />
                </button>

                <h3 className="text-xl font-bold text-[#102B4E]">
                  {monthName}
                </h3>

                <button
                  onClick={() => {
                    setMonth(new Date(year, monthIndex + 1, 1));
                    setSelectedDay(null);
                  }}
                  className="rounded-lg bg-slate-100 p-3 hover:bg-blue-100"
                  aria-label="Next month"
                >
                  <ChevronRight size={20} />
                </button>

              </div>

              <div className="grid grid-cols-7 gap-2 text-center">

                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
                  (day) => (
                    <div
                      key={day}
                      className="py-3 text-xs font-bold text-slate-500 md:text-sm"
                    >
                      {day}
                    </div>
                  )
                )}

                {Array.from({ length: firstDay }).map((_, index) => (
                  <div key={`blank-${index}`} />
                ))}

                {Array.from({ length: daysInMonth }).map((_, index) => {

                  const day = index + 1;
                  const hasEvent =
                    monthIndex === 11 &&
                    year === 2026 &&
                    events.some((event) => event.day === day);

                  return (
                    <button
                      key={day}
                      onClick={() => setSelectedDay(day)}
                      className={`relative rounded-lg py-3 text-sm transition
                        ${
                          selectedDay === day
                            ? "bg-blue-700 text-white"
                            : "hover:bg-blue-50"
                        }`}
                    >
                      {day}

                      {hasEvent && (
                        <span className="absolute bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-yellow-500" />
                      )}

                    </button>
                  );
                })}

              </div>

              <div className="mt-6 flex flex-wrap gap-5 border-t pt-5 text-xs text-slate-500">
                <span className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-yellow-500" />
                  Scheduled workshop
                </span>
                <span>Select a date to see activities</span>
              </div>

            </div>


            {/* EVENT DETAILS */}

            <div className="rounded-2xl bg-[#102B4E] p-7 text-white lg:col-span-2">

              <h3 className="text-xl font-bold">
                {selectedDay
                  ? `Events on ${monthName.split(" ")[0]} ${selectedDay}`
                  : "Upcoming Activities"}
              </h3>

              <div className="mt-6 space-y-5">

                {(selectedDay ? selectedEvents : events).length > 0 ? (
                  (selectedDay ? selectedEvents : events).map((event) => (

                    <div
                      key={event.title}
                      className="rounded-xl border border-blue-700 bg-blue-900/40 p-4"
                    >

                      <h4 className="font-bold">
                        {event.title}
                      </h4>

                      <p className="mt-2 text-sm text-blue-200">
                        {event.department}
                      </p>

                      <p className="mt-3 flex items-center gap-2 text-sm text-blue-100">
                        <CalendarDays size={15} />
                        {monthName.split(" ")[0]} {event.day}, {year}
                      </p>

                      <p className="mt-2 flex items-center gap-2 text-sm text-blue-100">
                        <Clock size={15} />
                        {event.time}
                      </p>

                    </div>

                  ))
                ) : (
                  <p className="text-sm leading-7 text-blue-200">
                    No scheduled events for this date. Select
                    another highlighted date to view activities.
                  </p>
                )}

              </div>

              <button
                onClick={() => setSelectedDay(null)}
                className="mt-6 text-sm font-bold text-yellow-400 hover:text-yellow-300"
              >
                View all activities →
              </button>

            </div>

          </div>

        </div>

      </section>


      {/* ABOUT CPD */}

      <section id="about" className="bg-slate-50 px-5 py-20 lg:px-8">

        <div className="mx-auto max-w-5xl text-center">

          <GraduationCap
            size={45}
            className="mx-auto text-blue-700"
          />

          <h2 className="mt-5 text-3xl font-bold text-[#102B4E]">
            Continuing Professional Development (CPD)
          </h2>

          <p className="mt-6 leading-8 text-slate-600">
            Continuing Professional Development is the ongoing
            process of improving professional knowledge, technical
            skills and competencies through structured learning,
            workshops, conferences and training activities.
            Our portal provides a platform to explore professional
            development opportunities across engineering disciplines.
          </p>

        </div>

      </section>


      {/* FOOTER */}

      <footer className="bg-[#102B4E] px-5 py-14 text-white lg:px-8">

        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">

          <div>

            <h2 className="text-xl font-bold">
              PEC TRAINING PORTAL
            </h2>

            <p className="mt-4 text-sm leading-7 text-blue-200">
              Training, technical workshops and professional
              development opportunities for engineering professionals.
            </p>

          </div>

          <div>

            <h3 className="font-bold">Quick Links</h3>

            <div className="mt-4 space-y-3 text-sm text-blue-200">
              <a href="#home" className="block hover:text-yellow-400">Home</a>
              <a href="#departments" className="block hover:text-yellow-400">Departments</a>
              <a href="#workshops" className="block hover:text-yellow-400">Workshops</a>
              <a href="#events" className="block hover:text-yellow-400">Events Calendar</a>
              <a href="#about" className="block hover:text-yellow-400">About CPD</a>
            </div>

          </div>

          <div>

            <h3 className="font-bold">Contact</h3>

            <p className="mt-4 flex items-start gap-3 text-sm leading-7 text-blue-200">
              <MapPin size={19} className="mt-1 shrink-0" />
              Pakistan Engineering Council, Pakistan
            </p>

            <p className="mt-3 text-sm text-blue-200">
              Training & Professional Development Portal
            </p>

          </div>

        </div>

        <div className="mx-auto mt-12 max-w-7xl border-t border-blue-800 pt-6 text-center text-xs text-blue-300">
          © 2026 PEC Training & Professional Development Portal.
          Frontend demonstration.
        </div>

      </footer>

    </main>
  );
}
