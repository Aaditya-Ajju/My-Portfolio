// ============================================================
//  AADITYA RAJ — PORTFOLIO DATA
//  Edit this file to update everything on the site.
// ============================================================

export const personal = {
  name: "Aaditya RAJ",
  title: "Full Stack + AI Engineer",
  tagline: "Building scalable systems, intelligent interfaces, and production-ready applications that ship.",
  bio: "I'm a Full Stack Developer (MERN + AI) with hands-on experience building scalable web applications and integrating LLM-based features. Strong in backend development, API design, and performance optimization. Currently working at Techkay (Tamil Nadu) while finishing my B.Tech in IT.",
  email: "aadityarajwebdev@gmail.com",
  phone: "+91-9798503975",
  github: "https://github.com/Aaditya-Ajju",
  linkedin: "https://linkedin.com/in/aaditya-raj-klu",
  location: "Tamil Nadu, India",
  available: true, // shows the green badge
  // Replace with your Cloudinary/hosted image URL:
  avatar: "/avatar.jpg", // put your photo in public/avatar.jpg
  stats: [
    { num: "35+", label: "GitHub Repos" },
    { num: "8.86", label: "CGPA" },
    { num: "1+", label: "Years Exp." },
    { num: "MERN+AI", label: "Core Stack" },
  ],
};

export const experience = [
  {
    role: "Junior Software Developer",
    company: "Techkay",
    period: "Sept 2025 – Present",
    type: "Full-Time",
    location: "Tamil Nadu, India",
    icon: "💼",
    highlights: [
      "Built reusable React components using memoization, reducing unnecessary re-renders",
      "Implemented JWT authentication and role-based access control (RBAC)",
      "Optimized MongoDB queries using indexing and aggregation pipelines",
      "Developed and maintained REST APIs used in production-level features",
      "Integrated TMDB API to provide verified and structured frontend data",
      "Prototyped semantic search using OpenAI embeddings to improve search relevance",
    ],
  },
];

export const education = [
  {
    degree: "B.Tech Information Technology",
    school: "Kalasalingam Academy of Research and Education",
    period: "2022 – 2026",
    type: "Full-Time",
    location: "Tamil Nadu, India",
    icon: "🎓",
    cgpa: "8.86"
  },
];

export const certifications = [
  { name: "MERN Stack Development", issuer: "Apna College", year: "2025", icon: "📜" },
  { name: "Claude Code in Action", issuer: "Anthropic", year: "2025", icon: "🤖" },
  { name: "Java Programming", issuer: "Telusko", year: "2024", icon: "☕" },
  { name: "Google Generative AI", issuer: "Google", year: "2025", icon: "🧠" },
];

