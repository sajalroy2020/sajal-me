"use client"

import { useEffect, useRef, useState } from "react"
import { FiAward } from "react-icons/fi"
import { Card } from "./ui/card"

export function Education() {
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

  const education = [
    {
      degree: "BSC in Computer Science & Engineering",
      institution: "European University of Bangladesh",
      location: "Dhaka",
      year: "2025 - Present",
      status: "In Progress",
    },
    {
      degree: "Diploma in Computer Engineering",
      institution: "Sundarban Institute of Technology",
      location: "Khulna",
      year: "2018 - 2023",
      gpa: "3.70 out of 4.00",
    },
  ]

  return (
    <section id="education" className="py-24 px-4 sm:px-6 lg:px-8" ref={sectionRef}>
      <div className="container mx-auto max-w-4xl">
        <div
          className={`space-y-12 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="space-y-2 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold">Education</h2>
            <div className="h-1 w-20 bg-gradient-to-r from-primary to-accent rounded-full mx-auto animate-pulse" />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {education.map((edu, index) => (
              <Card
                key={index}
                className={`p-6 space-y-4 hover:shadow-xl hover:scale-105 transition-all duration-300 group ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <FiAward className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1 space-y-2">
                    <h3 className="text-lg font-semibold group-hover:text-primary transition-colors">{edu.degree}</h3>
                    <p className="text-muted-foreground font-medium">{edu.institution}</p>
                    <div className="flex flex-wrap gap-2 text-sm text-muted-foreground">
                      <span>{edu.location}</span>
                      <span>•</span>
                      <span>{edu.year}</span>
                    </div>
                    {edu.gpa && <p className="text-sm text-primary font-medium">GPA: {edu.gpa}</p>}
                    {edu.status && <p className="text-sm text-primary font-medium">{edu.status}</p>}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
