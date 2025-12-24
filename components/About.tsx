import React from 'react';
import { motion } from 'framer-motion';
import { Recycle, Factory, Globe, BrickWall } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="mission" className="py-20 bg-sn-light-green/30 scroll-mt-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading text-3xl md:text-4xl font-bold text-sn-dark inline-block relative after:content-[''] after:block after:w-20 after:h-1 after:bg-sn-success after:mx-auto after:mt-4"
          >
            The Circular Economy in Action
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <p className="text-lg text-sn-slate leading-relaxed">
              We are a Green-Tech startup dedicated to solving the twin crises of plastic pollution 
              and industrial waste. By diverting non-biodegradable plastics from landfills and 
              repurposing fly ash from power plants, we manufacture <strong>"EcoBricks"</strong> that outperform 
              traditional clay and cement alternatives.
            </p>
            <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-sn-forest">
              <h3 className="font-heading font-bold text-xl text-sn-dark mb-2">Our Goal</h3>
              <p className="text-sn-slate">
                To reduce the construction industry's carbon footprint while providing a 
                cost-effective solution for durable, waterproof housing.
              </p>
            </div>
          </motion.div>

          {/* Diagram */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative bg-white p-8 rounded-2xl shadow-xl max-w-md mx-auto"
          >
            <div className="grid grid-cols-2 gap-8 relative z-10">
              <div className="flex flex-col items-center text-center p-4">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mb-3">
                  <Recycle size={32} />
                </div>
                <span className="font-bold text-sm text-sn-dark">Plastic Waste</span>
              </div>
              <div className="flex flex-col items-center text-center p-4">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 mb-3">
                  <Factory size={32} />
                </div>
                <span className="font-bold text-sm text-sn-dark">Manufacturing</span>
              </div>
              <div className="flex flex-col items-center text-center p-4">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-3">
                  <Globe size={32} />
                </div>
                <span className="font-bold text-sm text-sn-dark">Eco Impact</span>
              </div>
              <div className="flex flex-col items-center text-center p-4">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 mb-3">
                  <BrickWall size={32} />
                </div>
                <span className="font-bold text-sm text-sn-dark">Construction</span>
              </div>
            </div>
            
            {/* Arrows Overlay (Simplified) */}
            <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-10">
               <Recycle size={200} className="animate-spin-slow text-sn-forest" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;