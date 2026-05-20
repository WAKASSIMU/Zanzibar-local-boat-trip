"use client"

import { motion } from "framer-motion"
import { Car, Plane, Building, MapPin } from "lucide-react"

const services = [
  { icon: Plane, title: "Airport Pickup & Drop-off", description: "Comfortable transfers from Zanzibar Airport" },
  { icon: Building, title: "Hotel Transfers", description: "Door-to-door service to any hotel on the island" },
  { icon: Car, title: "Private Transportation", description: "Exclusive vehicles for your convenience" },
  { icon: MapPin, title: "Tour Transportation", description: "Reliable transport for all our tours" },
]

export function TransferSection() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium uppercase tracking-wider text-sm">
            Additional Services
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mt-3 mb-4">
            Transfer Services
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            We provide reliable transportation services to make your Zanzibar experience seamless.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-card p-8 rounded-2xl border border-border text-center group hover:shadow-xl transition-all duration-300"
            >
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
                className="inline-flex p-4 bg-primary/10 rounded-2xl mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
              >
                <service.icon className="h-8 w-8 text-primary group-hover:text-primary-foreground transition-colors" />
              </motion.div>
              <h4 className="font-semibold text-lg text-card-foreground mb-2">{service.title}</h4>
              <p className="text-sm text-muted-foreground">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
