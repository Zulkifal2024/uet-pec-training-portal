"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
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
  Download,
  MessageCircle,
  Phone,
  Zap,
  FileSpreadsheet,
  CheckCircle2,
} from "lucide-react";

// ==========================================
// 1. TYPES (Matches Prisma Schema)
// ==========================================
type WorkshopItem = {
  id: string;
  title: string;
  category: string;
  department: string;
  date: string; // ISO date
  venue: string;
  image: string;
  description: string;
  registeredCount: number;
  attendedCount: number;
  isUpcoming: boolean;
};

type CoordinatorItem = {
  id: string;
  name: string;
  role: string;
  department: string;
  phone: string; // digits only e.g. 923001234567
  photoUrl?: string;
};

// ==========================================
// 2. FALLBACK DATA (Replace with your real filenames in public/images)
// ==========================================
const fallbackWorkshops: WorkshopItem[] = [
  {
    id: "w1",
    title: "Skills Development Training",
    category: "Technical Training",
    department: "Industrial Engineering",
    date: "2027-01-12T10:00:00.000Z",
    venue: "Main Auditorium, UET Taxila",
    image: "/images/workshop-skills.jpg",
    description: "Develop practical and professional engineering skills.",
    registeredCount: 85,
    attendedCount: 72,
    isUpcoming: true,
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
    registeredCount: 64,
    attendedCount: 58,
    isUpcoming: true,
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
    registeredCount: 120,
    attendedCount: 110,
    isUpcoming: true,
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
    registeredCount: 50,
    attendedCount: 44,
    isUpcoming: false,
  },
];

const departments = [
  { name: "Industrial Engineering", image: "/images/dept-industrial.jpg" },
  { name: "Civil Engineering", image: "/images/dept-civil.jpg" },
  { name: "Computer Science", image: "/images/dept-cs.jpg" },
  { name: "Telecommunication", image: "/images/dept-telecom.jpg" },
  { name: "Mechanical Engineering", image: "/images/dept-mechanical.jpg" },
  { name: "Electrical Engineering", image: "/images/dept-electrical.jpg" },
  { name: "Chemical Engineering", image: "/images/dept-chemical.jpg" },
  { name: "Mechatronics Engineering", image: "/images/dept-mechatronics.jpg" },
];

// Replace these placeholder phone numbers with real PEC Coordinator numbers
const fallbackCoordinators: CoordinatorItem[] = [
  {
    id: "c1",
    name: "Dr. Ahmed Khan",
    role: "PEC University Representative",
    department: "All Departments",
    phone: "923001234567",
  },
  {
    id: "c2",
    name: "Engr. Sara Ali",
    role: "PEC Coordinator",
    department: "Computer Science",
    phone: "923009876543",
  },
  {
    id: "c3",
    name: "Engr. Usman Tariq",
    role: "PEC Coordinator",
    department: "Civil Engineering",
    phone: "923011223344",
  },
  {
    id: "c4",
    name: "Engr. Fatima Noor",
    role: "PEC Coordinator",
    department: "Mechanical Engineering",
    phone: "923015566778",
  },
];

