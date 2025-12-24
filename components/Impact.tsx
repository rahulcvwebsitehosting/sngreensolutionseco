import React from 'react';
import { motion } from 'framer-motion';
import { Trash2, Sprout, Factory } from 'lucide-react';
import { StatCardProps } from '../types';

const StatCard: React.FC<StatCardProps & { index: number }> = ({ icon, value, suffix, label, description, index }) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.5 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.2, type: "spring" }}
    className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-2xl text-center text-white"
  >
    <div className="flex justify-center mb-4 text-sn-light-green">
      {icon}
    </div>
    <div className="font-heading font-bold text-4xl md:text-5xl mb-2">
      {value}<span className="text-2xl text-sn-light-green">{suffix}</span>
    </div>
    <div className="font-bold text-lg mb-4 text-gray-200 uppercase tracking-wide">{label}</div>
    <p className="text-sm text-gray-300">{description}</p>
  </motion.div>
);

const Impact: React.FC = () => {
  return (
    <section className="py-24 bg-sn-slate relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-sn-forest/20 skew-x-12 transform translate-x-20"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mb-4">
            Why It Matters
          </h2>
          <p className="text-gray-300 text-lg">The Impact We're Making</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <StatCard 
            index={0}
            icon={<Trash2 size={40} />}
            value="300"
            suffix="M+"
            label="Plastic Waste"
            description="Over 300 million tons of plastic produced annually. We give it a 500-year purpose."
          />
          <StatCard 
            index={1}
            icon={<Sprout size={40} />}
            value="0"
            suffix=""
            label="Soil Used"
            description="Traditional kilns strip fertile topsoil. Our process uses 0% soil, preserving farmland."
          />
          <StatCard 
            index={2}
            icon={<Factory size={40} />}
            value="100"
            suffix="%"
            label="Waste Utilized"
            description="We lock fly ash safely inside a polymer matrix, turning pollution into infrastructure."
          />
        </div>
      </div>
    </section>
  );
};

export default Impact;