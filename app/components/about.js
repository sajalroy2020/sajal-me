"use client"

import { useEffect, useRef, useState } from "react"

export function About() {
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

  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8" ref={sectionRef}>
      <div className="container mx-auto max-w-4xl">
        <div
          className={`space-y-8 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="space-y-2">
            <h2 className="text-3xl sm:text-4xl font-bold">About Me</h2>
            <div className="h-1 w-20 bg-gradient-to-r from-primary to-accent rounded-full animate-pulse" />
          </div>

          <div className="space-y-6 text-muted-foreground leading-relaxed">
            <p className="hover:text-foreground transition-colors duration-300">
              I'm a skilled Full-Stack software engineer seeking a mid-level role to advance my career in professional
              web development. With extensive experience in PHP, Laravel, React.js, Next.js, Inertia.js and modern web
              technologies, I am well-versed in designing, coding, and maintaining web applications, particularly in the
              Laravel and React ecosystems.
            </p>

            <p className="hover:text-foreground transition-colors duration-300">
              Over the past year, I've developed diverse projects for a Codecanyon-focused company, enhancing my
              expertise in front-end technologies like JavaScript, React, and Next.js, along with backend technologies
              like MySQL and SQL Server Management.
            </p>

            <p className="hover:text-foreground transition-colors duration-300">
              I am eager to further hone my skills, contribute effectively within a team, and grow into a proficient,
              adaptable developer who delivers high-quality solutions.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
