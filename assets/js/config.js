/* ==========================================================================
   SITE CONTENT: edit everything here. No other file needs to change.
   Text in [square brackets] is a placeholder waiting for real details.
   Never put client names, licence numbers or other IDs on this public site.
   ========================================================================== */
window.SITE = {
  version: "0.6.1",

  profile: {
    name: "Engr. Arvin Kyle C. Roullo, RMP",
    handle: "",                      // optional, e.g. "@yourname"; empty hides it
    verified: true,
    role: "Structural Engineer · Founder",
    location: "Iloilo City, Philippines",
    photo: "",                       // e.g. "assets/img/profile.jpg"; empty shows initials
    email: "hello@example.com",      // [your public email]
    phone: "",                       // optional, e.g. "+63 9xx xxx xxxx"
    available: true,                 // shows the green "Open for projects" dot
    socials: {
      facebook: "#",
      linkedin: "#",
      github: "https://github.com/KyleChua10",
      website: "https://acrengineeringph.com"
    }
  },

  hero: {
    title: "Design it right. Build it to last.",
    subtitle: "Structural design, analysis and the software I build to make both faster, grounded in NSCP, ACI 318, AISC 360 and ASCE 7.",
    cta: "Get in touch"
  },

  /* Background: "mesh" (live stress mesh), "contour" (parametric stress contours) or "grid" (blueprint) */
  background: { mode: "mesh" },

  tools: [
    "ETABS", "SAP2000", "SAFE", "AutoCAD", "Revit", "Python",
    "Excel", "Claude Code", "VS Code", "GitHub", "Obsidian"
  ],

  stats: [
    { value: 5,  suffix: "+", label: "Years in practice" },        // [edit]
    { value: 50, suffix: "+", label: "Structures designed" },      // [edit]
    { value: 3,  suffix: "",  label: "Engineering apps built" },
    { value: 4,  suffix: "",  label: "Design codes in daily use" }
  ],

  /* thumb: "frame" | "truss" | "plan" | "foundation" | "wall", or set image: "assets/img/xxx.jpg" */
  projects: [
    {
      code: "P-2026-001", title: "3-Storey RC Moment Frame", type: "Residential",
      year: "2026", location: "Iloilo", thumb: "frame",
      summary: "[Short description] Seismic analysis in ETABS, SMRF beam and column design to NSCP 2015.",
      tags: ["ETABS", "NSCP 2015", "SMRF"]
    },
    {
      code: "P-2026-002", title: "Long-Span Steel Roof Truss", type: "Commercial",
      year: "2026", location: "Iloilo", thumb: "truss",
      summary: "[Short description] Truss design and connection detailing to AISC 360.",
      tags: ["SAP2000", "AISC 360"]
    },
    {
      code: "P-2025-003", title: "Mat Foundation Design", type: "Commercial",
      year: "2025", location: "Panay", thumb: "foundation",
      summary: "[Short description] Mat foundation on soft soil, punching shear and settlement checks.",
      tags: ["SAFE", "ACI 318"]
    },
    {
      code: "P-2025-004", title: "Structural Assessment & Retrofit", type: "Institutional",
      year: "2025", location: "Western Visayas", thumb: "plan",
      summary: "[Short description] Condition survey, as-built model and retrofit scheme.",
      tags: ["Assessment", "Retrofit"]
    }
  ],

  software: [
    {
      name: "StructAnalyzerPro", status: "In development",
      summary: "ETABS post-processor: drift and irregularity checks, 3D model view, and RC beam, column, shear wall and slab design with A4 PDF calc reports.",
      stack: ["Python", "PyQt6", "ETABS"], link: ""
    },
    {
      name: "etabs-tools", status: "Internal tool",
      summary: "Reads any ETABS .accdb database: tables, summaries, checks and exports in one command.",
      stack: ["Python", "SQL"], link: ""
    },
    {
      name: "ACR Engineering Website", status: "Live",
      summary: "The firm's website, hand-built and hosted on GitHub Pages.",
      stack: ["HTML", "CSS", "JS"], link: "https://acrengineeringph.com"
    }
  ],

  credentials: {
    badge: { title: "Civil Engineer · Master Plumber", issuer: "Licensed by PRC Philippines" },
    verifyUrl: "https://verification.prc.gov.ph/",   // PRC online licence verification
    /* Hovering a row on the Credentials page shows it in the right panel.
       icon: "building" | "plumbing" | "membership" | "education"; rating = board exam rating in %;
       verify: true shows the PRC verification button; link adds a website button;
       gallery: true shows the certificate slideshow below instead of a badge. */
    items: [
      { kind: "Licence",    title: "Civil Engineer", badge: "Licensed Civil Engineer",
        issuer: "Professional Regulation Commission", year: "2021",
        icon: "building", rating: 86.6, verify: true },
      { kind: "Licence",    title: "Master Plumber", badge: "Registered Master Plumber",
        issuer: "Professional Regulation Commission", year: "2022",
        icon: "plumbing", rating: 78.2, verify: true },
      { kind: "Membership", title: "NAMPAP", badge: "NAMPAP Member",
        issuer: "National Master Plumbers Association of the Philippines", year: "Member",
        icon: "membership", link: { url: "https://nampap.com/", label: "Visit nampap.com" } },
      { kind: "Education",  title: "BS Civil Engineering", badge: "BS Civil Engineering",
        issuer: "Central Philippine University", year: "2020",
        icon: "education", link: { url: "https://cpu.edu.ph/", label: "Visit cpu.edu.ph" } },
      { kind: "Training",   title: "Trainings & Certifications", issuer: "ASEP, PICE, XStructures, MIDAS", year: "2020–2026",
        gallery: true }
    ],

    /* Certificate images (made from the PDFs), newest first. Folder: assets/img/certificates/ */
    certificates: [
      { file: "cert-01.webp", title: "From Hazards to Design Loads", org: "ASEP Webinar Series W03", date: "Oct 2026" },
      { file: "cert-02.webp", title: "Structural Dynamics: Wind and Earthquake Excitation", org: "ASEP Webinar Series W02", date: "Sep 2026" },
      { file: "cert-03.webp", title: "Python and Agentic Coding for Structural Engineering", org: "ASEP Webinar Series W01", date: "Aug 2026" },
      { file: "cert-04.webp", title: "DMPR Volunteer Responder", org: "ASEP", date: "Jul 2026" },
      { file: "cert-05.webp", title: "Disaster Mitigation, Preparedness and Response Training", org: "ASEP", date: "Jul 2026" },
      { file: "cert-06.webp", title: "PICE Midyear National Convention", org: "PICE", date: "May 2026" },
      { file: "cert-07.webp", title: "AI-Assisted Python Programming for Engineers", org: "XStructures", date: "Apr 2026" },
      { file: "cert-08.webp", title: "Design Winds: Interpreting Wind Speeds", org: "ASEP", date: "Apr 2026" },
      { file: "cert-09.webp", title: "Structural Engineering Technical Talk", org: "ASEP", date: "Apr–May 2026" },
      { file: "cert-10.webp", title: "Performance-Based Seismic Design", org: "ASEP", date: "Mar 2026" },
      { file: "cert-11.webp", title: "PICE Midyear National Convention", org: "PICE", date: "Jun 2025" },
      { file: "cert-12.webp", title: "22nd ASEP International Convention", org: "ASEP", date: "May 2025" },
      { file: "cert-13.webp", title: "Design of Steel Special Moment Frames", org: "ASEP", date: "Apr 2025" },
      { file: "cert-14.webp", title: "Seismic Assessment and Retrofitting with Seismic Isolation", org: "XStructures × DPWH", date: "Mar 2025" },
      { file: "cert-15.webp", title: "IDEA StatiCa and SeismoBuild", org: "XStructures × DPWH", date: "Mar 2025" },
      { file: "cert-16.webp", title: "IDEA StatiCa Connection Design", org: "XStructures × DPWH", date: "Mar 2025" },
      { file: "cert-17.webp", title: "Bridge and Building Analysis and Design Using MIDAS", org: "MIDAS", date: "Mar 2025" },
      { file: "cert-18.webp", title: "PICE 50th National Convention", org: "PICE", date: "Oct 2024" },
      { file: "cert-19.webp", title: "RC Building Analysis and Design in ETABS", org: "XStructures", date: "Oct 2024" },
      { file: "cert-20.webp", title: "Geo-Structural Design: Challenges, Solutions and Innovations", org: "ASEP", date: "Jun 2024" },
      { file: "cert-21.webp", title: "Mid-Rise RC (5-Storey) Building Design", org: "XStructures", date: "Jan 2023" },
      { file: "cert-22.webp", title: "Seismic Assessment and Retrofitting of RC Buildings", org: "XStructures", date: "Jan 2023" },
      { file: "cert-23.webp", title: "PICE 48th National Convention", org: "PICE", date: "Nov 2022" },
      { file: "cert-24.webp", title: "Technical Seminar on Reinforced Concrete Building Design", org: "ASEP", date: "Feb 2020" }
    ]
  },

  services: [
    { title: "Structural Design",              text: "Reinforced concrete and steel buildings designed to NSCP 2015, ACI 318 and AISC 360." },
    { title: "Analysis & Modelling",           text: "ETABS and SAP2000 models with seismic and wind loads to ASCE 7 / NSCP." },
    { title: "Plan Checking & Peer Review",    text: "Independent review of drawings, calculations and models." },
    { title: "Assessment & Retrofit",          text: "Condition surveys, capacity checks and practical retrofit schemes." },
    { title: "Foundation Design",              text: "Isolated, combined and mat foundations from the soil report up." },
    { title: "Engineering Automation",         text: "Custom tools that turn hours of spreadsheet work into a button." }
  ],

  testimonials: [
    { name: "Client 1", role: "[Role] · Residential", quote: "[A short quote from a client about working together.]" },
    { name: "Client 2", role: "[Role] · Commercial",  quote: "[A short quote from a client about working together.]" },
    { name: "Client 3", role: "[Role] · Contractor",  quote: "[A short quote from a client about working together.]" }
  ],

  about: {
    intro: "I'm a structural engineer who runs my own practice and builds software on the side. I care about structures that are safe, economical and buildable, and about calculations anyone can follow line by line.",
    paragraphs: [
      "[Paragraph about your background: where you studied, how you started, the kind of projects you take on.]",
      "[Paragraph about what drives you: code-compliant design, clear documentation and tools that remove repetitive work.]"
    ],
    process: [
      { step: "Understand", text: "Site, architecture, soil and budget first." },
      { step: "Model",      text: "Loads and a clean analytical model." },
      { step: "Design",     text: "Every member checked against the code." },
      { step: "Document",   text: "Drawings and calc reports you can audit." }
    ],
    codes: ["NSCP 2015", "ACI 318", "AISC 360", "ASCE 7"]
  }
};
