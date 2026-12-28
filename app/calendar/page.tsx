"use client";

import { useState } from "react";
import { CalendarDays, Clock, MapPin, ChevronLeft, ChevronRight } from "lucide-react";

const events = [
  { day: 12, title: "Skills Development Training", department: "Industrial Engineering", venue: "Main Auditorium", time: "10:00 AM", month: 0, year: 2027 },
  { day: 15, title: "AutoCAD Training Session", department: "Civil Engineering", venue: "CAD Lab", time: "11:00 AM", month: 0, year: 2027 },
  { day: 22, title: "Outcome Based Education Conference", department: "Computer Science", venue: "Seminar Hall", time: "09:30 AM", month: 0, year: 2027 },
];

export default function CalendarPage() {
  const [month, setMonth] = useState(new Date(2027, 0, 1));
  const [selectedDay, setSelectedDay] = useState<number | null>(null);

  const year = month.getFullYear();
  const monthIndex = month.getMonth();
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const firstDay = new Date(year, monthIndex, 1).getDay();
  const monthName = month.toLocaleString("en-US", { month: "long", year: "numeric" });

  const eventsByDay = events.filter(
    (e) => e.month === monthIndex && e.year === year
  );

  const selectedEvents =
    selectedDay !== null
      ? eventsByDay.filter((e) => e.day === selectedDay)
      : eventsByDay;

  return (
    <main className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
      <div className="mb-10 text-center">
        <p className="font-bold uppercase tracking-widest text-blue-700">Important Dates</p>
        <h1 className="mt-2 text-4xl font-bold text-[#102B4E]">Events & Training Calendar</h1>
      </div>

      <div className="grid gap-8 lg:grid-cols-5">
        <div className="rounded-2xl border bg-white p-6 shadow-sm lg:col-span-3">
          <div className="mb-7 flex items-center justify-between">
            <button
              onClick={() => { setMonth(new Date(year, monthIndex - 1, 1)); setSelectedDay(null); }}
              className="rounded-lg bg-slate-100 p-3 hover:bg-blue-100"
              aria-label="Previous month"
            >
              <ChevronLeft size={20} />
            </button>
            <h2 className="text-xl font-bold text-[#102B4E]">{monthName}</h2>
            <button
              onClick={() => { setMonth(new Date(year, monthIndex + 1, 1)); setSelectedDay(null); }}
              className="rounded-lg bg-slate-100 p-3 hover:bg-blue-100"
              aria-label="Next month"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-2 text-center">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
              <div key={d} className="py-3 text-xs font-bold text-slate-500 md:text-sm">{d}</div>
            ))}
            {Array.from({ length: firstDay }).map((_, i) => <div key={`blank-${i}`} />)}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1;
              const hasEvent = eventsByDay.some((e) => e.day === day);
              return (
                <button
                  key={day}
                  onClick={() => setSelectedDay(day)}
                  className={`relative rounded-lg py-3 text-sm transition ${
                    selectedDay === day ? "bg-blue-700 text-white" : "hover:bg-blue-50"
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
            {selectedEvents.length > 0 ? (
              selectedEvents.map((event) => (
                <div key={event.title} className="rounded-xl border border-blue-700 bg-blue-900/40 p-4">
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
                No scheduled events for this date. Select another highlighted date to view activities.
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
    </main>
  );
}