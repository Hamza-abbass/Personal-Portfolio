export const profile = {
  name: "Hamza Abbas",
  title: "Junior NestJS Developer",
  tagline: "I build scalable backend systems and ship them to production.",
  location: "Lahore, Pakistan",
  email: "abbashamza59099@gmail.com",
  phone: "+92 336-5814351",
  linkedin: "https://www.linkedin.com/in/abbashamza59099",
  github: "https://github.com/Hamza-abbass",
  githubUsername: "Hamza-abbass",
  instagram: "https://www.instagram.com/iamhamzabbas",
  instagramUsername: "iamhamzabbas",
  about: [
    "I'm a backend engineer with a focus on building secure, production-grade RESTful APIs and cloud-native deployments. I take pride in writing clean server-side logic, designing reliable database schemas, and automating the path from code to production.",
    "Currently, I'm a Junior NestJS Developer at GigaLabs, where I develop and maintain APIs, manage MySQL databases, containerize services with Docker, and deploy applications on AWS EC2 with CI/CD pipelines powered by GitHub Actions.",
    "Previously, I've worked across backend development and DevOps — from a DevOps internship at CarbonTeq where I earned my AWS Certified Cloud Practitioner certification, to a web development internship building responsive interfaces at GigaLabs.",
    "I hold a BS in Software Engineering from the University of Punjab. When I'm not writing backend code, you'll find me exploring open-source projects and contributing to my GitHub repositories.",
  ],
};

export const contactLinks = [
  {
    id: "github",
    label: "GitHub",
    handle: "Hamza-abbass",
    href: "https://github.com/Hamza-abbass",
    external: true,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "abbashamza59099",
    href: "https://www.linkedin.com/in/abbashamza59099",
    external: true,
  },
  {
    id: "email",
    label: "Email",
    handle: "abbashamza59099@gmail.com",
    href: "mailto:abbashamza59099@gmail.com",
    external: false,
  },
  {
    id: "instagram",
    label: "Instagram",
    handle: "iamhamzabbas",
    href: "https://www.instagram.com/iamhamzabbas",
    external: true,
  },
];

export const socialLinks = [
  { label: "GitHub", href: "https://github.com/Hamza-abbass" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/abbashamza59099" },
  { label: "Instagram", href: "https://www.instagram.com/iamhamzabbas" },
  { label: "Email", href: "mailto:abbashamza59099@gmail.com" },
];

export const navLinks = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export const experience = [
  {
    id: 1,
    period: "2024 — Present",
    role: "Junior NestJS Developer",
    company: "GigaLabs",
    location: "Lahore",
    description: [
      "Develop and maintain production-grade RESTful APIs using NestJS for high-traffic workloads.",
      "Design and manage MySQL database schemas; optimize queries and backend logic.",
      "Containerize multi-service applications with Docker and manage image distribution via Docker Hub.",
      "Deploy and maintain applications on AWS EC2, including server provisioning and production rollouts.",
      "Build automated CI/CD pipelines using GitHub Actions and collaborate with frontend and QA teams.",
    ],
  },
  {
    id: 2,
    period: "2025",
    role: "DevOps Intern",
    company: "CarbonTeq",
    location: "Lahore",
    description: [
      "Gained hands-on experience with AWS cloud services and earned the AWS Certified Cloud Practitioner certification.",
      "Worked with CI/CD pipeline concepts, Git workflows, and automated deployment strategies.",
      "Assisted in infrastructure monitoring and documented deployment procedures.",
    ],
  },
  {
    id: 3,
    period: "2023",
    role: "Web Development Intern",
    company: "GigaLabs",
    location: "Lahore",
    description: [
      "Developed responsive web pages using HTML5 and CSS3 from design mockups.",
      "Implemented interactive UI components with JavaScript and DOM manipulation.",
      "Debugged and optimized code for performance and cross-browser compatibility.",
    ],
  },
];

export const projects = [
  {
    id: 1,
    title: "Social Media Platform",
    subtitle: "Final Year Project",
    description:
      "Full-featured social media application with user registration, authentication, post creation, real-time chat, and profile management. Built an interactive timeline and real-time chat UI with RESTful API endpoints.",
    github: "https://github.com/Hamza-abbass",
    featured: true,
  },
  {
    id: 2,
    title: "Gigtry Project",
    description:
      "Laravel web application with Livewire for real-time dynamic components, built for managing events and tasks efficiently.",
    github: "https://github.com/Hamza-abbass/Gigtry-project",
    featured: true,
  },
  {
    id: 3,
    title: "Fynd Supplier Project",
    description:
      "PHP stack project focused on supplier management workflows and backend business logic.",
    github: "https://github.com/Hamza-abbass/Fynd-supplier-project",
    featured: true,
  },
  {
    id: 4,
    title: "Turkiyegov Project",
    description:
      "Laravel-based web application with structured backend architecture and database-driven content management.",
    github: "https://github.com/Hamza-abbass/Turkiyegov-project",
    featured: false,
  },
];

export const education = {
  degree: "BS Software Engineering",
  institution: "University of Punjab",
  location: "Lahore",
  period: "2020 — 2024",
};

export const certifications = [
  {
    name: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
  },
];
