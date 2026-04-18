'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import AnimatedCounter from './AnimatedCounter';

export default function StatsSection() {
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  const stats = [
    {
      value: 500,
      label: 'Projects Completed',
      suffix: '+',
      icon: '🏗️',
    },
    {
      value: 50,
      label: 'Team Members',
      suffix: '+',
      icon: '👥',
    },
    {
      value: 25,
      label: 'Awards Won',
      suffix: '+',
      icon: '🏆',
    },
    {
      value: 98,
      label: 'Client Satisfaction',
      suffix: '%',
      icon: '⭐',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
    },
  };

  return (
    <section
      ref={ref}
      className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 rounded-3xl mx-4 sm:mx-6 lg:mx-8 my-12"
    >
      <motion.div
        className="max-w-6xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
      >
        <motion.h2
          variants={itemVariants}
          className="text-3xl sm:text-4xl font-bold text-center mb-12"
        >
          By The <span className="gradient-text">Numbers</span>
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="text-center"
            >
<motion.div
                className="text-5xl sm:text-6xl font-bold mb-2"
                animate={inView ? { scale: [1, 1.05, 1] } : {}}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <span className="gradient-text">
                  <AnimatedCounter
                    to={stat.value}
                    duration={2.5}
                    suffix={stat.suffix}
                  />
                </span>
              </motion.div>
              <p className="text-muted-foreground font-medium text-sm sm:text-base">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
