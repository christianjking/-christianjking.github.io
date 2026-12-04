// ✏️ Edit this file to customize your whole site. No other file needs to change.
window.SITE = {
  name: "Christian King",
  // Home page shows only your name, photo and this one-liner (tagline).
  role: "Civil Engineering Student",
  tagline: "Design for the people, Build to last.",
  location: "Mississauga, Ontario",
  photo: "LinkedIn_Photo.png", // profile photo shown on the home page, e.g. "images/profile.jpg" (square works best)
  photoPosition: "50% 25%", // which part of the photo shows in the circle: "horizontal vertical" (lower 2nd number shows more of the top)
  email: "christian.king@mail.utoronto.ca",
  resume: "CHRISTIAN_KING_Resume", // e.g. "resume.pdf" (put the file in this folder). Leave "" to hide.
  links: [
    { label: "GitHub", url: "https://christianjking.github.io/-christianjking.github.io/" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/christian-king-28j/" }
  ],

  // Look and feel. Fonts are any Google Fonts family names.
  theme: {
    accent: "#00195E",      // main accent color (links, buttons, highlights)
    glow: "#263DBD",        // second color for the "animated" background
    headingFont: "Beau Rivage",
    bodyFont: "IBM Plex Sans"
  },

  // Home page background and motion. Everything switches off for visitors who ask their device to reduce motion.
  effects: {
    background: "video", // "video" | "gif" | "animated" (soft drifting color glow) | "none"
    video: "toronto_bg.mp4",              // for "video": e.g. "media/background.mp4" (muted, looping, 10-20 s, under ~10 MB)
    image: "",              // for "gif": e.g. "media/background.gif"
    poster: "",             // optional still image: shown while a video loads, and to reduce-motion visitors
    mediaOpacity: 0.45,     // 0 = hidden, 1 = full strength. Lower keeps your name readable
    intro: true,            // photo, name and one-liner fade up when the page opens
    reveal: true            // sections, cards and jobs fade in as you scroll
  },

  // Reorder, remove or add sections: about, projects, experience, skills, contact
  sections: ["about", "experience", "projects", "skills", "contact"],

  about: [
    "Currently enrolled in the Civil Engineering Program + PEY co-op at the University of Toronto with an interest in structural analysis and sustainable materials. I enjoy trying new things, learning new skills, and working alongside others. In my experience, I have given back to the community through fundraisers, coaching, and teaching; helping others is something I strongly value. I aspire to bridge my engineering skills and my desire to serve the community.",
    "Overall, I am a committed and passionate engineering undergraduate eager to make my mark on the world for the better."
  ],

  projectsTeaser: "A selection of my work. Open any project for the full write-up.", // short line on the home page
  projectsIntro: "Detailed write-ups of my design and construction projects.", // intro on the Projects page

  // Each project appears on projects.html. Optional per project: slug, details (list of paragraphs), gallery (list of images), links.
  projects: [
    {
      title: "Aguas Calientes Suspended Footbridge Construction",
      year: "2026",
      role: "Design Lead",
      status: "Complete",
      summary: "Solar-powered soil-moisture controller with a custom PCB, enclosure and low-power firmware.",
      stack: ["AutoCAD", "Excel", "Concrete"],
      metrics: [{ label: "Span", value: "65.5m" }, { label: "Population Serviced", value: "+200 people" }],
      image: "eia.jpg", // large cover image at the top of the project, e.g. "images/irrigation.jpg"
      details: [
        "Write as many paragraphs as you like here: the problem, your role, your design approach and the result.",
        "Each line in this list becomes its own paragraph."
      ],
      gallery: [ // optional extra images with captions
        // { src: "images/footbridge-2.jpg", caption: "Deck during construction" }
      ],
      links: [],
    },
    {
      title: "Quebec City Office Building Design",
      year: "2026",
      role: "Structural Designer",
      status: "Complete",
      summary: "Four-axis cable rig with closed-loop tension control for smooth indoor tracking shots.",
      stack: ["ETABS", "AutoCAD", "Excel"],
      metrics: [{ label: "Positioning error", value: "± 2 mm" }],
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
      role: "Structural Engineering Student",
      org: "Harbourside Engineering Group",
      period: "Incoming May 2027",
      points: [
        "12-month co-op placement."
      ]
    },
    {
      role: "STEM Instructor",
      org: "University of Toronto",
      period: "May 2025 – Aug 2025",
      points: ["Designed and delivered robotics-focused STEM programs for Grades 3–4 and 7–8, including writing course proposals and lesson plans via Word, activity prototyping, and classroom instruction working in a team of 2–3 people.", 
               "Successfully handled conflicts amongst students and made accommodations for students with learning exceptionalities.",
               "Overall, programmed and delivered 3 different courses over 2 months, instructing over 120 different students."
              ]
    }
  ],

  skills: [
    { group: "Design", items: ["AutoCAD", "Revit", "Rhino3D"] },
    { group: "Analysis", items: ["SAP2000", "MATLAB", "ETABS", "ArcGIS"] },
    { group: "Software", items: ["Word", "Excel", "PowerPoint", "Python"] },
    { group: "Soft Skills", items: ["Communication", "Teamwork", "Leadership"] }
  ],

  footer: "Built with plain HTML. Hosted on GitHub Pages."
};