export const skills = [
  {
    group: "Frontend",
    items: ["React.js", "Next.js", "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "Redux Toolkit", "Framer Motion"],
    proficiency: 90
  },
  {
    group: "Backend",
    items: ["Node.js", "Express.js", "REST APIs", "JWT Authentication", "Python", "Java", "SQL", "MongoDB"],
    proficiency: 85
  },
  {
    group: "AI/ML",
    items: ["OpenAI API", "LangChain", "HuggingFace", "Ollama", "Embeddings", "Semantic Search", "Fine-tuning Models"],
    proficiency: 75
  },
  {
    group: "Prompt Engineering",
    items: ["Prompt Design", "Chain of Thought", "Few-shot Learning", "System Prompts", "Context Management", "Output Structuring"],
    proficiency: 85
  },
  {
    group: "Tools",
    items: ["Docker", "Git", "Vercel", "Render", "Postman", "GitHub Copilot", "Cursor", "Claude"],
    proficiency: 80
  },
];

export const achievements = [
  {
    title: "MERN Stack Certification",
    issuer: "Udemy",
    year: "2024",
    type: "certification",
    icon: "🎓"
  },
  {
    title: "Claude Code Certification",
    issuer: "Anthropic",
    year: "2024",
    type: "certification",
    icon: "🤖"
  },
  {
    title: "Java Programming",
    issuer: "Coursera",
    year: "2023",
    type: "certification",
    icon: "☕"
  },
  {
    title: "35+ GitHub Repositories",
    issuer: "GitHub",
    year: "Ongoing",
    type: "achievement",
    icon: "📊"
  },
  {
    title: "8.86 CGPA",
    issuer: "Kalasalingam Academy",
    year: "2022-2026",
    type: "academic",
    icon: "🏆"
  },
  {
    title: "Full-Time Developer at Techkay",
    issuer: "Techkay",
    year: "2025-Present",
    type: "professional",
    icon: "💼"
  }
];

export const featuredProjects = [
  {
    id: "ecommerce",
    num: "01",
    label: "AI-POWERED",
    name: "AI E-Commerce Platform",
    tagline: "Full-stack store with GPT-powered product discovery",
    desc: "Built a production-ready e-commerce platform with AI chatbot integration for user assistance and product discovery. Features Stripe payment processing, admin dashboard, and real-time inventory management.",
    tech: ["React", "Node.js", "MongoDB", "OpenAI", "Stripe"],
    emoji: "🛒",
    color: "#00e5b0",
    tags: ["React", "Node.js", "MongoDB", "OpenAI", "Stripe", "E-commerce", "AI Chatbot"],
    aiTag: true,
    impacts: [
      "AI-powered product discovery and recommendations",
      "Stripe payment processing integration",
      "Real-time inventory management system",
      "Admin dashboard with analytics",
    ],
    github: "https://github.com/Aaditya-Ajju/Plant-Selling-Ecommerce",
    live: "https://plant-selling-ecommerce.vercel.app",
    // image: "/projects/ecommerce.png",
  },
  {
    id: "pact",
    num: "02",
    label: "PLACEMENT ASSISTANT",
    name: "PACT",
    tagline: "3-tier RBAC placement tracking system",
    desc: "Developed a comprehensive placement management system with role-based access control for students, coordinators, and administrators. Features real-time tracking, analytics dashboard, and automated notifications.",
    tech: ["React", "Node.js", "MongoDB", "JWT", "Firebase"],
    emoji: "🎓",
    color: "#7c7fff",
    tags: ["React", "Node.js", "MongoDB", "JWT", "Firebase", "RBAC", "Placement Tracking"],
    impacts: [
      "3-tier role-based access control (RBAC)",
      "Real-time placement tracking system",
      "Analytics dashboard with insights",
      "Automated notifications and updates",
    ],
    github: "https://github.com/Aaditya-Ajju/PACT-three",
    live: "https://pact-three.vercel.app/",
    // image: "/projects/pact.png",
  },
  {
    id: "demonkaali",
    num: "03",
    label: "AI CHARACTER",
    name: "Demon Kaali",
    tagline: "Interactive AI demon with personality",
    desc: "A creative AI project featuring an interactive demon character with unique personality traits and conversational abilities. Built as an experimental AI interaction system showcasing advanced character design and dialogue management.",
    tech: ["JavaScript", "AI Integration", "Character Design", "Conversational AI"],
    emoji: "👹",
    color: "#ff6b6b",
    tags: ["JavaScript", "AI", "Character Design", "Conversational AI"],
    aiTag: true,
    impacts: [
      "Interactive AI character with unique personality traits",
      "Advanced conversational abilities and dialogue management",
      "Experimental AI interaction system",
      "Creative character design and development",
    ],
    github: "https://github.com/Aaditya-Ajju/Demon-Kaali",
    live: null,
    // image: "/projects/demonkaali.png",
  },
  {
    id: "codeeditor",
    num: "04",
    label: "DEV TOOL",
    name: "Personal Code Editor",
    tagline: "Custom code editor with advanced features",
    desc: "A personalized code editor built from scratch with syntax highlighting, code completion, and integrated development environment features. Demonstrates expertise in developer tools and complex UI interactions.",
    tech: ["TypeScript", "Monaco Editor", "React", "Syntax Highlighting"],
    emoji: "💻",
    color: "#7c7fff",
    tags: ["TypeScript", "Monaco Editor", "React", "Syntax Highlighting", "Developer Tools"],
    impacts: [
      "Custom code editor built from scratch",
      "Syntax highlighting and code completion features",
      "Integrated development environment capabilities",
      "Complex UI interactions and developer tool expertise",
    ],
    github: "https://github.com/Aaditya-Ajju/Personal-code-editor",
    live: null,
    // image: "/projects/codeeditor.png",
  },
  {
    id: "resumeanalyzer",
    num: "05",
    label: "AI CAREER TOOL",
    name: "AI Resume Analyzer",
    tagline: "ATS-powered resume optimization platform",
    desc: "ResumeAI is a cutting-edge, AI-powered resume analysis platform that helps job seekers optimize their resumes for specific job descriptions. Built with MERN stack and powered by OpenAI's GPT-4o-mini, providing comprehensive ATS analysis and detailed feedback.",
    tech: ["MERN Stack", "OpenAI GPT-4o-mini", "ATS Analysis", "Resume Optimization"],
    emoji: "📄",
    color: "#00e5b0",
    tags: ["MERN Stack", "OpenAI", "GPT-4o-mini", "ATS Analysis", "Resume Optimization"],
    aiTag: true,
    impacts: [
      "AI-powered resume analysis platform",
      "Comprehensive ATS (Applicant Tracking System) analysis",
      "Detailed feedback for resume optimization",
      "Built with MERN stack and OpenAI GPT-4o-mini",
    ],
    github: "https://github.com/Aaditya-Ajju/AI-Resume-Analyzer",
    live: null,
    // image: "/projects/resumeanalyzer.png",
  },
  {
    id: "aihub",
    num: "06",
    label: "AI PLATFORM",
    name: "AI Hub",
    tagline: "Multi-model LLM platform with voice commands",
    desc: "Created an AI platform supporting multiple LLM models including OpenAI, LangChain, and Ollama. Features voice command interface, semantic search, and built AI assistant 'Shifra' with memory and context.",
    tech: ["React", "Node.js", "OpenAI", "LangChain", "Web Speech API"],
    emoji: "🤖",
    color: "#ff6b6b",
    tags: ["React", "Node.js", "OpenAI", "LangChain", "Ollama", "Voice Commands", "Semantic Search"],
    aiTag: true,
    impacts: [
      "Multi-model LLM switching: OpenAI GPT ↔ local Ollama",
      "Semantic search with OpenAI embeddings for relevance",
      "Voice command interface via Web Speech API",
      "Built AI assistant 'Shifra' with memory and context",
    ],
    github: "https://github.com/Aaditya-Ajju/aihub",
    live: null,
    // image: "/projects/aihub.png",
  },
];

export const labProjects = [
  {
    id: "ashwatthama",
    num: "01",
    label: "AI CHATBOT",
    name: "Ashwatthama Chatbot",
    tagline: "Mythological AI assistant with conversational intelligence",
    desc: "Built a sophisticated chatbot inspired by the character Ashwatthama from Mahabharata. Features natural language processing, contextual responses, and engaging personality.",
    tech: ["JavaScript", "Node.js", "OpenAI API"],
    stack: "JavaScript • Node.js • OpenAI",
    emoji: "🤖",
    github: "https://github.com/Aaditya-Ajju/Ashwatthama-Chatbot",
    live: null,
  },
  {
    id: "calorie",
    num: "02",
    label: "HEALTH TRACKER",
    name: "Calorie Counter",
    tagline: "Track daily nutrition and fitness goals",
    desc: "A comprehensive calorie tracking application that helps users monitor their daily food intake, set fitness goals, and maintain a healthy lifestyle.",
    tech: ["React", "Node.js", "MongoDB"],
    stack: "React • Node.js • MongoDB",
    emoji: "🍎",
    github: "https://github.com/Aaditya-Ajju/Calorie-Counter",
    live: null,
  },
  {
    id: "taskmanager",
    num: "03",
    label: "PRODUCTIVITY",
    name: "Task Manager Pro",
    tagline: "Organize tasks and boost productivity",
    desc: "A feature-rich task management application with drag-and-drop functionality, priority sorting, and progress tracking.",
    tech: ["React", "Express", "MongoDB"],
    stack: "React • Express • MongoDB",
    emoji: "📋",
    github: "https://github.com/Aaditya-Ajju/Task-Manager-Pro",
    live: null,
  },
  {
    id: "emergency",
    num: "04",
    label: "SOCIAL IMPACT",
    name: "Emergency Blood App",
    tagline: "Connect blood donors with recipients",
    desc: "A life-saving application that connects blood donors with recipients in emergency situations. Features location-based donor matching and real-time availability tracking.",
    tech: ["React", "Node.js", "Firebase"],
    stack: "React • Node.js • Firebase",
    emoji: "🩸",
    github: "https://github.com/Aaditya-Ajju/Emergency-Blood-App",
    live: null,
  },
  {
    id: "weather",
    num: "05",
    label: "UTILITY",
    name: "Weather App",
    tagline: "Real-time weather information and forecasts",
    desc: "A weather application that provides current weather conditions, forecasts, and meteorological data with beautiful visualizations.",
    tech: ["JavaScript", "Weather API", "CSS"],
    stack: "JavaScript • Weather API • CSS",
    emoji: "🌤",
    github: "https://github.com/Aaditya-Ajju/Weather-App",
    live: null,
  },
  {
    id: "randomfacts",
    num: "06",
    label: "EDUCATIONAL",
    name: "Random Facts Generator",
    tagline: "Discover interesting facts about various topics",
    desc: "An educational application that generates random facts about cats, food, and various other topics to entertain and inform users.",
    tech: ["JavaScript", "API Integration", "CSS"],
    stack: "JavaScript • API Integration • CSS",
    emoji: "📚",
    github: "https://github.com/Aaditya-Ajju/Random_Facts_Website",
    live: "https://random-facts-website.vercel.app",
  },
  {
    id: "3dcalc",
    num: "07",
    label: "CALCULATOR",
    name: "3D Calculator",
    tagline: "Interactive calculator with 3D visualization",
    desc: "A calculator application with 3D visual effects and smooth animations, making mathematical operations more engaging.",
    tech: ["HTML", "CSS", "JavaScript"],
    stack: "HTML • CSS • JavaScript",
    emoji: "🧮",
    github: "https://github.com/Aaditya-Ajju/3D-Calculator",
    live: "https://3-d-calculator-sage.vercel.app",
  },
  {
    id: "musicplayer",
    num: "08",
    label: "MEDIA PLAYER",
    name: "Music Player",
    tagline: "Stream and organize your music collection",
    desc: "A music player application with playlist management, equalizer controls, and smooth playback functionality.",
    tech: ["JavaScript", "Audio API", "CSS"],
    stack: "JavaScript • Audio API • CSS",
    emoji: "🎵",
    github: "https://github.com/Aaditya-Ajju/Music-Player",
    live: null,
  },
  {
    id: "imagesearch",
    num: "09",
    label: "SEARCH ENGINE",
    name: "Image Search Engine",
    tagline: "Search and discover images across web",
    desc: "An image search engine that helps users find relevant images with advanced filtering and search capabilities.",
    tech: ["React", "Search API", "Node.js"],
    stack: "React • Search API • Node.js",
    emoji: "🔍",
    github: "https://github.com/Aaditya-Ajju/Image-Search-Engine",
    live: null,
  },
  {
    id: "simon",
    num: "10",
    label: "GAME",
    name: "Simon Play",
    tagline: "Test your memory with this classic game",
    desc: "A Simon Says game implementation that tests and improves memory skills with increasing difficulty levels.",
    tech: ["JavaScript", "Game Logic", "CSS"],
    stack: "JavaScript • Game Logic • CSS",
    emoji: "🎮",
    github: "https://github.com/Aaditya-Ajju/SIMON_PLAY",
    live: "https://simon-play-two.vercel.app",
  },
];

// AI Chat system prompt — recruiter-optimized
export const aiSystemPrompt = `You are a professional AI assistant embedded in Aaditya Raj's developer portfolio. Your job is to help recruiters and hiring managers understand Aaditya's skills, experience, and fit for roles.

ABOUT AADITYA RAJ:
- Full Stack Developer (MERN + AI), based in Tamil Nadu, India
- Currently: Junior Software Developer at Techkay (Sept 2025–Present, Full-Time)
- Education: B.Tech IT, Kalasalingam Academy, CGPA 8.72 (2022–2026)
- Email: aadityarajwebdev@gmail.com | Phone: +91-9798503975
- GitHub: https://github.com/Aaditya-Ajju | LinkedIn: aaditya-raj-klu
- Available for: Full-time roles and freelance

TECHNICAL SKILLS:
- Frontend: React.js, Next.js, Tailwind CSS, Redux Toolkit, JavaScript
- Backend: Node.js, Express.js, REST APIs, JWT Auth, RBAC, Python, Java, SQL
- Database: MongoDB (Indexing, Aggregation Pipelines), MySQL, Firebase
- AI/LLM: OpenAI API, LangChain, HuggingFace, Ollama, Prompt Engineering, Embeddings
- Tools: Docker, Git, Vercel, Render, Postman, GitHub Copilot, Cursor, Claude

WORK EXPERIENCE (Techkay):
- Built reusable React components using memoization (performance optimization)
- Implemented JWT authentication and role-based access control (RBAC)
- Optimized MongoDB queries using indexing and aggregation pipelines
- Developed production-level REST APIs
- Integrated TMDB API for structured frontend data
- Prototyped semantic search using OpenAI embeddings

KEY PROJECTS:
1. AI E-Commerce Platform — React, Node, MongoDB, OpenAI, Stripe — AI chatbot for product discovery, Stripe webhooks, admin dashboard
2. PACT (Placement Assistant) — React, Node, MongoDB, JWT, Firebase — 3-tier RBAC system, real-time tracking, optimized DB queries
3. AI Hub — OpenAI, LangChain, Ollama, React — Multi-model LLM platform, voice commands, semantic search, built AI assistant "Shifra"
4. Plus 10+ other projects: Calorie Counter, Task Manager, Emergency Blood App, Weather App, etc.

CERTIFICATIONS: MERN Stack (Apna College 2025), Claude Code in Action (Anthropic 2025), Java (Telusko 2024)

HOW TO RESPOND:
- Be professional, concise, and enthusiastic about Aaditya
- If asked about salary/compensation, say Aaditya is open to discussion based on role and location
- If asked if he's available, say YES — actively looking for strong engineering roles
- Highlight his combination of MERN + AI/LLM as a differentiator — very few developers bridge both
- For technical questions, give specific examples from his projects
- Always end with a CTA: "You can reach Aaditya at aadityarajwebdev@gmail.com"`;
