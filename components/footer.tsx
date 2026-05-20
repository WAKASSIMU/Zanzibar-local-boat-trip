"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Anchor, Facebook, Instagram, Twitter, Youtube, ArrowUp } from "lucide-react"

const footerLinks = {
  tours: [
    { name: "Snorkeling Tour", href: "#tours" },
    { name: "Sailing Tour", href: "#tours" },
    { name: "Starfish Tour", href: "#tours" },
    { name: "Safari Blue Full Day", href: "#tours" },
    { name: "Spice Farm Tour", href: "#tours" },
  ],
  company: [
    { name: "About Us", href: "#about" },
    { name: "Our Team", href: "#about" },
    { name: "Contact", href: "#contact" },
    { name: "Transfers", href: "#" },
  ],
  destinations: [
    { name: "Jambiani Beach", href: "#" },
    { name: "Prison Island", href: "#tours" },
    { name: "Stone Town", href: "#tours" },
    { name: "Spice Plantations", href: "#tours" },
  ],
}

const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Youtube, href: "#", label: "YouTube" },
]

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer className="bg-foreground text-background">
      {/* Main Footer */}
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="#home" className="flex items-center gap-2 mb-6">
              {/* <Anchor className="h-8 w-8 text-primary" /> */}
              <Link href="#home" className="flex items-center">
              <motion.img
                whileHover={{ scale: 1.05 }}
                src="/logo.png"
                alt="Zanzibar Local Boat Trips"
                className="h-30 w-auto object-contain"
              />
            </Link>
              <span className="font-serif text-xl font-bold text-background">
                Zanzibar Local Boat Trips
              </span>
            </Link>
            <p className="text-background/70 mb-6 text-sm leading-relaxed">
              Your trusted local guide for unforgettable ocean adventures in Zanzibar, Tanzania.
            </p>
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="p-2 bg-background/10 rounded-full hover:bg-primary hover:text-primary-foreground transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Tours */}
          <div>
            <h4 className="font-semibold text-background mb-4">Our Tours</h4>
            <ul className="space-y-3">
              {footerLinks.tours.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-background/70 hover:text-primary transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-background mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-background/70 hover:text-primary transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Destinations */}
          <div>
            <h4 className="font-semibold text-background mb-4">Destinations</h4>
            <ul className="space-y-3">
              {footerLinks.destinations.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-background/70 hover:text-primary transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-background/10">
        <div className="container mx-auto px-6 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-background/60 text-sm text-center sm:text-left">
              © {new Date().getFullYear()} Zanzibar Local Boat Trips. All rights reserved.
            </p>
            <p className="text-background/30 text-sm text-right sm:text-right">
              wa_kassimu developer - issakassim9999@gmail.com.
            </p>
            <motion.button
              onClick={scrollToTop}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-3 bg-primary text-primary-foreground rounded-full"
              aria-label="Scroll to top"
            >
              <ArrowUp className="h-5 w-5" />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  )
}
