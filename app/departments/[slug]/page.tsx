import Link from "next/link";
import { ArrowLeft, Building2, Users, Phone } from "lucide-react";

const departmentData: Record<string, { name: string; coordinator: string; phone: string; workshops: { title: string; date: string }[] }> = {
  "computer-science": {
    name: "Computer Science",
    coordinator: "Engr. Sara Ali",
    phone: "923009876543",
    workshops: [
      { title: "Outcome Based Education Conference", date: "2027-01-22" },
      { title: "AI & Machine Learning Conference", date: "2026-09-20" },
    ],
  },
  "civil-engineering": {
    name: "Civil Engineering",
    coordinator: "Engr. Usman Tariq",
    phone: "923011223344",
    workshops: [{ title: "AutoCAD Training Session", date: "2027-01-15" }],
  },
};

export default async function DepartmentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const dept = departmentData[slug] ?? {
    name: slug.replaceAll("-", " ").replace(/\b\w/g, (c) => c.toUpperCase()),
    coordinator: "PEC Coordinator",
    phone: "923001234567",
    workshops: [],
  };

  return (
    <main className="mx-auto max-w-5xl px-5 py-16 lg:px-8">
      <Link href="/departments" className="inline-flex items-center gap-2 text-sm font-bold text-blue-700">
        <ArrowLeft size={16} /> Back to Departments
      </Link>

      <div className="mt-6 rounded-3xl bg-[#102B4E] p-10 text-white">
        <Building2 size={36} className="text-yellow-400" />
        <h1 className="mt-4 text-4xl font-bold">{dept.name}</h1>
        <p className="mt-3 text-blue-200">UET Taxila — Professional Development Department</p>
      </div>

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        <div className="rounded-2xl border bg-white p-6 shadow-sm">
          <h2 className="flex items-center gap-2 font-bold text-[#102B4E]">
            <Users size={18} /> PEC Coordinator
          </h2>
          <p className="mt-4 text-lg font-semibold">{dept.coordinator}</p>
          <a
            href={`https://wa.me/${dept.phone}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-green-600"
          >
            <Phone size={15} /> Chat on WhatsApp
          </a>
        </div>

        <div className="rounded-2xl border bg-white p-6 shadow-sm">
          <h2 className="font-bold text-[#102B4E]">Department Workshops</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {dept.workshops.length > 0 ? (
              dept.workshops.map((w) => (
                <li key={w.title} className="flex items-center justify-between border-b pb-2">
                  <span>{w.title}</span>
                  <span className="text-slate-500">{w.date}</span>
                </li>
              ))
            ) : (
              <li className="text-slate-500">No workshops yet.</li>
            )}
          </ul>
        </div>
      </div>
    </main>
  );
}