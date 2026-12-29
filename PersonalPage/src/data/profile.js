// Single source of truth for the website content.
// Update this file to change what appears on the pages; the layout reads from it.

export const profile = {
  name: "Alaf Nascimento",
  role: "PhD Student · IP Paris",
  headline: "Real-time Algorithms Applied to Industrial 5G",
  // The opening line of the home page.
  statement: "I work with light. Mostly the kind you can't see.",
  tagline:
    "I research real-time scheduling for 5G networks in critical industrial systems, building on 5+ years of R&D in embedded systems and IoT.",
  location: "Paris, France",
  photo: "img/profile.jpg",
  // Set an address here to show an "Email me" button; leave empty to hide it.
  email: "",
  repo: "https://github.com/nascimentolaf/nascimentolaf.github.io",
};

// `icon` is either a Material icon name or a key from SOCIAL_ICONS (see SocialLinks.vue).
export const socials = [
  {
    label: "LinkedIn",
    icon: "linkedin",
    url: "https://www.linkedin.com/in/nascimentolaf",
  },
  { label: "GitHub", icon: "github", url: "https://github.com/nascimentolaf" },
  {
    label: "Google Scholar",
    icon: "scholar",
    url: "https://scholar.google.com/citations?user=FMMwyvIAAAAJ",
  },
  {
    label: "ORCID",
    icon: "orcid",
    url: "https://orcid.org/0000-0002-5469-3872",
  },
  {
    label: "Lattes Curriculum",
    icon: "description",
    url: "http://lattes.cnpq.br/4461462146153067",
  },
];

export const documents = [
  {
    title: "Academic CV",
    description:
      "Full academic record: research, publications, teaching, awards and education.",
    language: "English",
    icon: "school",
    file: "CVs/cv2.pdf",
  },
  {
    title: "Resume",
    description:
      "A concise, industry-oriented summary of my experience and technical skills.",
    language: "English",
    icon: "work",
    file: "CVs/resume1.pdf",
  },
  // Other languages, currently hidden:
  // { title: "CV", description: "", language: "Français", icon: "work", file: "CVs/resume2.pdf" },
  // { title: "Currículo completo", description: "", language: "Português", icon: "school", file: "CVs/cv3.pdf" },
  // { title: "Currículo resumido", description: "", language: "Português", icon: "work", file: "CVs/resume3.pdf" },
];

// Sections of the home page, in display order (used by the navigation and scroll-spy).
export const sections = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "publications", label: "Publications" },
  { id: "awards", label: "Awards" },
  { id: "more", label: "Languages & more" },
  { id: "hello", label: "Say hello" },
];

// The wave at the top of the home page: one stop per project, from the longest
// wavelength to the shortest. `current` is selected first, `visible` stops are
// drawn in colour, and the wave goes flat at the `dark` one (keep it last).
// Keep `wavelength` factual: note where each range comes from.
// The layout expects 6 stops. Links work as in `flashFacts` below.
export const spectrum = [
  {
    label: "Tesla coil",
    // TV flyback driven by a transistor: typically 15 to 50 kHz.
    wavelength: "20 to 6 km",
    text: "It started at school with a Tesla coil throwing arcs a few centimeters long. The next year I lit lamps without wires and won the science fair.",
    cta: "See the science fair awards",
    section: "awards",
  },
  {
    label: "5G",
    // 5G NR frequency ranges (3GPP FR1 and FR2): 410 MHz to 71 GHz.
    wavelength: "73 cm to 4 mm",
    text: "My PhD: scheduling radio traffic so that critical industrial systems get their data over 5G on time.",
    cta: "See my PhD",
    section: "education",
    current: true,
  },
  {
    label: "Data by light",
    wavelength: "700 to 400 nm",
    text: "In Brazil I designed systems that send data through visible light, to monitor high-risk newborns in hospitals.",
    cta: "Read the papers",
    section: "publications",
    visible: true,
  },
  {
    label: "Photography",
    wavelength: "700 to 400 nm",
    text: "Same wavelengths, no data rate. I take photographs, and I make music too, though that one isn't light.",
    cta: "Visit my artist's life",
    to: "/ArtistLife",
    visible: true,
  },
  {
    label: "Synchrotron",
    wavelength: "infrared to X-rays",
    text: "SOLEIL produces light from infrared to X-rays. I worked on the system that keeps watch over its industrial controllers.",
    cta: "Explore my experience",
    section: "experience",
  },
  {
    label: "Lunar crater",
    wavelength: "no direct sunlight",
    text: "The floor of Shackleton Crater, at the Moon's south pole, lies in permanent shadow: only faint reflected light gets in. Our team designed a rover to map it, and got an Honorable Mention in a NASA challenge.",
    cta: "See the award",
    section: "awards",
    dark: true,
  },
];

