import React from 'react';
import { motion } from 'framer-motion';
import { Trash, Scissors, Flame, RotateCw, Box } from 'lucide-react';
import { ProcessStepProps } from '../types';

const ProcessStep: React.FC<ProcessStepProps> = ({ step, title, description, icon }) => (
  <div className="relative flex flex-col items-center text-center p-4">
    <motion.div 
      initial={{ scale: 0, rotate: -180 }}
      whileInView={{ scale: 1, rotate: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="w-20 h-20 bg-sn-white rounded-full border-4 border-sn-forest flex items-center justify-center text-sn-forest mb-4 relative z-10"
    >
      {icon}
      <div className="absolute -top-2 -right-2 w-8 h-8 bg-sn-success text-white rounded-full flex items-center justify-center font-bold text-sm border-2 border-white">
        {step}
      </div>
    </motion.div>
    <h3 className="font-heading font-bold text-lg text-sn-dark mb-2">{title}</h3>
    <p className="text-sm text-sn-slate max-w-xs">{description}</p>
  </div>
);

const Process: React.FC = () => {
  const steps = [
    { icon: <Trash size={32} />, title: "Collection", desc: "Sorting & cleaning PET/HDPE waste" },
    { icon: <Scissors size={32} />, title: "Shredding", desc: "Industrial reduction to uniform size" },
    { icon: <Flame size={32} />, title: "Melting", desc: "Dual-chamber heating at 260°C" },
    { icon: <RotateCw size={32} />, title: "Mixing", desc: "Twin-screw extrusion with Sand & Ash" },
    { icon: <Box size={32} />, title: "Molding", desc: "Curing into interlocking EcoBricks" },
  ];

  return (
    <section id="process" className="py-20 bg-white scroll-mt-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-sn-dark mb-4">
            From Waste to Wonder
          </h2>
          <p className="text-sn-slate">Our Manufacturing Process</p>
        </div>

        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-10 left-0 w-full h-1 bg-gray-200 z-0"></div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {steps.map((item, idx) => (
              <ProcessStep 
                key={idx}
                step={idx + 1}
                title={item.title}
                description={item.desc}
                icon={item.icon}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;