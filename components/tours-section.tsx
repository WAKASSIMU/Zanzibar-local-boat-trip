"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Clock, Users, Star, ArrowRight } from "lucide-react"

const tours = [
  {
    id: 1,
    title: "Snorkeling Tour",
    description: "Explore Zanzibar's colorful coral reefs and swim alongside tropical fish in crystal-clear waters.",
    image: "/images/snorkeling.jpg",
    duration: "3-4 hours",
    groupSize: "2-8 people",
    rating: 4.9,
    // price: "$45",
  },
  {
    id: 2,
    title: "Sailing Tour",
    description: "Relax while sailing across the turquoise Indian Ocean on a traditional wooden dhow.",
    image: "/images/sailingtour.jpeg",
    duration: "2-3 hours",
    groupSize: "2-10 people",
    rating: 4.8,
    // price: "$35",
  },
  {
    id: 3,
    title: "Starfish Tour",
    description: "Visit shallow lagoons filled with beautiful starfish and discover marine wonders.",
    image: "/images/starfish.jpg",
    duration: "2-3 hours",
    groupSize: "2-6 people",
    rating: 5.0,
    // price: "$30",
  },
  {
    id: 4,
    title: "Local Fishing Experience",
    description: "Learn traditional fishing techniques from local fishermen and catch your own dinner.",
    image: "/images/fishing.jpg",
    duration: "4-5 hours",
    groupSize: "2-4 people",
    rating: 4.9,
    // price: "$55",
  },
  {
    id: 5,
    title: "Sunset Dhow Cruise",
    description: "Enjoy breathtaking Zanzibar sunsets from a traditional dhow with refreshments.",
    image: "/images/sunset.jpg",
    duration: "2 hours",
    groupSize: "2-12 people",
    rating: 5.0,
    // price: "$40",
  },
  {
    id: 6,
    title: "Spice Farm Tour",
    description: "Discover the aromatic world of Zanzibar spices. Visit local plantations and learn about cloves, vanilla, cinnamon, and more.",
    image: "/images/spice.jpeg",
    duration: "3-4 hours",
    groupSize: "2-10 people",
    rating: 4.9,
    // price: "$35",
  },
  {
    id: 7,
    title: "Prison Island Tour",
    description: "Visit the historic Changuu Island, home to giant Aldabra tortoises and beautiful beaches with rich history.",
    image: "/images/prison.jpg",
    duration: "3-4 hours",
    groupSize: "2-12 people",
    rating: 4.8,
    // price: "$50",
  },
  {
    id: 8,
    title: "Safari Blue Full Day",
    description: "The ultimate Zanzibar experience! Snorkel, swim, sail on dhows, visit sandbanks, and enjoy a seafood feast.",
    image: "/images/safariblue.jpg",
    duration: "Full day",
    groupSize: "2-20 people",
    rating: 5.0,
    // price: "$85",
  },
  {
    id: 9,
    title: "Stone Town History Tour",
    description: "Walk through UNESCO World Heritage streets, discover historic landmarks, carved doors, and vibrant local markets.",
    image: "/images/town.jpg",
    duration: "3-4 hours",
    groupSize: "2-8 people",
    rating: 4.9,
    // price: "$30",
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
}

export function ToursSection() {
  return (
    <section id="tours" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium uppercase tracking-wider text-sm">
            Our Experiences
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mt-3 mb-4">
            Local Dhow Experiences
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Discover the beauty of Zanzibar through our authentic boat trips led by experienced local guides.
          </p>
        </motion.div>

        {/* Tours Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {tours.map((tour) => (
            <motion.div
              key={tour.id}
              variants={cardVariants}
              whileHover={{ y: -10 }}
              className="group bg-card rounded-2xl overflow-hidden shadow-lg shadow-black/5 border border-border"
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={tour.image}
                  alt={tour.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold text-foreground">
                    {/* {tour.price} */}
                  </span>
                  <span className="flex items-center gap-1 bg-secondary/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium text-secondary-foreground">
                    <Star className="h-4 w-4 fill-current" />
                    {tour.rating}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="font-serif text-xl font-bold text-card-foreground mb-2">
                  {tour.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                  {tour.description}
                </p>

                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                  <span className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {tour.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    {tour.groupSize}
                  </span>
                </div>

                <motion.a
                  href="#contact"
                  whileHover={{ x: 5 }}
                  className="inline-flex items-center gap-2 text-primary font-medium group/link"
                >
                  Book This Tour
                  <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-1" />
                </motion.a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
