"use client"

import { FiGithub, FiMail, FiPhone } from "react-icons/fi"
import Image from "next/image"

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-16 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 animate-in fade-in slide-in-from-left duration-700">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground uppercase tracking-wider animate-in fade-in duration-500 relative overflow-hidden">
                <span className="relative z-10">Full-Stack Software Engineer</span>
                <span className="absolute inset-0 animate-shimmer" />
              </p>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-balance animate-in fade-in slide-in-from-left duration-700 delay-100 gradient-text">
                Sajal Roy
              </h1>
            </div>

            <p className="text-lg text-muted-foreground leading-relaxed max-w-xl animate-in fade-in duration-700 delay-200">
              Building polished web applications with Laravel, React, Next.js, and modern web technologies. Specializing
              in full-stack development with a focus on clean code and exceptional user experiences.
            </p>

            <div className="flex flex-wrap gap-4 pt-4 animate-in fade-in duration-700 delay-300">
              <button
                asChild
                size="lg"
                className="hover:scale-105 hover:shadow-xl transition-all duration-300 animate-glow"
              >
                <a href="#contact">Get In Touch</a>
              </button>
              <button
                asChild
                variant="outline"
                size="lg"
                className="hover:scale-105 hover:shadow-xl transition-all duration-300 bg-transparent glass"
              >
                <a href="#projects">View Projects</a>
              </button>
            </div>

            <div className="flex flex-wrap gap-6 pt-6 text-sm text-muted-foreground animate-in fade-in duration-700 delay-400">
              <a
                href="mailto:sajal2020roy@gmail.com"
                className="flex items-center gap-2 hover:text-foreground hover:scale-105 transition-all duration-300"
              >
                <FiMail className="h-4 w-4" />
                sajal2020roy@gmail.com
              </a>
              <a
                href="tel:+8801998936143"
                className="flex items-center gap-2 hover:text-foreground hover:scale-105 transition-all duration-300"
              >
                <FiPhone className="h-4 w-4" />
                +880 1998 936143
              </a>
            </div>

            <div className="flex gap-4 pt-2 animate-in fade-in duration-700 delay-500">
              <a
                href="https://github.com/sajalroy2020"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground hover:scale-110 transition-all duration-300"
              >
                <FiGithub className="h-6 w-6" />
              </a>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end animate-in fade-in slide-in-from-right duration-700 delay-200">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/40 via-accent/30 to-primary/40 rounded-full blur-3xl animate-pulse" />
              <div className="absolute inset-0 bg-gradient-to-tl from-accent/30 via-primary/20 to-accent/30 rounded-full blur-2xl animate-pulse delay-500" />
              <div className="relative animate-float">
                <div className="w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-primary/30 shadow-2xl hover:border-primary/60 transition-all duration-500 hover:scale-105 animate-glow">
                  <Image
                    src="/software-engineer-portrait.png"
                    alt="Sajal Roy - Full-Stack Software Engineer"
                    width={400}
                    height={400}
                    className="object-cover w-full h-full"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
