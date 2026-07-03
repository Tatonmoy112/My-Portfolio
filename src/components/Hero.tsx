"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";
import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-32 md:pt-20 pb-12 px-6 md:px-12 relative overflow-hidden"
    >
      {/* Vertical Decorative Name (Right) */}
      <div className="absolute right-8 bottom-[390px] hidden lg:flex flex-col items-center select-none pointer-events-none z-10">
        <span className="text-vertical text-5xl font-black text-slate-200/50 uppercase tracking-tighter">
          AHMED TONMOY
        </span>
      </div>

      <div className="container mx-auto max-w-5xl z-10 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8 }}
          className="z-10"
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="text-accent font-mono text-sm tracking-widest uppercase">00. Introduction</span>
            <div className="w-12 h-px bg-accent/30"></div>
          </div>
          <h1 className="text-4xl md:text-7xl font-bold leading-tight mb-4 tracking-tighter text-slate-900">
            Hi, I am <br />
            <span className="text-accent drop-shadow-[0_0_15px_rgba(15,43,92,0.1)]">
              Tanvir Ahmed Tonmoy
            </span>
          </h1>
          <h2 className="text-lg md:text-xl font-mono text-accent/80 mb-6 uppercase tracking-wider font-semibold">
            Full-Stack Software Engineer | Flutter Specialist
          </h2>
          <p className="text-lg text-slate-600 mb-10 max-w-lg leading-relaxed font-light">
            Building Scalable Web & Mobile Applications. Junior Software Engineer at Trends Bird Limited, specializing in robust enterprise solutions, custom ERP workflows, and cross-platform mobile apps.
          </p>

          <div className="flex flex-wrap gap-6">
            <a
              href="#projects"
              className="px-8 py-4 bg-accent hover:bg-accent-hover text-white font-black uppercase tracking-widest transition-all hover:translate-x-2 shadow-[0_4px_20px_rgba(15,43,92,0.15)]"
            >
              View Projects
            </a>
            <a
              href="/CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 border-2 border-accent text-accent hover:bg-accent hover:text-white font-black uppercase tracking-widest transition-all hover:translate-x-2 shadow-[0_4px_20px_rgba(15,43,92,0.05)]"
            >
              Get CV
            </a>
          </div>


        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative order-first md:order-last mb-12 md:mb-0"
        >
          <div className="aspect-[3/4] w-full max-w-sm mx-auto relative group">
            <div className="absolute inset-0 border-2 border-accent/20 translate-x-4 translate-y-4 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform" />
            <div className="absolute inset-0 bg-slate-100 border border-slate-200 overflow-hidden flex items-center justify-center">
              <img src="/Formal_Image.PNG" alt="Tanvir Ahmed Tonmoy" className="w-full h-full object-cover hover:scale-105 transition-all duration-700" />
            </div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 border-l-2 border-b-2 border-accent" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
