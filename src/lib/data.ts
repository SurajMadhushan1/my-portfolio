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
  GraduationCap,
  Plug,
  BadgeDollarSign,
  Upload,
  PlayCircle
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
    images: [{ id: "project1-1" }, {id: "project1-2"}, {id: "project1-3"}]
  },
  {
    title: "Task Management App",
    description: "A productivity app to help users organize their tasks. Implemented with a sleek, intuitive design, local notifications, and data persistence using SQLite.",
    tags: ["Flutter", "SQLite", "Productivity"],
    githubUrl: "https://github.com/suraj",
    playStoreUrl: "https://play.google.com/store/apps",
    images: [{ id: "project2-1" }, {id: "project2-2"}]
  },
  {
    title: "Social Media App",
    description: "A social networking platform clone, allowing users to share posts, follow others, and interact. Built with Flutter and a Node.js backend, with real-time chat functionality.",
    tags: ["Flutter", "Node.js", "MongoDB", "Socket.io"],
    githubUrl: "https://github.com/suraj",
    playStoreUrl: "https://play.google.com/store/apps",
    images: [{ id: "project3-1" }, {id: "project3-2"}]
  },
];

export const skills = [
  { name: "Flutter", icon: "/icons/flutter.png" },
  { name: "Dart", icon: "/icons/dart.png" },
  { name: "Firebase", icon: "/icons/firebase.png" },
  { name: "Node.js", icon: "/icons/nodejs.png" },
  { name: "API Integration", icon: "/icons/api.png" },
  { name: "AdMob", icon: "/icons/admob.png" },
  { name: "Play Store", icon: "/icons/playstore.png" },
  { name: "Git", icon: "/icons/git.png" },
];

export const experience = [
  {
    title: "Flutter Developer",
    company: "Freelance",
    date: "2020 - Present",
    description: "Designed, developed, and deployed several mobile applications to the Google Play Store, handling everything from UI/UX to backend integration and monetization.",
    iconName: "Briefcase"
  },
  {
    title: "Published Apps on Play Store",
    company: "Google Play",
    date: "2020 - Present",
    description: "Successfully published and maintained multiple applications on the Google Play Store, managing the full lifecycle from submission to updates and user feedback.",
    iconName: "Upload"
  },
];

export const education = [
    {
      degree: "Bachelor of ICT (Software Engineering)",
      institution: "University of Sri Jayewardenepura",
      date: "2020 - Present",
      description: "Pursuing a degree with a focus on software engineering principles, mobile application development, and modern software architecture.",
      iconName: "GraduationCap"
    },
];

export const socialLinks = [
  { href: "https://github.com/suraj", label: "GitHub", iconName: "Github" },
  { href: "https://linkedin.com/in/suraj", label: "LinkedIn", iconName: "Linkedin" },
  { href: "mailto:suraj@example.com", label: "Email", iconName: "Mail" },
  { href: "https://play.google.com/store/apps", label: "Play Store", iconName: "PlayCircle" },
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
  Store,
  Plug,
  BadgeDollarSign,
  Upload,
  PlayCircle
};
