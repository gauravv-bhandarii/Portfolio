// Portfolio content for Gaurav Bhandari.

export const greeting = {
  title: "Hi, I'm Gaurav",
  role: "Software Developer",
  subTitle:
    "Computer Science and Engineering graduate interested in full-stack development, AI, machine learning, and mobile applications. I build practical web, computer vision, and mobile projects with Python, JavaScript, React, Node.js, FastAPI, TensorFlow, and PyTorch.",
  resumeLink: `${process.env.PUBLIC_URL}/Gaurav_Bhandari_Resume.pdf`,
  displayGreeting: true,
};

export const socialMediaLinks = {
  github: "https://github.com/gauravv-bhandarii",
  linkedin: "https://www.linkedin.com/in/gaurav-bhandari-0bb910247",
  gmail: "gauravv0021@email.com",
};

export const skillsSection = {
  title: "What I Do",
  subTitle:
    "I work across software development, full-stack applications, AI/ML, computer vision, and mobile development.",
  skills: [
    "⚡ Build full-stack web applications and REST APIs",
    "⚡ Develop AI and machine learning applications",
    "⚡ Create computer vision and image recognition systems",
    "⚡ Build mobile applications with React Native and Expo",
    "⚡ Work with databases, model training, and API integrations",
  ],
  softwareSkills: [
    { skillName: "Python", icon: "FaPython", color: "#3776AB" },
    { skillName: "JavaScript", icon: "IoLogoJavascript", color: "#F7DF1E" },
    { skillName: "SQL", icon: "SiMysql", color: "#4479A1" },
    { skillName: "React.js", icon: "FaReact", color: "#61DAFB" },
    { skillName: "Node.js", icon: "FaNodeJs", color: "#339933" },
    { skillName: "Express.js", icon: "SiExpress", color: "#ffffff" },
    { skillName: "FastAPI", icon: "FaPython", color: "#009688" },
    { skillName: "TensorFlow", icon: "FaPython", color: "#FF6F00" },
    { skillName: "PyTorch", icon: "FaPython", color: "#EE4C2C" },
    { skillName: "OpenCV", icon: "FaPython", color: "#5C3EE8" },
    { skillName: "MongoDB", icon: "SiMongodb", color: "#47A248" },
    { skillName: "Firebase", icon: "SiFirebase", color: "#FFCA28" },
    { skillName: "React Native", icon: "FaReact", color: "#61DAFB" },
    { skillName: "Git", icon: "FaGitAlt", color: "#F05032" },
  ],
};

export const educationInfo = [
  {
    universityName: "Government Institute of Technology, Gopeshwar",
    subHeader:
      "Bachelor of Technology (B.Tech) in Computer Science and Engineering • Uttarakhand Technical University",
    duration: "2022 – 2026",
  },
  {
    universityName: "Kumaon Public School, Dwarahat",
    subHeader: "Intermediate (Class XII)",
    duration: "2021 – 2022",
  },
  {
    universityName: "PPJ SV, Nainital",
    subHeader: "High School (Class X)",
    duration: "2019 – 2020",
  },
];

export const workExperiences = {
  display: true,
  experience: [
    {
      role: "Fresher | Independent Developer",
      company: "Project-based experience",
      companylogo: "",
      date: "",
      desc:
        "Entry-level developer with hands-on experience gained through independent projects across AI/ML, full-stack web development, computer vision, and mobile applications.",
      descBullets: [
        "Built AI and machine learning applications, including image classification and gesture recognition.",
        "Developed full-stack applications with frontend, backend, database, and API integrations.",
        "Processed computer vision datasets and developed image recognition workflows.",
        "Trained, evaluated, and improved machine learning models.",
      ],
    },
  ],
};

export const openSource = { showGithubProfile: false, display: false };

export const bigProjects = [
  {
    projectName: "Silent Voice",
    projectDesc:
      "An AI-powered sign language recognition system that tracks hand gestures and converts them into readable text, with grammar improvement integration using FLAN-T5.",
    footerLink: [],
    emoji: "🤟",
    tags: ["Python", "TensorFlow", "Keras", "OpenCV", "MediaPipe", "FLAN-T5"],
  },
  {
    projectName: "Knee MRI Analysis System",
    projectDesc:
      "A deep learning application for analyzing knee MRI images and classifying ACL-related injuries. The experiment achieved 75.45% validation accuracy.",
    footerLink: [],
    emoji: "🩻",
    tags: ["Python", "PyTorch", "CNN", "ResNet18", "NumPy"],
  },
  {
    projectName: "Face Recognition System",
    projectDesc:
      "A desktop computer vision system for face detection and recognition, with GPU-accelerated processing across a large image dataset.",
    footerLink: [],
    emoji: "👤",
    tags: ["Python", "OpenCV", "Deep Learning", "CUDA"],
  },
  {
    projectName: "AI Job Search Agents",
    projectDesc:
      "An AI-powered job search application with agent-based workflows for discovering opportunities and presenting structured job information.",
    footerLink: [],
    emoji: "🔎",
    tags: ["Python", "Streamlit", "AI Agents"],
  },
  {
    projectName: "AI Document Summarizer",
    projectDesc:
      "An AI-powered application that processes documents and generates concise summaries through a backend API and interactive frontend.",
    footerLink: [],
    emoji: "📄",
    tags: ["Python", "FastAPI", "React.js"],
  },
  {
    projectName: "Namovidhya Healthcare App",
    projectDesc:
      "A healthcare-focused mobile application with user authentication, healthcare navigation, and a modern mobile interface.",
    footerLink: [],
    emoji: "📱",
    tags: ["React Native", "Expo", "TypeScript"],
  },
];

export const achievementSection = {
  display: false,
  title: "Certifications",
  subtitle: "",
  achievementsCards: [],
};

export const contactInfo = {
  title: "Let's Connect",
  subtitle:
    "I'm looking for opportunities in software development, full-stack development, AI/ML, Python, backend development, computer vision, and mobile application development.",
  number: "+91 95576-71468",
  email_address: "gauravv0021@email.com",
  location: "Uttarakhand, India",
};
