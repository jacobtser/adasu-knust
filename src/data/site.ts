export const siteConfig = {
  name: "ADA Students' Union (ADASU)",
  shortName: "ADASU-KNUST",
  chapter: "KNUST Chapter",
  fullTitle: "ADA Students' Union (ADASU) – KNUST Chapter",
  description:
    "The official website of the ADA Students' Union (ADASU) – KNUST Chapter. Empowering ADA student voices, fostering community, and driving positive change in Ada communities across Ghana.",
  url: "https://adasu-knust.vercel.app",
  email: "adasuknustchapter@gmail.com",
  phone: "+233 (0) 597 146 263",
  phoneHref: "tel:+233597146263",
  location: "Ada Students Union\nADA STUDENT UNION NATIONAL\nGhana, West",
  formspreeEndpoint: "https://formspree.io/f/mqaylppl",
  constitutionUrl:
    "https://drive.google.com/file/d/1jpZGf-EzeXyzaA0CcrbqJdybt74iaNQY/view?usp=drive_link",
  calendarUrl: "https://teamup.com/c/4sxr36",
  whatsappCommunityUrl: "https://chat.whatsapp.com/IRUugZOEXzPDeX25B5eHLK",
  scholarshipUrl: "https://chat.whatsapp.com/IC1addEaFL6L6992eMEbMA",
  socials: {
    facebook: "https://www.facebook.com/adasunational",
    twitter: "https://twitter.com/adasu_national",
    instagram: "#",
    linkedin:
      "https://gh.linkedin.com/in/ada-student-union-national-adasu-2740aa346?utm_source=share&utm_medium=member_mweb&utm_campaign=share_via&utm_content=profile",
    youtube: "#",
  },
  developer: {
    name: "Jacob Tser Doku",
    github: "https://github.com/jacobtser?tab=repositories",
    linkedin: "https://www.linkedin.com/in/jacob-tser-doku-1360a8202/",
    whatsapp: "https://wa.me/233559499007",
  },
};

export type Executive = {
  name: string;
  role: string;
  institution: string;
  image: string;
  alt: string;
};

export const executives: Executive[] = [
  {
    name: "Paulina Lotsa Lani",
    role: "President",
    institution: "KNUST",
    image: "/images/President-Paulina Lotsa.jpg",
    alt: "President",
  },
  {
    name: "Malachi Ocansey Tetteh",
    role: "Vice President",
    institution: "KNUST",
    image: "/images/VP-Malachi Tetteh Ocansey.jpg",
    alt: "Vice President",
  },
  {
    name: "Mary Naaneh Anani",
    role: "General Secretary",
    institution: "KNUST",
    image: "/images/GS-Anani Mary Naaneh.jpg",
    alt: "General Secretary",
  },
  {
    name: "Amaziah Narh",
    role: "Financial Secretary",
    institution: "KNUST",
    image: "/images/FS-Amaziah Narh.jpeg",
    alt: "Financial Secretary",
  },
  {
    name: "Oliver Teye",
    role: "Organiser",
    institution: "KNUST",
    image: "/images/Oliver.jpg",
    alt: "Organizing Secretary",
  },
  {
    name: "Gabriel Kumi",
    role: "Public Relations Officer (PRO)",
    institution: "KNUST",
    image: "/images/PRO-Gabriel Nana Kumi.jpg",
    alt: "Public Relations Officer",
  },
];

export type OutreachItem = {
  title: string;
  description: string;
  location: string;
  date: string;
  image: string;
  alt: string;
};

export const outreachItems: OutreachItem[] = [
  {
    title: "A Visit to Okorli FM",
    description: "Announced Our Purpose for the Outreach.",
    location: "Greater Accra Region",
    date: "September 2025",
    image: "/images/1.jpg",
    alt: "Health Outreach",
  },
  {
    title: "Sege Public Basic Schools",
    description: "Imparted Public Basic Schools in Sege",
    location: "Sege, Ada, Greater Accra",
    date: "September 2025",
    image: "/images/2.jpg",
    alt: "Community Outreach",
  },
  {
    title: "A Talk with Parents",
    description:
      "Transforming Lives Through Cognitive Restructuring and Motivational Interviewing.",
    location: "Greater Accra Region",
    date: "September 2025",
    image: "/images/3.jpg",
    alt: "Community Outreach",
  },
];

export const vision = {
  title: "Our Vision",
  paragraphs: [
    "To be the leading student union that empowers every ADA student to achieve academic excellence, personal growth, and community impact.",
    "We envision a united student body that actively contributes to the development of our communities while fostering a culture of innovation, leadership, and service.",
  ],
};

export const mission = {
  title: "Our Mission",
  intro: "The ADA Students Union is committed to:",
  points: [
    "Representing student interests at all levels",
    "Promoting academic excellence and welfare",
    "Fostering unity and collaboration among students",
    "Organizing impactful community development programs",
    "Developing future leaders through capacity building",
    "Creating a supportive environment for all members",
  ],
};

export const events = [
  {
    month: "DECEMBER",
    title: "Congress Meeting",
    note: "Not yet scheduled",
  },
  {
    month: "September",
    title: "Next Outreach",
    note: "Not yet scheduled",
  },
];

export const resources = [
  { label: "Scholarship Opportunities", href: siteConfig.scholarshipUrl },
  {
    label: "Academic Support",
    href: "https://www.funadvice.com/dir/education/Academic+Support",
  },
  { label: "Career Guidance", href: "https://www.indeed.com/career-advice" },
  {
    label: "Mental Health Resources",
    href: "https://www.cdc.gov/mental-health/caring/index.html",
  },
  {
    label: "Student Handbook",
    href: "https://ucc.edu.gh/sites/default/files/book-pdf/students_hand_book_university_of_cape_coast.pdf",
  },
];

export const pillars = [
  {
    title: "Community",
    description: "Building strong connections among students",
    icon: "users" as const,
  },
  {
    title: "Support",
    description: "Advocating for student welfare and needs",
    icon: "heart" as const,
  },
  {
    title: "Growth",
    description: "Fostering academic and personal development",
    icon: "graduation" as const,
  },
];

export const navItems = [
  { id: "executives", label: "Executives", icon: "users" as const },
  { id: "vision", label: "Our Vision", icon: "eye" as const },
  { id: "mission", label: "Our Mission", icon: "target" as const },
  { id: "constitution", label: "Constitution", icon: "file" as const },
  { id: "events", label: "Events", icon: "calendar" as const },
  { id: "resources", label: "Resources", icon: "book" as const },
] as const;

export type NavItemId = (typeof navItems)[number]["id"];
