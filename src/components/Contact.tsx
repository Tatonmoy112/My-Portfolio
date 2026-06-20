"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const formData = new FormData(e.currentTarget);
    formData.append("access_key", process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || "4477b1bf-0e5f-4b6c-958c-3e0d8e8c37b9");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        setIsSuccess(true);
        (e.target as HTMLFormElement).reset();
      }
    } catch (error) {
      console.error("Error submitting form:", error);
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setIsSuccess(false), 5000);
    }
  };

  return (
    <section id="contact" className="py-24 px-6 md:px-12 relative overflow-hidden bg-slate-50">
      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="mb-16">
          <div className="flex items-baseline gap-3 mb-2">
            <span className="text-accent font-mono text-sm">05.</span>
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 uppercase tracking-tighter">Contact</h2>
          </div>
          <div className="w-20 h-1 bg-accent rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            className="space-y-12"
          >
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-6 uppercase tracking-tight">Ready to build something exceptional?</h3>
              <p className="text-slate-600 text-lg leading-relaxed">
                Let&apos;s talk — <a href="mailto:tatonmoy112@gmail.com" className="text-accent hover:text-accent-hover transition-colors font-medium">tatonmoy112@gmail.com</a>
                <br />
                Based in Tongi, Gazipur, Bangladesh · Available for hybrid/remote opportunities
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="p-4 bg-accent/10 rounded-xl text-accent border border-accent/20">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 mb-1">Email</h3>
                  <a href="mailto:tatonmoy112@gmail.com" className="text-slate-600 hover:text-accent transition-colors">
                    tatonmoy112@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-4 bg-accent/10 rounded-xl text-accent border border-accent/20">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 mb-1">Phone</h3>
                  <a href="tel:+8801791116481" className="text-slate-600 hover:text-accent transition-colors">
                    +880 1791-116481
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-4 bg-accent/10 rounded-xl text-accent border border-accent/20">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 mb-1">Location</h3>
                  <p className="text-slate-600">
                    House # 55, Hazi Askor Ali Road, Khapara, Tongi, Gazipur-1712
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-4 bg-accent/10 rounded-xl text-accent border border-accent/20">
                  <FaLinkedin size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 mb-1">LinkedIn</h3>
                  <a 
                    href="https://linkedin.com/in/tanvir-ahmed-tonmoy-637835275" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="text-slate-600 hover:text-accent transition-colors"
                  >
                    tanvir-ahmed-tonmoy-637835275
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            className="tech-card p-8 rounded-2xl bg-white border border-slate-200 shadow-sm"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-mono text-slate-500 uppercase tracking-widest">Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name"
                    required
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-950 placeholder-slate-400 focus:outline-none focus:border-accent transition-all"
                    placeholder="Your Name"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-mono text-slate-500 uppercase tracking-widest">Email</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email"
                    required
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-950 placeholder-slate-400 focus:outline-none focus:border-accent transition-all"
                    placeholder="Email Address"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-mono text-slate-500 uppercase tracking-widest">Subject</label>
                <input 
                  type="text" 
                  id="subject" 
                  name="subject"
                  required
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-950 placeholder-slate-400 focus:outline-none focus:border-accent transition-all"
                  placeholder="What is this regarding?"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-mono text-slate-500 uppercase tracking-widest">Message</label>
                <textarea 
                  id="message" 
                  name="message"
                  required
                  rows={5}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-950 placeholder-slate-400 focus:outline-none focus:border-accent transition-all resize-none"
                  placeholder="Your message here..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-accent hover:bg-accent-hover disabled:bg-slate-300 text-white font-black uppercase tracking-widest rounded-lg transition-all flex items-center justify-center gap-2 group shadow-[0_4px_20px_rgba(15,43,92,0.15)]"
              >
                {isSubmitting ? "Sending..." : isSuccess ? "Message Sent!" : "Send Message"}
                {!isSubmitting && !isSuccess && <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
