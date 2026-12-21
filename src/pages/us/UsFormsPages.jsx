import { useState } from "react";
import { useForm } from "react-hook-form";
import { CalendarCheck2, CheckCircle2, Loader2, MapPin, Phone, UserPlus } from "lucide-react";
import { PageTransition } from "../../components/animations/MotionPrimitives.jsx";
import { useToast } from "../../components/common/ToastContext.jsx";
import { FormField } from "../../components/forms/FormField.jsx";
import { US_APPOINTMENT_SLOTS, US_INSURANCE_PROVIDERS, US_VISIT_TYPES } from "../../data/us/appointments.js";
import { US_DOCTORS } from "../../data/us/doctors.js";
import { US_CAMPUSES } from "../../data/us/hospitals.js";
import { useDocumentTitle } from "../../hooks/useDocumentTitle.js";

export function UsAppointmentsPage() {
  useDocumentTitle("Appointment Booking", "Book a physician appointment online at Northgate Medical Center.", "us", "Northgate Medical Center");
  const { notify } = useToast();
  const [booked, setBooked] = useState(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      patientName: "",
      email: "",
      doctor: US_DOCTORS[0].name,
      visitType: US_VISIT_TYPES[0],
      date: "",
      slot: US_APPOINTMENT_SLOTS[0],
      insurance: US_INSURANCE_PROVIDERS[0],
    },
  });

  async function onSubmit(values) {
    await new Promise((r) => setTimeout(r, 600));
    setBooked(values);
    notify(`US Appointment confirmed with ${values.doctor}`);
    reset();
  }

  return (
    <PageTransition>
      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-700">Online Scheduling</span>
          <h1 className="font-display mt-2 text-4xl font-bold text-slate-900">Appointment Booking</h1>
          <p className="mt-2 text-base text-slate-600">Select your specialist, clinic slot, and insurance plan.</p>

          <div className="mt-8 rounded-3xl border border-sky-100 bg-white p-6 shadow-lg sm:p-8">
            {booked ? (
              <div className="space-y-3 rounded-2xl border border-teal-200 bg-teal-50 p-6 text-slate-900">
                <div className="flex items-center gap-2 text-teal-700">
                  <CheckCircle2 className="h-6 w-6" />
                  <h2 className="font-display text-xl font-bold">Appointment Slot Reserved</h2>
                </div>
                <p className="text-sm">
                  Patient: <strong>{booked.patientName}</strong> · Physician: <strong>{booked.doctor}</strong>
                </p>
                <p className="font-mono text-xs text-slate-600">
                  {booked.date} at {booked.slot} · {booked.insurance}
                </p>
                <button
                  type="button"
                  onClick={() => setBooked(null)}
                  className="rounded-xl bg-sky-600 px-4 py-2 text-xs font-semibold text-white"
                >
                  Book Another Slot
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <FormField
                    id="us-appt-name"
                    label="Patient Full Name"
                    theme="light"
                    placeholder="Jordan Miller"
                    error={errors.patientName}
                    registerProps={register("patientName", { required: "Patient name is required." })}
                  />
                  <FormField
                    id="us-appt-email"
                    label="Email"
                    type="email"
                    theme="light"
                    placeholder="jordan@example.com"
                    error={errors.email}
                    registerProps={register("email", {
                      required: "Email is required.",
                      pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Enter a valid email." },
                    })}
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <FormField id="us-appt-doc" label="Physician" theme="light">
                    <select
                      id="us-appt-doc"
                      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900"
                      {...register("doctor")}
                    >
                      {US_DOCTORS.map((d) => (
                        <option key={d.id} value={d.name}>
                          {d.name} ({d.department})
                        </option>
                      ))}
                    </select>
                  </FormField>
                  <FormField id="us-appt-type" label="Visit Type" theme="light">
                    <select
                      id="us-appt-type"
                      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900"
                      {...register("visitType")}
                    >
                      {US_VISIT_TYPES.map((vt) => (
                        <option key={vt}>{vt}</option>
                      ))}
                    </select>
                  </FormField>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <FormField
                    id="us-appt-date"
                    label="Preferred Date"
                    type="date"
                    theme="light"
                    error={errors.date}
                    registerProps={register("date", { required: "Please select a preferred date." })}
                  />
                  <FormField id="us-appt-slot" label="Time Slot" theme="light">
                    <select
                      id="us-appt-slot"
                      className="h-[42px] w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900"
                      {...register("slot")}
                    >
                      {US_APPOINTMENT_SLOTS.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </FormField>
                  <FormField id="us-appt-ins" label="Insurance" theme="light">
                    <select
                      id="us-appt-ins"
                      className="h-[42px] w-full truncate rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900"
                      {...register("insurance")}
                    >
                      {US_INSURANCE_PROVIDERS.map((ins) => (
                        <option key={ins}>{ins}</option>
                      ))}
                    </select>
                  </FormField>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-600 py-3 text-sm font-semibold text-white transition hover:bg-sky-700 disabled:opacity-60"
                >
                  {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <CalendarCheck2 className="h-4 w-4" />}
                  {isSubmitting ? "Confirming slot…" : "Confirm US Appointment"}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

export function UsRegisterPage() {
  useDocumentTitle("Patient Registration", "Register a new patient profile at Northgate Medical Center.", "us", "Northgate Medical Center");
  const { notify } = useToast();
  const [created, setCreated] = useState(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  async function onSubmit(values) {
    await new Promise((r) => setTimeout(r, 600));
    setCreated(values);
    notify("US Patient intake profile registered (demo)");
    reset();
  }

  return (
    <PageTransition>
      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-700">Patient Intake</span>
          <h1 className="font-display mt-2 text-4xl font-bold text-slate-900">Patient Registration</h1>
          <p className="mt-2 text-base text-slate-600">Demo frontend patient registration — no real medical records are transmitted.</p>

          <div className="mt-8 rounded-3xl border border-sky-100 bg-white p-6 shadow-lg sm:p-8">
            {created ? (
              <div className="space-y-3 rounded-2xl border border-teal-200 bg-teal-50 p-6">
                <h2 className="font-display text-xl font-bold text-teal-900">MRN Pre-Registration Complete</h2>
                <p className="text-sm text-slate-700">
                  Registered <strong>{created.fullName}</strong> ({created.campus}) with primary coverage {created.insurance}.
                </p>
                <button type="button" onClick={() => setCreated(null)} className="rounded-xl bg-sky-600 px-4 py-2 text-xs font-semibold text-white">
                  Register Another Patient
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <FormField
                    id="us-reg-name"
                    label="Legal Full Name"
                    theme="light"
                    placeholder="Taylor Morgan"
                    error={errors.fullName}
                    registerProps={register("fullName", { required: "Full name is required." })}
                  />
                  <FormField
                    id="us-reg-dob"
                    label="Date of Birth"
                    type="date"
                    theme="light"
                    error={errors.dob}
                    registerProps={register("dob", { required: "Date of birth is required." })}
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <FormField
                    id="us-reg-email"
                    label="Email"
                    type="email"
                    theme="light"
                    placeholder="taylor@example.com"
                    error={errors.email}
                    registerProps={register("email", {
                      required: "Email is required.",
                      pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Invalid email." },
                    })}
                  />
                  <FormField
                    id="us-reg-phone"
                    label="US Phone"
                    type="tel"
                    theme="light"
                    placeholder="(617) 555-0123"
                    error={errors.phone}
                    registerProps={register("phone", { required: "Phone number is required." })}
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <FormField id="us-reg-campus" label="Preferred Campus" theme="light">
                    <select id="us-reg-campus" className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm" {...register("campus")}>
                      {US_CAMPUSES.map((c) => (
                        <option key={c.id} value={c.name}>{c.name}</option>
                      ))}
                    </select>
                  </FormField>
                  <FormField id="us-reg-ins" label="Insurance Carrier" theme="light">
                    <select id="us-reg-ins" className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm" {...register("insurance")}>
                      {US_INSURANCE_PROVIDERS.map((ins) => (
                        <option key={ins}>{ins}</option>
                      ))}
                    </select>
                  </FormField>
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-600 py-3 text-sm font-semibold text-white transition hover:bg-sky-700"
                >
                  {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <UserPlus className="h-4 w-4" />}
                  {isSubmitting ? "Submitting…" : "Complete Patient Registration"}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

export function UsContactPage() {
  useDocumentTitle("Contact Hospital", "Contact Northgate Medical Center campuses and admitting.", "us", "Northgate Medical Center");
  const { notify } = useToast();
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  async function onSubmit() {
    await new Promise((r) => setTimeout(r, 550));
    setSent(true);
    notify("Enquiry sent to Northgate Hospital Desk");
    reset();
  }

  return (
    <PageTransition>
      <section className="py-14 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-6 lg:col-span-5">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-700">24/7 Hospital Desks</span>
            <h1 className="font-display text-4xl font-bold text-slate-900">Contact Hospital</h1>
            {US_CAMPUSES.map((c) => (
              <div key={c.id} className="rounded-3xl border border-sky-100 bg-white p-6 shadow-sm">
                <h2 className="font-display text-lg font-bold text-slate-900">{c.name}</h2>
                <p className="mt-2 flex items-center gap-2 text-sm text-slate-600">
                  <MapPin className="h-4 w-4 text-sky-600" /> {c.address}
                </p>
                <p className="mt-1 flex items-center gap-2 font-mono text-xs text-slate-500">
                  <Phone className="h-4 w-4 text-teal-600" /> {c.phone}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-3xl border border-sky-100 bg-white p-6 shadow-lg sm:p-8 lg:col-span-7">
            <h2 className="font-display text-2xl font-bold text-slate-900">Send a Hospital Enquiry</h2>
            {sent ? (
              <div className="mt-6 rounded-2xl border border-teal-200 bg-teal-50 p-6">
                <p className="font-semibold text-teal-900">Message received by Patient Relations.</p>
                <button type="button" onClick={() => setSent(false)} className="mt-3 rounded-xl bg-sky-600 px-4 py-2 text-xs font-semibold text-white">
                  New Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <FormField
                    id="us-c-name"
                    label="Full Name"
                    theme="light"
                    placeholder="Morgan Hayes"
                    error={errors.name}
                    registerProps={register("name", { required: "Name is required." })}
                  />
                  <FormField
                    id="us-c-email"
                    label="Email"
                    type="email"
                    theme="light"
                    placeholder="morgan@example.com"
                    error={errors.email}
                    registerProps={register("email", {
                      required: "Email is required.",
                      pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Invalid email." },
                    })}
                  />
                </div>
                <FormField id="us-c-msg" label="Enquiry Details" theme="light" error={errors.message}>
                  <textarea
                    id="us-c-msg"
                    rows={4}
                    placeholder="Ask about medical records, billing estimates, or visiting hours…"
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm"
                    {...register("message", { required: "Please include a message." })}
                  />
                </FormField>
                <button type="submit" disabled={isSubmitting} className="w-full rounded-xl bg-sky-600 py-3 text-sm font-semibold text-white hover:bg-sky-700">
                  {isSubmitting ? "Sending…" : "Send Hospital Enquiry"}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
