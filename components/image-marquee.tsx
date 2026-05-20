"use client"

import { motion } from "framer-motion"
import Image from "next/image"

const marqueeImages = [
  { src: "/images/snorkeling.jpg", alt: "Snorkeling in Zanzibar" },
  { src: "/images/kome.jpg", alt: "fruit" },
      { src: "/images/food.jpg", alt: "food" },

  { src: "/images/haji.jpg", alt: "friendness" },
  { src: "/images/sailingtour.jpeg", alt: "Sailing in Zanzibar" },
  { src: "/images/kijeta.jpg", alt: "smile" },
  { src: "/images/starfish.jpg", alt: "Starfish Tour" },
  { src: "/images/sunset.jpg", alt: "Sunset Cruise" },
  { src: "/images/spice.jpeg", alt: "Spice Farm Tour" },
  { src: "/images/prison.jpg", alt: "Prison Island Tour" },
  { src: "/images/safariblue.jpg", alt: "Safari Blue Full Day" },
  { src: "/images/town.jpg", alt: "Stone Town History Tour" },
]

export function ImageMarquee() {
  return (
    <section className="py-16 bg-muted/30 overflow-hidden">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="relative"
      >
        {/* Left Gradient */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />

        {/* Right Gradient */}
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

        {/* Marquee */}
        <div className="flex w-max gap-6 animate-marquee">
          {[...marqueeImages, ...marqueeImages].map((image, index) => (
            <div
              key={index}
              className="relative flex-shrink-0 w-60 h-44 rounded-2xl overflow-hidden shadow-lg"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          ))}
        </div>
      </motion.div>

      <style jsx global>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }

          100% {
            transform: translateX(calc(-50% - 0.75rem));
          }
        }

        .animate-marquee {
          animation: marquee 60s linear infinite;
        }

        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  )
}