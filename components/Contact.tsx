import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    interest: 'Investor',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for your interest! This is a demo form.");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="py-20 bg-sn-dark text-white scroll-mt-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
            Join the Green Revolution
          </h2>
          <div className="h-1 w-20 bg-sn-success mx-auto"></div>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 max-w-6xl mx-auto">
          {/* Info Column */}
          <div className="lg:w-1/2 space-y-8">
            <div className="space-y-6">
              <h3 className="font-heading text-2xl font-bold text-sn-light-green">Partnership Opportunities</h3>
              
              <div className="bg-white/5 p-6 rounded-lg border-l-4 border-sn-success">
                <h4 className="font-bold mb-2">For Investors</h4>
                <ul className="text-gray-300 space-y-1 text-sm">
                  <li>• Equity Partnership</li>
                  <li>• Seed Funding Opportunities</li>
                  <li>• Transparent Financial Projections</li>
                </ul>
              </div>

              <div className="bg-white/5 p-6 rounded-lg border-l-4 border-blue-500">
                <h4 className="font-bold mb-2">For Builders & Government</h4>
                <ul className="text-gray-300 space-y-1 text-sm">
                  <li>• Bulk Order Discounts</li>
                  <li>• Sustainable Housing Projects</li>
                  <li>• Carbon Credit Programs</li>
                </ul>
              </div>
            </div>

            <div className="space-y-4 pt-6 border-t border-white/10">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-sn-forest rounded-full flex items-center justify-center">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-sm text-gray-400">Email Us</p>
                  <p className="font-medium">contact@sngreensolutions.com</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-sn-forest rounded-full flex items-center justify-center">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-sm text-gray-400">Call Us</p>
                  <p className="font-medium">+91 98765 43210</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-sn-forest rounded-full flex items-center justify-center">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-sm text-gray-400">Visit Us</p>
                  <p className="font-medium">ESEC Innovation and Incubation Center</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Column */}
          <div className="lg:w-1/2">
            <form onSubmit={handleSubmit} className="bg-white text-sn-dark p-8 rounded-2xl shadow-2xl">
              <h3 className="font-heading text-2xl font-bold mb-6">Get in Touch</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-sn-slate mb-1">Your Name*</label>
                  <input 
                    type="text"
                    name="name"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-sn-forest focus:ring-2 focus:ring-sn-forest/20 outline-none transition-all"
                    placeholder="John Doe"
                    value={formState.name}
                    onChange={handleChange}
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-sn-slate mb-1">Email Address*</label>
                    <input 
                      type="email"
                      name="email"
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-sn-forest focus:ring-2 focus:ring-sn-forest/20 outline-none transition-all"
                      placeholder="john@company.com"
                      value={formState.email}
                      onChange={handleChange}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-sn-slate mb-1">Phone Number*</label>
                    <input 
                      type="tel"
                      name="phone"
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-sn-forest focus:ring-2 focus:ring-sn-forest/20 outline-none transition-all"
                      placeholder="+91..."
                      value={formState.phone}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-sn-slate mb-1">I am a...</label>
                  <select 
                    name="interest"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-sn-forest focus:ring-2 focus:ring-sn-forest/20 outline-none transition-all bg-white"
                    value={formState.interest}
                    onChange={handleChange}
                  >
                    <option value="Investor">Investor</option>
                    <option value="Builder">Builder / Contractor</option>
                    <option value="Government">Government Representative</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-sn-slate mb-1">Message</label>
                  <textarea 
                    name="message"
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-sn-forest focus:ring-2 focus:ring-sn-forest/20 outline-none transition-all"
                    placeholder="How can we work together?"
                    value={formState.message}
                    onChange={handleChange}
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  className="w-full bg-sn-forest hover:bg-sn-success text-white font-bold py-4 rounded-lg shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
                >
                  Send Message
                  <Send size={18} />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
