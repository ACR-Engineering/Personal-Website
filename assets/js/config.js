/* ==========================================================================
   SITE CONTENT: edit everything here. No other file needs to change.
   Text in [square brackets] is a placeholder waiting for real details.
   Never put client names, licence numbers or other IDs on this public site.
   ========================================================================== */
window.SITE = {
  version: "0.5.0",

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
       icon: "building" | "plumbing" | "education"; rating = board exam rating in %;
       verify: true shows the PRC verification button. Never put licence numbers here. */
    items: [
      { kind: "Licence",   title: "Civil Engineer", badge: "Licensed Civil Engineer",
        issuer: "Professional Regulation Commission", year: "2021",
        icon: "building", rating: 86.6, verify: true },
      { kind: "Licence",   title: "Master Plumber", badge: "Registered Master Plumber",
        issuer: "Professional Regulation Commission", year: "2022",
        icon: "plumbing", rating: 78.2, verify: true },
      { kind: "Education", title: "BS Civil Engineering", badge: "BS Civil Engineering",
        issuer: "Central Philippine University", year: "2020",
        icon: "education" }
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
