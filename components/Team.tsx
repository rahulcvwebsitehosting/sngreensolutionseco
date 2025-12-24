import React from 'react';
import { motion } from 'framer-motion';
import { Linkedin } from 'lucide-react';
import { TeamMemberProps } from '../types';

const TeamMember: React.FC<TeamMemberProps> = ({ name, role, focus, bio, imageUrl, linkedinUrl }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 group"
  >
    {/* Changed from fixed h-64 to aspect ratio 3:4 (portrait) to fit headshots better */}
    <div className="w-full relative overflow-hidden bg-gray-100" style={{ aspectRatio: '3/4' }}>
      <div className="absolute inset-0 bg-sn-forest/10 group-hover:bg-sn-forest/0 transition-colors z-10"></div>
      <img 
        src={imageUrl} 
        alt={name} 
        className="w-full h-full object-cover object-top"
        loading="lazy"
      />
    </div>
    <div className="p-6">
      <h3 className="font-heading font-bold text-xl text-sn-dark">{name}</h3>
      <p className="text-sn-forest font-medium text-sm mb-4">{role}</p>
      
      <div className="mb-4">
        <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Focus</span>
        <p className="text-sm text-sn-slate font-medium">{focus}</p>
      </div>
      
      <p className="text-sm text-gray-600 mb-6">{bio}</p>
      
      <a 
        href={linkedinUrl || "#"} 
        target="_blank" 
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 text-sn-slate hover:text-[#0077b5] transition-colors text-sm font-semibold"
      >
        <Linkedin size={18} />
        Connect on LinkedIn
      </a>
    </div>
  </motion.div>
);

const Team: React.FC = () => {
  const team = [
    {
      name: "Mr. Ram Sanjai R",
      role: "Founder & CEO",
      focus: "Strategy, Vision, Gov Relations",
      bio: "Leading the company toward a zero-waste future through strategic partnerships and policy advocacy.",
      imageUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1000&auto=format&fit=crop",
      linkedinUrl: "#"
    },
    {
      name: "Mr. Naveen M",
      role: "Co-founder & CMO",
      focus: "Brand, Market Entry, Sales",
      bio: "Driving market adoption of green materials by bridging eco-consciousness and construction realities.",
      imageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=1000&auto=format&fit=crop",
      linkedinUrl: "#"
    },
    {
      name: "Mr. Rahul S",
      role: "Co-founder & CTO",
      focus: "Engineering, R&D, Machine Design",
      bio: "The technical architect behind our dual-chamber extrusion tech and material science innovations.",
      imageUrl: "https://i.ibb.co/Jwf3JRgV/Headshot-rahul.png",
      linkedinUrl: "https://www.linkedin.com/in/rahulshyamcivil/"
    }
  ];

  return (
    <section id="team" className="py-20 bg-sn-white scroll-mt-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-sn-dark mb-4">
            The Minds Behind the Mission
          </h2>
          <div className="h-1 w-20 bg-sn-forest mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <TeamMember key={index} {...member} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;