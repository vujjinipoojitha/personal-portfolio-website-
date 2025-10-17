import React from 'react';
import { Experience, Project, Skill, Education, Award } from './types';

export const personalInfo = {
  name: "Vujjini Poojitha",
  title: "AI & Machine Learning Student",
  email: "poojithavujjini@gmail.com",
  linkedin: "https://www.linkedin.com/in/vujjini-poojitha/", // Example, replace with actual
  github: "https://github.com/poojithavujjini", // Example, replace with actual
  resumeUrl: "/Vujjini_Poojitha_Resume.pdf", // Example, replace with actual resume file
  objective: "Highly motivated Computer Science student specializing in Artificial Intelligence and Machine Learning, seeking a challenging research or industry internship. Eager to leverage strong analytical, programming, and technical skills in data analysis, deep learning model development, and computer vision to contribute to innovative projects and gain hands-on industry experience."
};

export const experiences: Experience[] = [
  {
    role: "Data Science & AI Virtual Intern",
    company: "Deloitte (via Forage)",
    period: "August 2023",
    description: [
      "Executed comprehensive modules in data analysis, ethical AI framework implementation, and strategic business recommendation generation.",
      "Analyzed large datasets using Python libraries to derive actionable insights, improving analytical report efficiency."
    ]
  },
  {
    role: "IT and Software Development Virtual Intern",
    company: "Tata (TCS / TALA)",
    period: "2024",
    description: [
      "Engaged in a structured program covering the Software Development Lifecycle (SDLC), cloud concepts, and modern enterprise solutions.",
      "Developed a foundational understanding of industry best practices in software engineering and development."
    ]
  },
  {
    role: "Technology Consulting Virtual Experience",
    company: "Forage",
    period: "2024",
    description: [
      "Developed critical skills in analyzing client business problems and recommending effective technology-driven solutions.",
      "Enhanced problem-solving capabilities by devising and proposing technology-based interventions."
    ]
  }
];

export const projects: Project[] = [
  {
    title: "AI-Powered Soil Testing System",
    category: "Machine Learning, Data Analysis",
    tech: ["Arduino", "Python", "Scikit-learn", "Machine Learning"],
    description: [
      "Designed and implemented a sensor-based system to acquire and analyze soil data from 5 distinct sensors.",
      "Deployed Machine Learning algorithms (Random Forest, SVM) to classify soil types with 92% accuracy, achieving Top 3 project recognition.",
      "Optimized crop growth recommendations, potentially increasing yield by an estimated 10-15%."
    ],
    link: "#"
  },
  {
    title: "Facial Emotion Recognition System",
    category: "Deep Learning, Computer Vision",
    tech: ["Python", "TensorFlow", "Keras", "OpenCV"],
    description: [
      "Developed and trained a Convolutional Neural Network (CNN) on a dataset of 7 emotions, achieving 90% accuracy in real-time.",
      "Utilized OpenCV for image preprocessing and real-time webcam integration, processing live video streams at 30 FPS.",
    ],
    link: "#"
  },
  {
    title: "Glam Rent: Wedding Dress Rental Platform",
    category: "Web Development, AI/ML",
    tech: ["Python (Flask/Django)", "JavaScript (React/Node.js)"],
    description: [
      "Designed and developed a full-stack web platform for renting over 100 unique wedding dresses.",
      "Implemented a secure booking system and comprehensive product catalog management, improving customer experience by 20%.",
      "Explored integrating an AI-driven recommendation engine to personalize dress suggestions."
    ],
    link: "#"
  }
];

export const skills: Skill[] = [
    { category: 'Programming Languages', items: ['Python (NumPy, Pandas)', 'C', 'JavaScript', 'SQL'] },
    { category: 'AI/ML Frameworks & Libraries', items: ['TensorFlow', 'Keras', 'PyTorch', 'OpenCV', 'NLTK', 'Scikit-learn', 'Matplotlib'] },
    { category: 'AI/ML Domains', items: ['Artificial Intelligence', 'Machine Learning', 'Deep Learning', 'Computer Vision', 'NLP', 'Data Analysis'] },
    { category: 'Databases & Data Structures', items: ['NoSQL (MongoDB)', 'SQL (PostgreSQL, MySQL)', 'Algorithms', 'ETL Processes'] },
    { category: 'Tools & Platforms', items: ['Git', 'Docker', 'Jupyter Notebook', 'VS Code', 'REST APIs', 'Google Cloud Platform (GCP)'] },
    { category: 'Operating Systems', items: ['Linux', 'Windows'] }
];

export const education: Education[] = [
  {
    degree: "Bachelor of Technology in CS (AI & ML)",
    institution: "Sridevi Women's Engineering College, Hyderabad",
    period: "Sept 2023 – May 2027",
    details: "CGPA: 8.5/10"
  },
  {
    degree: "Intermediate (MPC)",
    institution: "Sri Chaitanya Junior College, Hyderabad",
    period: "Jan 2021 – May 2023",
    details: "Score: 940/1000"
  },
  {
    degree: "SSC",
    institution: "Bhashyam High School, Hyderabad",
    period: "June 2014 – May 2020",
    details: "GPA: 10/10"
  }
];

export const awards: Award[] = [
    { title: 'First Place', issuer: 'Data to Intelligence: ML & DL in Action Workshop', date: 'Sep 2025', description: 'Recognized for outstanding performance and expertise in Deep Learning model development.' },
    { title: 'Top 3 Project', issuer: 'Inter-College Project Competition', date: '2024', description: 'Awarded for the "AI-Powered Soil Testing System," showcasing innovative application of ML and data analysis.' },
    { title: 'Infosys Springboard Certifications', issuer: 'Infosys', date: 'Ongoing', description: 'Completed multiple certifications across various technical domains like cloud computing and database management.' },
    { title: 'Java Full Stack Workshop', issuer: 'Sridevi Women\'s Engg. College', date: 'Feb 2025', description: 'Certificate of Participation in a comprehensive two-day Java Full Stack development training.' }
];

export const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Skills', href: '#skills' },
  { name: 'Contact', href: '#contact' },
];

// Icons
// FIX: Changed SVG component to use React.FC to resolve TypeScript type error.
export const LinkedInIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

// FIX: Changed SVG component to use React.FC to resolve TypeScript type error.
export const GithubIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
  </svg>
);

// FIX: Changed SVG component to use React.FC to resolve TypeScript type error.
export const MailIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="2" y="4" width="20" height="16" rx="2"></rect>
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
  </svg>
);

// FIX: Changed SVG component to use React.FC to resolve TypeScript type error.
export const ExternalLinkIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
        <polyline points="15 3 21 3 21 9"></polyline>
        <line x1="10" y1="14" x2="21" y2="3"></line>
    </svg>
);
