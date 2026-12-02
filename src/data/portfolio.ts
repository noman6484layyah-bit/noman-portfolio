export const personalInfo = {
  name: "Noman Ahmad",
  title: "Full Stack Developer",
  headline: "Building Modern Digital Experiences Through Code",
  subheadline:
    "I build web apps with React, Next.js, Node and Express on a strong foundation of C++, OOP and data structures. Right now I'm going deep into machine learning. Open to freelance projects.",
  email: "noman6484.layyah@gmail.com",
  phone: "+92 327 4206484",
  education: "BS Computer Science (Currently Pursuing)",
  university: "National University of Sciences and Technology (NUST), H-12 Islamabad",
  location: "Islamabad, Pakistan",
  // Put your photo in the /public folder with this exact name.
  profileImage: "/profile.jpg",
  // WhatsApp number: digits only, with country code, no + or spaces.
  whatsapp: "923274206484",
  availability: "Available for freelance work",
  startup:
    "I'm building toward my own startup. Freelance projects fund that journey and let me practice shipping real products for real users.",
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export const skillCategories = [
  {
    name: "Programming",
    skills: [
      "C++ (Fundamentals)",
      "OOP in C++",
      "OOP in Java",
      "Data Structures & Algorithms (C++)",
    ],
  },
  {
    name: "Web Development",
    skills: ["HTML", "CSS", "JavaScript", "React", "Next.js", "Node.js", "Express"],
  },
  {
    name: "Databases",
    skills: ["SQL", "PL/SQL", "MongoDB"],
  },
  {
    name: "Machine Learning",
    skills: ["ML Concepts", "ML Project (In Progress)"],
  },
  {
    name: "Networking",
    skills: ["Networking Basics"],
  },
];

export interface Project {
  id: string;
  title: string;
  description: string;
  tech: string[];
  image?: string; // optional, e.g. "/projects/my-project.png" (file goes in /public/projects)
  imageAlt?: string;
  demoUrl: string; // use "#" if there is no live demo yet
  githubUrl: string; // use "#" if the code is not public yet
}

// Projects are on hold for now. When one is ready, add an entry like the example below.
// The Projects section shows filter buttons automatically from the "tech" lists.
//
//   {
//     id: "my-project",
//     title: "My Project",
//     description: "One or two sentences on what it does.",
//     tech: ["C++", "OOP"],
//     demoUrl: "#",
//     githubUrl: "https://github.com/your-id/my-project",
//   },
export const projects: Project[] = [];

export const experience = [
  {
    period: "2023 — Present",
    title: "BS Computer Science",
    organization: "NUST, H-12 Islamabad",
    description:
      "Pursuing a rigorous computer science curriculum with focus on algorithms, software engineering, and systems design.",
  },
  {
    period: "2022 — Present",
    title: "Academic Projects",
    organization: "University & Personal",
    description:
      "Building full-stack applications spanning desktop systems, web platforms, and AI-integrated tools for real-world problems.",
  },
  {
    period: "2021 — Present",
    title: "Self-Learning Journey",
    organization: "Independent Study",
    description:
      "Continuously expanding expertise through documentation, open source, and hands-on experimentation with modern stacks.",
  },
  {
    period: "2023 — Present",
    title: "Full Stack Development Focus",
    organization: "Professional Growth",
    description:
      "Specializing in end-to-end web development — from responsive interfaces and API design to database architecture.",
  },
];

export const services = [
  {
    title: "Frontend Development",
    description: "Pixel-perfect, performant interfaces with React, Next.js, and modern CSS.",
    icon: "layout",
  },
  {
    title: "Full Stack Web Development",
    description: "End-to-end applications with robust architecture and clean, maintainable code.",
    icon: "layers",
  },
  {
    title: "Responsive Website Design",
    description: "Mobile-first experiences that feel native across every screen size.",
    icon: "monitor",
  },
  {
    title: "API Development",
    description: "RESTful APIs with Express and Node.js — secure, documented, and scalable.",
    icon: "api",
  },
  {
    title: "Database Design",
    description: "Structured schemas and optimized queries for MySQL, MongoDB, and PostgreSQL.",
    icon: "database",
  },
  {
    title: "UI Implementation",
    description: "Translating designs into production-ready components with attention to detail.",
    icon: "palette",
  },
];

// Replace each "#" with your real link. Links that are still "#" stay hidden/disabled.
export const socialLinks = [
  { label: "GitHub", href: "#" }, // e.g. "https://github.com/your-id"
  { label: "Instagram", href: "#" }, // e.g. "https://instagram.com/your-id"
  { label: "Facebook", href: "#" }, // e.g. "https://facebook.com/your-id"
  { label: "WhatsApp", href: `https://wa.me/${personalInfo.whatsapp}` },
];

// Edit these numbers whenever they change.
export const stats = [
  { label: "Programming Languages", value: 3, suffix: "" }, // C++, Java, JavaScript
  { label: "Databases", value: 3, suffix: "" }, // SQL, PL/SQL, MongoDB
  { label: "Skill Areas", value: skillCategories.length, suffix: "" },
  { label: "Years Studying CS", value: 3, suffix: "" },
];

export const contactNeeds = [
  "Website or landing page",
  "Full-stack web app",
  "Backend or database",
  "Fix or add a feature",
  "Something else",
];

export const budgetOptions = [
  "Not sure yet",
  "Small (one page or quick fix)",
  "Medium (several pages or a simple app)",
  "Large (full product)",
];
