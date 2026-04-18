'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Rajesh Kumar',
    company: 'Premium Resorts Group',
    role: 'Owner',
    message:
      'Suntech System transformed our resort with their stunning tensile structures. The quality and attention to detail exceeded our expectations.',
    rating: 5,
    image: '🏢',
  },
  {
    name: 'Priya Sharma',
    company: 'Corporate Events India',
    role: 'Event Manager',
    message:
      'The tensile tents they designed for our corporate events are simply outstanding. Professional, reliable, and incredibly beautiful.',
    rating: 5,
    image: '👩‍💼',
  },
  {
    name: 'Amit Patel',
    company: 'Smart Parking Solutions',
    role: 'Project Director',
    message:
      'The car parking structures are not only functional but also aesthetically pleasing. Best investment for our commercial property.',
    rating: 5,
    image: '👨‍💼',
  },
  {
    name: 'Neha Gupta',
    company: 'Restaurant Chain',
    role: 'Founder',
    message:
      'The awning installation at our restaurant created the perfect outdoor dining atmosphere. Customers love it!',
    rating: 5,
    image: '👩‍🍳',
  },
];

export default function TestimonialsSection() {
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
            Client <span className="gradient-text">Testimonials</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Hear from our satisfied clients about their experience with Suntech System
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {testimonials.map((testimonial, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="group"
            >
              <div className="glass-card h-full p-6 rounded-xl flex flex-col transition-all duration-300 hover:border-primary/50">
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                      transition={{ delay: idx * 0.1 + i * 0.05 }}
                    >
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    </motion.span>
                  ))}
                </div>

                {/* Message */}
                <p className="text-muted-foreground mb-6 flex-grow text-sm leading-relaxed">
                  &quot;{testimonial.message}&quot;
                </p>

                {/* Author */}
                <div className="border-t border-primary/20 pt-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/30 to-accent/30 flex items-center justify-center text-lg">
                      {testimonial.image}
                    </div>
                    <div>
                      <p className="font-semibold text-foreground text-sm">
                        {testimonial.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {testimonial.role} at {testimonial.company}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Section */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.6 }}
        >
          <p className="text-lg text-muted-foreground mb-6">
            Join hundreds of satisfied clients who trust Suntech System
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 rounded-lg bg-gradient-to-r from-primary to-accent text-primary-foreground font-semibold hover:shadow-lg hover:shadow-primary/40 transition-all duration-300"
          >
            See More Success Stories
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
