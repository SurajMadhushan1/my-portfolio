import {
  Smartphone,
  Code2,
  Database,
  Server,
  Atom,
  Wind,
  GitBranch,
  Github,
  Linkedin,
  Mail,
  Store,
  LucideIcon,
  Briefcase,
  GraduationCap
} from "lucide-react";

export const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export const projects = [
  {
    title: "E-Commerce App",
    description: "A full-featured e-commerce application built with Flutter, featuring a clean UI, state management with Provider, and Firebase backend integration for authentication, database, and storage.",
    tags: ["Flutter", "Firebase", "Provider", "E-commerce"],
    githubUrl: "https://github.com/suraj",
    playStoreUrl: "https://play.google.com/store/apps",
    image: { id: "project1" }
  },
  {
    title: "Task Management App",
    description: "A productivity app to help users organize their tasks. Implemented with a sleek, intuitive design, local notifications, and data persistence using SQLite.",
    tags: ["Flutter", "SQLite", "Productivity"],
    githubUrl: "https://github.com/suraj",
    playStoreUrl: "https://play.google.com/store/apps",
    image: { id: "project2" }
  },
  {
    title: "Social Media App",
    description: "A social networking platform clone, allowing users to share posts, follow others, and interact. Built with Flutter and a Node.js backend, with real-time chat functionality.",
    tags: ["Flutter", "Node.js", "MongoDB", "Socket.io"],
    githubUrl: "https://github.com/suraj",
    playStoreUrl: "https://play.google.com/store/apps",
    image: { id: "project3" }
  },
];

export const skills = [
  { name: "Flutter", iconName: "Smartphone" },
  { name: "Dart", iconName: "Code2" },
  { name: "Firebase", iconName: "Database" },
  { name: "Node.js", iconName: "Server" },
  { name: "React", iconName: "Atom" },
  { name: "Tailwind CSS", iconName: "Wind" },
  { name: "Git", iconName: "GitBranch" },
];

export const experience = [
  {
    title: "Senior Flutter Developer",
    company: "Tech Solutions Inc.",
    date: "2020 - Present",
    description: "Led development of several large-scale mobile applications, mentored junior developers, and improved app performance by 30%.",
    iconName: "Briefcase"
  },
  {
    title: "Mobile App Developer",
    company: "Creative Apps LLC",
    date: "2018 - 2020",
    description: "Developed and maintained cross-platform applications for various clients, focusing on delivering high-quality user experiences.",
    iconName: "Briefcase"
  },
];

export const education = [
    {
      degree: "Bachelor of Science in Computer Science",
      institution: "University of Technology",
      date: "2014 - 2018",
      description: "Focused on software engineering principles, algorithms, and data structures. Graduated with honors.",
      iconName: "GraduationCap"
    },
];

export const socialLinks = [
  { href: "https://github.com/suraj", label: "GitHub", iconName: "Github" },
  { href: "https://linkedin.com/in/suraj", label: "LinkedIn", iconName: "Linkedin" },
  { href: "mailto:suraj@example.com", label: "Email", iconName: "Mail" },
  { href: "https://play.google.com/store/apps", label: "Play Store", iconName: "Store" },
];

export const icons: { [key: string]: LucideIcon } = {
  Smartphone,
  Code2,
  Database,
  Server,
  Atom,
  Wind,
  GitBranch,
  Briefcase,
  GraduationCap,
  Github,
  Linkedin,
  Mail,
  Store
};