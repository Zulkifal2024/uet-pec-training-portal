import Link from "next/link";
import { CalendarDays, MapPin, Users, ArrowLeft } from "lucide-react";

export default async function WorkshopDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  // TODO: replace with Prisma lookup: prisma.workshop.findUnique({ where: { id } })
  const workshop = {
    id,
    title: "AutoCAD Training Session",
    department: "Civil Engineering",
    date: "2027-01-15T11:00:00.000Z",
    venue: "CAD Lab, Civil Block, UET Taxila",
    fee: 5000,
    seats: 100,
    image: "/images/workshop-autocad.jpg",
    description:
      "This hands-on AutoCAD training session covers 2D drafting, 3D modeling, and professional drawing standards. Participants who attend and complete the workshop will receive a verified PEC CPD certificate.",
  };

  return (
    <main className="mx-auto max-w-5xl px-5 py-16 lg:px-8">
      <Link
        href="/workshop"
        className="inline-flex items-center gap-2 text-sm font-bold text-blue-700 hover:text-yellow-600"
      >
        <ArrowLeft size={16} /> Back to Workshops
      </Link>

      <div className="mt-6 overflow-hidden rounded-3xl shadow-xl">
        <img
          src={workshop.image}
          alt={workshop.title}
          className="h-80 w-full object-cover"
        />
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <h1 className="text-3xl font-bold text-[#102B4E]">{workshop.title}</h1>
          <p className="mt-2 font-semibold text-blue-700">{workshop.department}</p>
          <p className="mt-6 leading-8 text-slate-600">{workshop.description}</p>

          <div className="mt-8 rounded-2xl border bg-slate-50 p-6">
            <h2 className="font-bold text-[#102B4E]">Workshop Details</h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <CalendarDays size={16} className="text-blue-700" />
                {new Date(workshop.date).toLocaleString("en-PK")}
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={16} className="text-blue-700" /> {workshop.venue}
              </li>
              <li className="flex items-center gap-2">
                <Users size={16} className="text-blue-700" /> Seats available:{" "}
                {workshop.seats}
              </li>
            </ul>
          </div>
        </div>

        <div className="sticky top-24 h-fit rounded-2xl border bg-white p-6 shadow-lg">
          <p className="text-sm text-slate-500">Workshop Fee</p>
          <p className="mt-1 text-3xl font-bold text-[#102B4E]">
            Rs. {workshop.fee.toLocaleString()}
          </p>
          <Link
            href={`/workshop/${workshop.id}/register`}
            className="mt-6 block w-full rounded-lg bg-blue-700 px-5 py-3 text-center font-bold text-white hover:bg-blue-800"
          >
            Register for this Workshop
          </Link>
          <p className="mt-3 text-center text-xs text-slate-400">
            Login required to register
          </p>
        </div>
      </div>
    </main>
  );
}