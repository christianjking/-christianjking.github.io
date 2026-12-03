// ✏️ Edit this file to customize your whole site. No other file needs to change.
window.SITE = {
  name: "Christian King",
  role: "Civil Engineering Student @ University of Toronto",
  tagline: "Design for the people, build to last.",
  location: "Mississauga, Ontario",
  email: "christian.king@mail.utoronto.ca",
  resume: "CHRISTIAN_KING_Resume.pdf", // e.g. "resume.pdf" (put the file in this folder). Leave "" to hide.
  links: [
    { label: "GitHub", url: "https://christianjking.github.io/-christianjking.github.io/" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/christian-king-28j/" }
  ],

  // Look and feel. Fonts are any Google Fonts family names.
  theme: {
    accent: "#002079",      // light mode accent
    accentDark: "#599ae4",  // dark mode accent
    headingFont: "PT Serif",
    bodyFont: "IBM Plex Sans"
  },

   // Home page background and motion. Everything switches off for visitors who ask their device to reduce motion.
  effects: {
    background: "video", // "video" | "gif" | "animated" (soft drifting color glow) | "none"
    video: "11300218-hd_1920_1080_24fps",              // for "video": e.g. "media/background.mp4" (muted, looping, 10-20 s, under ~10 MB)
    image: "",              // for "gif": e.g. "media/background.gif"
    poster: "",             // optional still image: shown while a video loads, and to reduce-motion visitors
    mediaOpacity: 0.45,     // 0 = hidden, 1 = full strength. Lower keeps your name readable
    intro: true,            // photo, name and one-liner fade up when the page opens
    reveal: true            // sections, cards and jobs fade in as you scroll
  },
  
  // Reorder, remove or add sections: about, projects, experience, skills, contact
  sections: ["about", "experience", "projects", "labs", "skills", "contact"],

  about: [
    "Currently enrolled in the Civil Engineering Program + PEY co-op at the University of Toronto with an interest in structural analysis and sustainable materials. I enjoy trying new things, learning new skills, and working alongside others. In my experience, I have given back to the community through fundraisers, coaching, and teaching; helping others is something I strongly value. I aspire to bridge my engineering skills and my desire to serve the community.",
    "Overall, I am a committed and passionate engineering undergraduate eager to make my mark on the world for the better."
  ],

  projects: [
    {
      title: "Aguas Calientes Suspended Footbridge",
      year: "2025-26",
      role: "On-site Design Manager",
      status: "Complete",
      summary: "65.5m span footbridge built in the rural community of Aguas Calientes, Peruvian-Bolivian border.",
      stack: ["Work", "PowerPoint", "AutoCAD", "Excel"],
      metrics: [{ label: "Span", value: "65.5m" }, { label: "Population Serviced", value: "+200" }],
      image: "images/_DSC1765.jpg", // optional, e.g. "images/irrigation.jpg"
    },
    {
      title: "Cable-Driven Camera Rig",
      year: "2024",
      role: "Mechanical & controls",
      status: "Prototype",
      summary: "Four-axis cable rig with closed-loop tension control for smooth indoor tracking shots.",
      stack: ["Python", "Fusion 360", "PID control", "Stepper drives"],
      metrics: [{ label: "Positioning error", value: "± 2 mm" }],
      links: []
    },
    {
      title: "Heat Exchanger Redesign",
      year: "2023",
      role: "Analyst",
      status: "In service",
      summary: "CFD-guided redesign of a plate heat exchanger that cut pressure drop without losing capacity.",
      stack: ["ANSYS Fluent", "MATLAB", "GD&T"],
      metrics: [{ label: "Pressure drop", value: "−18 %" }],
      links: []
    }
  ],

  experience: [
    {
      role: "Junior Design Engineer",
      org: "Company Name",
      period: "2024 – Present",
      points: [
        "Led the redesign of a sheet-metal assembly, reducing part count by 30 %.",
        "Wrote test fixtures and automated reports that shortened validation by two days."
      ]
    },
    {
      role: "Engineering Co-op",
      org: "Another Company",
      period: "2022 – 2023",
      points: ["Supported prototyping and DFM reviews for a consumer hardware line."]
    }
  ],

  skills: [
    { group: "Design", items: ["SolidWorks", "Fusion 360", "KiCad", "GD&T"] },
    { group: "Analysis", items: ["ANSYS", "MATLAB", "FEA / CFD"] },
    { group: "Software", items: ["Python", "C / C++", "Git", "Linux"] },
    { group: "Fabrication", items: ["3D printing", "CNC basics", "Soldering / rework"] }
  ],

  footer: "Built with plain HTML. Hosted on GitHub Pages."
};
