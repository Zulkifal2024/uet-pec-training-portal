import { FileSpreadsheet, Download } from "lucide-react";

export default function ReportsPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-16 lg:px-8">
      <h1 className="text-3xl font-bold text-[#102B4E]">Reports & Returns</h1>
      <p className="mt-2 text-slate-500">
        Department Coordinators see their department only. University PEC Rep sees all departments.
      </p>

      <div className="mt-10 flex flex-wrap gap-4">
        <a href="/api/archive/export?format=excel" className="inline-flex items-center gap-2 rounded-lg bg-green-600 px-5 py-3 text-sm font-bold text-white">
          <FileSpreadsheet size={18} /> Export Excel
        </a>
        <a href="/api/archive/export?format=pdf" className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-3 text-sm font-bold text-white">
          <Download size={18} /> Export PDF
        </a>
      </div>
    </main>
  );
}