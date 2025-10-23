"use client"

import { useEffect, useRef, useState } from "react"
import { FiExternalLink } from "react-icons/fi"
import { Card } from "./ui/card"

export function Projects() {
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

  const projects = [
    {
      name: "Besttutor",
      url: "https://www.besttutor.xyz/",
      description: "The best and largest tutor community software in Bangladesh with complex admin features.",
      tech: ["TailwindCSS", "React", "Next.js", "TypeScript", "PHP", "Laravel"],
    },
    {
      name: "Lancepilot",
      url: "https://lancepilot.com/",
      description: "SAAS platform with WhatsApp number verification and messaging system with Meta integration.",
      tech: ["TailwindCSS", "React", "TypeScript", "PHP", "Laravel", "Inertia.js"],
    },
    {
      name: "Subscription Management",
      url: "https://zaisub.zainikthemes.com/admin/dashboard",
      description: "Complete subscription and billing management system.",
      tech: ["HTML", "CSS", "Bootstrap", "PHP", "Laravel"],
    },
    {
      name: "Brotex BD Ecommerce",
      url: "https://www.brotexbd.com/",
      description: "Buying house product platform for textile industry.",
      tech: ["HTML", "CSS", "React", "Next.js", "Laravel API"],
    },
    {
      name: "Alumni Association",
      url: "https://zaialumni.zainikthemes.com/",
      description: "Alumni connect and management system.",
      tech: ["HTML", "CSS", "Bootstrap", "PHP", "Laravel"],
    },
    {
      name: "Driving School Management",
      url: "https://bddti.com/",
      description: "Bangladesh Driving Training Institute management system.",
      tech: ["TailwindCSS", "React", "Next.js", "TypeScript", "PHP", "Laravel"],
    },
  ]

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 bg-muted/30 relative overflow-hidden" ref={sectionRef}>
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

      <div className="container mx-auto max-w-6xl relative z-10">
        <div
          className={`space-y-12 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="space-y-2 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold gradient-text">Featured Projects</h2>
            <div className="h-1 w-20 bg-gradient-to-r from-primary via-accent to-primary rounded-full mx-auto animate-gradient" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <Card
                key={project.name}
                className={`p-6 space-y-4 hover:shadow-2xl hover:scale-105 transition-all duration-500 group relative overflow-hidden ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-shimmer" />

                <div className="space-y-2 relative z-10">
                  <h3 className="text-xl font-semibold group-hover:text-primary transition-colors duration-300">
                    {project.name}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{project.description}</p>
                </div>

                <div className="flex flex-wrap gap-2 relative z-10">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full hover:bg-primary/20 hover:scale-110 transition-all duration-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <button 
                  asChild
                  variant="outline"
                  className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 bg-transparent relative z-10"
                >
                  <a href={project.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                    View Project
                    <FiExternalLink className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
                  </a>
                </button>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
