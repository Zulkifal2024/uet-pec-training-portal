import { FileText, Download } from "lucide-react";

export default function CertificatesPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-16 lg:px-8">
      <h1 className="text-3xl font-bold text-[#102B4E]">My Certificates</h1>
      <p className="mt-2 text-slate-500">
        Certificates become available only after your attendance is marked present.
      </p>

      <div className="mt-10 rounded-2xl border bg-white p-6 shadow-sm">
        <FileText size={30} className="text-blue-700" />
        <h2 className="mt-3 font-bold">No certificates yet</h2>
        <p className="mt-1 text-sm text-slate-500">
          Attend a workshop and get your QR attendance scanned to unlock your certificate.
        </p>
        <button className="mt-4 inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-2 text-sm font-bold text-white opacity-60">
          <Download size={16} /> Download PDF
        </button>
      </div>
    </main>
  );
}