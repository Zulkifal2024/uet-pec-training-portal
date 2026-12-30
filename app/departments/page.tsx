
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  Building2,
  Home,
  RefreshCw,
} from "lucide-react";

interface Department {
  department_id: number;
  department_name: string;
}

interface DepartmentApiResponse {
  success: boolean;
  count: number;
  departments: Department[];
}

const departmentImages: Record<string, string> = {
  "Department of Civil Engineering": "/images/dept-civil.jpg",
  "Department of Environmental Engineering": "/images/dept-environmental.jpg",
  "Department of Electrical Engineering": "/images/dept-electrical.jpg",
  "Department of Electronics Engineering": "/images/dept-electronics.jpg",
  "Department of Biomedical Engineering Technology": "/images/dept-biomedical.jpg",
  "Department of Mechanical Engineering": "/images/dept-mechanical.jpg",
  "Department of Metallurgy & Material Engineering": "/images/dept-metallurgy.jpg",
  "Department of Energy Engineering": "/images/dept-energy.jpg",
  "Department of Mechatronics Engineering": "/images/dept-mechatronics.jpg",
  "Department of Computer Science": "/images/dept-cs.jpg",
  "Department of Computer Engineering": "/images/dept-computer-engineering.jpg",
  "Department of Software Engineering": "/images/dept-software.jpg",
  "Department of Telecommunication Engineering": "/images/dept-telecom.jpg",
  "Department of Industrial Engineering": "/images/dept-industrial.jpg",
  "Department of Humanities & Social Sciences": "/images/dept-humanities.jpg",
  "Department of Mathematical Sciences": "/images/dept-mathematical.jpg",
  "Department of Physical Sciences": "/images/dept-physical.jpg",
};

function createSlug(name: string) {
  return name
    .replace(/^Department of /, "")
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function getApiUrl() {
  if (typeof window !== "undefined") {
    return `http://${window.location.hostname}:5000`;
  }

  return "http://localhost:5000";
}

export default function DepartmentsPage() {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function fetchDepartments() {
    setLoading(true);
    setError("");

    const controller = new AbortController();

    const timeout = setTimeout(() => {
      controller.abort();
    }, 10000);

    try {
      const response = await fetch(
        `${getApiUrl()}/api/departments`,
        {
          method: "GET",
          cache: "no-store",
          signal: controller.signal,
        }
      );

      if (!response.ok) {
        throw new Error(
          `Server returned an error: ${response.status}`
        );
      }

      const data: DepartmentApiResponse = await response.json();

      if (
        data.success !== true ||
        !Array.isArray(data.departments)
      ) {
        throw new Error("Invalid department data received from server.");
      }

      setDepartments(data.departments);

    } catch (err) {
      console.error("Department API Error:", err);

      if (err instanceof Error && err.name === "AbortError") {
        setError("The server took too long to respond. Please check that your backend is running.");
      } else {
        setError(
          err instanceof Error
            ? err.message
            : "Unable to load departments. Please try again."
        );
      }

    } finally {
      clearTimeout(timeout);
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchDepartments();
  }, []);

  return (
    <main className="min-h-screen bg-slate-50">

      {/* HEADER */}

      <section className="bg-[#102B50] px-6 py-12 text-center text-white">

        <div className="mx-auto mb-8 max-w-7xl text-left">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg border border-white/40 px-4 py-2 text-sm font-semibold transition hover:bg-white hover:text-[#102B50]"
          >
            <Home size={17} />
            Back to Home
          </Link>
        </div>

        <Building2 className="mx-auto mb-5" size={42} />

        <h1 className="text-4xl font-bold">
          Academic Departments
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-blue-100">
          Explore the academic departments of UET Taxila and
          discover their professional training activities,
          workshops and development opportunities.
        </p>

      </section>

      {/* DEPARTMENTS */}

      <section className="mx-auto max-w-7xl px-6 py-16">

        {/* LOADING */}

        {loading && (
          <div className="flex flex-col items-center justify-center py-20">

            <div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-200 border-t-blue-700" />

            <p className="mt-5 font-medium text-slate-600">
              Loading departments...
            </p>

          </div>
        )}

        {/* ERROR */}

        {!loading && error && (
          <div className="py-16 text-center">

            <p className="text-lg font-semibold text-red-600">
              Unable to Load Departments
            </p>

            <p className="mx-auto mt-3 max-w-xl text-sm text-slate-600">
              {error}
            </p>

            <button
              onClick={fetchDepartments}
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#102B50] px-6 py-3 font-semibold text-white transition hover:bg-blue-900"
            >
              <RefreshCw size={17} />
              Try Again
            </button>

          </div>
        )}

        {/* DEPARTMENT GRID */}

        {!loading && !error && (
          <>

            <div className="mb-10 text-center">

              <h2 className="text-2xl font-bold text-[#102B50]">
                Explore Our Departments
              </h2>

              <p className="mt-2 text-slate-600">
                {departments.length} Academic Departments
              </p>

            </div>

            {departments.length === 0 ? (

              <p className="py-12 text-center text-slate-500">
                No departments are currently available.
              </p>

            ) : (

              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

                {departments.map((department) => {

                  const image =
                    departmentImages[department.department_name] ||
                    "/images/hero-bg.jpg";

                  const displayName =
                    department.department_name.replace(
                      "Department of ",
                      ""
                    );

                  return (

                    <div
                      key={department.department_id}
                      className="group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                    >

                      {/* IMAGE */}

                      <div className="h-56 overflow-hidden bg-slate-200">

                        <img
                          src={image}
                          alt={displayName}
                          onError={(event) => {
                            event.currentTarget.onerror = null;
                            event.currentTarget.src = "/images/hero-bg.jpg";
                          }}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        />

                      </div>

                      {/* INFORMATION */}

                      <div className="p-6">

                        <h3 className="min-h-14 text-xl font-bold text-[#102B50]">
                          {displayName}
                        </h3>

                        <Link
                          href={`/departments/${createSlug(department.department_name)}`}
                          className="mt-5 inline-flex items-center gap-2 font-semibold text-blue-800 transition hover:text-blue-600"
                        >
                          Explore Department
                          <ArrowRight size={18} />
                        </Link>

                      </div>

                    </div>

                  );

                })}

              </div>

            )}

          </>
        )}

      </section>

    </main>
  );
}
