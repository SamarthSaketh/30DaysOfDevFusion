import japa from "./assets/apps/japa.webp";
import monevia from "./assets/apps/monevia.webp";
import mealledger from "./assets/apps/mealledger.webp";
import medremind from "./assets/apps/medremind.webp";
import notes from "./assets/apps/notes.webp";
import cloudsentinel from "./assets/apps/cloudsentinel.png";

export const apps = [
  { name: "Japa Counter", logo: japa, url: "https://japacounter-app.vercel.app/", status: "Personal use, v1.0.1", tech: ["React Native", "Expo", "Supabase"],
    desc: "Counts mantra repetitions. Keeps profiles, session history, statistics, Panchangam info and cloud sync." },
  { name: "Monevia", logo: monevia, status: "Personal use, v0.1.0", tech: ["React Native", "Expo", "TypeScript"],
    desc: "Offline-first money tracker for India. Tracks bank accounts and cash in hand, shows where money goes, backs up to the cloud." },
  { name: "MealLedger", logo: mealledger, status: "Personal use, v1.0.0", tech: ["React Native", "Expo", "Supabase"],
    desc: "Records a company's daily worker meals, quantities, prices and attendance. One editable receipt per date." },
  { name: "MedRemind", logo: medremind, status: "In development", tech: ["React Native", "Supabase", "TypeScript"],
    desc: "Family medicine reminders. A patient Android app plus a caregiver dashboard." },
  { name: "Notes", logo: notes, status: "Personal use, v0.2.0", tech: ["React Native", "Expo", "Node.js", "MongoDB"],
    desc: "Template-based notepad for daily production reports. Edits offline, syncs to the cloud, exports A4 PDFs." },
  { name: "CloudSentinel", logo: cloudsentinel, status: "In development", tech: ["React Native", "Expo", "TypeScript"],
    desc: "Personal cloud and project monitor with billing-safety guidance. Today a local app with a device project registry; live provider connections are planned." },
];


export const projects = [
  {
    title: "30 Days of DevFusion",
   
    // DRAFT: owner to confirm
    learned: "Shipping a project every day taught me to scope small, pick a stack quickly and finish. It also showed me how the same ideas carry across React, Node.js, Django and .NET.",
    description: "A 30-day intensive development challenge where I built multiple real-world projects to strengthen full-stack skills – frontend, backend, and database integration.",
    details: "Built across 30 days, this challenge covers a wide range of technologies including React, Node.js, Django, .NET, MongoDB, and more. Each day tackled a new project concept — from responsive UIs to REST APIs to database-driven apps.",
    tech: ["HTML", "CSS", "JavaScript", "React", "Vite", "Bootstrap", "Python", "Node.js", "Django", ".NET", "C#", "MongoDB"],
    link: "https://github.com/SamarthSaketh/30DaysOfDevFusion",
    source: "Personal",
    featured: true,
  },
  {
    title: "Skin Lesion Detection (CNN)",
   
    // DRAFT: owner to confirm
    learned: "I learned how much data preparation and augmentation affect a CNN, and how to judge a model with more than accuracy alone.",
    description: "Deep learning model using CNNs to detect and classify skin diseases like eczema, psoriasis, and melanoma with high accuracy.",
    details: "Trained on a large dermatological image dataset, this model classifies skin conditions using a custom CNN architecture. Built with Python, TensorFlow/Keras, and served via a Django web interface for healthcare professionals.",
    tech: ["HTML", "CSS", "Python", "Django", "TensorFlow", "Keras"],
    link: "",
    source: "University",
    featured: true,
  },
  {
    title: "Library Management System",
   
    description: "Desktop app using Python & Tkinter to manage books, members, and due dates with MongoDB-based data persistence.",
    details: "A fully functional desktop library management system with book issuing, returning, member tracking, and due date management. Built with Python and Tkinter for the GUI and MongoDB for data persistence.",
    tech: ["Python", "Tkinter", "MongoDB"],
    link: "https://github.com/SamarthSaketh/University_Projects/tree/main/Library%20Management%20System",
    source: "University",
  },
  {
    title: "Registration Form",
   
    description: "Responsive user registration system using HTML, CSS, and Node.js, with data securely stored in MongoDB.",
    details: "A clean, fully responsive registration form with client-side validation, server-side processing using Node.js/Express, and secure data storage in MongoDB. Includes proper form UX patterns.",
    tech: ["HTML", "CSS", "Node.js", "MongoDB"],
    link: "https://github.com/SamarthSaketh/Bharat-Intern/tree/main/Registration_Form",
    source: "Bharat Intern",
  },
  {
    title: "Money Tracker",
   
    description: "Web app to manage expenses and income with budget tracking, financial insights, and MongoDB storage.",
    details: "A comprehensive personal finance tracking application. Users can log income/expenses by category, view budget summaries, and get insights into spending patterns. Built with Node.js and MongoDB.",
    tech: ["HTML", "CSS", "Node.js", "MongoDB"],
    link: "https://github.com/SamarthSaketh/Bharat-Intern/tree/main/Money_Tracker_App",
    source: "Bharat Intern",
  },
  {
    title: "Blog Website",
   
    description: "Dynamic blogging platform with post creation, editing, categorization, and secure user management.",
    details: "A full-featured CMS-style blog platform allowing users to create, publish, and manage articles. Features include post categorization, comment sections, and secure authentication using Node.js and MongoDB.",
    tech: ["HTML", "CSS", "JavaScript", "Node.js", "MongoDB", "Express"],
    link: "https://github.com/SamarthSaketh/Bharat-Intern/tree/main/Blog_Website",
    source: "Bharat Intern",
  },
  {
    title: "Burger Customization Website",
   
    description: "Interactive frontend for real-time burger customization with live selection preview.",
    details: "A fun and interactive UI where users can build their own burger by selecting ingredients. The interface updates in real-time, showing the visual burger and price dynamically as selections change.",
    tech: ["HTML", "CSS", "JavaScript"],
    link: "https://github.com/SamarthSaketh/Exposys-Data-Labs/tree/main/Burger_Customize",
    source: "Exposys Data Labs",
  },
  {
    title: "DDOS Packet Monitor",
   
    description: "Network monitoring tool to detect and track potential DDoS attacks with real-time visualization.",
    details: "A real-time packet monitoring dashboard that tracks network traffic patterns and flags anomalies indicative of DDoS attacks. Visualizes incoming packet rates over time and logs suspicious activity for analysis.",
    tech: ["HTML", "CSS", "JavaScript"],
    link: "https://github.com/SamarthSaketh/Exposys-Data-Labs/tree/main/DDOS_Monitor",
    source: "Exposys Data Labs",
  },
  {
    title: "CRUD Blog Application",
   
    // DRAFT: owner to confirm
    learned: "I learned to model a full CRUD flow end to end, from Express routes to MongoDB documents, and to generate printable PDFs from stored content.",
    description: "Blog platform with create/edit/delete posts and PDF export feature for offline sharing.",
    details: "A complete CRUD blogging application where users can create, read, update, and delete posts. A unique feature allows exporting any post as a formatted PDF for offline access or printing.",
    tech: ["HTML", "CSS", "JavaScript", "Node.js", "MongoDB", "Express"],
    link: "https://github.com/SamarthSaketh/Exposys-Data-Labs/tree/main/CRUD_Blog",
    source: "Exposys Data Labs",
  },
];