// Artist's Life page.
export const artLinks = [
  {
    title: "Photography",
    name: "Per lentes meas",
    description: "Photographic series on VSCO",
    url: "https://vsco.co/per-lentes-meas/gallery",
  },
  {
    title: "Music",
    name: "Olafhollow",
    description: "Musical projects and performances, on Instagram",
    url: "https://www.instagram.com/olafhollow/",
  },
];

export const highlights = [
  { value: "5+", label: "years of R&D" },
  { value: "4", label: "publications" },
  { value: "4", label: "working languages" },
  { value: "NASA", label: "challenge honorable mention" },
];

// "Flash info" board at the top of the home page: one fact is shown at a time,
// starting from a random one. `value` is the big headline (keep it short, it
// gets a split-flap animation), `icon` is a Material icon name, and the link
// goes either to a home-page section (`section`) or to a route (`to`).
export const flashFacts = [
  {
    category: "Award",
    icon: "rocket_launch",
    value: "NASA",
    text: "Honorable Mention in NASA's Find Me on the Moon challenge, with Selene Squad: a rover designed to navigate and map the Shackleton Crater.",
    cta: "See the award",
    section: "awards",
  },
  {
    category: "Industry",
    icon: "precision_manufacturing",
    value: "98%",
    text: "of the targeted Siemens PLCs brought under centralized supervision at the SOLEIL synchrotron, over the S7 and SNMP protocols.",
    cta: "Explore my experience",
    section: "experience",
  },
  {
    category: "Research",
    icon: "lightbulb",
    value: "VLC",
    text: "Data sent through light: I designed visible light communication systems to monitor high-risk newborns in hospitals.",
    cta: "Read the papers",
    section: "publications",
  },
  {
    category: "Mathematics",
    icon: "functions",
    value: "1 / 500",
    text: "The only student of around 500 at my high school to earn an Honorable Mention at the Brazilian Public School Mathematics Olympiad.",
    cta: "See all awards",
    section: "awards",
  },
  {
    category: "Tinkering",
    icon: "bolt",
    value: "Tesla",
    text: "Before engineering school, I built a Tesla coil throwing electric arcs, then won 1st place at a science fair by powering lamps wirelessly.",
    cta: "See the science fair story",
    section: "awards",
  },
  {
    category: "PhD",
    icon: "cell_tower",
    value: "5G NR",
    text: "My PhD tackles real-time scheduling so that critical industrial SCADA systems can meet their deadlines over 5G.",
    cta: "Discover my path",
    section: "education",
  },
  {
    category: "Languages",
    icon: "translate",
    value: "178/180",
    text: "on the Cambridge Linguaskill test. English is one of my four working languages, alongside Portuguese, French and Spanish.",
    cta: "See my languages",
    section: "more",
  },
  {
    category: "Two countries",
    icon: "flight_takeoff",
    value: "BR → FR",
    text: "A double degree across the Atlantic: Electrical Engineering at UFES in Brazil, then an MSc at Télécom Paris as a BRAFITEC scholar.",
    cta: "See my education",
    section: "education",
  },
  {
    category: "IoT",
    icon: "router",
    value: "Matter",
    text: "At Orange, I built remote access to Matter smart-home devices, running on an ARM Cortex-A IoT gateway.",
    cta: "Explore my experience",
    section: "experience",
  },
  {
    category: "Outreach",
    icon: "museum",
    value: "Museum",
    text: "Before the lab, I was a mediator at the UFES Museum of Life Sciences, introducing the museum to its visitors.",
    cta: "See my volunteering",
    section: "more",
  },
  {
    category: "Off the clock",
    icon: "photo_camera",
    value: "Artist",
    text: "Away from schedulers and base stations, I keep an artistic practice in photography and music.",
    cta: "Visit my artist's life",
    to: "/ArtistLife",
  },
];

export const researchInterests = [
  "Real-time systems",
  "Embedded software",
  "Embedded AI",
  "Mobile networks",
  "5G / Radio Access Network",
  "Internet of Things",
  "Digital twins",
  "Visible Light Communication",
];

