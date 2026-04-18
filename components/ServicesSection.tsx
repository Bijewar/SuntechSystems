'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  Building2,
  Trees,
  Zap,
  Home,
  UtensilsCrossed,
  ParkingCircle,
} from 'lucide-react';

const services = [
  {
    icon: Trees,
    title: 'Gazebos',
    description: 'Elegant outdoor structures perfect for gatherings and events. Custom designs tailored to your space.',
  },
  {
    icon: Zap,
    title: 'Tensile Tents',
    description: 'Lightweight, durable tent structures designed for temporary and permanent installations.',
  },
  {
    icon: Building2,
    title: 'Awnings & Sheds',
    description: 'Weather-resistant awnings and storage solutions for residential and commercial properties.',
  },
  {
    icon: ParkingCircle,
    title: 'Car Parking Structures',
    description: 'Modern parking solutions with tensile membranes for efficient space utilization.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Resort & Restaurant',
    description: 'Specialized structures designed for hospitality spaces with premium aesthetics.',
  },
  {
    icon: Home,
    title: 'Tensile Structures',
    description: 'Innovative architectural solutions for any requirement with optimal strength and design.',
  },
];

export default function ServicesSection() {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section
      id="services"
      ref={ref}
      className="relative py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background via-secondary/5 to-background"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Our <span className="gradient-text">Premium Services</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive solutions for all your structural needs, from concept to completion
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{
                  y: -8,
                  transition: { duration: 0.3 },
                }}
                className="group"
              >
                <div className="glass-card h-full p-8 transition-all duration-300 hover:border-primary/50">
                  {/* Icon */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="w-16 h-16 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-6 group-hover:from-primary/30 group-hover:to-accent/30 transition-all duration-300"
                  >
                    <Icon className="w-8 h-8 text-primary" />
                  </motion.div>

                  {/* Content */}
                  <h3 className="text-xl font-bold mb-3 text-foreground">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    {service.description}
                  </p>

                  {/* Hover indicator */}
                  <motion.div
                    className="flex items-center gap-2 text-primary font-semibold"
                    initial={{ x: 0, opacity: 0.6 }}
                    whileHover={{ x: 5, opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <span>Learn more</span>
                    <motion.span
                      animate={{ x: [0, 4, 0] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    >
                      →
                    </motion.span>
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.6 }}
        >
          <p className="text-muted-foreground mb-6">
            Need a custom solution? Let&apos;s discuss your project
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 rounded-lg bg-gradient-to-r from-primary to-accent text-primary-foreground font-semibold hover:shadow-lg hover:shadow-primary/40 transition-all duration-300"
          >
            Get Free Consultation
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
