export const portfolio = {
  name: "Rohith Kumar Mamidipalli",
  firstName: "Rohit Kumar",
  initials: "RK",
  title: "Software Developer",
  location: "India",
  email: "rohitkumar.mamidipalli@gmail.com",
  phone: "+91 8639916509",
  linkedin: "https://www.linkedin.com/in/rohit-mamidipalli/",
  github: "https://github.com/rohitmamidipalli003",
  heroDescription:
    "I'm a BCA graduate with foundational knowledge of Python, JavaScript, web development and database management. I enjoy building practical applications, exploring backend technologies, solving problems and continuously improving my software development skills.",
  about: [
    "I'm a BCA graduate interested in full-stack web development and building user-friendly applications. Through academic and personal projects, I've gained practical experience in website development, database operations and application workflows.",
    "I'm currently pursuing Python Full Stack Development training at Digital Edify, Hyderabad. I enjoy learning new technologies, solving problems and turning ideas into practical software solutions.",
    "I'm actively looking for an entry-level software developer opportunity where I can contribute, learn and grow as an engineer.",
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
    description: "Always exploring new technologies and improving technical knowledge.",
  },
  {
    number: "02",
    title: "Problem Solving",
    description: "Interested in understanding challenges and developing logical solutions.",
  },
  {
    number: "03",
    title: "Building & Experimenting",
    description: "Enjoy learning through practical implementation and experimentation.",
  },
];

export const skillGroups = [
  {
    title: "Programming Languages",
    marker: "01",
    skills: ["Python", "JavaScript"],
  },
  {
    title: "Frontend Development",
    marker: "02",
    skills: ["HTML5", "CSS3", "React.js", "Bootstrap", "Tailwind CSS"],
  },
  {
    title: "Backend Development",
    marker: "03",
    skills: ["Django", "Flask", "Django REST Framework", "REST APIs"],
  },
  {
    title: "Databases",
    marker: "04",
    skills: ["MySQL", "PostgreSQL", "SQLite"],
  },
  {
    title: "Developer Tools",
    marker: "05",
    skills: ["Git", "GitHub", "VS Code", "Postman"],
  },
  {
    title: "Core Computer Science Concepts",
    marker: "06",
    skills: [
      "Object-Oriented Programming",
      "Database Management Systems",
      "Data Structures",
      "Operating Systems",
    ],
  },
];

export const projects = [
  {
    number: "01",
    title: "KVR Constructions",
    role: "Full Stack Developer",
    description:
      "Designed and developed a responsive construction company website showcasing company services, completed projects, business information and contact details. Created user-friendly layouts and navigation for desktop and mobile devices, and deployed the website on Netlify.",
    status: "Deployed on Netlify",
    visual: "blocks",
    technologies: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
    image: "/project_images/kvr_constructions.png",
    github: "https://github.com/rohitmamidipalli003/kvr_constructions",
    liveDemo: "https://kvrconstructions.netlify.app/",
  },
  {
    number: "02",
    title: "Library Management System",
    role: "Full Stack Developer",
    description:
      "Developed a library management application to manage book records, user details, book issuance and returns. Implemented book search, user authentication, fine management and reporting features to streamline library operations.",
    status: "Completed",
    visual: "code",
    technologies: ["PHP", "MySQL"],
    image: "/project_images/library_management.webp",
    github: "https://github.com/Sathishnaik786/Library_Management_System",
    liveDemo: "",
  },
] as const;

export const education = [
  {
    qualification: "BCA",
    institution: "A.K.R.G. College of Engineering and Technology, Nallajerla",
    duration: "2023 – 2026",
    grade: "CGPA: 7.0/10",
  },
  {
    qualification: "Intermediate",
    institution: "Elite Public School / Junior College",
    duration: "2020 – 2021",
    grade: "Grade: 6.5/10",
  },
  {
    qualification: "10th Standard",
    institution: "Elite Public School",
    duration: "2018 – 2019",
    grade: "Grade: 7.8/10",
  },
];

export const technicalTraining = {
  title: "Python Full Stack Development",
  institution: "Digital Edify",
  location: "Hitech City, Hyderabad",
  status: "Currently Pursuing",
};

export const softSkills = [
  "Communication",
  "Team Collaboration",
  "Adaptability",
  "Problem Solving",
];

export const languages = ["English", "Telugu", "Hindi"];

export const hobbies = ["Playing Cricket", "Listening to Music", "Reading Books"];

export const learningInterests = [
  "Python Full Stack Development",
  "Django & REST APIs",
  "React.js & Modern Frontend",
  "Database Management",
  "Problem Solving",
  "Software Engineering",
];
