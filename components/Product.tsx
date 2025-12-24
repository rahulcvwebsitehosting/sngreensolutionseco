import React from 'react';
import { motion } from 'framer-motion';
import { Droplets, Dumbbell, BoxSelect, ShieldCheck } from 'lucide-react';
import { FeatureCardProps } from '../types';

const FeatureCard: React.FC<FeatureCardProps & { index: number }> = ({ icon, title, description, index }) => (
  <motion.div 
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1 }}
    whileHover={{ y: -10, transition: { duration: 0.2 } }}
    className="bg-white p-6 rounded-xl shadow-lg border-b-4 border-transparent hover:border-sn-success transition-all group"
  >
    <div className="w-12 h-12 bg-sn-white rounded-lg flex items-center justify-center text-sn-forest mb-4 group-hover:bg-sn-forest group-hover:text-white transition-colors">
      {icon}
    </div>
    <h3 className="font-heading font-bold text-xl text-sn-dark mb-3">{title}</h3>
    <p className="text-sn-slate text-sm leading-relaxed">{description}</p>
  </motion.div>
);

const Product: React.FC = () => {
  const features = [
    {
      icon: <Droplets size={24} />,
      title: "100% Waterproof",
      description: "Near-zero water absorption prevents wall dampness and fungal growth, ensuring healthier living spaces."
    },
    {
      icon: <Dumbbell size={24} />,
      title: "Superior Strength",
      description: "Tested to withstand 8.5 MPa compressive loads, significantly higher than standard Grade-A clay bricks."
    },
    {
      icon: <BoxSelect size={24} />,
      title: "Lightweight & Interlocking",
      description: "Designed for faster construction, reduced structural load, and minimal mortar usage."
    },
    {
      icon: <ShieldCheck size={24} />,
      title: "Fire Resistant",
      description: "Processed with stabilized additives to meet safety standards (Class B) without compromising durability."
    }
  ];

  return (
    <section id="product" className="py-20 bg-sn-white scroll-mt-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading text-3xl md:text-4xl font-bold text-sn-dark mb-4"
          >
            Introducing the EcoBrick
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-lg text-sn-slate max-w-2xl mx-auto"
          >
            A high-density polymer-sand composite that sequesters plastic permanently within our cities' infrastructure.
          </motion.p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 items-center">
          {/* Product Image */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://media.cnn.com/api/v1/images/stellar/prod/190918150858-plastiqube-brick.jpg?q=w_2534,h_1326,x_0,y_0,c_fill" 
                alt="EcoBrick Interlocking Prototype Representation" 
                className="w-full h-96 object-cover transform hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
                <span className="text-white font-mono text-sm tracking-widest uppercase">Prototype Representation</span>
              </div>
            </div>
          </motion.div>

          {/* Features Grid */}
          <div className="lg:w-1/2 grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <FeatureCard key={index} index={index} {...feature} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Product;