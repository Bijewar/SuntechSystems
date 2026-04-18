'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const projects = [
  {
    id: 1,
    category: 'Gazebo',
    title: 'Luxury Garden Pavilion',
    description: 'Premium tensile gazebo for an exclusive resort in Goa',
    image: '/images/gazebo.jpg',
  },
  {
    id: 2,
    category: 'Car Parking',
    title: 'Commercial Parking Structure',
    description: 'Large-scale tensile membrane parking solution for corporate campus',
    image: '/images/carp.jpg',
  },
  {
    id: 3,
    category: 'Restaurant',
    title: 'Outdoor Dining Canopy',
    description: 'Premium restaurant tensile structure with elegant design',
    image: '/images/hotel.jpg',
  },
  {
    id: 4,
    category: 'Tent',
    title: 'Event Tent Installation',
    description: 'Large-scale tensile tent for corporate events and exhibitions',
    image: '/images/event.jpg',
  },
  {
    id: 5,
    category: 'Awning',
    title: 'Residential Awning',
    description: 'Custom awning solution for modern residential complex',
    image: '/images/own.jpg',
  },
  {
    id: 6,
    category: 'Structure',
    title: 'Airport Terminal Canopy',
    description: 'Large-span tensile structure for airport entrance',
    image: '/images/canopy.jpg',
  },
];

const categories = ['All', 'Gazebo', 'Tent', 'Car Parking', 'Restaurant', 'Awning', 'Structure'];

export default function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="projects"
      ref={ref}
      className="py-24 px-4 bg-gradient-to-b from-background to-primary/5"
    >
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
        >
          <h2 className="text-4xl font-bold mb-4">
            Featured <span className="text-primary">Projects</span>
          </h2>
          <p className="text-muted-foreground">
            Explore our tensile structure work
          </p>
        </motion.div>

        {/* Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2 rounded-full transition ${
                selectedCategory === cat
                  ? 'bg-primary text-white'
                  : 'border'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                whileHover={{ y: -10 }}
                className="group"
              >
                <div className="relative h-80 rounded-xl overflow-hidden">

                  {/* IMAGE */}
                  <motion.div
                    className="absolute inset-0 bg-cover bg-center z-0"
                    style={{
                      backgroundImage: `url(${project.image})`,
                    }}
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                  />

                  {/* OVERLAY */}
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition z-10" />

                  {/* CONTENT */}
                  <div className="absolute inset-0 flex flex-col justify-end p-6 text-white z-20">
                    <span className="text-xs bg-white/20 px-3 py-1 rounded-full w-fit mb-2">
                      {project.category}
                    </span>

                    <h3 className="text-xl font-bold">
                      {project.title}
                    </h3>

                    <p className="text-sm text-white/80 mt-2">
                      {project.description}
                    </p>

                    {/* BUTTON */}
                    <button className="mt-4 opacity-0 group-hover:opacity-100 transition bg-white/20 px-4 py-2 rounded-lg backdrop-blur">
                      View Details
                    </button>
                  </div>

                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}