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
    title: "Easy GPA Calculator App",
    description: "A Flutter-based app that helps students manage multiple users, calculate GPA by semester, and add unlimited modules with credit values and results. It supports both GPA and non-GPA entries, offers a clean modern UI, stores data locally using SQLite, and is monetized with Google AdMob ads.",
    tags: ["Flutter", "SQLite", "Provider", "AdMob"],
    githubUrl: "https://github.com/SurajMadhushan1",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.sjapps.gpa_calculator",
    images: [{ id: "project1-1" },
      { id: "project1-2" },
      { id: "project1-3" },
      { id: "project1-4" },
      { id: "project1-5" },
      { id: "project1-6" },
      { id: "project1-7" },
      { id: "project1-8" },
      { id: "project1-9" }]
  },
  {
    title: "Philiphine Lottery Results App",
    description: "A Flutter-based mobile app that displays real-time PCSO lottery results with a clean UI. Users can view daily draws (2PM, 5PM, 9PM), browse all games, and access historical results. Features include scheduled notifications, offline support, and monetization via Google AdMob. Built with Flutter for Android, Firebase Firestore for real-time data, and a Flutter Web admin panel hosted on Vercel. Historical data was bulk-uploaded using Python scripts, and Firestore rules ensure secure access.",
    tags: ["Flutter", "Firebase Firestore", "Flutter Web", "Vercel", "Python", "Google AdMob", "SQLite", "Notifications"],
    githubUrl: "https://github.com/SurajMadhushan1",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.sjapps.pcso_lottery_results",
    images: [{ id: "project2-1" }, 
      { id: "project2-2" }, 
      { id: "project2-3" }, 
      { id: "project2-4" }, 
      { id: "project2-5" }]
  },
  {
    title: "Adidas Ecommerce App",
    description: "A Flutter-based mobile application designed for a seamless Adidas shopping experience. Integrated with Firebase for secure authentication and real-time data management, and Stripe for hassle-free payments. Users can browse the latest Adidas products, add items to their cart, and complete purchases securely. Includes an admin panel for adding new products to the Firebase database, ensuring easy inventory management. Built with a clean, modern UI and optimized for performance, this app delivers a smooth and secure shopping journey for Adidas enthusiasts.",
    tags: ["Flutter", "Firebase", "Firebase Auth", "Stripe", "provider", "Dart"] ,
    githubUrl: "https://github.com/SurajMadhushan1/Ecommerce-App---Adidas",
    playStoreUrl: "https://play.google.com/store/apps/developer?id=SJ+Apps+Soloution",
    images: [
      { id: "project3-1" },
        { id: "project3-2" },
        { id: "project3-3" },
        { id: "project3-4" },
        { id: "project3-5" },
        { id: "project3-6" },
        { id: "project3-7" }
      ]
  },
  {
    title: "InternLink",
    description: "InternLink – A Flutter-Based Mobile & Web Application for Connecting Students with Companies InternLink is a cross-platform solution designed to connect students with companies offering internships. The mobile app, built using Flutter, provides a smooth and intuitive experience for students to create profiles, upload resumes, browse and apply for internships, and track applications. Companies can post and manage opportunities through a dedicated dashboard. The app is powered by Firebase Authentication for secure sign-in and sign-up, and uses Firebase Firestore and Cloud Storage for real-time data handling and file management. This project demonstrates strong skills in Flutter development, Firebase integration, and building scalable, user-focused applications.",
    tags: ["Flutter", "Firebase", "Firestore", "Cloud Storage", "Authentication"] ,
    githubUrl: "https://github.com/SurajMadhushan1/internlink2",
    playStoreUrl: "https://play.google.com/store/apps/developer?id=SJ+Apps+Soloution",
    images: [
      { id: "project4-1" },
        { id: "project4-2" },
        { id: "project4-3" },
        { id: "project4-4" },
        { id: "project4-5" },
        { id: "project4-6" },
        { id: "project4-7" },
        { id: "project4-8" },
        { id: "project4-9" }
      ]
  },
  {
    title: "Chat Hub",
    description: "A full-stack, real-time chat application built from scratch to demonstrate a complete client-server architecture.The frontend is built with Flutter and managed with the Provider state management pattern. The backend is a custom Node.js and Express.js server that handles all API requests. Real-time, bidirectional communication is powered by Socket.IO rooms. Security is ensured with a complete JWT (JSON Web Token) authentication flow, and data is stored in a MongoDB database using Mongoose.",
    tags: [
      "Flutter",
       "Provider",
       "Node.js",
       "Express.js",
       "Socket.IO",
       "MongoDB",
       "Mongoose",
       "JWT Authentication",
       "Real-Time Messaging",
       "Full-Stack Development"
     ] ,
    githubUrl: "https://github.com/SurajMadhushan1/chathub",
    playStoreUrl: "https://play.google.com/store/apps/developer?id=SJ+Apps+Soloution",
    images: [
      { id: "project5-1" },
        { id: "project5-2" },
        { id: "project5-3" },
        { id: "project5-4" },
        { id: "project5-5" },
  
      ]
  },
  {
    title: "AgriAssist",
    description: "AgriAssist is a Flutter-based smart farming app that empowers farmers with AI-driven solutions. It features AI-powered disease detection using Gemini for plant diagnosis and treatment, 7-day weather forecasts via OpenWeatherMap API, soil advisory for crop and fertilizer recommendations, and push notifications for weather alerts. Built with Provider state management and Hive database, the app works offline and delivers essential farming insights through an intuitive, card-based interface designed for sustainable agriculture.",
    tags: [
      "Flutter",
      "Dart",
      "Provider",
      "AI/ML",
      "Gemini AI",
      "Hive Database",
      "Weather Forecasting",
      "REST API",
      "State Management",
      "Google Fonts",
    ]
    ,
    githubUrl: "https://github.com/SurajMadhushan1/AI-Plant-Disease-Detector-Flutter",
    playStoreUrl: "https://play.google.com/store/apps/developer?id=SJ+Apps+Soloution",
    images: [
      { id: "project6-1" },
        { id: "project6-2" },
        { id: "project6-3" },
        { id: "project6-4" },
        { id: "project6-5" },
        { id: "project6-6" },
        { id: "project6-7" },
        { id: "project6-8" },
        { id: "project6-9" },
 
  
      ]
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
    date: "2022 - Present",
    description: "Designed, developed, and deployed several mobile applications to the Google Play Store, handling everything from UI/UX to backend integration and monetization.",
    iconName: "Briefcase"
  },
  {
    title: "Published Apps on Play Store",
    company: "Google Play",
    date: "2023 - Present",
    description: "Successfully published and maintained multiple applications on the Google Play Store, managing the full lifecycle from submission to updates and user feedback.",
    iconName: "Upload"
  },
];

export const education = [
    {
      degree: "Bachelor of Information and Communication Technology (Software Engineering)",
      institution: "University of Sri Jayewardenepura",
      date: "2022 - Present",
      description: "Pursuing a degree with a focus on software engineering principles, mobile application development, and modern software architecture.",
      iconName: "GraduationCap"
    },
];

export const socialLinks = [
  { href: "https://github.com/SurajMadhushan1", label: "GitHub", iconName: "Github" },
  { href: "https://www.linkedin.com/in/surajmadhushan1/", label: "LinkedIn", iconName: "Linkedin" },
  { href: "mailto:suramadhushan34@gmail.com", label: "Email", iconName: "Mail" },
  { href: "https://play.google.com/store/apps/developer?id=SJ+Apps+Soloution", label: "Play Store", iconName: "PlayCircle" },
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
