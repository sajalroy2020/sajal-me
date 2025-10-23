"use client"

import { useEffect, useRef, useState } from "react"
import { FiMail, FiPhone, FiMapPin, FiGithub } from "react-icons/fi"
import { Card } from "./ui/card"

export function Contact() {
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

  const contactInfo = [
    {
      icon: FiMail,
      label: "Email",
      value: "sajal2020roy@gmail.com",
      href: "mailto:sajal2020roy@gmail.com",
    },
    {
      icon: FiPhone,
      label: "Phone",
      value: "+880 1998 936143",
      href: "tel:+8801998936143",
    },
    {
      icon: FiMapPin,
      label: "Location",
      value: "Gulshan-Nikaton, Dhaka",
      href: null,
    },
    {
      icon: FiGithub,
      label: "GitHub",
      value: "sajalroy2020",
      href: "https://github.com/sajalroy2020",
    },
  ]

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 bg-muted/30" ref={sectionRef}>
      <div className="container mx-auto max-w-4xl">
        <div
          className={`space-y-12 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="space-y-2 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold">Get In Touch</h2>
            <div className="h-1 w-20 bg-gradient-to-r from-primary to-accent rounded-full mx-auto animate-pulse" />
            <p className="text-muted-foreground max-w-2xl mx-auto pt-4">
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {contactInfo.map((info, index) => (
              <Card
                key={info.label}
                className={`p-6 hover:shadow-xl hover:scale-105 transition-all duration-300 group ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                {info.href ? (
                  <a
                    href={info.href}
                    target={info.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="flex items-start gap-4"
                  >
                    <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <info.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">{info.label}</p>
                      <p className="font-medium group-hover:text-primary transition-colors">{info.value}</p>
                    </div>
                  </a>
                ) : (
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <info.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">{info.label}</p>
                      <p className="font-medium">{info.value}</p>
                    </div>
                  </div>
                )}
              </Card>
            ))}
          </div>

          <div className="text-center pt-8">
            <p className="text-sm text-muted-foreground">© 2025 Sajal Roy. Built with Next.js and Tailwind CSS.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
