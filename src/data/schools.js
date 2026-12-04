/* Learning schools. Pure data. */
export const SCHOOLS = [
  {
    id: "ai",
    letter: "A",
    name: "Artificial Intelligence",
    short: "AI",
    blurb: "How modern AI works, how to use it well, and how to build with it responsibly.",
    color: "var(--school-ai)",
    hex: "#ae9de9",
  },
  {
    id: "programming",
    letter: "B",
    name: "Programming & Software Development",
    short: "Programming",
    blurb: "From your first line of code to version control, testing and real applications.",
    color: "var(--school-programming)",
    hex: "#c7db7b",
  },
  {
    id: "cs",
    letter: "C",
    name: "Computer Science & Engineering",
    short: "Computer Science",
    blurb: "The ideas underneath: algorithms, data, networks, security and the cloud.",
    color: "var(--school-cs)",
    hex: "#8fb7ef",
  },
  {
    id: "creative",
    letter: "D",
    name: "Creative Technology",
    short: "Creative Tech",
    blurb: "Design, interfaces, websites and games — technology people enjoy using.",
    color: "var(--school-creative)",
    hex: "#f398aa",
  },
  {
    id: "professional",
    letter: "E",
    name: "Professional Development",
    short: "Professional",
    blurb: "Documentation, collaboration, careers and shipping real products.",
    color: "var(--school-professional)",
    hex: "#f2c36b",
  },
  {
    id: "education",
    letter: "F",
    name: "Education & Learning Design",
    short: "Education",
    blurb: "How people learn, and how to design, teach, support and evaluate learning that works.",
    color: "var(--school-education)",
    hex: "#7fd1b9",
  },
];
export const SCHOOL_BY_ID = new Map(SCHOOLS.map((s) => [s.id, s]));
export const LEVEL_LABEL = { beginner: "Beginner", intermediate: "Intermediate", advanced: "Advanced" };
