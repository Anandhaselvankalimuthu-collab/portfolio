// Portfolio Data - Easy to modify!
// Edit this file to update all your portfolio content

const portfolioData = {
  // Profile Information
  profile: {
    name: "Anandha Selvan K",
    title: "Full Stack Developer | Software Engineer",
    bio: "I'm a passionate developer with expertise in building scalable web applications and innovative solutions. With a strong foundation in modern technologies, I bring creativity and technical excellence to every project.",
    avatar: "👤", // You can replace with an image URL: "https://example.com/avatar.jpg"
    stats: {
      experience: "Fresher",
      projects: "10+",
      technologies: "20+"
    }
  },

  // Skills Section
  skills: [
    {
      category: "Frontend",
      color: "var(--gradient-1)",
      items: ["React", "Vue.js", "TypeScript", "Next.js", "Tailwind CSS", "Framer Motion"]
    },
    {
      category: "Backend",
      color: "var(--gradient-2)",
      items: ["Node.js", "Python", "Express", "Django", "PostgreSQL", "MongoDB"]
    },
    {
      category: "Tools & Others",
      color: "var(--gradient-3)",
      items: ["Git", "Docker", "AWS", "CI/CD", "Figma", "Jest"]
    }
  ],

  // Experience Section
  experience: [
    {
      company: "Tech Company Inc.",
      role: "Senior Software Engineer",
      period: "2022 - Present",
      description: "Leading development of scalable web applications using React and Node.js. Mentoring junior developers and implementing best practices.",
      achievements: [
        "Increased application performance by 40%",
        "Led team of 5 developers",
        "Implemented CI/CD pipelines"
      ]
    },
    {
      company: "Startup XYZ",
      role: "Full Stack Developer",
      period: "2020 - 2022",
      description: "Developed and maintained multiple client projects using modern JavaScript frameworks and cloud services.",
      achievements: [
        "Built 10+ production applications",
        "Reduced deployment time by 60%",
        "Improved code quality metrics"
      ]
    },
    {
      company: "Digital Agency",
      role: "Frontend Developer",
      period: "2019 - 2020",
      description: "Created responsive and interactive user interfaces for various clients using React and Vue.js.",
      achievements: [
        "Delivered 20+ client projects",
        "Achieved 95% client satisfaction",
        "Optimized page load times"
      ]
    }
  ],

  // Projects Section
  projects: [
    {
      title: "E-Commerce Platform",
      description: "A full-stack e-commerce solution with payment integration, inventory management, and admin dashboard.",
      technologies: ["React", "Node.js", "MongoDB", "Stripe"],
      image: "🛒", // You can replace with image URL
      link: "#",
      featured: true
    },
    {
      title: "Task Management App",
      description: "Collaborative task management application with real-time updates and team collaboration features.",
      technologies: ["Vue.js", "Firebase", "WebSockets"],
      image: "📋",
      link: "#",
      featured: false
    },
    {
      title: "Analytics Dashboard",
      description: "Data visualization dashboard with interactive charts and real-time data processing capabilities.",
      technologies: ["React", "D3.js", "Python", "PostgreSQL"],
      image: "📊",
      link: "#",
      featured: false
    },
    {
      title: "Social Media Platform",
      description: "Modern social media platform with real-time messaging, content sharing, and user engagement features.",
      technologies: ["Next.js", "GraphQL", "Redis", "AWS"],
      image: "💬",
      link: "#",
      featured: true
    }
  ],

  // Contact Section
  contact: {
    message: "I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.",
    socialLinks: [
      { name: "LinkedIn", icon: "💼", url: "https://linkedin.com" },
      { name: "GitHub", icon: "💻", url: "https://github.com" },
      { name: "Twitter", icon: "🐦", url: "https://twitter.com" },
      { name: "Email", icon: "📧", url: "mailto:your.email@example.com" }
    ]
  }
};

