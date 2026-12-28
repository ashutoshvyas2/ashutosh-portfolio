export const personalInfo = {
  name: "Ashutosh Gautam",
  role: "Full-Stack Developer, AI/ML Trainee & Financial Data Analyst",
  subheading: "Building clean, fast web applications, training in AI & Machine Learning, and translating financial market data into intuitive, human-centered experiences.",
  location: "West Bengal, India",
  relocation: "Open to Relocate",
  email: "vyasashutosh551@gmail.com",
  phone: "+91 8482084419",
  phoneDisplay: "+91 84820 84419",
  linkedin: "https://www.linkedin.com/in/ashutosh-gautam-96a0a6218/",
  github: "https://github.com/ashutoshvyas2",
  portfolioUrl: "https://ashutosh-portfolio-lime.vercel.app/",
  status: "Seeking Software Developer, Web Developer or AI/ML Intern Roles",
  about: `Entry-level Full Stack (MERN) Developer and BCA student at Adamas University (graduating 2027) with internship experience building production web applications in MongoDB, Express.js, React and Node.js. Currently training in AI and Machine Learning (Python, Neural Networks). Also experienced in finance research, data analysis and digital marketing. Seeking a Software Developer, Web Developer or AI/ML Intern role.`,
  languages: [
    { name: "English", level: "Fluent / Professional" },
    { name: "Hindi", level: "Native / Bilingual" },
    { name: "Bengali", level: "Working Proficiency" },
    { name: "Italian", level: "Elementary (A1)" }
  ]
};

export const stats = [
  { value: "Full Stack", label: "Software Engineer", detail: "MERN Core, Next.js, TypeScript" },
  { value: "6", label: "Live Projects", detail: "Web Apps, Hotel Sim, Unity 2D" },
  { value: "5", label: "Internships", detail: "AI/ML, Tech, Finance & Ops" },
  { value: "7.47", label: "BCA CGPA", detail: "Adamas University (up to 6th sem)" }
];

