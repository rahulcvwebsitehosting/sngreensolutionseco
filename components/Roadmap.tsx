import React from 'react';
import { motion } from 'framer-motion';
import { FlaskConical, Building2, HardHat, Factory, Home, Leaf } from 'lucide-react';

const Roadmap: React.FC = () => {
  return (
    <section id="roadmap" className="py-20 bg-gradient-to-b from-white to-sn-white scroll-mt-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-sn-dark mb-4">
            Our Journey
          </h2>
          <p className="text-sn-slate">From Prototype to Industrial Revolution</p>
        </div>

        {/* Phase 1: Current */}
        <div className="mb-20">
          <div className="flex items-center gap-4 mb-8">
            <span className="bg-sn-forest text-white px-4 py-1 rounded-full text-sm font-bold">Current Phase</span>
            <h3 className="font-heading text-2xl font-bold text-sn-slate">The Prototype Stage</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                icon: <FlaskConical size={32} />, 
                title: "Laboratory Excellence", 
                desc: "Developed a dual-chamber, twin-screw extrusion prototype ensuring a perfect 2:3:1 material ratio." 
              },
              { 
                icon: <Building2 size={32} />, 
                title: "Government Backed", 
                desc: "Operating under government funding to finalize BIS (Bureau of Indian Standards) certifications." 
              },
              { 
                icon: <HardHat size={32} />, 
                title: "Pilot Testing", 
                desc: "Partnering with local bodies for non-load-bearing installations like pavements and compound walls." 
              },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="bg-white p-6 rounded-xl shadow-md border border-gray-100 flex flex-col items-center text-center"
              >
                <div className="p-4 bg-blue-50 text-blue-600 rounded-full mb-4">
                  {item.icon}
                </div>
                <h4 className="font-heading font-bold text-lg mb-2">{item.title}</h4>
                <p className="text-sm text-sn-slate">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Phase 2: Future */}
        <div>
          <div className="flex items-center gap-4 mb-8">
            <span className="bg-sn-success text-white px-4 py-1 rounded-full text-sm font-bold">Future Vision</span>
            <h3 className="font-heading text-2xl font-bold text-sn-slate">The Road Ahead</h3>
          </div>

          <div className="relative">
             {/* Connector Line (Desktop) */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-gray-200 -z-10 transform -translate-y-1/2"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { 
                  icon: <Factory size={32} />, 
                  title: "Industrial Scaling", 
                  time: "2025-2026", 
                  desc: "Fully automated manufacturing plant capable of processing tons of plastic daily." 
                },
                { 
                  icon: <Home size={32} />, 
                  title: "Eco-Housing", 
                  time: "2026-2027", 
                  desc: "Lego-style interlocking bricks for low-cost, rapid-assembly disaster relief housing." 
                },
                { 
                  icon: <Leaf size={32} />, 
                  title: "Carbon Credits", 
                  time: "2027+", 
                  desc: "Transparent supply chain where every brick sold contributes to global plastic-offset credits." 
                },
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.2 }}
                  className="bg-sn-slate text-white p-6 rounded-xl shadow-lg relative overflow-hidden group"
                >
                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    {item.icon}
                  </div>
                  <div className="text-sn-success font-mono font-bold text-sm mb-2">{item.time}</div>
                  <h4 className="font-heading font-bold text-xl mb-3">{item.title}</h4>
                  <p className="text-sm text-gray-300">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Roadmap;