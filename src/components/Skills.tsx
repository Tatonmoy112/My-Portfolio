"use client";

import { motion } from "framer-motion";
import { Code, Database, Layout, Server, Terminal, Wrench, Smartphone, Brain } from "lucide-react";

export default function Skills() {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: <Code className="text-accent" size={24} />,
      skills: ["Dart", "JavaScript", "Python", "C++", "C"],
    },
    {
      title: "Frontend Development",
      icon: <Layout className="text-accent" size={24} />,
      skills: ["React.js", "Next.js", "JavaScript", "Tailwind CSS", "HTML5", "CSS3", "Flutter", "Dart"],
    },
    {
      title: "Mobile Application Development",
      icon: <Smartphone className="text-accent" size={24} />,
      skills: ["Cross-Platform Mobile Applications", "Flutter Architecture", "State Management", "Firebase Integration", "Push Notifications", "App Deployment & Publishing"],
    },
    {
      title: "Database Management",
      icon: <Database className="text-accent" size={24} />,
      skills: ["MySQL", "PostgreSQL", "MongoDB", "Firebase Firestore", "Supabase", "Database Design", "Data Modeling"],
    },
    {
      title: "Development Tools & Workflow",
      icon: <Wrench className="text-accent" size={24} />,
      skills: ["Git & GitHub", "Agile Scrum", "Technical Documentation"],
    },
    {
      title: "Software Engineering Fundamentals",
      icon: <Terminal className="text-accent" size={24} />,
      skills: ["Object-Oriented Programming (OOP)", "System Design Fundamentals", "Software Architecture", "Problem Solving", "Clean Code Principles", "Design Patterns"],
    },
    {
      title: "AI & Productivity Tools",
      icon: <Brain className="text-accent" size={24} />,
      skills: ["Antigravity", "Claude", "Cursor", "Codex", "Context Engineering", "GitHub Copilot", "AI-Assisted Development", "Rapid Prototyping", "Product Validation", "Automation Workflows"],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="skills" className="py-24 px-6 md:px-12">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-16">
          <div className="flex items-baseline gap-3 mb-2">
            <span className="text-accent font-mono text-sm">03.</span>
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 uppercase tracking-tighter">Skills & Expertise</h2>
          </div>
          <div className="w-20 h-1 bg-accent rounded-full"></div>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false }}
          className="grid md:grid-cols-2 gap-8"
        >
          {skillCategories.map((category) => (
            <motion.div
              key={category.title}
              variants={itemVariants}
              className="tech-card p-8 rounded-2xl hover:border-accent/40 transition-all group shadow-sm"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-accent/10 text-accent rounded-xl group-hover:scale-110 transition-transform">
                  {category.icon}
                </div>
                <h3 className="text-2xl font-bold text-slate-900 uppercase tracking-tight">{category.title}</h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-slate-100 border border-slate-200 text-slate-600 rounded-md text-sm font-mono uppercase tracking-widest hover:border-accent hover:text-accent transition-all cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
