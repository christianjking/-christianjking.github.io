// ✏️ Edit this file to customize your whole site. No other file needs to change.
window.SITE = {
  name: "Your Name",
  role: "Mechanical & Embedded Systems Engineer",
  tagline: "I design, build and test hardware that has to work outside the lab.",
  location: "Mississauga, Ontario",
  email: "you@example.com",
  resume: "", // e.g. "resume.pdf" (put the file in this folder). Leave "" to hide.
  links: [
    { label: "GitHub", url: "https://github.com/your-username" },
    { label: "LinkedIn", url: "https://linkedin.com/in/your-username" }
  ],

  // Look and feel. Fonts are any Google Fonts family names.
  theme: {
    accent: "#c2410c",      // light mode accent
    accentDark: "#ff8a4c",  // dark mode accent
    headingFont: "Bricolage Grotesque",
    bodyFont: "IBM Plex Sans"
  },

  // Reorder, remove or add sections: about, projects, experience, skills, contact
  sections: ["about", "projects", "experience", "skills", "contact"],

  about: [
    "I’m an engineer who likes the whole path from first sketch to field test. Most of my work sits where mechanical design, electronics and firmware meet.",
    "Replace this text with a short account of what you work on, what you care about, and what you’re looking for next."
  ],

  projects: [
    {
      title: "Autonomous Irrigation Controller",
      year: "2025",
      role: "Lead designer",
      status: "Shipped",
      summary: "Solar-powered soil-moisture controller with a custom PCB, enclosure and low-power firmware.",
      stack: ["KiCad", "C / FreeRTOS", "SolidWorks", "LoRa"],
      metrics: [{ label: "Battery life", value: "14 months" }, { label: "Unit cost", value: "$38" }],
      image: "", // optional, e.g. "images/irrigation.jpg"
      links: [{ label: "Source", url: "https://github.com/your-username/irrigation" }]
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
