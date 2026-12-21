import { Link } from "react-router-dom";
import { ArrowRight, Building2, CheckCircle2, Clock, MapPin, Phone } from "lucide-react";
import { ImageReveal, PageTransition, StaggerContainer, StaggerItem } from "../../components/animations/MotionPrimitives.jsx";
import { SafeImage } from "../../components/common/SafeImage.jsx";
import { US_CAMPUSES, US_DEPARTMENTS, US_IMAGES, US_SERVICES } from "../../data/us/hospitals.js";
import { useDocumentTitle } from "../../hooks/useDocumentTitle.js";
import { formatUSD } from "../../utils/formatters.js";

export function UsAboutPage() {
  useDocumentTitle("About Hospital", "About Northgate Medical Center — academic care across Boston and Chicago.", "us", "Northgate Medical Center");

  return (
    <PageTransition>
      <section className="py-14 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-700">Non-Profit Since 1962</span>
            <h1 className="font-display mt-3 text-4xl font-bold text-slate-900">
              Academic excellence paired with neighborhood hospital warmth.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Northgate Medical Center serves families across New England and the Midwest with 920 licensed beds,
              residency teaching programs, and multidisciplinary surgical care.
            </p>
            <ul className="mt-6 space-y-2.5 text-sm text-slate-700">
              {[
                "Magnet-recognized nursing teams across all ICU and maternity wards",
                "Transparent upfront USD billing estimates for insured and self-pay patients",
                "Integrated clinical research partnerships in cardiology and oncology",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-6">
            <ImageReveal className="overflow-hidden rounded-3xl border border-sky-100 shadow-xl">
              <SafeImage src={US_IMAGES.campusBuilding} alt="Northgate Medical Center exterior campus" className="h-96 w-full object-cover" />
            </ImageReveal>
          </div>
        </div>

        <div className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-slate-900">Our US Campuses</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {US_CAMPUSES.map((campus) => (
              <div key={campus.id} className="rounded-3xl border border-sky-100 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700">
                    <Building2 className="h-4 w-4" /> {campus.beds} Beds
                  </span>
                  <span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700">{campus.erStatus}</span>
                </div>
                <h3 className="font-display mt-3 text-xl font-bold text-slate-900">{campus.name}</h3>
                <p className="mt-2 flex items-center gap-2 text-sm text-slate-600">
                  <MapPin className="h-4 w-4 text-sky-600" /> {campus.address}
                </p>
                <p className="mt-1 flex items-center gap-2 font-mono text-xs text-slate-500">
                  <Phone className="h-4 w-4 text-teal-600" /> {campus.phone}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

export function UsDepartmentsPage() {
  useDocumentTitle("Medical Departments", "Specialized clinical departments at Northgate Medical Center.", "us", "Northgate Medical Center");

  return (
    <PageTransition>
      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-700">6 Specialized Institutes</span>
          <h1 className="font-display mt-2 text-4xl font-bold text-slate-900">Medical Departments</h1>
          <p className="mt-3 max-w-2xl text-base text-slate-600">
            Coordinated inpatient and outpatient care with upfront USD consultation estimates.
          </p>

          <StaggerContainer className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {US_DEPARTMENTS.map((dept) => (
              <StaggerItem key={dept.id} className="flex flex-col justify-between rounded-3xl border border-sky-100 bg-white p-6 shadow-sm">
                <div>
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="rounded-full bg-sky-50 px-3 py-1 text-sky-700">{dept.floor}</span>
                    <span className="font-mono text-teal-700">Wait ~{dept.waitDays}d</span>
                  </div>
                  <h2 className="font-display mt-4 text-xl font-bold text-slate-900">{dept.name}</h2>
                  <p className="mt-2 text-sm text-slate-600">{dept.summary}</p>
                  <ul className="mt-4 space-y-1.5 text-xs text-slate-700">
                    {dept.procedures.map((proc) => (
                      <li key={proc} className="flex items-center gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 text-teal-600" />
                        <span>{proc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                  <span className="font-mono text-sm font-bold text-slate-900">{formatUSD(dept.consultFeeUsd)}</span>
                  <Link to="/en-us/appointments" className="inline-flex items-center gap-1 text-xs font-semibold text-sky-700 hover:text-sky-900">
                    Book Dept <ArrowRight className="h-3.5 w-3.5" />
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

export function UsServicesPage() {
  useDocumentTitle("Medical Services", "Emergency trauma, 3T MRI diagnostics, and outpatient surgical services.", "us", "Northgate Medical Center");

  return (
    <PageTransition>
      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-700">Diagnostics &amp; Surgery</span>
          <h1 className="font-display mt-2 text-4xl font-bold text-slate-900">Medical Services</h1>
          <p className="mt-3 max-w-2xl text-base text-slate-600">
            Hospital-grade imaging, emergency triage, and same-day ambulatory surgery with transparent self-pay and insured rates.
          </p>

          <StaggerContainer className="mt-10 grid gap-8 md:grid-cols-2">
            {US_SERVICES.map((svc) => (
              <StaggerItem key={svc.id} className="overflow-hidden rounded-3xl border border-sky-100 bg-white shadow-sm">
                <SafeImage src={svc.image} alt={svc.title} className="h-56 w-full object-cover" />
                <div className="p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700">
                      <Clock className="h-3.5 w-3.5" /> {svc.turnaround}
                    </span>
                    <span className="rounded-full bg-sky-50 px-3 py-1 font-mono text-xs font-bold text-sky-800">
                      Est. {formatUSD(svc.priceUsd)}
                    </span>
                  </div>
                  <h2 className="font-display mt-3 text-2xl font-bold text-slate-900">{svc.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{svc.description}</p>
                  <Link
                    to="/en-us/appointments"
                    className="mt-5 inline-flex items-center gap-1.5 rounded-xl bg-sky-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-sky-700"
                  >
                    Schedule Service <ArrowRight className="h-3.5 w-3.5" />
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
