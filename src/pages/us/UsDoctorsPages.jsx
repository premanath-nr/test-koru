import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CalendarCheck2, GraduationCap, MapPin, ShieldCheck, Star } from "lucide-react";
import { PageTransition, StaggerContainer, StaggerItem } from "../../components/animations/MotionPrimitives.jsx";
import { SafeImage } from "../../components/common/SafeImage.jsx";
import { SearchForm } from "../../components/forms/SearchForm.jsx";
import { US_DOCTORS } from "../../data/us/doctors.js";
import { useDocumentTitle } from "../../hooks/useDocumentTitle.js";
import { formatUSD } from "../../utils/formatters.js";

const SPECIALTIES = ["All", "Cardiology", "Neurology", "Orthopedics", "Pediatrics"];

export function UsDoctorsPage() {
  useDocumentTitle("Doctors Directory", "Browse board-certified US specialists at Northgate Medical Center.", "us", "Northgate Medical Center");
  const [specialty, setSpecialty] = useState("All");
  const [query, setQuery] = useState("");

  const doctors = useMemo(() => {
    const q = query.trim().toLowerCase();
    return US_DOCTORS.filter((doc) => {
      const spMatch = specialty === "All" || doc.department === specialty;
      const qMatch = !q || doc.name.toLowerCase().includes(q) || doc.campus.toLowerCase().includes(q);
      return spMatch && qMatch;
    });
  }, [specialty, query]);

  return (
    <PageTransition>
      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-700">Physician Network</span>
              <h1 className="font-display mt-2 text-4xl font-bold text-slate-900">Doctors Directory</h1>
              <p className="mt-2 text-base text-slate-600">Select a specialist to view credentials, accepted insurance, and clinic hours.</p>
            </div>
            <div className="w-full lg:w-80">
              <SearchForm theme="light" buttonClass="bg-sky-600 text-white hover:bg-sky-700" value={query} onSearch={setQuery} placeholder="Search doctor or city…" />
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {SPECIALTIES.map((sp) => (
              <button
                key={sp}
                type="button"
                onClick={() => setSpecialty(sp)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  specialty === sp
                    ? "bg-sky-600 text-white"
                    : "border border-slate-200 bg-white text-slate-700 hover:border-sky-300"
                }`}
              >
                {sp}
              </button>
            ))}
          </div>

          <StaggerContainer key={`${specialty}-${query}`} className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {doctors.map((doc) => (
              <StaggerItem key={doc.id} className="flex flex-col justify-between overflow-hidden rounded-3xl border border-sky-100 bg-white shadow-sm">
                <div>
                  <SafeImage src={doc.image} alt={doc.name} className="h-60 w-full object-cover object-top" />
                  <div className="p-5">
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className="text-teal-700">{doc.department}</span>
                      <span className="inline-flex items-center gap-1 text-amber-600">
                        <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" /> {doc.rating}
                      </span>
                    </div>
                    <h2 className="font-display mt-2 text-lg font-bold text-slate-900">{doc.name}</h2>
                    <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                      <MapPin className="h-3.5 w-3.5 text-sky-600" /> {doc.campus}
                    </p>
                    <p className="mt-2 font-mono text-xs font-semibold text-sky-700">
                      Consult: {formatUSD(doc.consultFeeUsd)}
                    </p>
                  </div>
                </div>
                <div className="border-t border-slate-100 p-4">
                  <Link
                    to={`/en-us/doctors/${doc.id}`}
                    className="block w-full rounded-xl bg-sky-600 py-2.5 text-center text-xs font-semibold text-white transition hover:bg-sky-700"
                  >
                    View Full Profile
                  </Link>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </PageTransition>
  );
}

export function UsDoctorProfilePage() {
  const { doctorId } = useParams();
  const doctor = US_DOCTORS.find((item) => item.id === doctorId) || US_DOCTORS[0];
  useDocumentTitle(doctor.name, doctor.bio, "us", "Northgate Medical Center");

  return (
    <PageTransition>
      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link to="/en-us/doctors" className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:text-sky-900">
            <ArrowLeft className="h-4 w-4" /> Back to Doctors Directory
          </Link>

          <div className="mt-6 grid gap-8 rounded-3xl border border-sky-100 bg-white p-6 shadow-lg sm:p-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <SafeImage src={doctor.image} alt={doctor.name} className="h-80 w-full rounded-2xl object-cover object-top" />
              <div className="mt-4 rounded-2xl bg-sky-50 p-4 text-xs text-slate-700">
                <p className="font-semibold text-sky-900">Next Available Clinic Slot</p>
                <p className="mt-1 font-mono text-teal-700">{doctor.nextAvailable}</p>
              </div>
            </div>

            <div className="space-y-5 md:col-span-7">
              <div>
                <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700">
                  {doctor.department} · {doctor.experienceYears} yrs exp
                </span>
                <h1 className="font-display mt-3 text-3xl font-bold text-slate-900">{doctor.name}</h1>
                <p className="mt-1 text-sm text-slate-500">{doctor.campus}</p>
              </div>

              <p className="text-sm leading-relaxed text-slate-600">{doctor.bio}</p>

              <div className="space-y-2 text-sm text-slate-700">
                <p className="flex items-start gap-2">
                  <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
                  <span>{doctor.education}</span>
                </p>
                <p className="flex items-start gap-2">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                  <span>Accepted Insurance: {doctor.insurance.join(", ")}</span>
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">
                <div>
                  <p className="text-xs text-slate-500">Consultation Fee</p>
                  <p className="font-mono text-xl font-bold text-slate-900">{formatUSD(doctor.consultFeeUsd)}</p>
                </div>
                <Link
                  to="/en-us/appointments"
                  className="inline-flex items-center gap-2 rounded-2xl bg-sky-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-700"
                >
                  <CalendarCheck2 className="h-4 w-4" /> Book Appointment
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
