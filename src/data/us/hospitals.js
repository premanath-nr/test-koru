export const US_IMAGES = {
  hospitalHero: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80",
  surgicalSuite: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=1200&q=80",
  icuWing: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1200&q=80",
  campusBuilding: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1200&q=80",
  diagnostics: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80",
  clinicalCare: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?auto=format&fit=crop&w=1200&q=80",
};

export const US_CAMPUSES = [
  {
    id: "boston-main",
    name: "Northgate Main Medical Campus",
    city: "Boston, MA",
    address: "450 Longwood Medical Ave, Boston, MA 02115",
    phone: "(617) 555-0190",
    beds: 640,
    erStatus: "Level I Trauma · Open 24/7",
  },
  {
    id: "chicago-heart",
    name: "Northgate Midwest Heart & Ortho Institute",
    city: "Chicago, IL",
    address: "210 E Superior St, Chicago, IL 60611",
    phone: "(312) 555-0144",
    beds: 280,
    erStatus: "Cardiac Urgent Triage · Open 24/7",
  },
];

export const US_HOSPITAL_STATS = [
  { label: "Licensed Inpatient Beds", value: 920, suffix: "+" },
  { label: "Board-Certified Specialists", value: 340, suffix: "+" },
  { label: "Annual Outpatient Visits", value: 480, suffix: "K+" },
  { label: "Magnet Nursing Rating", value: 98, suffix: "%" },
];

export const US_DEPARTMENTS = [
  {
    id: "cardiology",
    name: "Cardiology & Cardiothoracic Surgery",
    floor: "Pavilion A · Level 4",
    waitDays: 2,
    head: "Dr. Elena Vance, MD, FACC",
    summary: "Non-invasive echocardiography, TAVR valve replacement, electrophysiology, and heart failure clinics.",
    procedures: ["3D Cardiac MRI", "Robotic Mitral Repair", "Coronary Angiography"],
    consultFeeUsd: 280,
  },
  {
    id: "neurology",
    name: "Neurology & Comprehensive Stroke Center",
    floor: "Pavilion B · Level 6",
    waitDays: 3,
    head: "Dr. Marcus Holloway, MD, PhD",
    summary: "24/7 thrombectomy stroke intervention, epilepsy monitoring, and movement disorder neurosurgery.",
    procedures: ["Neuro-ICU Telemetry", "Deep Brain Stimulation", "EEG Video Monitoring"],
    consultFeeUsd: 310,
  },
  {
    id: "orthopedics",
    name: "Orthopedics & Sports Medicine",
    floor: "Pavilion C · Level 2",
    waitDays: 1,
    head: "Dr. Hannah Brooks, MD",
    summary: "MAKO robotic knee and hip arthroplasty, ACL reconstruction, and spine rehabilitation.",
    procedures: ["Robotic Joint Replacement", "Arthroscopic Labrum Repair", "Sports Biomechanics Lab"],
    consultFeeUsd: 250,
  },
  {
    id: "pediatrics",
    name: "Pediatrics & Level IV NICU",
    floor: "Family Pavilion · Level 3",
    waitDays: 1,
    head: "Dr. David Chen, MD, FAAP",
    summary: "Neonatal intensive care, pediatric cardiology, and adolescent preventive wellness.",
    procedures: ["Level IV Neonatal ICU", "Pediatric Allergy Testing", "Developmental Screenings"],
    consultFeeUsd: 210,
  },
  {
    id: "oncology",
    name: "Precision Oncology & Hematology",
    floor: "Cancer Tower · Level 5",
    waitDays: 2,
    head: "Dr. Claire Sterling, MD",
    summary: "Genomic tumor profiling, targeted immunotherapy infusions, and stereotactic radiosurgery.",
    procedures: ["CAR-T Cellular Therapy", "Next-Gen Genomic Panel", "Proton Beam Planning"],
    consultFeeUsd: 340,
  },
  {
    id: "radiology",
    name: "Diagnostic Imaging & Interventional Radiology",
    floor: "Diagnostic Wing · Level 1",
    waitDays: 1,
    head: "Dr. Samuel Okafor, MD",
    summary: "Same-day 3-Tesla MRI, dual-source CT angiography, and image-guided biopsies.",
    procedures: ["3T Whole-Body MRI", "Low-Dose Lung CT", "PET-CT Oncology Staging"],
    consultFeeUsd: 420,
  },
];

export const US_SERVICES = [
  {
    id: "er-trauma",
    title: "24/7 Level I Emergency & Trauma Care",
    priceUsd: 450,
    turnaround: "Immediate Triage (< 8 min)",
    image: US_IMAGES.icuWing,
    description: "Dedicated helipad, resuscitation bays, and rapid stroke/STEMI activation teams.",
  },
  {
    id: "mri-suite",
    title: "Same-Day 3T MRI & CT Imaging",
    priceUsd: 680,
    turnaround: "Radiologist Report in 4 Hours",
    image: US_IMAGES.diagnostics,
    description: "High-field quiet bore MRI suites with direct patient portal image sharing.",
  },
  {
    id: "ambulatory-surgery",
    title: "Minimally Invasive Outpatient Surgery",
    priceUsd: 1850,
    turnaround: "Same-Day Discharge",
    image: US_IMAGES.surgicalSuite,
    description: "Robotic-assisted orthopedic, laparoscopic, and ophthalmic surgical suites.",
  },
  {
    id: "executive-health",
    title: "Comprehensive Executive Physical",
    priceUsd: 950,
    turnaround: "Half-Day Campus Itinerary",
    image: US_IMAGES.clinicalCare,
    description: "Cardiac stress echo, full metabolic panel, cancer screening, and physician consult.",
  },
];