// ==========================================
// 3. COMPONENT
// ==========================================
export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [month, setMonth] = useState(new Date(2027, 0, 1)); // Jan 2027
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [whatsappOpen, setWhatsappOpen] = useState(false);

  // Dynamic state (loaded from fallback; can be fetched from API later)
  const [workshops, setWorkshops] = useState<WorkshopItem[]>(fallbackWorkshops);
  const [coordinators, setCoordinators] =
    useState<CoordinatorItem[]>(fallbackCoordinators);

  // Optional: Uncomment when your API routes are ready
  // useEffect(() => {
  //   fetch("/api/workshops").then(r => r.json()).then(setWorkshops);
  //   fetch("/api/coordinators").then(r => r.json()).then(setCoordinators);
  // }, []);

  // ==========================================
  // SORTING: Upcoming first (nearest date), then Past
  // ==========================================
  const now = new Date();
  const upcomingWorkshops = workshops
    .filter((w) => new Date(w.date) >= now)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  const pastWorkshops = workshops
    .filter((w) => new Date(w.date) < now)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const orderedWorkshops = [...upcomingWorkshops, ...pastWorkshops];

  const filteredWorkshops = orderedWorkshops.filter((w) =>
    w.title.toLowerCase().includes(search.toLowerCase()) ||
    w.department.toLowerCase().includes(search.toLowerCase())
  );

  // ==========================================
  // CALENDAR LOGIC (Driven by real workshop dates)
  // ==========================================
  const year = month.getFullYear();
  const monthIndex = month.getMonth();
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const firstDay = new Date(year, monthIndex, 1).getDay();
  const monthName = month.toLocaleString("en-US", {
    month: "long",
    year: "numeric",
  });

  const eventsByDay = workshops
    .filter((w) => {
      const d = new Date(w.date);
      return d.getFullYear() === year && d.getMonth() === monthIndex;
    })
    .map((w) => {
      const d = new Date(w.date);
      return {
        day: d.getDate(),
        title: w.title,
        department: w.department,
        venue: w.venue,
        time: d.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
        }),
        dateStr: w.date,
      };
    });

  const selectedEvents =
    selectedDay !== null
      ? eventsByDay.filter((e) => e.day === selectedDay)
      : eventsByDay;

  const daysUntil = (dateStr: string) => {
    const diff = new Date(dateStr).getTime() - Date.now();
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  };

  return (
    <main className="min-h-screen bg-white text-slate-800">
      {/* ========================================== */}
      {/* NAVIGATION */}
      {/* ========================================== */}
      <header className="sticky top-0 z-50 bg-[#102B4E] text-white shadow-lg">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <a href="#home" className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#102B4E]">
              <GraduationCap size={29} />
            </div>
            <div>
              <h1 className="text-lg font-bold leading-tight">PEC TRAINING</h1>
              <p className="text-xs text-blue-200">
                UET Taxila • Professional Development
              </p>
            </div>
          </a>

          <nav className="hidden items-center gap-7 text-sm font-medium lg:flex">
            <a href="#home" className="hover:text-yellow-400">Home</a>
            <a href="#departments" className="hover:text-yellow-400">Departments</a>
            <a href="#workshops" className="hover:text-yellow-400">Workshops</a>
            <a href="#archive" className="hover:text-yellow-400">Archive</a>
            <a href="#events" className="hover:text-yellow-400">Calendar</a>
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
              placeholder="Search workshops or departments..."
              className="mx-auto block w-full max-w-2xl rounded-lg px-4 py-3 text-slate-900 outline-none"
            />
          </div>
        )}

        {menuOpen && (
          <div className="space-y-4 border-t border-blue-800 px-6 py-5 lg:hidden">
            <a href="#home" onClick={() => setMenuOpen(false)} className="block">Home</a>
            <a href="#departments" onClick={() => setMenuOpen(false)} className="block">Departments</a>
            <a href="#workshops" onClick={() => setMenuOpen(false)} className="block">Workshops</a>
            <a href="#archive" onClick={() => setMenuOpen(false)} className="block">Archive</a>
            <a href="#events" onClick={() => setMenuOpen(false)} className="block">Calendar</a>
            <a href="#about" onClick={() => setMenuOpen(false)} className="block">About Us</a>
            <a href="/login" className="block text-yellow-400">Login</a>
            <a href="/register" className="block text-yellow-400">Sign Up</a>
          </div>
        )}
      </header>

      {/* ========================================== */}
      {/* HERO SECTION — Floating Images + Lightning Glow */}
      {/* ========================================== */}
      <section
        id="home"
        className="relative flex min-h-[600px] items-center overflow-hidden bg-cover bg-center"
        style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}
      >
        <div className="absolute inset-0 bg-[#081D35]/75" />
        {/* Lightning glow accents */}
        <div className="pointer-events-none absolute inset-0 opacity-40">
          <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-yellow-400/20 blur-3xl animate-pulse" />
          <div className="absolute right-10 top-1/3 h-96 w-96 rounded-full bg-blue-400/20 blur-3xl animate-pulse delay-1000" />
        </div>

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 px-6 py-24 lg:grid-cols-2 lg:px-8">
          {/* Left Text */}
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-yellow-400 bg-yellow-400/10 px-5 py-2 text-sm font-semibold text-yellow-300">
              <Zap size={14} /> LEARN • DEVELOP • GROW
            </span>
            <h2 className="mt-7 text-4xl font-extrabold leading-tight text-white md:text-6xl">
              ADVANCE YOUR
              <span className="block text-yellow-400 drop-shadow-[0_0_15px_rgba(250,204,21,0.5)]">
                PROFESSIONAL SKILLS
              </span>
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-blue-100">
              UET Taxila Digital Training & Workshop Management System — register,
              track QR attendance, download verified PEC CPD certificates, and access
              department-wise workshop returns.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#workshops"
                className="flex items-center gap-2 rounded-lg bg-yellow-500 px-7 py-4 font-bold text-slate-900 transition hover:bg-yellow-400 hover:shadow-[0_0_25px_rgba(250,204,21,0.6)]"
              >
                Explore Workshops <ArrowRight size={19} />
              </a>
              <a
                href="/login"
                className="rounded-lg border-2 border-white px-7 py-4 font-semibold text-white transition hover:bg-white hover:text-[#102B4E]"
              >
                Login / Register
              </a>
            </div>
          </div>

          {/* Right Floating / Circulating Image Collage */}
          <div className="relative hidden h-[420px] lg:block">
            {[
              "/images/workshop-autocad.jpg",
              "/images/workshop-skills.jpg",
              "/images/workshop-obe.jpg",
              "/images/dept-cs.jpg",
            ].map((img, idx) => {
              const positions = [
                "top-0 left-8 w-52 h-36",
                "top-10 right-4 w-48 h-40",
                "bottom-6 left-0 w-56 h-40",
                "bottom-0 right-10 w-44 h-32",
              ];
              const durations = [5, 6.5, 5.5, 7];
              return (
                <motion.div
                  key={img}
                  animate={{ y: [0, -14, 0], rotate: [0, idx % 2 === 0 ? 2 : -2, 0] }}
                  transition={{
                    duration: durations[idx],
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className={`absolute overflow-hidden rounded-2xl border-2 border-yellow-400/50 shadow-2xl ${positions[idx]}`}
                >
                  <img
                    src={img}
                    alt="Workshop highlight"
                    className="h-full w-full object-cover"
                  />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================== */}
      {/* STATISTICS */}
      {/* ========================================== */}
      <section className="relative z-10 mx-auto -mt-10 grid max-w-6xl grid-cols-2 gap-4 px-5 md:grid-cols-4">
        {[
          { icon: Building2, number: "08", label: "Departments" },
          { icon: GraduationCap, number: `${workshops.length}+`, label: "Workshops & Conferences" },
          { icon: Users, number: "PEC", label: "Certified Coordinators" },
          { icon: CalendarDays, number: "CPD", label: "Points Tracking" },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl bg-white p-5 text-center shadow-lg transition hover:shadow-[0_0_20px_rgba(37,99,235,0.25)]"
          >
            <item.icon className="mx-auto text-blue-700" size={27} />
            <h3 className="mt-3 text-2xl font-bold text-[#102B4E]">{item.number}</h3>
            <p className="mt-1 text-sm text-slate-500">{item.label}</p>
          </div>
        ))}
      </section>

      {/* ========================================== */}
      {/* WORKSHOPS — CALENDAR-ALIGNED ORDERING */}
      {/* ========================================== */}
      <section id="workshops" className="px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="font-bold uppercase tracking-widest text-blue-700">
              Learning Opportunities
            </p>
            <h2 className="mt-3 text-3xl font-bold text-[#102B4E] md:text-4xl">
              Upcoming & Past Workshops
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-500">
              Upcoming workshops appear first (nearest date first), followed by past workshops.
            </p>
          </div>

          {/* Upcoming Subsection */}
          {upcomingWorkshops.length > 0 && (
            <>
              <h3 className="mb-6 flex items-center gap-2 text-2xl font-bold text-[#102B4E]">
                <CalendarDays className="text-yellow-500" /> Upcoming Workshops
              </h3>
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {filteredWorkshops
                  .filter((w) => new Date(w.date) >= now)
                  .map((program) => (
                    <article
                      key={program.id}
                      className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-[0_0_25px_rgba(250,204,21,0.35)]"
                    >
                      <div className="relative h-56 overflow-hidden">
                        <img
                          src={program.image}
                          alt={program.title}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                        />
                        <span className="absolute top-3 right-3 rounded-full bg-yellow-500 px-3 py-1 text-xs font-bold text-slate-900">
                          in {daysUntil(program.date)} days
                        </span>
                      </div>
                      <div className="p-6">
                        <span className="rounded-full bg-blue-50 px-4 py-2 text-xs font-bold text-blue-700">
                          {program.category}
                        </span>
                        <h4 className="mt-5 text-xl font-bold text-[#102B4E]">
                          {program.title}
                        </h4>
                        <p className="mt-2 flex items-center gap-1 text-xs text-slate-500">
                          <Building2 size={14} /> {program.department}
                        </p>
                        <p className="mt-2 flex items-center gap-1 text-xs text-slate-500">
                          <MapPin size={14} /> {program.venue}
                        </p>
                        <p className="mt-2 flex items-center gap-1 text-xs text-slate-500">
                          <Clock size={14} />{" "}
                          {new Date(program.date).toLocaleDateString("en-PK", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })}
                        </p>
                        <a
                          href={`/workshops/${program.id}`}
                          className="mt-6 inline-flex items-center gap-2 font-bold text-blue-700 hover:text-yellow-600"
                        >
                          View Details & Register <ArrowRight size={18} />
                        </a>
                      </div>
                    </article>
                  ))}
              </div>
            </>
          )}

          {/* Past Subsection */}
          {pastWorkshops.length > 0 && (
            <>
              <h3 className="mb-6 mt-16 flex items-center gap-2 text-2xl font-bold text-[#102B4E]">
                <CheckCircle2 className="text-green-600" /> Past Workshops
              </h3>
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {filteredWorkshops
                  .filter((w) => new Date(w.date) < now)
                  .map((program) => (
                    <article
                      key={program.id}
                      className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                    >
                      <div className="relative h-56 overflow-hidden">
                        <img
                          src={program.image}
                          alt={program.title}
                          className="h-full w-full object-cover opacity-90 transition duration-500 group-hover:scale-105"
                        />
                        <span className="absolute top-3 right-3 rounded-full bg-slate-700 px-3 py-1 text-xs font-bold text-white">
                          Completed
                        </span>
                      </div>
                      <div className="p-6">
                        <span className="rounded-full bg-slate-100 px-4 py-2 text-xs font-bold text-slate-700">
                          {program.category}
                        </span>
                        <h4 className="mt-5 text-xl font-bold text-[#102B4E]">
                          {program.title}
                        </h4>
                        <p className="mt-2 flex items-center gap-1 text-xs text-slate-500">
                          <Building2 size={14} /> {program.department}
                        </p>
                        <p className="mt-2 flex items-center gap-1 text-xs text-slate-500">
                          <MapPin size={14} /> {program.venue}
                        </p>
                        <div className="mt-3 flex gap-4 text-xs text-slate-600">
                          <span>Registered: <b>{program.registeredCount}</b></span>
                          <span>Attended: <b>{program.attendedCount}</b></span>
                        </div>
                      </div>
                    </article>
                  ))}
              </div>
            </>
          )}

          {filteredWorkshops.length === 0 && (
            <p className="col-span-full text-center text-slate-500">
              No workshops found.
            </p>
          )}
        </div>
      </section>

      {/* ========================================== */}
      {/* CPD BANNER */}
      {/* ========================================== */}
      <section className="px-5 pb-20 lg:px-8">
        <div
          className="relative mx-auto flex min-h-[330px] max-w-7xl items-center overflow-hidden rounded-3xl bg-cover bg-center"
          style={{ backgroundImage: "url('/images/cpd-conference-banner.jpg')" }}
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
              Connect with professionals, exchange technical knowledge, and track your
              PEC CPD points through verified workshops and conferences.
            </p>
            <a
              href="#events"
              className="mt-7 inline-flex items-center gap-2 rounded-lg bg-yellow-500 px-6 py-3 font-bold text-slate-900 hover:bg-yellow-400"
            >
              Explore Events <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* ========================================== */}
      {/* DEPARTMENTS */}
      {/* ========================================== */}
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
              Discover department-specific training sessions and coordinate directly with your PEC Coordinator.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-5 gap-y-12 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {departments.map((department) => (
              <div key={department.name} className="group flex flex-col items-center text-center">
                <div className="h-36 w-36 overflow-hidden rounded-full border-4 border-white shadow-lg transition duration-300 group-hover:scale-105 group-hover:border-yellow-400 group-hover:shadow-[0_0_25px_rgba(250,204,21,0.5)] md:h-44 md:w-44">
                  <img
                    src={department.image}
                    alt={department.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <h3 className="mt-5 min-h-12 font-bold text-[#102B4E]">{department.name}</h3>
                <a
                  href={`/departments/${encodeURIComponent(
                    department.name.toLowerCase().replaceAll(" ", "-")
                  )}`}
                  className="mt-2 rounded-full bg-blue-700 px-5 py-3 text-xs font-bold text-white transition hover:bg-yellow-500 hover:text-slate-900 md:text-sm"
                >
                  Explore Department
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================== */}
      {/* CALENDAR */}
      {/* ========================================== */}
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
                <h3 className="text-xl font-bold text-[#102B4E]">{monthName}</h3>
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
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                  <div key={day} className="py-3 text-xs font-bold text-slate-500 md:text-sm">
                    {day}
                  </div>
                ))}
                {Array.from({ length: firstDay }).map((_, index) => (
                  <div key={`blank-${index}`} />
                ))}
                {Array.from({ length: daysInMonth }).map((_, index) => {
                  const day = index + 1;
                  const hasEvent = eventsByDay.some((event) => event.day === day);
                  return (
                    <button
                      key={day}
                      onClick={() => setSelectedDay(day)}
                      className={`relative rounded-lg py-3 text-sm transition ${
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
                  <span className="h-2.5 w-2.5 rounded-full bg-yellow-500" /> Scheduled workshop
                </span>
                <span>Select a date to see activities</span>
              </div>
            </div>

            <div className="rounded-2xl bg-[#102B4E] p-7 text-white lg:col-span-2">
              <h3 className="text-xl font-bold">
                {selectedDay ? `Events on ${monthName.split(" ")[0]} ${selectedDay}` : "Events This Month"}
              </h3>
              <div className="mt-6 space-y-5">
                {(selectedDay ? selectedEvents : eventsByDay).length > 0 ? (
                  (selectedDay ? selectedEvents : eventsByDay).map((event) => (
                    <div
                      key={event.title}
                      className="rounded-xl border border-blue-700 bg-blue-900/40 p-4"
                    >
                      <h4 className="font-bold">{event.title}</h4>
                      <p className="mt-2 text-sm text-blue-200">{event.department}</p>
                      <p className="mt-3 flex items-center gap-2 text-sm text-blue-100">
                        <CalendarDays size={15} /> {monthName.split(" ")[0]} {event.day}, {year}
                      </p>
                      <p className="mt-2 flex items-center gap-2 text-sm text-blue-100">
                        <Clock size={15} /> {event.time}
                      </p>
                      <p className="mt-2 flex items-center gap-2 text-sm text-blue-100">
                        <MapPin size={15} /> {event.venue}
                      </p>
                    </div>
                  ))
                ) : (
                  <p className="text-sm leading-7 text-blue-200">
                    No scheduled events for this month/date.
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

      {/* ========================================== */}
      {/* EVENT ARCHIVE / WORKSHOP RETURNS */}
      {/* ========================================== */}
      <section id="archive" className="bg-slate-50 px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 text-center">
            <p className="font-bold uppercase tracking-widest text-blue-700">
              Permanent Record
            </p>
            <h2 className="mt-3 text-3xl font-bold text-[#102B4E] md:text-4xl">
              Workshop & Conference Archive (Returns)
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-500">
              Every workshop held at UET Taxila with location, date, registered participants, and attendance count.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border bg-white shadow-sm">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#102B4E] text-white">
                <tr>
                  <th className="px-5 py-4">Event Title</th>
                  <th className="px-5 py-4">Department</th>
                  <th className="px-5 py-4">Location</th>
                  <th className="px-5 py-4">Date Held</th>
                  <th className="px-5 py-4 text-center">Registered</th>
                  <th className="px-5 py-4 text-center">Attended</th>
                </tr>
              </thead>
              <tbody>
                {pastWorkshops.map((w) => (
                  <tr key={w.id} className="border-t hover:bg-slate-50">
                    <td className="px-5 py-4 font-semibold text-[#102B4E]">{w.title}</td>
                    <td className="px-5 py-4">{w.department}</td>
                    <td className="px-5 py-4">{w.venue}</td>
                    <td className="px-5 py-4">
                      {new Date(w.date).toLocaleDateString("en-PK")}
                    </td>
                    <td className="px-5 py-4 text-center font-bold text-blue-700">
                      {w.registeredCount}
                    </td>
                    <td className="px-5 py-4 text-center font-bold text-green-700">
                      {w.attendedCount}
                    </td>
                  </tr>
                ))}
                {pastWorkshops.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-5 py-8 text-center text-slate-500">
                      No archived workshops yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <a
              href="/api/archive/export?format=excel"
              className="inline-flex items-center gap-2 rounded-lg bg-green-600 px-5 py-3 text-sm font-bold text-white hover:bg-green-700"
            >
              <FileSpreadsheet size={18} /> Download Excel (.xlsx)
            </a>
            <a
              href="/api/archive/export?format=pdf"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-3 text-sm font-bold text-white hover:bg-blue-800"
            >
              <Download size={18} /> Download PDF
            </a>
          </div>
        </div>
      </section>

      {/* ========================================== */}
      {/* ABOUT CPD */}
      {/* ========================================== */}
      <section id="about" className="px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <GraduationCap size={45} className="mx-auto text-blue-700" />
          <h2 className="mt-5 text-3xl font-bold text-[#102B4E]">
            Continuing Professional Development (CPD)
          </h2>
          <p className="mt-6 leading-8 text-slate-600">
            Continuing Professional Development is the ongoing process of improving
            professional knowledge, technical skills, and competencies through structured
            learning, workshops, conferences, and training activities. Our portal provides
            a platform to explore professional development opportunities across engineering
            disciplines at UET Taxila.
          </p>
        </div>
      </section>

      {/* ========================================== */}
      {/* FOOTER */}
      {/* ========================================== */}
      <footer className="bg-[#102B4E] px-5 py-14 text-white lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">
          <div>
            <h2 className="text-xl font-bold">PEC TRAINING PORTAL</h2>
            <p className="mt-4 text-sm leading-7 text-blue-200">
              UET Taxila Digital Training & Workshop Management System — replacing manual
              registration, attendance, certificates, and record-keeping with a unified
              digital platform.
            </p>
          </div>
          <div>
            <h3 className="font-bold">Quick Links</h3>
            <div className="mt-4 space-y-3 text-sm text-blue-200">
              <a href="#home" className="block hover:text-yellow-400">Home</a>
              <a href="#departments" className="block hover:text-yellow-400">Departments</a>
              <a href="#workshops" className="block hover:text-yellow-400">Workshops</a>
              <a href="#archive" className="block hover:text-yellow-400">Workshop Archive</a>
              <a href="#events" className="block hover:text-yellow-400">Events Calendar</a>
              <a href="#about" className="block hover:text-yellow-400">About CPD</a>
            </div>
          </div>
          <div>
            <h3 className="font-bold">Contact</h3>
            <p className="mt-4 flex items-start gap-3 text-sm leading-7 text-blue-200">
              <MapPin size={19} className="mt-1 shrink-0" />
              UET Taxila / Pakistan Engineering Council, Pakistan
            </p>
            <p className="mt-3 text-sm text-blue-200">
              Training & Professional Development Portal
            </p>
          </div>
        </div>
        <div className="mx-auto mt-12 max-w-7xl border-t border-blue-800 pt-6 text-center text-xs text-blue-300">
          © 2027 PEC Training & Professional Development Portal — UET Taxila. All rights reserved.
        </div>
      </footer>

      {/* ========================================== */}
      {/* FLOATING WHATSAPP COORDINATOR BUTTON */}
      {/* ========================================== */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
        <AnimatePresence>
          {whatsappOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 10 }}
              className="w-80 rounded-2xl border border-slate-200 bg-white shadow-2xl"
            >
              <div className="flex items-center justify-between rounded-t-2xl bg-green-600 px-4 py-3 text-white">
                <span className="flex items-center gap-2 text-sm font-bold">
                  <MessageCircle size={18} /> PEC Coordinators
                </span>
                <button onClick={() => setWhatsappOpen(false)} aria-label="Close">
                  <X size={18} />
                </button>
              </div>
              <div className="max-h-80 overflow-y-auto p-3 space-y-2">
                {coordinators.map((c) => (
                  <a
                    key={c.id}
                    href={`https://wa.me/${c.phone}?text=${encodeURIComponent(
                      `Hello ${c.name}, I have a question about PEC training at UET Taxila.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl border border-slate-100 p-3 hover:bg-green-50 transition"
                  >
                    <div>
                      <p className="text-sm font-bold text-slate-800">{c.name}</p>
                      <p className="text-xs text-slate-500">{c.role}</p>
                      <p className="text-xs text-blue-700 font-medium">{c.department}</p>
                    </div>
                    <Phone size={16} className="text-green-600 shrink-0" />
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          onClick={() => setWhatsappOpen(!whatsappOpen)}
          className="flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-2xl transition hover:scale-105 hover:bg-green-600"
          aria-label="Contact PEC Coordinators on WhatsApp"
        >
          <MessageCircle size={26} />
        </button>
      </div>
    </main>
  );
}