// components/ColorfulPortfolio.jsx
import React, { useState, useEffect } from 'react';
import { 
  FaGithub, 
  FaLinkedin, 
  FaEnvelope, 
  FaPhone, 
  FaMapMarkerAlt,
  FaBriefcase,
  FaGraduationCap,
  FaCode,
  FaDownload,
  FaExternalLinkAlt,
  FaBars,
  FaTimes,
  FaStar,
  FaRocket,
  FaPalette,
  FaHeart,
  FaFire,
  FaCloud,
  FaGamepad,
  FaMusic,
  FaFilm
} from 'react-icons/fa';
import { 
  SiJavascript, 
  SiReact, 
  SiTailwindcss, 
  SiNodedotjs, 
  SiPython, 
  SiMongodb,
  SiTypescript,
  SiNextdotjs,
  SiGit,
  SiDocker,
  SiRedux,
  SiGraphql,
  SiFigma,
  SiAdobexd
} from 'react-icons/si';

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const [particles, setParticles] = useState([]);

  // Generate floating particles
  useEffect(() => {
    const newParticles = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 30 + 10,
      color: getRandomColor(),
      speedX: (Math.random() - 0.5) * 0.5,
      speedY: (Math.random() - 0.5) * 0.5
    }));
    setParticles(newParticles);
  }, []);

  const getRandomColor = () => {
    const colors = [
      'text-pink-500', 'text-purple-500', 'text-blue-500', 
      'text-cyan-500', 'text-green-500', 'text-yellow-500',
      'text-orange-500', 'text-red-500', 'text-indigo-500'
    ];
    return colors[Math.floor(Math.random() * colors.length)];
  };

  // Dynamic Portfolio Data with Colors
  const portfolioData = {
    personalInfo: {
      name: "SRIKANTH T K",
      title: "Creative Full Stack Developer",
      bio: "I paint the web with vibrant colors and clean code! Building digital experiences that are as beautiful as they are functional.",
      email: "srikanthtk2004@gmail.com",
      phone: "+91 9381945061",
      location: "Chennai, India",
      resumeLink: "/resume.pdf",
      tagline: "Code in Color, Create with Passion!"
    },
    
    personalityTraits: [
      { icon: <FaPalette />, text: "Creative Designer", color: "bg-gradient-to-r from-pink-500 to-purple-500" },
      { icon: <FaCode />, text: "Clean Coder", color: "bg-gradient-to-r from-cyan-500 to-blue-500" },
      { icon: <FaRocket />, text: "Fast Learner", color: "bg-gradient-to-r from-orange-500 to-red-500" },
      { icon: <FaHeart />, text: "Passionate Developer", color: "bg-gradient-to-r from-red-500 to-pink-500" }
    ],

    skills: [
      {
        category: "Frontend Magic",
        color: "from-pink-500 via-purple-500 to-indigo-500",
        items: [
          { name: "React", level: 95, icon: <SiReact />, emoji: "⚛️" },

          { name: "JavaScript", level: 92, icon: <SiJavascript />, emoji: "🎯" },
          { name: "Tailwind CSS", level: 88, icon: <SiTailwindcss />, emoji: "🎨" },
          { name: "Next.js", level: 85, icon: <SiNextdotjs />, emoji: "⚡" },
        ]
      },
      {
        category: "Backend Wizardry",
        color: "from-cyan-500 via-blue-500 to-green-500",
        items: [
          { name: "Node.js", level: 87, icon: <SiNodedotjs />, emoji: "🟢" },
          { name: "MongoDB", level: 82, icon: <SiMongodb />, emoji: "🍃" },
        ]
      },
      {
        category: "Design & Tools",
        color: "from-yellow-500 via-orange-500 to-red-500",
        items: [
          { name: "Git", level: 90, icon: <SiGit />, emoji: "📦" },
          { name: "VS Code", level: 95, icon: <FaCode />, emoji: "💻" }
        ]
      }
    ],
    
    projects: [
      {
        id: 1,
        title: "Form Validation ",
        description: "The Form Validation System is a user-friendly and secure input validation project designed to ensure that all user data entered in a form meets specific rules before submission. This project focuses on improving data accuracy, preventing invalid inputs, and enhancing overall user experience with real-time feedback.",
        technologies: ["HTML", "CSS", "JavaScript" ,"React", "Tailwind"],
        githubLink: "https://github.com/SRIKANTH6904/Form-validation.git",
        liveLink: "#",
        gradient: "bg-gradient-to-br from-pink-500 via-purple-500 to-blue-500",
        emoji: "🌈"
      },
      {
        id: 2,
        title: "Music Visualizer",
        description: "Interactive music player with psychedelic visual effects and audio analysis.",
        technologies: ["React", "Web Audio API", "Three.js", "Canvas"],
        githubLink: "#",
        liveLink: "#",
        gradient: "bg-gradient-to-br from-green-500 via-cyan-500 to-blue-500",
        emoji: "🎵"
      },
      {
        id: 3,
        title: "GameHub",
        description: "Multiplayer gaming platform with real-time chat and interactive game rooms.",
        technologies: ["Next.js", "Socket.io", "Redis", "MongoDB"],
        githubLink: "#",
        liveLink: "#",
        gradient: "bg-gradient-to-br from-orange-500 via-red-500 to-pink-500",
        emoji: "🎮"
      },
      {
        id: 4,
        title: "Art Gallery VR",
        description: "Virtual reality art gallery showcasing digital artwork in immersive 3D space.",
        technologies: ["React Three Fiber", "WebGL", "Blender", "Node.js"],
        githubLink:" https://github.com/SRIKANTH6904",
        liveLink: "http://www.linkedin.com/in/srikanth-t-k-43b589356",
        gradient: "bg-gradient-to-br from-purple-500 via-pink-500 to-red-500",
        emoji: "🖼️"
      }
    ],
    
    experience: [
      {
        id: 1,
        role: "Creative Tech Lead",
        company: "Rainbow Tech",
        period: "2024present",
        description: "Leading a team of developers to create vibrant digital experiences.",
        achievements: [
          "Created 8+colorful web applications",
          "Implemented design system with 100+ components",
          "Increased user engagement by 70%"
        ],
        gradient: "bg-gradient-to-r from-pink-500 to-purple-500"
      },
      {
        id: 2,
        role: "UI/UX Developer",
        company: "Colorful Digital",
        period: "2024 205",
        description: "Designed and developed visually stunning interfaces for various clients.",
        achievements: [
          "Won 5 design awards",
          "Built 2+ractive prototypes",
          "Improved conversion rates by 40%"
        ],
        gradient: "bg-gradient-to-r from-cyan-500 to-blue-500"
      }
    ],
    
    hobbies: [
      { icon: <FaGamepad />, name: "Gaming", color: "text-purple-400" },
      { icon: <FaMusic />, name: "Music Production", color: "text-pink-400" },
      { icon: <FaPalette />, name: "Digital Art", color: "text-yellow-400" },
      { icon: <FaFilm />, name: "Film Making", color: "text-red-400" },
      { icon: <FaCode />, name: "Open Source", color: "text-green-400" }
    ],

    colorPalette: {
      primary: ["#FF6B8B", "#FF8E53", "#FFD166", "#06D6A0", "#118AB2", "#073B4C"],
      gradients: [
        "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
        "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
        "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
        "linear-gradient(135deg, #fa709a 0%, #fee140 100%)"
      ]
    }
  };

  const socialLinks = [
    { icon: <FaGithub />, link: "#", label: "GitHub", color: "hover:text-purple-400" },
    { icon: <FaLinkedin />, link: "#", label: "LinkedIn", color: "hover:text-blue-400" },
    { icon: <FaEnvelope />, link: `mailto:${portfolioData.personalInfo.email}`, label: "Email", color: "hover:text-pink-400" }
  ];

  const navItems = [
    { id: 'home', label: 'Home', icon: '🏠', color: 'text-pink-400' },
    { id: 'skills', label: 'Skills', icon: '⚡', color: 'text-yellow-400' },
    { id: 'projects', label: 'Projects', icon: '🚀', color: 'text-cyan-400' },
    { id: 'experience', label: 'Journey', icon: '📈', color: 'text-green-400' },
    { id: 'fun', label: 'Fun Zone', icon: '🎮', color: 'text-purple-400' }
  ];

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    setIsMobileMenuOpen(false);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const SkillCard = ({ skill, categoryColor }) => (
    <div 
      className={`relative p-6 rounded-2xl transition-all duration-300 transform hover:scale-105 ${
        hoveredSkill === skill.name ? 'scale-105' : ''
      }`}
      onMouseEnter={() => setHoveredSkill(skill.name)}
      onMouseLeave={() => setHoveredSkill(null)}
      style={{
        background: `linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)`,
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255,255,255,0.1)'
      }}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{skill.emoji}</span>
          <span className="text-xl font-bold">{skill.name}</span>
        </div>
        <div className="text-2xl">{skill.icon}</div>
      </div>
      
      <div className="relative h-2 bg-gray-800/50 rounded-full overflow-hidden">
        <div 
          className={`absolute h-full rounded-full transition-all duration-1000 bg-linear-to-r ${categoryColor}`}
          style={{ width: `${skill.level}%` }}
        ></div>
      </div>
      
      <div className="flex justify-between mt-2">
        <span className="text-sm opacity-75">Progress</span>
        <span className="font-bold text-lg">{skill.level}%</span>
      </div>

      {hoveredSkill === skill.name && (
        <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-linear-to-r from-pink-500 to-purple-500 animate-ping"></div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-900 via-purple-900 to-gray-900 text-white overflow-hidden">
      {/* Animated Background Particles */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {particles.map(particle => (
          <div
            key={particle.id}
            className={`absolute rounded-full opacity-20 animate-float ${particle.color}`}
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: particle.size,
              height: particle.size,
              animationDelay: `${particle.id * 0.1}s`,
              animationDuration: `${3 + Math.random() * 4}s`
            }}
          />
        ))}
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-linear-to-r from-gray-900/90 via-purple-900/90 to-gray-900/90 backdrop-blur-xl border-b border-purple-500/20">
        <div className="container mx-auto px-4 py-3">
          <div className="flex justify-between items-center">
            <div className="text-3xl font-bold">
              <span className="bg-linear-to-r from-pink-500 via-purple-500 to-cyan-500 bg-clip-text text-transparent">
                {portfolioData.personalInfo.name}
              </span>
            </div>

            <div className="hidden md:flex items-center gap-8">
              {navItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`flex items-center gap-2 transition-all duration-300 hover:scale-110 ${
                    activeSection === item.id 
                      ? `scale-110 ${item.color} drop-shadow-glow` 
                      : 'text-gray-300 hover:text-white'
                  }`}
                >
                  <span className="text-xl">{item.icon}</span>
                  <span className="font-semibold">{item.label}</span>
                </button>
              ))}
              
              <a
                href={portfolioData.personalInfo.resumeLink}
                className="flex items-center gap-2 px-6 py-2 rounded-full bg-linear-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-pink-500/25"
              >
                <FaDownload /> Download CV
              </a>
            </div>

            <button
              className="md:hidden text-2xl"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>

          {isMobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 border-t border-purple-500/20">
              {navItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`flex items-center gap-3 w-full text-left py-3 px-4 rounded-lg mb-1 transition-all ${
                    activeSection === item.id 
                      ? `bg-linear-to-r from-pink-500/20 to-purple-500/20 ${item.color}` 
                      : 'hover:bg-purple-500/10'
                  }`}
                >
                  <span className="text-xl">{item.icon}</span>
                  <span className="font-semibold">{item.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative z-10 container mx-auto px-4 pt-24">
        
        {/* Hero Section */}
        <section id="home" className="min-h-screen flex items-center">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div>
                <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight">
                  <span className="block">Hey, I'm</span>
                  <span className="bg-linear-to-r from-pink-500 via-purple-500 to-cyan-500 bg-clip-text text-transparent animate-gradient">
                    {portfolioData.personalInfo.name}
                  </span>
                </h1>
                
                <div className="inline-block mb-6 px-4 py-2 rounded-full bg-linear-to-r from-pink-500/20 to-purple-500/20 border border-pink-500/30">
                  <span className="text-xl">🎨 {portfolioData.personalInfo.tagline}</span>
                </div>
                
                <h2 className="text-3xl md:text-4xl text-gray-300 mb-6">
                  {portfolioData.personalInfo.title}
                </h2>
                
                <p className="text-xl text-gray-400 leading-relaxed">
                  {portfolioData.personalInfo.bio}
                </p>
              </div>

              {/* Personality Traits */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {portfolioData.personalityTraits.map((trait, idx) => (
                  <div 
                    key={idx}
                    className={`${trait.color} p-4 rounded-xl flex flex-col items-center justify-center text-center transition-transform hover:scale-105 hover:shadow-lg`}
                  >
                    <span className="text-2xl mb-2">{trait.icon}</span>
                    <span className="font-semibold">{trait.text}</span>
                  </div>
                ))}
              </div>

              {/* Contact & Social */}
              <div className="space-y-6 pt-8">
                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-linear-to-r from-pink-500/10 to-purple-500/10 border border-pink-500/20">
                    <FaEnvelope className="text-pink-400 text-xl" />
                    <span>{portfolioData.personalInfo.email}</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-linear-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20">
                    <FaPhone className="text-cyan-400 text-xl" />
                    <span>{portfolioData.personalInfo.phone}</span>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  {socialLinks.map((social, idx) => (
                    <a
                      key={idx}
                      href={social.link}
                      className={`text-3xl transition-all duration-300 hover:scale-125 ${social.color}`}
                      aria-label={social.label}
                    >
                      {social.icon}
                    </a>
                  ))}
                  <button
                    onClick={() => scrollToSection('contact')}
                    className="px-8 py-3 rounded-full bg-linear-to-r from-green-500 to-cyan-500 hover:from-green-600 hover:to-cyan-600 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/25"
                  >
                    Let's Create Magic! ✨
                  </button>
                </div>
              </div>
            </div>

            {/* Animated Hero Graphic */}
            <div className="relative">
              <div className="relative w-80 h-80 md:w-96 md:h-96 mx-auto">
                {/* Outer Glow */}
                <div className="absolute inset-0 bg-linear-to-r from-pink-500 via-purple-500 to-cyan-500 rounded-full blur-3xl opacity-50 animate-pulse"></div>
                
                {/* Main Circle */}
                <div className="relative w-full h-full rounded-full bg-linear-to-br from-pink-500 via-purple-500 to-cyan-500 flex items-center justify-center animate-spin-slow">
                  <div className="w-[85%] h-[85%] rounded-full bg-gray-900 flex items-center justify-center">
                    <div className="text-9xl animate-bounce">
                      🎨
                    </div>
                  </div>
                </div>
                
                {/* Floating Icons */}
                <div className="absolute -top-6 -left-6 w-20 h-20 bg-linear-to-r from-pink-500 to-purple-500 rounded-2xl flex items-center justify-center animate-float text-3xl">
                  ⚛️
                </div>
                <div className="absolute -bottom-6 -right-6 w-20 h-20 bg-linear-to-r from-cyan-500 to-blue-500 rounded-2xl flex items-center justify-center animate-float text-3xl" style={{ animationDelay: '0.5s' }}>
                  🎯
                </div>
                <div className="absolute -top-6 -right-6 w-16 h-16 bg-linear-to-r from-yellow-500 to-orange-500 rounded-2xl flex items-center justify-center animate-float text-2xl" style={{ animationDelay: '1s' }}>
                  🚀
                </div>
                <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-linear-to-r from-green-500 to-teal-500 rounded-2xl flex items-center justify-center animate-float text-2xl" style={{ animationDelay: '1.5s' }}>
                  💎
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 mt-12">
                <div className="text-center p-4 rounded-xl bg-linear-to-br from-pink-500/20 to-purple-500/20 border border-pink-500/30">
                  <div className="text-4xl font-bold bg-linear-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
                    5+
                  </div>
                  <div className="text-sm text-gray-300">Colorful Projects</div>
                </div>
                <div className="text-center p-4 rounded-xl bg-linear-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/30">
                  <div className="text-4xl font-bold bg-linear-to-r from-cyan-500 to-blue-500 bg-clip-text text-transparent">
                    100%
                  </div>
                  <div className="text-sm text-gray-300">Creative Energy</div>
                </div>
                <div className="text-center p-4 rounded-xl bg-linear-to-br from-yellow-500/20 to-orange-500/20 border border-yellow-500/30">
                  <div className="text-4xl font-bold bg-linear-to-r from-yellow-500 to-orange-500 bg-clip-text text-transparent">
                    ∞
                  </div>
                  <div className="text-sm text-gray-300">Ideas & Passion</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="min-h-screen py-20">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="bg-linear-to-r from-pink-500 via-purple-500 to-cyan-500 bg-clip-text text-transparent">
                Magical Skills
              </span>
            </h2>
            <p className="text-2xl text-gray-300">
              The colorful tools in my creative toolbox! ✨
            </p>
          </div>

          <div className="space-y-12">
            {portfolioData.skills.map((category, catIdx) => (
              <div key={catIdx}>
                <h3 className={`text-3xl font-bold mb-8 text-center bg-linear-to-r ${category.color} bg-clip-text text-transparent`}>
                  {category.category}
                </h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {category.items.map((skill, idx) => (
                    <SkillCard 
                      key={idx} 
                      skill={skill} 
                      categoryColor={category.color}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="min-h-screen py-20">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="bg-linear-to-r from-green-500 via-cyan-500 to-blue-500 bg-clip-text text-transparent">
                Colorful Creations
              </span>
            </h2>
            <p className="text-2xl text-gray-300">
              Projects that pop with personality! 🌈
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {portfolioData.projects.map(project => (
              <div 
                key={project.id}
                className={`group relative overflow-hidden rounded-3xl transition-all duration-500 hover:scale-105 hover:shadow-2xl`}
              >
                <div className={`absolute inset-0 ${project.gradient} opacity-20 group-hover:opacity-30 transition-opacity`}></div>
                
                <div className="relative p-8">
                  <div className="flex items-center justify-between mb-6">
                    <div className="text-4xl">{project.emoji}</div>
                    <div className="text-3xl font-bold">{project.title}</div>
                  </div>
                  
                  <p className="text-gray-300 mb-6 text-lg">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.technologies.map((tech, idx) => (
                      <span 
                        key={idx}
                        className="px-4 py-2 rounded-full bg-linear-to-r from-gray-800/50 to-gray-900/50 border border-white/10 backdrop-blur-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex gap-4">
                    <a 
                      href={project.githubLink}
                      className="flex-1 flex items-center justify-center gap-3 py-3 rounded-xl bg-linear-to-r from-gray-800 to-gray-900 hover:from-gray-700 hover:to-gray-800 transition-all group-hover:scale-105"
                    >
                      <FaGithub className="text-2xl" /> View Code
                    </a>
                    <a 
                      href={project.liveLink}
                      className="flex-1 flex items-center justify-center gap-3 py-3 rounded-xl bg-linear-to-r from-green-500 to-cyan-500 hover:from-green-600 hover:to-cyan-600 transition-all group-hover:scale-105"
                    >
                      <FaExternalLinkAlt /> Live Demo
                    </a>
                  </div>
                </div>
                
                {/* Glow Effect */}
                <div className={`absolute -inset-1 ${project.gradient} blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500`}></div>
              </div>
            ))}
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="min-h-screen py-20">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="bg-linear-to-r from-orange-500 via-red-500 to-pink-500 bg-clip-text text-transparent">
                Colorful Journey
              </span>
            </h2>
            <p className="text-2xl text-gray-300">
              My adventure through the rainbow of tech! 🌟
            </p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-linear-to-b from-pink-500 via-purple-500 to-cyan-500"></div>
            
            <div className="space-y-12">
              {portfolioData.experience.map((exp, idx) => (
                <div 
                  key={exp.id}
                  className={`relative flex items-center ${idx % 2 === 0 ? 'justify-start' : 'justify-end'}`}
                >
                  <div className={`w-5/12 ${idx % 2 === 0 ? 'text-right pr-8' : 'pl-8'}`}>
                    <div className={`p-6 rounded-2xl ${exp.gradient} text-white transition-transform hover:scale-105`}>
                      <h3 className="text-2xl font-bold mb-2">{exp.role}</h3>
                      <div className="text-lg opacity-90 mb-3">{exp.company}</div>
                      <div className="text-sm opacity-75 mb-4">{exp.period}</div>
                      <p className="mb-4">{exp.description}</p>
                      <ul className="space-y-2">
                        {exp.achievements.map((achievement, aIdx) => (
                          <li key={aIdx} className="flex items-center gap-2">
                            <FaStar className="text-yellow-300" /> {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  
                  {/* Timeline Dot */}
                  <div className={`absolute left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full ${exp.gradient} border-4 border-gray-900`}></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Fun Zone Section */}
        <section id="fun" className="min-h-screen py-20">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="bg-linear-to-r from-yellow-500 via-green-500 to-cyan-500 bg-clip-text text-transparent">
                Fun Zone 🎉
              </span>
            </h2>
            <p className="text-2xl text-gray-300">
              When I'm not coding, I'm... 🌈
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {portfolioData.hobbies.map((hobby, idx) => (
              <div 
                key={idx}
                className="group p-8 rounded-3xl bg-linear-to-br from-gray-800/30 to-gray-900/30 border border-white/10 backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              >
                <div className={`text-5xl mb-4 ${hobby.color} group-hover:scale-110 transition-transform duration-300`}>
                  {hobby.icon}
                </div>
                <h3 className="text-2xl font-bold mb-2">{hobby.name}</h3>
                <p className="text-gray-400">My creative escape!</p>
              </div>
            ))}
          </div>

          {/* Color Palette Showcase */}
          <div className="bg-linear-to-br from-gray-800/30 to-gray-900/30 rounded-3xl p-8 border border-white/10 backdrop-blur-sm">
            <h3 className="text-3xl font-bold mb-6 text-center">
              My Favorite Color Palette 🎨
            </h3>
            <div className="flex justify-center gap-4 mb-8">
              {portfolioData.colorPalette.primary.map((color, idx) => (
                <div
                  key={idx}
                  className="w-16 h-16 rounded-full transition-transform hover:scale-125 hover:rotate-12"
                  style={{ backgroundColor: color }}
                  title={color}
                />
              ))}
            </div>
            
            {/* Contact Form */}
            <div id="contact" className="mt-12">
              <h3 className="text-3xl font-bold mb-6 text-center">
                Let's Create Something Amazing! ✨
              </h3>
              <div className="max-w-2xl mx-auto">
                <div className="grid md:grid-cols-2 gap-6">
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="p-4 rounded-xl bg-gray-800/50 border border-purple-500/30 focus:border-pink-500 focus:outline-none"
                  />
                  <input
                    type="email"
                    placeholder="Your Email"
                    className="p-4 rounded-xl bg-gray-800/50 border border-cyan-500/30 focus:border-cyan-500 focus:outline-none"
                  />
                  <textarea
                    placeholder="Your Message"
                    rows="4"
                    className="p-4 rounded-xl bg-gray-800/50 border border-green-500/30 focus:border-green-500 focus:outline-none md:col-span-2"
                  />
                  <button className="md:col-span-2 px-8 py-4 rounded-xl bg-linear-to-r from-pink-500 via-purple-500 to-cyan-500 hover:from-pink-600 hover:via-purple-600 hover:to-cyan-600 transition-all duration-300 hover:scale-105 hover:shadow-lg">
                    Send Rainbow Message 🌈
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 mt-20 border-t border-white/10">
          <div className="text-center">
            <div className="flex justify-center gap-8 mb-8">
              {socialLinks.map((social, idx) => (
                <a
                  key={idx}
                  href={social.link}
                  className={`text-4xl transition-all duration-300 hover:scale-125 hover:rotate-12 ${social.color}`}
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
            
            <div className="text-4xl mb-6">
              <span className="animate-bounce">🌈</span>
              <span className="animate-bounce" style={{ animationDelay: '0.1s' }}>✨</span>
              <span className="animate-bounce" style={{ animationDelay: '0.2s' }}>🎨</span>
              <span className="animate-bounce" style={{ animationDelay: '0.3s' }}>🚀</span>
              <span className="animate-bounce" style={{ animationDelay: '0.4s' }}>💖</span>
            </div>
            
            <p className="text-xl text-gray-400">
              Made with ❤️ by {portfolioData.personalInfo.name}
            </p>
            <p className="text-gray-500 mt-2">
              © {new Date().getFullYear()} All colors reserved. Keep shining! ✨
            </p>
          </div>
        </footer>
      </main>

      {/* Floating Action Button */}
      <button
        onClick={() => scrollToSection('home')}
        className="fixed bottom-8 right-8 p-4 rounded-full bg-linear-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:shadow-pink-500/50 z-40 animate-bounce"
        aria-label="Back to top"
      >
        <span className="text-2xl">🚀</span>
      </button>
    </div>
  );
};

export default Portfolio;