export const experience = [
  {
    period: "2024",
    position: "NAI Project (PEPR 5G) Researcher",
    company: "LTCI, Télécom Paris",
    url: "https://www.telecom-paris.fr/en/home",
    location: "Palaiseau, France",
    details: [
      "Research on the real-time aspects of URLLC in 5G, mainly the application of critical systems task scheduling algorithms.",
      "Teaching activities on Embedded Systems and Mobile Networks.",
    ],
    tags: ["5G NR", "URLLC", "Real-time scheduling", "Teaching"],
  },
  {
    period: "2024",
    position: "Embedded Systems and IoT Intern",
    company: "Orange S.A.",
    url: "https://www.orange.com/en",
    location: "Meylan, France",
    details: [
      "Development of an application for remote access to Matter devices.",
      "Embedded software for an IoT gateway based on an ARM Cortex-A processor.",
    ],
    tags: ["Matter", "ARM Cortex-A", "IoT gateway"],
  },
  {
    period: "2023",
    position: "Network and Automation Intern",
    company: "Synchrotron SOLEIL",
    url: "https://www.synchrotron-soleil.fr/en",
    location: "Saint-Aubin, France",
    details: [
      "Parameterization of a software tool dedicated to the centralized supervision of Siemens PLCs (S7-3xx and S7-15xx).",
      "Coverage of over 98% of the targeted devices, through a solution based on the S7 and SNMP protocols.",
      "Real-time monitoring with Zabbix.",
    ],
    tags: ["Python", "C/C++", "CMake", "Zabbix", "SNMP", "Siemens S7"],
  },
  {
    period: "2021 — 2022",
    position: "Embedded Systems and IoT R&D Intern",
    company: "2Solve Engineering and Technology",
    url: "https://www.2solve.com/",
    location: "Vitória, Brazil",
    details: [
      "Development of software for embedded systems, IoT web applications, and technical documentation.",
      "Embedded systems based on Raspberry Pi and SAMD21.",
      "Research project: design of an OOK transmitter for short-link visible light data communication.",
    ],
    tags: [
      "JavaScript",
      "Python",
      "C/C++",
      "Node.js",
      "AngularJS",
      "InfluxDB",
      "MongoDB",
      "Node-RED",
      "Grafana",
    ],
  },
  {
    period: "2019 — 2021",
    position: "Undergraduate Researcher",
    company: "UFES Telecommunications Laboratory (LabTel)",
    url: "https://www.ufes.br/",
    location: "Vitória, Brazil",
    details: [
      "Software and hardware design for visible light communication (VLC) systems.",
      "Research project: Application of Visible Light Communication Technology in Monitoring High-Risk Newborns.",
      "Research project: SmaL, a smartphone receiver for coded data via light.",
    ],
    publications: [1, 2],
    tags: ["Android Studio", "Node.js", "Vue.js", "MATLAB", "Java", "Python", "C++"],
  },
  {
    period: "2019 — 2020",
    position: "Automation Intern",
    company: "Cassiano Antonio Moraes University Hospital (HUCAM)",
    url: "https://www.ufes.br/hospital-universit%C3%A1rio-cassiano-antonio-moraes-hucam",
    location: "Vitória, Brazil",
    details: [
      "Electronics for a supervisory system, a data monitoring app, and technical documentation.",
      "Embedded systems based on Raspberry Pi, Arduino, and ESP8266.",
      "Real-time monitoring with Zabbix.",
    ],
    publications: [4],
    tags: ["Raspberry Pi", "ESP8266", "Arduino", "Zabbix", "Python", "JavaScript", "C++"],
  },
  {
    period: "2019",
    position: "Scholar, Tutorial Education Program (PET)",
    company: "Federal University of Espírito Santo",
    url: "https://www.ufes.br/",
    location: "Vitória, Brazil",
    details: [
      "Software training (e.g. LaTeX), research on embedded systems, and production of scientific articles.",
      "Embedded systems based on Raspberry Pi and Arduino.",
    ],
    publications: [3],
    tags: ["MATLAB", "Python", "C/C++", "LaTeX"],
  },
];

export const education = [
  {
    period: "2024 — 2027",
    degree: "PhD in Engineering",
    institution: "Institut Polytechnique de Paris",
    url: "https://www.ip-paris.fr/en",
    location: "Palaiseau, France",
    details: ["Research subject: Real-time scheduling for 5G NR SCADA systems."],
  },
  {
    period: "2022 — 2024",
    degree: "MSc in Engineering",
    institution: "Télécom Paris, Institut Polytechnique de Paris",
    url: "https://www.telecom-paris.fr/en/home",
    location: "Palaiseau, France",
    note: "Double degree · BRAFITEC scholar",
    details: [
      "M1: Embedded systems, mobile networks, and the Internet of Things.",
      "M2: Embedded systems and information processing.",
      "Master project: Modelling the critical real-time execution of a 5G base station.",
    ],
  },
  {
    period: "2017 — 2024",
    degree: "BSc in Electrical Engineering",
    institution: "Federal University of Espírito Santo (UFES)",
    url: "https://www.ufes.br/",
    location: "Vitória, Brazil",
    note: "Double degree",
    details: [
      "Control and automation systems, telecommunications, and computer science.",
      "Final project: Multiplatform System for Data Reception via Visible Light Communication Technology.",
    ],
  },
];

