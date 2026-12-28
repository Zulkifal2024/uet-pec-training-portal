import { QrCode, CheckCircle2 } from "lucide-react";

export default function AttendancePage() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-16 lg:px-8">
      <h1 className="text-3xl font-bold text-[#102B4E]">QR Attendance</h1>
      <p className="mt-2 text-slate-500">Scan participant QR codes or mark attendance manually.</p>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border bg-white p-6 shadow-sm">
          <QrCode size={32} className="text-blue-700" />
          <h2 className="mt-3 text-xl font-bold">Scanner</h2>
          <p className="mt-2 text-sm text-slate-500">
            Camera scanner will go here once connected to <code>html5-qrcode</code>.
          </p>
        </div>
        <div className="rounded-2xl border bg-white p-6 shadow-sm">
          <CheckCircle2 size={32} className="text-green-600" />
          <h2 className="mt-3 text-xl font-bold">Manual Mark</h2>
          <p className="mt-2 text-sm text-slate-500">
            Fallback table to mark present/absent manually.
          </p>
        </div>
      </div>
    </main>
  );
}