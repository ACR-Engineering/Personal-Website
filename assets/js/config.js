/* ==========================================================================
   SITE CONTENT: edit everything here. No other file needs to change.
   Text in [square brackets] is a placeholder waiting for real details.
   Never put client names, licence numbers or other IDs on this public site.
   ========================================================================== */
window.SITE = {
  version: "0.17.2",

  profile: {
    name: "Engr. Arvin Kyle C. Roullo, RMP",
    handle: "",                      // optional, e.g. "@yourname"; empty hides it
    verified: true,
    role: "Civil/Structural Engineer · Master Plumber",
    location: "Iloilo City, Philippines",
    photo: "assets/img/profile.webp", // head-and-shoulders crop; empty shows initials
    email: "acr.engineering10@gmail.com", // public email (same as the ACR site)
    phone: "",                       // optional, e.g. "+63 9xx xxx xxxx"
    available: true,                 // shows the green "Open for projects" dot
    socials: {
      facebook: "https://www.facebook.com/akroullo/",
      linkedin: "https://www.linkedin.com/in/arvin-kyle-roullo-37ab20193/",
      website: "https://acrengineeringph.com"
    }
  },

  hero: {
    title: "Structural Design for Everyone",   // the last word is shown in the accent blue
    subtitle: "Structural design, analysis and the software I build to make both faster, grounded in NSCP, ACI 318, AISC 360 and ASCE 7.",
    cta: "Get in touch"
  },

  /* Search results: the browser-tab title and Google description for each page.
     Home uses the title and description in index.html. Keep each description under 160 characters. */
  pageMeta: {
    projects:    { title: "Projects",         description: "Structural design projects by Engr. Arvin Kyle C. Roullo: residential, commercial, institutional and government buildings in Iloilo, Panay and Negros." },
    services:    { title: "Services",         description: "Structural analysis and design, building inspection, construction management, structural BIM and evacuation simulation in Iloilo City, Philippines." },
    software:    { title: "Software",         description: "Struxion Pro and Struxion GeoFND: structural and foundation design software built by Engr. Arvin Kyle C. Roullo for NSCP 2015 practice." },
    credentials: { title: "Credentials",      description: "Licences, memberships and training of Engr. Arvin Kyle C. Roullo: licensed Civil Engineer and Registered Master Plumber in Iloilo City." },
    portfolio:   { title: "Design Portfolio", description: "Engineering design portfolio of Engr. Arvin Kyle C. Roullo: structural plans, 3D BIM models and plumbing designs from 2020 to 2026." },
    about:       { title: "About",            description: "About Engr. Arvin Kyle C. Roullo: from Government Contractual Engineer to Principal Structural Engineer of ACR Engineering, Iloilo City." },
    contact:     { title: "Contact",          description: "Contact Engr. Arvin Kyle C. Roullo of ACR Engineering, Iloilo City, for structural and plumbing design. Replies within two business days." }
  },

  /* Background: "mesh" (live stress mesh), "contour" (parametric stress contours) or "grid" (blueprint) */
  background: { mode: "mesh" },

  toolsLabel: { tag: "Design stack", title: "Software I design with" },

  tools: [
    "ETABS", "SAP2000", "SAFE", "AutoCAD", "Revit", "Python",
    "Excel", "Claude Code", "VS Code", "GitHub", "Obsidian"
  ],

  stats: [
    { value: 4,  suffix: "+",       label: "Years in practice" },
    { value: 80, suffix: "+",       label: "Structures designed" },
    { value: 10, suffix: "+",       label: "Engineering apps & spreadsheets built" },
    { value: 6,  suffix: " Storey", label: "Highest building designed" }
  ],

  /* From the ACR Engineering website (acrengineeringph.com/#projects). No client names.
     image: a photo in assets/img/projects/, or leave it out and set thumb:
     "frame" | "truss" | "plan" | "foundation" | "wall" for a blueprint drawing. */
  projects: [
    {
      code: "01", title: "5-Storey Building with Roof Deck", type: "Government Building",
      year: "Ongoing", location: "Sta. Barbara, Iloilo", image: "assets/img/projects/proj-01.webp", thumb: "frame",
      summary: "Started in 2022, with a total floor area of about 4,000+ sq.m. A reinforced concrete special moment-resisting frame on a mat foundation.",
      tags: ["RC Frame", "SMRF", "Mat Foundation"]
    },
    {
      code: "02", title: "2-Storey High-End Residence", type: "Residential",
      year: "Ongoing", location: "Oton, Iloilo", image: "assets/img/projects/proj-02.webp", thumb: "frame",
      summary: "A high-end residence with a refined modern facade and about 300+ sq.m. of floor area. Commenced in 2025.",
      tags: ["RC Frame", "SMRF", "Isolated Footing"]
    },
    {
      code: "03", title: "2-Storey Residential Building", type: "Residential",
      year: "Ongoing", location: "Oton, Iloilo", image: "assets/img/projects/proj-03.webp", thumb: "frame",
      summary: "Full structural analysis and detailed structural plans for a contemporary residence, code-compliant from foundation to roof. Commenced Q1 2026.",
      tags: ["RC Frame", "SMRF", "Isolated Footing"]
    },
    {
      code: "04", title: "Dialysis Center", type: "Institutional / Healthcare",
      year: "Ongoing", location: "Ajuy, Iloilo", image: "assets/img/projects/proj-04.webp", thumb: "plan",
      summary: "A single-storey dialysis facility: architectural layout, structural engineering and plumbing plans. Commenced Q2 2026.",
      tags: ["RC Frame", "SMRF", "Plumbing Design"]
    },
    {
      code: "05", title: "Multi-Purpose Gym", type: "Educational Institution",
      year: "Ongoing", location: "Roxas City, Capiz", image: "assets/img/projects/proj-05.webp", thumb: "truss",
      summary: "A community-driven 6.7 m × 16 m covered court for a public school. Steel truss roof design for a durable, long-span covered space.",
      tags: ["Steel Truss", "Long-Span Roof", "Covered Court"]
    }
  ],

  /* image: a screenshot in assets/img/software/ (no client names); clicking it opens it full size */
  software: [
    {
      name: "Struxion Pro", status: "In development", image: "assets/img/software/struxion-pro.webp",
      summary: "Live-linked to ETABS and STAAD.Pro. Runs NSCP 2015 and ASCE 7 drift and irregularity checks, designs concrete and steel members and foundations, and issues calculation reports.",
      stack: ["Python", "PyQt6", "ETABS"], link: ""
    },
    {
      name: "Struxion GeoFND", status: "In development", image: "assets/img/software/struxion-geofnd.webp",
      summary: "Foundation engineering from borehole logs to final design: bearing and pile capacities, soil-structure interaction analysis, and footing, mat and pile cap design to NSCP 2015.",
      stack: ["Python", "ETABS", "STAAD"], link: ""
    }
  ],
  /* Dashed "coming soon" card after the apps on the Software page; remove it to hide the card */
  softwareSoon: {
    title: "More apps on the way",
    text: "Stay tuned for more engineering applications. New tools for design, analysis and automation are in the works."
  },

  credentials: {
    badge: { title: "Civil Engineer · Master Plumber", issuer: "Licensed by PRC Philippines" },
    verifyUrl: "https://verification.prc.gov.ph/",   // PRC online licence verification
    /* Hovering a row on the Credentials page shows it in the right panel.
       icon: "building" | "plumbing" | "membership" | "education"; logo = an organisation seal shown instead of the icon;
       rating = board exam rating in %;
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
        icon: "membership", logo: "assets/img/logos/nampap.png", link: { url: "https://nampap.com/", label: "Visit nampap.com" } },
      { kind: "Education",  title: "BS Civil Engineering", badge: "BS Civil Engineering",
        issuer: "Central Philippine University", year: "2020",
        icon: "education", logo: "assets/img/logos/cpu.png", link: { url: "https://cpu.edu.ph/", label: "Visit cpu.edu.ph" } },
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
    /* From the ACR Engineering website (acrengineeringph.com/#services) */
    { title: "Structural Analysis & Design",       text: "Comprehensive structural modelling and code-compliant design for steel, concrete and composite systems." },
    { title: "Building Inspection & Assessment",   text: "Condition assessment, damage evaluation and capacity analysis of existing buildings after earthquakes, or before renovation, retrofit or expansion." },
    { title: "Construction Management",            text: "On-site supervision, management and quality assurance through every phase of construction." },
    { title: "Structural BIM Modeling",            text: "Detailed structural and multidisciplinary BIM models for visualisation, coordination, clash detection and constructability review." },
    { title: "Evacuation Simulation",              text: "Performance-based, agent-based evacuation studies: occupant movement, egress efficiency, crowd behaviour and emergency scenarios." },
    { title: "Other Services",                     text: "Multidisciplinary engineering beyond core structural design: planning, analysis, documentation and construction support." }
  ],

  /* Contact page: left card = how to reach me (same details as the ACR site, own wording);
     right card = inquiry form posted to Formspree (same form as the ACR site, text only). */
  contact: {
    tag: "Start a project",
    title: "Got plans on the table? Let's make them stand.",
    text: "Tell me what you're building, where, and when you need it. I read every brief myself and reply within two business days with a proposed scope and timeline.",
    office: ["ACR Engineering", "Iloilo City, Philippines 5000"],
    socials: [
      { icon: "instagram", label: "instagram.com/acrengineering",  url: "https://www.instagram.com/acrengineering/" },
      { icon: "facebook",  label: "facebook.com/acrengineering10", url: "https://www.facebook.com/acrengineering10" }
    ],
    form: {
      action: "https://formspree.io/f/xnjrvkdr",
      subject: "New Project Inquiry - Portfolio Website"
    }
  },

  /* Design Portfolio: the A3 portfolio PDF shown as a flip book (read as spreads: cover, 2-3, 4-5 ... back cover).
     Pages are WebP images made from the PDF: assets/img/portfolio/page-01.webp ... page-NN.webp.
     Check every page for client names, licence numbers, signatures and QR codes before publishing. */
  portfolio: {
    title: "Engineering Portfolio",
    edition: "Selected works 2020–2026",
    folder: "assets/img/portfolio/",
    pages: 30
  },

  about: {
    /* Written for search: name, licences, firm, building types and places people search for.
       label = small heading above the text; intro = first (bold) paragraph; paragraphs = the rest. */
    label: "Where I started",
    intro: "I am a licensed Civil Engineer and Registered Master Plumber. I began my career as a Government Contractual Engineer, working on cost estimates, bridge condition inspections, and the design of public buildings and evacuation centers. I then moved into private design and consultancy. Today I am the Owner and Principal Structural Engineer of ACR Engineering in Iloilo City, designing residential, commercial, educational and government structures across Panay, Negros and the wider Philippines.",
    paragraphs: [
      "Through a network of associates, ACR Engineering delivers the full design package: architectural, structural, plumbing, electrical and mechanical. We also provide cost estimating, material quantity take-off, structural retrofitting, and agent-based evacuation simulation for public and high-occupancy buildings. My own work covers analysis and member design, reinforced concrete and steel detailing, and plumbing and sanitary systems, all built on 3D Building Information Modeling (BIM) rather than 2D drafting. Every drawing in this portfolio comes from a project I designed and documented. I am now bringing agentic AI tools into the workflow to deliver faster and with more care for every client."
    ],
    process: [],                     // optional step cards along the bottom, e.g. { step: "Model", text: "..." }; empty hides them
    codes: []                        // optional chips under the numbers; empty hides them
  }
};
