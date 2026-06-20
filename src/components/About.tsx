"use client";

import { motion } from "framer-motion";
import { Award, Code2 } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 px-6 md:px-12">
      <div className="container mx-auto max-w-6xl">
        <div className="flex gap-12">
          {/* Vertical Decoration */}
          <div className="hidden lg:flex flex-col items-center justify-start pt-4 shrink-0">
            <span className="text-vertical text-7xl font-black text-slate-200/50 uppercase select-none tracking-tighter">
              TANVIR
            </span>
            <div className="w-px h-32 bg-slate-200 mt-4"></div>
          </div>

          <div className="flex-1">
            <div className="mb-16">
              <div className="flex items-baseline gap-3 mb-2">
                <span className="text-accent font-mono text-sm">01.</span>
                <h2 className="text-3xl md:text-5xl font-bold text-slate-900 uppercase tracking-tighter">
                  About Me
                </h2>
              </div>
              <div className="w-20 h-1 bg-accent rounded-full"></div>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-start">
              <div>
                <p className="text-slate-800 text-xl leading-relaxed mb-6 font-semibold">
                  Software Engineer specializing in full-stack web and mobile application development with experience delivering enterprise software, corporate platforms, ERP systems, and cross-platform mobile applications.
                </p>
                <p className="text-slate-600 text-lg leading-relaxed mb-6">
                  Experienced in building scalable solutions using Flutter, Next.js, NestJS, Node.js, Firebase, PostgreSQL, and modern web technologies. Contributed to enterprise products across manufacturing, pharmaceuticals, textiles, and corporate sectors, helping organizations improve operational efficiency through technology.
                </p>
                <p className="text-slate-600 text-lg leading-relaxed">
                  Passionate about software architecture, product development, automation, and transforming business requirements into reliable, production-ready software solutions.
                </p>
              </div>

              <div className="space-y-6">
                <div className="tech-card p-6 rounded-xl flex gap-4 items-start hover:border-accent/40 transition-all shadow-sm">
                  <div className="p-3 bg-accent/10 text-accent rounded-lg">
                    <Award size={24} />
                  </div>
                  <div className="w-full">
                    <h3 className="text-xl font-bold text-slate-900 mb-4 uppercase tracking-wider">
                      Education
                    </h3>

                    <div className="space-y-8">
                      <div className="relative pl-6 border-l border-slate-200">
                        <div className="absolute w-2.5 h-2.5 bg-accent rounded-full -left-[5.5px] top-1.5 ring-4 ring-slate-50"></div>
                        <p className="text-slate-800 font-bold">
                          B.Sc. in Information Technology & Management (ITM)
                        </p>
                        <p className="text-accent/80 text-sm font-medium mt-1">
                          Daffodil International University • Graduated 2026
                        </p>
                        <p className="text-slate-500 text-xs mt-1 uppercase tracking-wider">
                          Dhaka, Bangladesh
                        </p>
                      </div>

                      <div className="relative pl-6 border-l border-slate-200">
                        <div className="absolute w-2.5 h-2.5 bg-accent/60 rounded-full -left-[5.5px] top-1.5 ring-4 ring-slate-50"></div>
                        <p className="text-slate-700 font-bold">
                          Higher Secondary School Certificate (HSC)
                        </p>
                        <p className="text-accent/60 text-sm font-medium mt-1">
                          Milestone College • 2021
                        </p>
                        <p className="text-slate-500 text-xs mt-1 uppercase tracking-wider">
                          GPA 5.00 · Science Group
                        </p>
                      </div>

                      <div className="relative pl-6 border-l border-slate-200">
                        <div className="absolute w-2.5 h-2.5 bg-accent/40 rounded-full -left-[5.5px] top-1.5 ring-4 ring-slate-50"></div>
                        <p className="text-slate-600 font-bold">
                          Secondary School Certificate (SSC)
                        </p>
                        <p className="text-accent/40 text-sm font-medium mt-1">
                          Milestone College • 2019
                        </p>
                        <p className="text-slate-500 text-xs mt-1 uppercase tracking-wider">
                          GPA 4.72 · Science Group
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="tech-card p-6 rounded-xl flex gap-4 items-start hover:border-accent/40 transition-all shadow-sm">
                  <div className="p-3 bg-accent/10 text-accent rounded-lg">
                    <Code2 size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2 uppercase tracking-wider">
                      Development Approach
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      I combine responsive layouts, modular code structures, and efficient database designs to deliver fast, secure applications. Focused on continuous growth, I leverage Git-driven collaboration and standard design patterns to build projects that elevate overall user experience.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
