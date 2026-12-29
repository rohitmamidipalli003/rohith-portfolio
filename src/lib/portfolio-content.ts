export const portfolio = {
  name: "Mamidipalli Rohith Kumar",
  firstName: "Rohith Kumar",
  initials: "RK",
  title: "Aspiring Software Developer | BCA Graduate",
  location: "India",
  email: "rohitkumar.mamidipalli@gmail.com",
  phone: "+91 8639916509",
  linkedin: "https://www.linkedin.com/in/rohit-mamidipalli/",
  github: "https://github.com/rohitmamidipalli003",
  heroDescription:
    "I'm a BCA graduate passionate about software development, problem-solving, and exploring modern technologies. I enjoy learning new concepts, experimenting with ideas, and turning knowledge into practical solutions.",
  about: [
    "I'm Mamidipalli Rohith Kumar, a Bachelor of Computer Applications graduate interested in software engineering and modern technology.",
    "I have foundational knowledge of Python, JavaScript, HTML, CSS, DBMS, Operating Systems, and Data Structures & Algorithms.",
    "I enjoy exploring new technologies, strengthening my problem-solving abilities, and building practical projects as I continue developing my technical skills.",
    "I'm currently exploring entry-level opportunities where I can contribute, learn from experienced developers, collaborate with teams, and grow as a software engineer.",
  ],
};

export const navigation = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Education", id: "education" },
  { label: "Contact", id: "contact" },
] as const;

export const highlights = [
  {
    number: "01",
    title: "Continuous Learning",
    description:
      "Always exploring new technologies and improving technical knowledge.",
  },
  {
    number: "02",
    title: "Problem Solving",
    description:
      "Interested in understanding challenges and developing logical solutions.",
  },
  {
    number: "03",
    title: "Building & Experimenting",
    description:
      "Enjoy learning through practical implementation and experimentation.",
  },
];

export const skillGroups = [
  {
    title: "Programming Languages",
    marker: "01",
    skills: ["Python", "JavaScript"],
  },
  {
    title: "Web Technologies",
    marker: "02",
    skills: ["HTML5", "CSS3"],
  },
  {
    title: "Database",
    marker: "03",
    skills: ["DBMS"],
  },
  {
    title: "Computer Science Fundamentals",
    marker: "04",
    skills: ["Data Structures & Algorithms", "Operating Systems"],
  },
];

export const projects = [
  {
    number: "01",
    title: "Project Showcase Coming Soon",
    description:
      "I'm currently working on developing and documenting practical software projects. Details will be added here as projects are completed.",
    status: "In Progress",
    visual: "code",
    technologies: [] as string[],
  },
  {
    number: "02",
    title: "More Projects Coming Soon",
    description:
      "This space will showcase future applications, experiments, and software development projects.",
    status: "Planned",
    visual: "blocks",
    technologies: [] as string[],
  },
  {
    number: "03",
    title: "Technical Experiments",
    description:
      "A collection of programming exercises, learning experiments, and explorations of new technologies.",
    status: "Planned",
    visual: "terminal",
    technologies: [] as string[],
  },
] as const;

export const education = [
  {
    qualification: "Bachelor of Computer Applications (BCA)",
    institution: "AKRG College",
    duration: "2023 – 2026",
    grade: "7.0/10",
  },
  {
    qualification: "Intermediate",
    institution: "Elite Public School",
    duration: "2020 – 2021",
    grade: "6.5/10",
  },
  {
    qualification: "10th Standard",
    institution: "Elite Public School",
    duration: "2018 – 2019",
    grade: "7.8/10",
  },
];

export const learningInterests = [
  "Python Development",
  "JavaScript",
  "Web Development",
  "Data Structures & Algorithms",
  "Problem Solving",
  "Modern Software Engineering",
];