export const prototypes = [
  {
    id: "quickscan",
    title: "QuickScan",
    tagline: "Compare grocery prices across Blinkit, Zepto, Instamart & BigBasket",
    category: "Consumer Utility",
    status: "Live Demo",
    statusColor: "emerald",
    icon: "Zap",
    githubUrl: "https://github.com/ashutoshvyas2/quickscan",
    liveUrl: "https://quickscan-o580.onrender.com/",
    demoLabel: "Live Demo",
    problem: "Price-comparison app for Blinkit, Zepto, Swiggy Instamart and BigBasket that totals multi-item baskets with delivery fees and free-delivery thresholds to find the cheapest store (demo catalog data), on a modular Node.js and Express backend.",
    highlights: [
      "Totals multi-item baskets across Blinkit, Zepto, Swiggy Instamart, and BigBasket using demo catalog data.",
      "Factors in delivery fees and free-delivery thresholds to reveal the truly cheapest store.",
      "Built on a clean, modular Node.js and Express backend with a responsive React + Vite frontend."
    ],
    tech: ["React", "Vite", "Tailwind CSS", "Node.js", "Express.js", "REST APIs"],
    metrics: { primary: "150+", label: "Indexed Products", secondary: "4 Apps", secLabel: "Blinkit, Zepto, Instamart, BigBasket" }
  },
  {
    id: "subtrap",
    title: "SubTrap",
    tagline: "Privacy-first, zero-login free-trial tracker & cancellation assistant",
    category: "Productivity & Security",
    status: "Live Demo",
    statusColor: "blue",
    icon: "ShieldAlert",
    githubUrl: "https://github.com/ashutoshvyas2/subtrap",
    liveUrl: "https://ashutoshvyas2.github.io/subtrap/",
    demoLabel: "Live Demo",
    problem: "Privacy-first, zero-login web app that extracts trial length, renewal date and price from confirmation text and creates Google Calendar reminders or .ics files; includes 50+ cancellation links, countdown timers and a savings dashboard.",
    highlights: [
      "Extracts trial length, renewal date, and price directly from pasted confirmation text — zero login required.",
      "Generates Google Calendar reminders or downloadable iCalendar (.ics) files in one click.",
      "Includes 50+ direct cancellation links, live countdown timers, and a personal savings dashboard."
    ],
    tech: ["React", "Vite", "Tailwind CSS", "iCalendar (.ics)", "Google Calendar API"],
    metrics: { primary: "50+", label: "Cancel Links", secondary: "Zero Login", secLabel: "Privacy-First .ics" }
  },
  {
    id: "groupprojectguard",
    title: "GroupProjectGuard",
    tagline: "Accountability dashboard & fair-credit reports for college group projects",
    category: "Collaboration & EdTech",
    status: "Live Demo",
    statusColor: "purple",
    icon: "UserCheck",
    githubUrl: "https://github.com/ashutoshvyas2/groupprojectguard",
    liveUrl: "https://ashutoshvyas2.github.io/groupprojectguard/",
    demoLabel: "Live Demo",
    problem: "Group-project accountability dashboard where students claim tasks, submit evidence (commits, links, diffs) and challenge inflated claims, with Chart.js contribution breakdowns and a printable report for professors.",
    highlights: [
      "Students claim tasks, submit proof-of-work evidence (commits, links, diffs), and challenge inflated claims.",
      "Interactive Chart.js contribution breakdowns visualize actual workload equity across teammates.",
      "Generates a clean, printable audit report ready to share with professors."
    ],
    tech: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "Chart.js"],
    metrics: { primary: "Chart.js", label: "Equity Breakdown", secondary: "Printable", secLabel: "Professor Report" }
  },
  {
    id: "pantrypanic",
    title: "PantryPanic",
    tagline: "Anti-food-waste app turning expiring ingredients into 10-minute recipes",
    category: "Cooking & Sustainability",
    status: "Live Demo",
    statusColor: "amber",
    icon: "UtensilsCrossed",
    githubUrl: "https://github.com/ashutoshvyas2/pantry-panic",
    liveUrl: "https://ashutoshvyas2.github.io/pantry-panic/",
    demoLabel: "Live Demo",
    problem: "Anti-food-waste web app that ranks expiring ingredients by decay urgency and suggests 10-minute recipes through the Spoonacular API, with an offline cookbook, countdown timer and spending-saved tracker.",
    highlights: [
      "Ranks expiring fridge ingredients by decay urgency so nothing goes to waste.",
      "Suggests 10-minute rescue recipes via the Spoonacular API, plus an offline fallback cookbook.",
      "Includes a built-in Web Audio API countdown timer and a spending-saved tracker."
    ],
    tech: ["Next.js 14", "React", "TypeScript", "Tailwind CSS", "Web Audio API", "Spoonacular API"],
    metrics: { primary: "10 Min", label: "Rescue Recipes", secondary: "Offline", secLabel: "Cookbook + Timer" }
  },
  {
    id: "hotelreservation",
    title: "Hotel Room Reservation System",
    tagline: "Interactive hotel management simulator & 36-page automated PDF report",
    category: "Hospitality & Systems",
    status: "Live Demo",
    statusColor: "cyan",
    icon: "Building2",
    githubUrl: "https://github.com/ashutoshvyas2/hotel-reservation-system",
    liveUrl: "https://ashutoshvyas2.github.io/hotel-reservation-system/",
    demoLabel: "Live Demo",
    problem: "Interactive hotel management simulator (booking engine, check-in console, housekeeping board, billing, KPIs) paired with Python scripts that generate a 36-page technical PDF report with custom diagrams.",
    highlights: [
      "Full interactive operations simulator: booking engine, check-in console, housekeeping board, billing, and KPIs.",
      "Automated Python + ReportLab pipeline that generates a 36-page technical PDF report.",
      "Includes custom-generated architecture and workflow diagrams inside the documentation."
    ],
    tech: ["HTML", "CSS", "JavaScript", "Python", "ReportLab"],
    metrics: { primary: "36-Page", label: "PDF Report", secondary: "5 Modules", secLabel: "Booking to KPIs" }
  },
  {
    id: "potioncatcher2d",
    title: "PotionCatcher2D",
    tagline: "2D Unity arcade game with a playable HTML/JS browser prototype",
    category: "Game Development",
    status: "Browser Demo",
    statusColor: "rose",
    icon: "Gamepad2",
    githubUrl: "https://github.com/ashutoshvyas2/PotionCatcher2D",
    liveUrl: "https://ashutoshvyas2.github.io/PotionCatcher2D/",
    demoLabel: "Browser Demo",
    problem: "2D arcade game with collision detection, recipe-based scoring and lives, built with object pooling, ScriptableObjects, particle effects and a custom Unity Editor scene builder script.",
    highlights: [
      "Real-time collision detection, recipe-based scoring combos, lives system, and particle effects.",
      "Engineered in Unity 6 & C# using object pooling, ScriptableObjects, and a custom Unity Editor scene builder.",
      "Includes a lightweight HTML & JavaScript browser prototype playable instantly with no download."
    ],
    tech: ["Unity 6", "C#", "HTML", "JavaScript"],
    metrics: { primary: "Unity 6", label: "Game Engine", secondary: "Playable", secLabel: "Browser Prototype" }
  }
];

