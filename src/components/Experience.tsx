"use client";

import { motion } from "framer-motion";
import { Briefcase, Activity } from "lucide-react";

export default function Experience() {
  const experience = [
    {
      title: "Junior Software Engineer",
      subtitle: "Trends Bird Limited",
      period: "Jan 2026 - Present",
      achievements: [
        "Contributed to the development of Giant BD ERP, an enterprise resource planning system for a footwear manufacturing company, supporting production planning, inventory, order processing, and reporting.",
        "Developed and maintained web application features using Next.js, NestJS, PostgreSQL, and REST APIs while collaborating with designers, developers, and stakeholders.",
        "Built and enhanced custom CMS-driven corporate platforms for major organizations including DBL Group and Orion Textiles, enabling dynamic content management and reusable page-building functionality.",
        "Developed the Trensyc ERP Super Admin Panel (Frontend) using Next.js, implementing a centralized administrative system for managing enterprise users, roles, modules, and global configuration settings.",
        "Implemented Role-Based Access Control (RBAC), dynamic admin workflows, and reusable UI components to support complex enterprise-level operations across ERP systems.",
        "Integrated frontend admin interfaces with backend ERP services through REST APIs, ensuring secure, structured, and consistent data flow.",
        "Optimized frontend performance, resolved production issues, and improved overall user experience across multiple enterprise systems.",
        "Participated in Agile development processes, including code reviews, testing, deployment support, and continuous product enhancement."
      ]
    },
    {
      title: "Academic Software Projects",
      subtitle: "Daffodil International University",
      period: "2022 - 2026",
      achievements: [
        "Designed and developed Malamal, a Flutter-based B2B ERP application featuring role-based access control, inventory management, authentication systems, and business workflow automation.",
        "Built ITM Connect, a centralized mobile platform for the Information Technology & Management department, providing schedules, notices, faculty information, and departmental resources in a single application.",
        "Developed secure backend integrations using Firebase, Supabase, MongoDB, and relational databases to support scalable application functionality.",
        "Applied software engineering principles including system architecture, database design, API integration, and object-oriented programming (OOP) throughout project development.",
        "Delivered complete solutions from requirement analysis and system design to implementation, testing, and deployment."
      ]
    }
  ];

  return (
    <section id="experience" className="py-24 px-6 md:px-12 relative">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-16">
          <div className="flex items-baseline gap-3 mb-2">
            <span className="text-accent font-mono text-sm">02.</span>
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 uppercase tracking-tighter">Experience</h2>
          </div>
          <div className="w-20 h-1 bg-accent rounded-full"></div>
        </div>

        <div className="max-w-4xl relative border-l border-slate-200 ml-4 md:ml-6 space-y-16">
          {experience.map((item, index) => (
            <div key={index} className="relative pl-10">
              {/* Timeline Dot */}
              <div className="absolute left-[-6px] top-2 w-3 h-3 rounded-full bg-accent ring-4 ring-slate-50 z-20"></div>
              
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-1">{item.title}</h3>
                  <div className="text-accent/80 font-medium text-lg flex items-center gap-2">
                    <Briefcase size={18} />
                    <span className="cursor-default">
                      {item.subtitle}
                    </span>
                  </div>
                </div>

                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-sm h-fit border border-slate-200">
                  <Activity size={14} /> {item.period}
                </div>
              </div>

              <div className="tech-card p-8 rounded-2xl relative z-10 hover:border-accent/30 transition-all shadow-sm">
                <ul className="space-y-4">
                  {item.achievements.map((bullet, i) => (
                    <li key={i} className="flex gap-3 text-slate-600 leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent/50 mt-2.5 shrink-0"></span>
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
