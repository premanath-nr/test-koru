import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Activity, ArrowRight, CalendarCheck2, HeartPulse, MapPin, ShieldCheck, Stethoscope } from "lucide-react";
import {
  AnimatedCounter,
  ImageReveal,
  PageTransition,
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
} from "../../components/animations/MotionPrimitives.jsx";
import { SafeImage } from "../../components/common/SafeImage.jsx";
import { US_DOCTORS } from "../../data/us/doctors.js";
import { US_DEPARTMENTS, US_HOSPITAL_STATS, US_IMAGES } from "../../data/us/hospitals.js";
import { useDocumentTitle } from "../../hooks/useDocumentTitle.js";
import { formatUSD } from "../../utils/formatters.js";

export function UsHomePage() {
  useDocumentTitle("Hospital Home", "Northgate Medical Center — US hospital care, emergency trauma, and specialist booking.", "us", "Northgate Medical Center");

  return (
    <PageTransition>
      {/* Hero */}
      <section className="grid-bg-light relative overflow-hidden bg-gradient-to-b from-white via-sky-50/70 to-[#f4f9fd] py-14 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-sky-700"
            >
              <HeartPulse className="h-3.5 w-3.5 text-teal-600" />
              Level I Academic Medical Center · Boston &amp; Chicago
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 }}
              className="font-display mt-5 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]"
            >
              Compassionate US hospital care backed by{" "}
              <span className="text-sky-600">clinical precision.</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.14 }}
              className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg"
            >
              Same-week specialist consultations, 24/7 Level I trauma triage, and transparent USD fee estimates across
              cardiology, neurology, orthopedics, and pediatrics.
            </motion.p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/en-us/appointments"
                className="inline-flex items-center gap-2 rounded-2xl bg-sky-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-sky-600/25 transition hover:bg-sky-700"
              >
                <CalendarCheck2 className="h-4 w-4" />
                Book Appointment
              </Link>
              <Link
                to="/en-us/doctors"
                className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 transition hover:border-sky-300 hover:bg-sky-50"
              >
                Find a Physician <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-5 text-xs font-medium text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-teal-600" />
                Joint Commission Accredited
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Activity className="h-4 w-4 text-sky-600" />
                ER Wait Time &lt; 8 mins
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-teal-600" />
                Boston, MA &amp; Chicago, IL
              </span>
            </div>
          </div>

          <div className="relative lg:col-span-6">
            <ImageReveal className="overflow-hidden rounded-3xl border border-sky-100 shadow-2xl">
              <SafeImage
                src={US_IMAGES.hospitalHero}
                alt="Northgate Medical Center lobby and inpatient pavilion"
                className="h-[400px] w-full object-cover sm:h-[460px]"
              />
            </ImageReveal>
            <div className="mt-4 rounded-2xl border border-teal-200 bg-white/95 p-4 shadow-xl backdrop-blur-md sm:absolute sm:-bottom-5 sm:left-6 sm:mt-0 sm:w-80">
              <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">Emergency Dispatch Live</p>
              <p className="mt-1 text-sm font-semibold text-slate-900">24/7 Trauma &amp; Stroke Activation</p>
              <p className="mt-0.5 font-mono text-xs text-slate-500">Boston Main · 640 Inpatient Beds</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="border-y border-sky-100 bg-white">
        <StaggerContainer className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-10 sm:px-6 lg:grid-cols-4 lg:px-8">
          {US_HOSPITAL_STATS.map((item) => (
            <StaggerItem key={item.label} className="rounded-2xl border border-sky-100 bg-sky-50/50 p-5">
              <p className="font-display text-3xl font-bold text-sky-700">
                <AnimatedCounter value={item.value} suffix={item.suffix} />
              </p>
              <p className="mt-1 text-xs font-medium text-slate-600">{item.label}</p>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      {/* Featured Departments */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-700">Clinical Centers</p>
              <h2 className="font-display mt-2 text-3xl font-bold text-slate-900">Medical Departments</h2>
            </div>
            <Link to="/en-us/departments" className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 hover:text-sky-900">
              All 6 Departments <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <StaggerContainer className="mt-8 grid gap-6 md:grid-cols-3">
            {US_DEPARTMENTS.slice(0, 3).map((dept) => (
              <StaggerItem key={dept.id} className="rounded-3xl border border-sky-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="rounded-full bg-sky-50 px-3 py-1 text-sky-700">{dept.floor}</span>
                  <span className="font-mono text-teal-700">{formatUSD(dept.consultFeeUsd)} consult</span>
                </div>
                <h3 className="font-display mt-4 text-xl font-bold text-slate-900">{dept.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{dept.summary}</p>
                <p className="mt-4 text-xs font-medium text-slate-500">Chief: {dept.head}</p>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Featured Physicians */}
      <section className="bg-sky-950 py-16 text-white lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-300">Medical Staff</p>
              <h2 className="font-display mt-2 text-3xl font-bold">Meet Our Specialists</h2>
            </div>
            <Link to="/en-us/doctors" className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-300 hover:text-white">
              Browse Doctors Directory <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <StaggerContainer className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {US_DOCTORS.map((doc) => (
              <StaggerItem key={doc.id} className="overflow-hidden rounded-3xl border border-sky-800 bg-sky-900/50">
                <SafeImage src={doc.image} alt={doc.name} className="h-56 w-full object-cover object-top" />
                <div className="p-5">
                  <span className="text-xs font-semibold text-teal-300">{doc.department}</span>
                  <h3 className="font-display mt-1 text-lg font-bold text-white">{doc.name}</h3>
                  <p className="mt-1 text-xs text-sky-200/80">{doc.campus} · {doc.nextAvailable}</p>
                  <Link
                    to={`/en-us/doctors/${doc.id}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-sky-300 hover:text-white"
                  >
                    <Stethoscope className="h-3.5 w-3.5" /> View Profile
                  </Link>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <ScrollReveal className="mt-12 flex flex-col items-start justify-between gap-6 rounded-3xl border border-teal-500/30 bg-gradient-to-r from-sky-900 to-teal-900 p-8 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-2xl font-bold">New Patient at Northgate?</h3>
              <p className="mt-1 text-sm text-sky-100/80">Register your demographics and insurance online before arrival.</p>
            </div>
            <Link
              to="/en-us/register"
              className="rounded-2xl bg-white px-6 py-3 text-sm font-semibold text-sky-950 transition hover:bg-sky-50"
            >
              Patient Registration
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </PageTransition>
  );
}
