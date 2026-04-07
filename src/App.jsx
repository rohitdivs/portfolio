import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";

const Icon = ({ name, size = 20, className = "" }) => {
  const I = Icons[name] || Icons.Code2;
  return <I size={size} className={className} />;
};

// Animation variants
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 }
  }
};

// Navigation Component
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      const sections = ["hero", "about", "skills", "experience", "education", "contact"];
      sections.forEach(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            setActiveSection(section);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Experience", href: "#experience" },
    { name: "Education", href: "#education" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-[#0D1117]/90 backdrop-blur-xl border-b border-white/10 py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.a 
          href="#hero"
          className="text-2xl font-black tracking-tighter"
          whileHover={{ scale: 1.05 }}
        >
          <span className="text-white">Rohit</span>
          <span className="text-[#2EB67D]">.</span>
        </motion.a>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`relative text-sm font-medium transition-colors ${
                activeSection === link.href.slice(1) ? "text-[#2EB67D]" : "text-gray-400 hover:text-white"
              }`}
            >
              {link.name}
              {activeSection === link.href.slice(1) && (
                <motion.div
                  layoutId="activeSection"
                  className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#2EB67D]"
                  initial={false}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              )}
            </a>
          ))}
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-[#2EB67D] text-black px-5 py-2 rounded-full text-sm font-bold hover:shadow-[0_0_20px_rgba(46,182,125,0.4)] transition-shadow"
          >
            Hire Me
          </motion.a>
        </div>

        <button className="md:hidden text-white">
          <Icon name="Menu" size={24} />
        </button>
      </div>
    </motion.nav>
  );
};

