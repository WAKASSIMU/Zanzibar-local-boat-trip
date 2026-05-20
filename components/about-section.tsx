"use client"

import { motion } from "framer-motion"
import { Shield, Heart, Star, Globe, Users, Award } from "lucide-react"

const values = [
  { icon: Shield, title: "Authenticity", description: "Genuine local experiences that showcase real Zanzibar culture" },
  { icon: Heart, title: "Safety", description: "Your safety is our top priority on every adventure" },
  { icon: Star, title: "Hospitality", description: "Warm Tanzanian welcome and exceptional service" },
  { icon: Globe, title: "Sustainability", description: "Protecting our ocean and environment for future generations" },
  { icon: Users, title: "Excellence", description: "Committed to delivering the highest quality experiences" },
  { icon: Award, title: "Professional", description: "Experienced guides with deep local knowledge" },
]

const stats = [
  { number: "10+", label: "Years of Experience" },
  { number: "500+", label: "Happy Customers" },
  { number: "5", label: "Unique Tours" },
  { number: "100%", label: "Customer Satisfaction" },
]

export function AboutSection() {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-primary font-medium uppercase tracking-wider text-sm">
              About Us
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mt-3 mb-6">
              Your Trusted Local Guide in Zanzibar
            </h2>
            <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
              Zanzibar Local Boat Trips is a locally owned tourism company based in the beautiful village 
              of Jambiani, dedicated to sharing the beauty and culture of Zanzibar with visitors from around the world.
            </p>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              Our mission is to provide authentic, safe, and unforgettable ocean experiences while promoting 
              {`Zanzibar's`} local culture, marine beauty, and sustainable tourism for future generations.
            </p>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-6"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + index * 0.1, type: "spring" }}
                  className="text-center"
                >
                  <div className="text-3xl font-bold text-primary mb-1">{stat.number}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Content - Values Grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid sm:grid-cols-2 gap-4"
          >
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02, y: -5 }}
                className="bg-card p-6 rounded-2xl border border-border hover:border-primary/30 transition-colors group"
              >
                <div className="inline-flex p-3 bg-primary/10 rounded-xl mb-4 group-hover:bg-primary/20 transition-colors">
                  <value.icon className="h-6 w-6 text-primary" />
                </div>
                <h4 className="font-semibold text-card-foreground mb-2">{value.title}</h4>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Vision Statement */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 text-center bg-primary/5 rounded-3xl p-12"
        >
          <h3 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-4">
            Our Vision
          </h3>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto leading-relaxed">
            To become one of the leading and most trusted local tour companies in Zanzibar by delivering 
            exceptional customer experiences and showcasing the true beauty of the island to the world.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
