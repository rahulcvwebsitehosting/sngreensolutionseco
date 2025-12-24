import React from 'react';
import { Leaf, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    
    if (id === 'home') {
       window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="bg-sn-slate text-white border-t border-white/10">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="bg-sn-forest p-2 rounded-full text-white">
                <Leaf size={20} />
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-bold text-lg leading-tight">SN Green</span>
                <span className="font-heading font-semibold text-xs tracking-wider text-gray-400">SOLUTIONS</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Rebuilding the World, One Plastic Brick at a Time. Transforming waste into sustainable infrastructure.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-6 text-sn-light-green">Quick Links</h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li><a href="#home" onClick={(e) => handleScroll(e, 'home')} className="hover:text-white transition-colors cursor-pointer">Home</a></li>
              <li><a href="#mission" onClick={(e) => handleScroll(e, 'mission')} className="hover:text-white transition-colors cursor-pointer">About Us</a></li>
              <li><a href="#product" onClick={(e) => handleScroll(e, 'product')} className="hover:text-white transition-colors cursor-pointer">The EcoBrick</a></li>
              <li><a href="#team" onClick={(e) => handleScroll(e, 'team')} className="hover:text-white transition-colors cursor-pointer">Leadership</a></li>
              <li><a href="#contact" onClick={(e) => handleScroll(e, 'contact')} className="hover:text-white transition-colors cursor-pointer">Contact</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-6 text-sn-light-green">Resources</h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li><a href="#" onClick={(e) => e.preventDefault()} className="hover:text-white transition-colors cursor-pointer">Technical Specifications</a></li>
              <li><a href="#" onClick={(e) => e.preventDefault()} className="hover:text-white transition-colors cursor-pointer">Sustainability Report</a></li>
              <li><a href="#" onClick={(e) => e.preventDefault()} className="hover:text-white transition-colors cursor-pointer">Investor Deck</a></li>
              <li><a href="#" onClick={(e) => e.preventDefault()} className="hover:text-white transition-colors cursor-pointer">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-6 text-sn-light-green">Connect</h4>
            <div className="flex gap-4 mb-6">
              <a 
                href="https://www.linkedin.com/in/rahulshyamcivil/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-sn-forest transition-colors cursor-pointer"
              >
                <Linkedin size={20} />
              </a>
            </div>
            <p className="text-sm text-gray-400">
              Subscribe to our newsletter for updates.
            </p>
          </div>
        </div>
      </div>
      
      <div className="bg-black/20 py-6">
        <div className="container mx-auto px-4 text-center text-xs text-gray-500">
          <p>© 2024 SN Green Solutions. All Rights Reserved. | Designed for a Sustainable Future.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;