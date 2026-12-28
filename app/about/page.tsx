import { GraduationCap } from "lucide-react";

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-4xl px-5 py-16 lg:px-8">
      <div className="text-center">
        <GraduationCap size={48} className="mx-auto text-blue-700" />
        <h1 className="mt-5 text-4xl font-bold text-[#102B4E]">About CPD & PEC Portal</h1>
      </div>

      <div className="mt-10 space-y-6 leading-8 text-slate-600">
        <p>
          Continuing Professional Development (CPD) is the ongoing process of improving
          professional knowledge, technical skills, and competencies through structured
          learning, workshops, conferences, and training activities.
        </p>
        <p>
          The UET Taxila Digital Training & Workshop Management System replaces manual
          paper forms, attendance sheets, certificate typing, and scattered fee records
          with a unified digital platform.
        </p>
        <p>
          <b>Student / Engineer:</b> Register for workshops, upload documents, track
          attendance, and download your attendance-verified PEC CPD certificate.
        </p>
        <p>
          <b>PEC Department Coordinator:</b> View your department's workshop returns,
          participant attendance Excel files, and documents.
        </p>
        <p>
          <b>PEC University Representative:</b> Full access across all departments —
          download all documents, returns, attendance files, and bulk reports.
        </p>
      </div>
    </main>
  );
}