"use client"

import { useEffect, useRef, useState } from "react"
import {
  SiTailwindcss,
  SiSass,
  SiJavascript,
  SiPhp,
  SiPython,
  SiReact,
  SiRedux,
  SiLaravel,
  SiNextdotjs,
  SiTypescript,
  SiMysql,
  SiPostgresql,
} from "react-icons/si"
import { FaAws } from "react-icons/fa"
import { Card } from "./ui/card"

export function Skills() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [])

  const skills = [
    { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-cyan-400" },
    { name: "SASS", icon: SiSass, color: "text-pink-400" },
    { name: "JavaScript", icon: SiJavascript, color: "text-yellow-400" },
    { name: "PHP", icon: SiPhp, color: "text-indigo-400" },
    { name: "Python", icon: SiPython, color: "text-blue-400" },
    { name: "React", icon: SiReact, color: "text-cyan-400" },
    { name: "Redux", icon: SiRedux, color: "text-purple-400" },
    { name: "Laravel", icon: SiLaravel, color: "text-red-400" },
    { name: "Next.js", icon: SiNextdotjs, color: "text-white" },
    { name: "TypeScript", icon: SiTypescript, color: "text-blue-400" },
    { name: "MySQL", icon: SiMysql, color: "text-blue-400" },
    { name: "PostgreSQL", icon: SiPostgresql, color: "text-blue-400" },
    { name: "AWS", icon: FaAws, color: "text-orange-400" },
  ]

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 bg-muted/30 relative overflow-hidden" ref={sectionRef}>
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 animate-gradient" />

      <div className="container mx-auto max-w-6xl relative z-10">
        <div
          className={`space-y-12 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="space-y-2 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold gradient-text">Technical Skills</h2>
            <div className="h-1 w-20 bg-gradient-to-r from-primary via-accent to-primary rounded-full mx-auto animate-gradient" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {skills.map((skill, index) => (
              <Card
                key={skill.name}
                className={`p-6 flex flex-col items-center gap-3 hover:scale-110 hover:shadow-2xl transition-all duration-500 cursor-pointer group relative overflow-hidden glass ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-accent/0 group-hover:from-primary/10 group-hover:to-accent/10 transition-all duration-500" />

                <skill.icon
                  className={`h-12 w-12 ${skill.color} group-hover:scale-125 transition-transform duration-500 relative z-10 drop-shadow-lg`}
                />
                <span className="text-sm font-medium text-center group-hover:text-primary transition-colors duration-300 relative z-10">
                  {skill.name}
                </span>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
