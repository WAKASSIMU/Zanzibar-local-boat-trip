"use client"

import { motion } from "framer-motion"
import { Check } from "lucide-react"

const reasons = [
  "Local experienced guides with deep knowledge of Zanzibar",
  "Safe and comfortable trips on well-maintained boats",
  "Authentic Zanzibar experience, not tourist traps",
  "Friendly and professional service in multiple languages",
  "Affordable and flexible packages for all budgets",
  "Small group sizes for personalized attention",
]

export function WhyChooseUsSection() {
  return (
    <section className="py-24 bg-primary text-primary-foreground">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Animated Text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-primary-foreground/70 font-medium uppercase tracking-wider text-sm">
              Why Choose Us
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold mt-3 mb-6">
              The Best Local Experience in Zanzibar
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-8 leading-relaxed">
              We combine years of experience with genuine hospitality to create memorable adventures 
              that go beyond typical tourist experiences.
            </p>

            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex px-8 py-4 bg-white text-primary rounded-full font-medium text-lg shadow-lg"
            >
              Start Your Adventure
            </motion.a>
          </motion.div>

          {/* Right - Checklist */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-4"
          >
            {reasons.map((reason, index) => (
              <motion.div
                key={reason}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start gap-4 bg-white/10 backdrop-blur-sm rounded-xl p-4"
              >
                <div className="flex-shrink-0 p-1 bg-secondary rounded-full">
                  <Check className="h-4 w-4 text-secondary-foreground" />
                </div>
                <span className="text-primary-foreground/90">{reason}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
