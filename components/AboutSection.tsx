'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { CheckCircle, Award, Users, Zap } from 'lucide-react';

export default function AboutSection() {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const stats = [
    { icon: Award, label: 'Awards Won', value: '25+' },
    { icon: Users, label: 'Team Members', value: '50+' },
    { icon: Zap, label: 'Projects', value: '500+' },
    { icon: CheckCircle, label: 'Client Satisfaction', value: '98%' },
  ];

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
      id="about"
      ref={ref}
      className="relative py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background via-secondary/5 to-background"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              About <span className="gradient-text">Suntech System</span>
            </h2>

            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              With over 15 years of experience in the structural design and engineering industry, Suntech System has established itself as a leader in innovative tensile architecture and outdoor structures.
            </p>

            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Our team of experienced architects and engineers work closely with clients to deliver premium solutions that combine aesthetic appeal with structural integrity. From concept to completion, we ensure excellence at every stage.
            </p>

            {/* Key Features */}
            <motion.div
              className="space-y-4"
              variants={containerVariants}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
            >
              {[
                'Custom design solutions tailored to your needs',
                'Latest CAD and engineering technology',
                'Certified engineers and architects',
                'Sustainable and eco-friendly materials',
                'Professional installation and maintenance',
                'Comprehensive warranty and support',
              ].map((feature, idx) => (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  className="flex items-start gap-3"
                >
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle className="w-4 h-4 text-primary-foreground" />
                  </div>
                  <p className="text-foreground font-medium">{feature}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Stats */}
          <motion.div
            className="grid grid-cols-2 gap-6"
            variants={containerVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  whileHover={{ y: -10 }}
                  className="glass-card p-8 rounded-xl text-center"
                >
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="w-16 h-16 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mx-auto mb-4"
                  >
                    <Icon className="w-8 h-8 text-primary" />
                  </motion.div>
                  <p className="text-3xl font-bold text-primary mb-2">
                    {stat.value}
                  </p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Process Section */}
        <motion.div
          className="mt-24"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h3 className="text-3xl font-bold text-center mb-12">
            Our <span className="gradient-text">Process</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: '01', title: 'Consultation', desc: 'Understand your vision and requirements' },
              { step: '02', title: 'Design', desc: 'Create custom designs and 3D visualizations' },
              { step: '03', title: 'Engineering', desc: 'Detailed engineering and material planning' },
              { step: '04', title: 'Execution', desc: 'Professional installation and handover' },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ delay: idx * 0.15 }}
              >
                <div className="glass-card p-6 rounded-lg h-full relative">
                  <p className="text-4xl font-bold text-primary/20 mb-2">
                    {item.step}
                  </p>
                  <h4 className="text-lg font-bold mb-2 text-foreground">
                    {item.title}
                  </h4>
                  <p className="text-muted-foreground text-sm">{item.desc}</p>

                  {/* Connecting line */}
                  {idx < 3 && (
                    <motion.div
                      className="hidden md:block absolute -right-3 top-1/2 w-6 h-0.5 bg-gradient-to-r from-primary to-accent"
                      initial={{ scaleX: 0 }}
                      animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
                      transition={{ delay: idx * 0.2 + 0.4 }}
                    />
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
