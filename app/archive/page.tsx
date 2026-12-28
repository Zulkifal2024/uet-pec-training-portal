import { FileSpreadsheet, Download } from "lucide-react";

const archivedWorkshops = [
  {
    id: "a1",
    title: "PLC & Automation Workshop",
    department: "Electrical Engineering",
    venue: "Electrical Lab 2, UET Taxila",
    date: "2026-11-18",
    registered: 50,
    attended: 44,
  },
  {
    id: "a2",
    title: "Structural Design Seminar",
    department: "Civil Engineering",
    venue: "Civil Seminar Hall",
    date: "2026-10-05",
    registered: 80,
    attended: 71,
  },
  {
    id: "a3",
    title: "AI & Machine Learning Conference",
    department: "Computer Science",
    venue: "Main Auditorium",
    date: "2026-09-20",
    registered: 150,
    attended: 138,
  },
];

export default function ArchivePage() {
  return (
    <main className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
      <div className="mb-10 text-center">
        <p className="font-bold uppercase tracking-widest text-blue-700">
          Permanent Record
        </p>
        <h1 className="mt-2 text-4xl font-bold text-[#102B4E]">
          Previous Workshops Archive
        </h1>
        <p className="mt-4 text-slate-500">
          Every workshop and conference held at UET Taxila with location, date,
          registered count, and attendance count.
        </p>
      </div>

      <div className="overflow-x-auto rounded-2xl border bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#102B4E] text-white">
            <tr>
              <th className="px-5 py-4">Event Title</th>
              <th className="px-5 py-4">Department</th>
              <th className="px-5 py-4">Location</th>
              <th className="px-5 py-4">Date</th>
              <th className="px-5 py-4 text-center">Registered</th>
              <th className="px-5 py-4 text-center">Attended</th>
            </tr>
          </thead>
          <tbody>
            {archivedWorkshops.map((w) => (
              <tr key={w.id} className="border-t hover:bg-slate-50">
                <td className="px-5 py-4 font-semibold text-[#102B4E]">{w.title}</td>
                <td className="px-5 py-4">{w.department}</td>
                <td className="px-5 py-4">{w.venue}</td>
                <td className="px-5 py-4">{w.date}</td>
                <td className="px-5 py-4 text-center font-bold text-blue-700">
                  {w.registered}
                </td>
                <td className="px-5 py-4 text-center font-bold text-green-700">
                  {w.attended}
                </td>
              </tr>
            ))}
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
    </main>
  );
}