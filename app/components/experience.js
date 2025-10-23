"use client"

import { useEffect, useRef, useState } from "react"
import { FiBriefcase } from "react-icons/fi"
import { Card } from "./ui/card"

export function Experience() {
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

  const experiences = [
    {
      title: "Fullstack Software Engineer",
      company: "Lancepilot Ltd",
      location: "Dhaka, Gulshan-1",
      period: "Mar 2025 - Present",
      type: "Current Position",
    },
    {
      title: "FullStack Software Engineer",
      company: "Zainiklab",
      location: "Khulna",
      period: "June 2023 - Feb 2025",
      type: "Codecanyon Product Based Company",
    },
    {
      title: "Front-End React Developer",
      company: "Itech",
      location: "Khulna",
      period: "June 2022 - May 2023",
      type: "Full Time",
    },
    {
      title: "Full Stack Developer",
      company: "Codemen",
      location: "Khulna",
      period: "Nov 2021 - Jun 2022",
      type: "Intern",
    },
  ]

  return (
    <section id="experience" className="py-24 px-4 sm:px-6 lg:px-8" ref={sectionRef}>
      <div className="container mx-auto max-w-4xl">
        <div
          className={`space-y-12 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="space-y-2 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold">Work Experience</h2>
            <div className="h-1 w-20 bg-gradient-to-r from-primary to-accent rounded-full mx-auto animate-pulse" />
          </div>

          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-primary" />

            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <div
                  key={index}
                  className={`relative pl-20 transition-all duration-500 ${
                    isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
                  }`}
                  style={{ transitionDelay: `${index * 150}ms` }}
                >
                  <div className="absolute left-5 top-6 w-6 h-6 rounded-full bg-primary border-4 border-background shadow-lg animate-pulse" />

                  <Card className="p-6 hover:shadow-xl hover:scale-105 transition-all duration-300 group">
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                        <FiBriefcase className="h-6 w-6 text-primary" />
                      </div>
                      <div className="flex-1 space-y-2">
                        <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                          {exp.title}
                        </h3>
                        <p className="text-muted-foreground font-medium">{exp.company}</p>
                        <div className="flex flex-wrap gap-2 text-sm text-muted-foreground">
                          <span>{exp.location}</span>
                          <span>•</span>
                          <span>{exp.period}</span>
                        </div>
                        <p className="text-sm text-primary font-medium">{exp.type}</p>
                      </div>
                    </div>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
