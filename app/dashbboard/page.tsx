import Link from "next/link";
import { CalendarDays, QrCode, FileText, Download, Users } from "lucide-react";

export default function DashboardPage() {
  return (
    <main className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
      <div className="mb-10">
        <p className="font-bold uppercase tracking-widest text-blue-700">Portal</p>
        <h1 className="mt-2 text-4xl font-bold text-[#102B4E]">Dashboard</h1>
        <p className="mt-2 text-slate-500">
          Role-based access will show only what you are allowed to manage.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Link href="/workshop" className="rounded-2xl border bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
          <CalendarDays className="text-blue-700" size={26} />
          <h2 className="mt-4 text-xl font-bold text-[#102B4E]">Workshops</h2>
          <p className="mt-2 text-sm text-slate-500">Browse, register, or manage workshops.</p>
        </Link>

        <Link href="/dashboard/attendance" className="rounded-2xl border bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
          <QrCode className="text-blue-700" size={26} />
          <h2 className="mt-4 text-xl font-bold text-[#102B4E]">QR Attendance</h2>
          <p className="mt-2 text-sm text-slate-500">Scan participant QR codes or mark manually.</p>
        </Link>

        <Link href="/dashboard/certificates" className="rounded-2xl border bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
          <FileText className="text-blue-700" size={26} />
          <h2 className="mt-4 text-xl font-bold text-[#102B4E]">Certificates</h2>
          <p className="mt-2 text-sm text-slate-500">Download attendance-verified certificates.</p>
        </Link>

        <Link href="/dashboard/reports" className="rounded-2xl border bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
          <Download className="text-blue-700" size={26} />
          <h2 className="mt-4 text-xl font-bold text-[#102B4E]">Reports & Excel</h2>
          <p className="mt-2 text-sm text-slate-500">Department-scoped returns and exports.</p>
        </Link>

        <Link href="/archive" className="rounded-2xl border bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
          <Users className="text-blue-700" size={26} />
          <h2 className="mt-4 text-xl font-bold text-[#102B4E]">Archive</h2>
          <p className="mt-2 text-sm text-slate-500">Previous workshops with registered/attended counts.</p>
        </Link>
      </div>
    </main>
  );
}