export const jobs = [
  { title: "Junior Software Developer", company: "eMudhra", date: "Jun 2025 to now", mode: "On site", current: true,
    text: "Building enterprise software with C#, .NET MVC, Razor Pages, Blazor and Web API for PKI and digital trust products." },
  { title: ".NET Developer Intern", company: "eMudhra", date: "Sep 2024 to Jun 2025", mode: "On site",
    text: "Worked on real enterprise projects in C#, .NET MVC, Razor Pages, Blazor and Web API, with code reviews." },
  { title: "Full Stack Developer Intern", company: "Exposys Data Labs", date: "Jun to Aug 2024", mode: "Remote",
    text: "Built a blog app with PDF export, a burger customization site and a DDoS packet monitor." },
  { title: "Full Stack Developer Intern", company: "Bharat Intern", date: "Mar to Apr 2024", mode: "Remote",
    text: "Built a money tracker with budget summaries, a registration form and a blog app with categories and comments." },
];

export const skills = [
  ["Languages", ["C#", "JavaScript", "TypeScript", "Python", "HTML", "CSS"]],
  ["Frameworks", [".NET MVC", "Blazor", "Web API", "React", "React Native", "Expo", "Node.js", "Express", "Django", "Bootstrap"]],
  ["Data", ["MySQL", "MongoDB", "Supabase"]],
  ["Tools", ["Git", "GitHub", "Visual Studio", "VS Code", "Postman"]],
];

export const education = [
  { degree: "B.Tech, Computer Science and Engineering", where: "SCSVMV University, Kanchipuram", year: "2021 to 2025", grade: "CGPA 8.7 / 10" },
  { degree: "Intermediate", where: "Krishna Teja Junior College, Tirupati", year: "2019 to 2021", grade: "69%" },
  { degree: "10th grade", where: "Maharishi Vidyanikethan High School, Kadapa", year: "2018 to 2019", grade: "97%" },
];

export const certs = [
  ["Azure Fundamentals AZ-900", "Microsoft", "/certs/microsoft-AZ-900.pdf"],
  ["Google AI Essentials", "Coursera, Google", "/certs/google-ai-essentials-coursera.pdf"],
  ["Google Prompting Essentials", "Coursera, Google", "/certs/google-prompting-essentials-coursera.pdf"],
  ["Introduction to Generative AI", "Google Cloud", "/certs/introduction-gen-ai-google.png"],
  ["Prompt Design in Vertex AI", "Google Cloud", "/certs/prompt-design-vertex-ai-google.jpg"],
  ["JavaScript Algorithms and Data Structures", "Coursera", "/certs/javascript-coursera.pdf"],
  ["Python for Everybody", "Coursera", "/certs/python-coursera.pdf"],
  ["Generative AI", "LinkedIn Learning", "/certs/gen-ai-linkedin.jpeg"],
  ["Communication Skills", "TCS iON", "/certs/tcs-communication-skills.pdf"],
];