export const technicalSkills = [
  {
    category: "Full-Stack & Languages",
    icon: "Code2",
    description: "Building responsive, modern web applications from front to back",
    skills: [
      { name: "MongoDB / Express.js / React / Node", level: "Core Stack", tag: "MERN" },
      { name: "Next.js & Vite", level: "Advanced", tag: "Frameworks" },
      { name: "JavaScript (ES6+) & TypeScript", level: "Advanced", tag: "Web" },
      { name: "Python", level: "Intermediate", tag: "Data & Scripts" },
      { name: "C#", level: "Working", tag: "Unity / OOP" },
      { name: "HTML5 & CSS3 / Tailwind CSS", level: "Advanced", tag: "UI" },
      { name: "REST APIs", level: "Proficient", tag: "APIs" }
    ]
  },
  {
    category: "AI, ML & Cyber Security",
    icon: "Sparkles",
    description: "Current specialization in data science, neural networks, and security fundamentals",
    skills: [
      { name: "Python for Data Science", level: "In Training", tag: "Data" },
      { name: "Machine Learning", level: "In Training", tag: "Supervised" },
      { name: "Neural Networks", level: "In Training", tag: "Deep Learning" },
      { name: "Cyber Security Fundamentals", level: "In Training", tag: "Security" }
    ]
  },
  {
    category: "Tools, Testing & Game Dev",
    icon: "Cpu",
    description: "QA workflows, debugging, version control, and interactive 2D development",
    skills: [
      { name: "Git & GitHub", level: "Proficient", tag: "Version Control" },
      { name: "Application Testing", level: "Advanced", tag: "QA" },
      { name: "iOS App Testing (TestFlight)", level: "Proficient", tag: "Mobile QA" },
      { name: "Bug Reporting & Debugging", level: "Advanced", tag: "Diagnostics" },
      { name: "Chrome DevTools & CWV", level: "Advanced", tag: "Performance" },
      { name: "Unity 2D", level: "Working", tag: "Game Dev" }
    ]
  },
  {
    category: "Financial, Data & Digital",
    icon: "TrendingUp",
    description: "Market fundamentals, analytics, and growth-focused digital execution",
    skills: [
      { name: "Financial Market Analysis", level: "Proficient", tag: "Equity" },
      { name: "Company Fundamentals", level: "Proficient", tag: "Valuation" },
      { name: "Data Analysis", level: "Proficient", tag: "Insights" },
      { name: "Advanced Excel", level: "Advanced", tag: "Modeling" },
      { name: "SEO", level: "Proficient", tag: "Search" },
      { name: "Email Marketing", level: "Advanced", tag: "Campaigns" },
      { name: "Lead Generation", level: "Proficient", tag: "Growth" }
    ]
  }
];

