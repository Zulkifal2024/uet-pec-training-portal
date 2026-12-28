
import Link from "next/link";
import {
  ArrowRight,
  Building2,
} from "lucide-react";

const departments = [
  {
    name: "Industrial Engineering",
    image: "/images/dept-industrial.jpg",
  },
  {
    name: "Civil Engineering",
    image: "/images/dept-civil.jpg",
  },
  {
    name: "Computer Science",
    image: "/images/dept-cs.jpg",
  },
  {
    name: "Telecommunication Engineering",
    image: "/images/dept-telecom.jpg",
  },
  {
    name: "Mechanical Engineering",
    image: "/images/dept-mechanical.jpg",
  },
  {
    name: "Electrical Engineering",
    image: "/images/dept-electrical.jpg",
  },
];

export default function DepartmentsPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <section className="bg-[#102B50] px-6 py-20 text-center text-white">
        <Building2 className="mx-auto mb-5" size={42} />

        <h1 className="text-4xl font-bold">
          Academic Departments
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-blue-100">
          Explore academic departments at UET Taxila and discover
          professional training opportunities.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {departments.map((department) => (
            <div
              key={department.name}
              className="overflow-hidden rounded-xl border bg-white shadow-sm"
            >
              <div
                className="h-52 bg-cover bg-center"
                style={{
                  backgroundImage: `url('${department.image}')`,
                }}
              />

              <div className="p-6">
                <h2 className="text-xl font-bold text-[#102B50]">
                  {department.name}
                </h2>

                <Link
                  href="/workshops/available"
                  className="mt-5 inline-flex items-center gap-2 font-semibold text-blue-800"
                >
                  Explore Training
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