// `me` marks the author string to highlight in the author list.
export const publications = [
  {
    authors:
      "ZWAAG, K., ROCHA, H., SEGATTO, M., BASTOS, T., SILVA, J., SANTOS, F., SANTOS, A. et al.",
    year: 2021,
    title:
      "Performance Evaluation of an OOK-Based Visible Light Communication System for Transmission of Patient Monitoring Data",
    venue: "IFMBE Proceedings",
  },
  {
    authors:
      "SANTOS, A., ROCHA, H., SEGATTO, M., BASTOS, T., SILVA, J., ZWAAG, K. et al.",
    year: 2020,
    title:
      "Application of Visible Light Communication Technology for Monitoring in Hospitals",
    venue: "Brazilian Congress on Biomedical Engineering",
  },
  {
    authors: "SANTOS, A., JURESWKI, A., MENDONÇA, M., ULHOA, P.",
    year: 2020,
    title: "History of PET Electrical Engineering UFES",
    venue: "Brazilian Congress of Engineering Education",
  },
  {
    authors: "SANTOS, A., JUNIOR, L., JARDIM, I.",
    year: 2020,
    title: "Low-Cost Module for Supervisory System of Hospital Substations",
    venue: "Congresso Internacional Online das Engenharias",
  },
];
export const authorMe = "SANTOS, A.";

export const awards = [
  {
    year: "2025",
    title: "Honorable Mention, Find Me on the Moon: NASA Lunar Navigation Challenge",
    org: "National Aeronautics and Space Administration (NASA), USA",
    description:
      "Selene Squad: a rover designed for navigating, mapping, and characterizing the Shackleton Crater.",
    link: {
      label: "Winners announcement",
      url: "https://www.freelancer.com/community/articles/find-me-on-the-moon-nasa-lunar-navigation-challenge-winners-announced",
    },
    icon: "rocket_launch",
  },
  {
    year: "2022 — 2024",
    title: "BRAFITEC Scholarship",
    org: "CAPES Foundation, Brazil",
    description:
      "Master's degree funding granted on criteria of academic and technical excellence.",
    icon: "workspace_premium",
  },
  {
    year: "2016",
    title: "Honorable Mention, Brazilian Public School Mathematics Olympiad",
    org: "Institute of Pure and Applied Mathematics (IMPA), Rio de Janeiro, Brazil",
    description:
      "The only student out of around 500 at my high school to receive this award.",
    icon: "functions",
  },
  {
    year: "2015 — 2016",
    title: "Outstanding Certificates, São João Batista School Science Fair",
    org: "EEEFM São João Batista, Cariacica, Brazil",
    description:
      "1st place (2016): wirelessly powering lamps using basic electromagnetism. 2nd place (2015): a Tesla coil producing electric arcs of a few centimeters.",
    icon: "bolt",
  },
];

// level: 1 (basic) to 5 (native)
export const languages = [
  { name: "Portuguese", level: 5, label: "Native" },
  {
    name: "English",
    level: 4,
    label: "Advanced (C1)",
    note: "Cambridge Linguaskill B2 — 178/180 (2022)",
  },
  {
    name: "French",
    level: 4,
    label: "Advanced (C1)",
    note: "TCF B2 — 488/699 (2021)",
  },
  { name: "Spanish", level: 3, label: "Intermediate (B1)" },
  { name: "Italian & Galician", level: 1, label: "Basic" },
];

export const volunteering = [
  {
    period: "2018 — 2019",
    role: "Activity Manager",
    org: "Academic Center of UFES Electrical Engineering, Vitória, Brazil",
    description:
      "Organized freshman welcome events, lectures, and sports events; sold custom t-shirts and maintained the study room.",
  },
  {
    period: "2018",
    role: "Museum Mediator",
    org: "UFES Museum of Life Sciences, Vitória, Brazil",
    description:
      "Introduced the museum to visitors, managed the flow of people, and communicated safety guidelines.",
  },
];