// Hero Section
const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 bg-[#0D1117]">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#2EB67D]/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-[#2EB67D] animate-pulse" />
            <span className="text-sm text-gray-300">Available for opportunities</span>
          </motion.div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 tracking-tight">
            <span className="bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
              Rohit Verma
            </span>
          </h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-xl md:text-2xl text-[#2EB67D] font-semibold mb-6"
          >
            IT Executive & QA Engineer
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Motivated IT professional with expertise in system support, networking, and troubleshooting. 
            Currently transitioning into SDET with hands-on experience in manual testing and web development.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <motion.a
              href="#experience"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-[#2EB67D] text-black px-8 py-4 rounded-full font-bold text-lg hover:shadow-[0_0_30px_rgba(46,182,125,0.3)] transition-all flex items-center justify-center gap-2"
            >
              <Icon name="Briefcase" size={20} />
              View Experience
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="border border-white/20 bg-white/5 backdrop-blur-sm px-8 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-all flex items-center justify-center gap-2"
            >
              <Icon name="Mail" size={20} />
              Get in Touch
            </motion.a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto"
        >
          {[
            { value: "3+", label: "Years Experience" },
            { value: "IT", label: "Infrastructure" },
            { value: "SDET", label: "In Training" },
            { value: "24/7", label: "Support Ready" },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-black text-white mb-1">{stat.value}</div>
              <div className="text-sm text-gray-500">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center pt-2"
        >
          <div className="w-1 h-2 bg-[#2EB67D] rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
};

// About Section
const About = () => {
  return (
    <section id="about" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-gradient-to-br from-[#161B22] to-[#0D1117] border border-white/10 rounded-3xl p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#2EB67D]/10 rounded-full blur-[60px]" />
              <div className="relative z-10">
                <div className="w-20 h-20 bg-[#2EB67D]/20 rounded-2xl flex items-center justify-center mb-6">
                  <Icon name="User" className="text-[#2EB67D]" size={40} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Rohit Verma</h3>
                <p className="text-[#2EB67D] font-medium mb-4">IT Executive & QA Engineer</p>
                <div className="space-y-3 text-gray-400">
                  <div className="flex items-center gap-3">
                    <Icon name="MapPin" size={16} className="text-gray-500" />
                    <span>Agra, Uttar Pradesh, India</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Icon name="Phone" size={16} className="text-gray-500" />
                    <span>+91-9927345853</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Icon name="Mail" size={16} className="text-gray-500" />
                    <span>rohitverma0820@gmail.com</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-black mb-6">
              About <span className="text-[#2EB67D]">Me</span>
            </h2>
            <div className="space-y-4 text-gray-400 text-lg leading-relaxed">
              <p>
                Hi, I'm <span className="text-white font-semibold">Rohit Verma</span> — a motivated IT professional with a strong foundation in system support, networking, and troubleshooting, along with growing expertise in software testing.
              </p>
              <p>
                Currently working as an <span className="text-[#2EB67D]">IT Admin Executive at Leiner Shoes Private Limited</span>, where I manage system troubleshooting, health checks, and ensure smooth IT infrastructure operations.
              </p>
              <p>
                I'm also pursuing <span className="text-white font-semibold">SDET - Manual Testing certification at Masai School</span> (Feb 2025 - Oct 2025), expanding my skills in API testing, test automation, and QA frameworks. My goal is to bridge IT operations excellence with software quality engineering.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {["Problem Solver", "System Admin", "Manual Tester", "Network Specialist", "QA Enthusiast"].map((tag) => (
                <span key={tag} className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-gray-300 hover:border-[#2EB67D]/50 transition-colors">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Skills Section
const Skills = () => {
  const skillCategories = [
    {
      title: "System & Hardware",
      icon: "Monitor",
      skills: ["Windows OS", "System Troubleshooting", "Software Installation", "Hardware (RAM, HDD, SSD)", "Driver Management", "Configuration"],
      color: "from-blue-500/20 to-blue-600/5",
      borderColor: "border-blue-500/30"
    },
    {
      title: "Networking",
      icon: "Network",
      skills: ["LAN/WAN", "IP Addressing", "DNS & DHCP", "Network Troubleshooting", "Ping & ipconfig", "Basic Infrastructure"],
      color: "from-[#2EB67D]/20 to-[#2EB67D]/5",
      borderColor: "border-[#2EB67D]/30"
    },
    {
      title: "Email & Tools",
      icon: "Mail",
      skills: ["Microsoft Outlook", "Office 365", "Email Configuration", "Password Reset", "Sync Issues", "Login Troubleshooting"],
      color: "from-purple-500/20 to-purple-600/5",
      borderColor: "border-purple-500/30"
    },
    {
      title: "Testing & Development",
      icon: "Code2",
      skills: ["Manual Testing", "UI Validation", "Bug Identification", "API Testing", "Web Development", "Debugging"],
      color: "from-orange-500/20 to-orange-600/5",
      borderColor: "border-orange-500/30"
    }
  ];

  return (
    <section id="skills" className="py-24 bg-[#0D1117]/50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            Technical <span className="text-[#2EB67D]">Skills</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Combining IT infrastructure expertise with modern QA practices
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-6"
        >
          {skillCategories.map((category) => (
            <motion.div
              key={category.title}
              variants={fadeUp}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className={`relative p-8 rounded-3xl bg-gradient-to-br ${category.color} border ${category.borderColor} backdrop-blur-sm overflow-hidden group`}
            >
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-white/10 rounded-xl">
                    <Icon name={category.icon} className="text-white" size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-white">{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 bg-black/30 border border-white/10 rounded-lg text-sm text-gray-300 hover:bg-white/10 hover:text-white transition-colors cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/5 rounded-full blur-3xl group-hover:bg-white/10 transition-all duration-500" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// Experience Section
const Experience = () => {
  const experiences = [
    {
      title: "IT Admin Executive",
      company: "Leiner Shoes Private Limited",
      period: "Feb 2025 - Present",
      location: "Agra, India",
      type: "current",
      description: [
        "Managed system troubleshooting and issue resolution",
        "Performed system health checks and configuration validation",
        "Ensured smooth IT infrastructure operations",
        "Supported application usage and issue identification"
      ],
      icon: "Server"
    },
    {
      title: "Frontend Developer",
      company: "Ninepages Techsolutions Pvt Ltd",
      period: "Mar 2024 - Dec 2024",
      location: "Remote/India",
      type: "past",
      description: [
        "Worked on web application development and UI validation",
        "Tested web features before deployment",
        "Identified and resolved UI defects",
        "Collaborated with QA team for bug tracking"
      ],
      icon: "Layout"
    }
  ];

  return (
    <section id="experience" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            Work <span className="text-[#2EB67D]">Experience</span>
          </h2>
        </motion.div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-[#161B22] to-[#0D1117] border border-white/10 rounded-3xl p-8 hover:border-[#2EB67D]/30 transition-all group">
                <div className="flex flex-col md:flex-row md:items-start gap-6">
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 ${
                    exp.type === "current" ? "bg-[#2EB67D]/20" : "bg-blue-500/20"
                  }`}>
                    <Icon 
                      name={exp.icon} 
                      className={exp.type === "current" ? "text-[#2EB67D]" : "text-blue-400"} 
                      size={32} 
                    />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-white mb-1">{exp.title}</h3>
                        <p className={`text-lg font-semibold ${exp.type === "current" ? "text-[#2EB67D]" : "text-blue-400"}`}>
                          {exp.company}
                        </p>
                      </div>
                      <div className="mt-2 md:mt-0 text-right">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full text-sm text-gray-400">
                          <Icon name="Calendar" size={14} />
                          {exp.period}
                        </div>
                      </div>
                    </div>
                    
                    <ul className="space-y-2">
                      {exp.description.map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-gray-400">
                          <Icon 
                            name="CheckCircle2" 
                            size={16} 
                            className={`mt-1 shrink-0 ${exp.type === "current" ? "text-[#2EB67D]" : "text-blue-400"}`} 
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Education Section
const Education = () => {
  return (
    <section id="education" className="py-24 bg-[#0D1117]/50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            Education & <span className="text-[#2EB67D]">Certifications</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-[#161B22] to-[#0D1117] border border-white/10 rounded-3xl p-8 hover:border-[#2EB67D]/30 transition-all"
          >
            <div className="w-14 h-14 bg-[#2EB67D]/20 rounded-xl flex items-center justify-center mb-6">
              <Icon name="GraduationCap" className="text-[#2EB67D]" size={28} />
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#2EB67D]/20 text-[#2EB67D] rounded-full text-sm font-semibold mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2EB67D] animate-pulse" />
              In Progress
            </div>
            <h3 className="text-xl font-bold text-white mb-2">SDET - Manual Testing</h3>
            <p className="text-[#2EB67D] font-medium mb-2">Masai School</p>
            <p className="text-gray-400 text-sm mb-4">Feb 2025 - Oct 2025</p>
            <p className="text-gray-400 text-sm">
              Comprehensive training in Software Development Engineer in Test, covering manual testing, API testing, and automation fundamentals.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-[#161B22] to-[#0D1117] border border-white/10 rounded-3xl p-8 hover:border-blue-500/30 transition-all"
          >
            <div className="w-14 h-14 bg-blue-500/20 rounded-xl flex items-center justify-center mb-6">
              <Icon name="Award" className="text-blue-400" size={28} />
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold mb-4">
              Completed
            </div>
            <h3 className="text-xl font-bold text-white mb-2">B.Tech - Mechanical Engineering</h3>
            <p className="text-blue-400 font-medium mb-2">Sachdeva Institute of Technology</p>
            <p className="text-gray-400 text-sm mb-4">2016 - 2020</p>
            <p className="text-gray-400 text-sm">
              Bachelor's degree in Mechanical Engineering, providing strong analytical and problem-solving foundation for IT career transition.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Contact Section
const Contact = () => {
  return (
    <section id="contact" className="py-24">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-[#161B22] to-[#0D1117] border border-white/10 rounded-3xl p-8 md:p-12 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#2EB67D]/10 rounded-full blur-[100px]" />
          
          <div className="relative z-10 text-center">
            <h2 className="text-4xl md:text-5xl font-black mb-4">
              Let's Work <span className="text-[#2EB67D]">Together</span>
            </h2>
            <p className="text-gray-400 text-lg mb-10 max-w-xl mx-auto">
              I'm currently open to new opportunities in IT Infrastructure and QA Engineering. 
              Let's build reliable systems together.
            </p>

            <div className="grid md:grid-cols-3 gap-6 mb-10">
              <motion.a
                href="mailto:rohitverma0820@gmail.com"
                whileHover={{ y: -5 }}
                className="group p-6 bg-white/5 border border-white/10 rounded-2xl hover:border-[#2EB67D]/50 transition-all"
              >
                <div className="w-12 h-12 bg-[#2EB67D]/20 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Icon name="Mail" className="text-[#2EB67D]" size={24} />
                </div>
                <h3 className="font-semibold text-white mb-1">Email</h3>
                <p className="text-sm text-gray-400">rohitverma0820@gmail.com</p>
              </motion.a>

              <motion.a
                href="https://www.linkedin.com/in/rohitverma0820"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -5 }}
                className="group p-6 bg-white/5 border border-white/10 rounded-2xl hover:border-[#2EB67D]/50 transition-all"
              >
                <div className="w-12 h-12 bg-[#2EB67D]/20 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Icon name="Linkedin" className="text-[#2EB67D]" size={24} />
                </div>
                <h3 className="font-semibold text-white mb-1">LinkedIn</h3>
                <p className="text-sm text-gray-400">rohitverma0820</p>
              </motion.a>

              <motion.a
                href="tel:+919927345853"
                whileHover={{ y: -5 }}
                className="group p-6 bg-white/5 border border-white/10 rounded-2xl hover:border-[#2EB67D]/50 transition-all"
              >
                <div className="w-12 h-12 bg-[#2EB67D]/20 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Icon name="Phone" className="text-[#2EB67D]" size={24} />
                </div>
                <h3 className="font-semibold text-white mb-1">Phone</h3>
                <p className="text-sm text-gray-400">+91-9927345853</p>
              </motion.a>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="https://www.linkedin.com/in/rohitverma0820"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-[#2EB67D] text-black px-10 py-4 rounded-full font-bold text-lg hover:shadow-[0_0_30px_rgba(46,182,125,0.4)] transition-all inline-flex items-center justify-center gap-2"
              >
                <Icon name="Linkedin" size={20} />
                Connect on LinkedIn
              </motion.a>
              <motion.a
                href="mailto:rohitverma0820@gmail.com"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border border-white/20 bg-white/5 backdrop-blur-sm px-10 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-all inline-flex items-center justify-center gap-2"
              >
                <Icon name="Send" size={20} />
                Send Email
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// Main App Component
function App() {
  return (
    <div className="bg-[#0D1117] text-white min-h-screen selection:bg-[#2EB67D] selection:text-black">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Education />
        <Contact />
      </main>
      
      <footer className="border-t border-white/10 py-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © 2026 Rohit Verma. All rights reserved.
          </p>
          <p className="text-gray-600 text-sm flex items-center gap-1">
            Built with <Icon name="Heart" size={14} className="text-[#E01E5A]" /> using React + Tailwind
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;