export const experiences = [
  {
    id: "iict",
    role: "AI and Machine Learning Intern",
    company: "Indian Institute of Computing and Technology (IICT)",
    period: "December 2026 – Present",
    location: "Remote",
    badge: "Current • AI & ML",
    type: "Internship",
    description: "Completing a 45-day intensive program (from 10 December 2026) in Python for Data Science, Neural Networks, and Cyber Security.",
    highlights: [
      "Completing a 45-day program (from 10 December 2026) in Python for Data Science, Neural Networks, and Cyber Security.",
      "Building supervised machine learning projects applying data preprocessing, modeling, and evaluation workflows."
    ],
    tech: ["Python for Data Science", "Machine Learning", "Neural Networks", "Cyber Security Fundamentals"]
  },
  {
    id: "edify",
    role: "Finance Research Analyst Intern",
    company: "Edify Equity",
    period: "June 2026 – July 2026",
    location: "Remote",
    badge: "Financial Intelligence",
    type: "Internship",
    description: "Conducted fundamental equity analysis, company balance sheet audits, and weekly market digests for senior leadership.",
    highlights: [
      "Tracked global stock market indices, interest rate movements, and key macroeconomic trends.",
      "Analyzed company financial statements, P/E ratios, and return on equity (ROE) for valuation reports.",
      "Synthesized market news and industry shifts into weekly executive review presentations."
    ],
    tech: ["Financial Market Analysis", "Company Fundamentals", "Macroeconomics", "Advanced Excel", "Data Presentation"]
  },
  {
    id: "playtplus",
    role: "MERN Stack Developer Intern",
    company: "Playtplus Technologies Pvt. Ltd.",
    period: "June 2025 – August 2025",
    location: "Navi Mumbai, Maharashtra",
    badge: "Core Software Engineering",
    type: "Internship",
    description: "Worked on live production web apps (including the PlaytPlus events and tournaments platform) and tested pre-release iOS builds.",
    highlights: [
      "Built several components and features for live production websites and corporate applications, including the PlaytPlus events and tournaments platform, using MongoDB, Express.js, React, and Node.js.",
      "Tested the PlaytPlus iOS app on pre-release Apple TestFlight builds and logged bugs for developers in Microsoft Teams.",
      "Connected REST APIs with client components and debugged layouts across desktop and mobile browsers for smooth, responsive performance."
    ],
    tech: ["MongoDB", "Express.js", "React.js", "Node.js", "REST APIs", "Apple TestFlight", "Microsoft Teams"]
  },
  {
    id: "adore",
    role: "Operations & Management Intern",
    company: "Adore (Simtrak)",
    period: "April 2025 – May 2025",
    location: "Remote",
    badge: "Social Impact & Ops",
    type: "Internship",
    description: "Created educational modules for underprivileged students and managed operational intelligence spreadsheets.",
    highlights: [
      "Designed practical learning curricula and taught underprivileged students across partner NGOs.",
      "Organized operational data in structured spreadsheets to streamline volunteer workflows.",
      "Collaborated with team leads to research and expand community outreach initiatives."
    ],
    tech: ["Corporate Management", "Curriculum Design", "Operational Spreadsheets", "NGO Partnerships", "Analytical Research"]
  },
  {
    id: "tripleone",
    role: "Digital Marketing & Networking Intern",
    company: "Triple One Solution",
    period: "April 2025 – May 2025",
    location: "Remote",
    badge: "Award Winner • Top Intern",
    type: "Internship",
    description: "Awarded Intern of the Month for fast delivery and designing high-converting outreach pipelines.",
    highlights: [
      "Recognized as the top-performing intern of the month for high execution speed and delivery quality.",
      "Designed automated corporate outreach campaigns using modern email marketing tools.",
      "Analyzed engagement metrics to improve response rates and lead generation."
    ],
    tech: ["Email Marketing", "Lead Generation", "Enterprise Networking", "Campaign Strategy", "Performance Optimization"]
  },
  {
    id: "adamas-vol",
    role: "Student Volunteer & Academic Coordinator",
    company: "Adamas University",
    period: "2023 – 2026",
    location: "Kolkata, West Bengal",
    badge: "Campus Leadership",
    type: "Volunteering",
    description: "Organized department conferences, student logistics, and academic documentation.",
    highlights: [
      "Coordinated scheduling and logistics for academic seminars and campus events.",
      "Prepared agendas, documented meeting summaries, and distributed materials to faculty and students.",
      "Managed records with high attention to detail, reliability, and confidentiality."
    ],
    tech: ["Executive Scheduling", "Event Logistics", "Documentation", "Team Coordination"]
  }
];

export const education = [
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Adamas University",
    location: "Kolkata, West Bengal",
    period: "2023 – 2027 (Expected)",
    badge: "CGPA: 7.47/10 (up to 6th sem)",
    details: "CGPA: 7.47/10 (up to 6th semester). Focusing on software development, data structures, web architecture, database design, and computer networks."
  },
  {
    degree: "Higher Secondary (Class XII) & Secondary (Class X)",
    institution: "Agrasain Boys' School",
    location: "Howrah, West Bengal",
    period: "Class XII: 2023 | Class X: 2021",
    badge: "Foundational Schooling",
    details: "Foundational schooling emphasizing mathematics, science, and computer applications."
  }
];

export const hobbies = [
  {
    title: "Creative Photography",
    tagline: "Framing Light, Shadow & Everyday Life",
    description: "Capturing quiet candid moments at railway stations, mountain sunsets, and beach shorelines. Photography trains my eye for composition, visual balance, and detail — which directly influences how I design user interfaces.",
    icon: "Camera",
    accent: "from-amber-500/20 to-orange-500/20",
    tags: ["Composition", "Street Scenes", "Natural Light"]
  },
  {
    title: "Endurance & Swimming",
    tagline: "Rhythm, Focus & Daily Discipline",
    description: "Lap swimming and running help me reset, maintain high energy, and build mental endurance for long problem-solving sessions.",
    icon: "Waves",
    accent: "from-cyan-500/20 to-blue-500/20",
    tags: ["Stamina", "Daily Routine", "Mental Clarity"]
  },
  {
    title: "Language Learning",
    tagline: "Exploring Culture & Italian (A1)",
    description: "I enjoy exploring linguistics across English, Hindi, Bengali, and Italian. Studying a new language exercises the same pattern-recognition muscles as learning a new programming framework.",
    icon: "Globe2",
    accent: "from-violet-500/20 to-purple-500/20",
    tags: ["Italian (A1)", "Multilingual", "Cultural Curiosity"]
  }
];
