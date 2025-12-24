import React from 'react';
import { FileText, CheckCircle, XCircle } from 'lucide-react';

const Specs: React.FC = () => {
  const specs = [
    { param: "Compressive Strength", eco: "8.5 MPa", clay: "7.0 MPa", better: true },
    { param: "Water Absorption", eco: "<1%", clay: "15-20%", better: true },
    { param: "Weight", eco: "2.2 kg", clay: "3.0 kg", better: true },
    { param: "Thermal Conductivity", eco: "Low", clay: "High", better: true },
    { param: "Fire Resistance", eco: "Class B", clay: "Class A", better: false },
    { param: "Carbon Footprint", eco: "Negative", clay: "Positive", better: true },
  ];

  return (
    <section id="specs" className="py-20 bg-sn-white scroll-mt-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-sn-dark mb-4">
            Engineering Excellence
          </h2>
          <p className="text-sn-slate">The Numbers Behind the Brick</p>
        </div>

        <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-sn-slate text-white">
                  <th className="p-4 md:p-6 font-heading">Parameter</th>
                  <th className="p-4 md:p-6 font-heading bg-sn-forest">EcoBrick</th>
                  <th className="p-4 md:p-6 font-heading bg-gray-600">Clay Brick</th>
                </tr>
              </thead>
              <tbody className="text-sm md:text-base">
                {specs.map((row, idx) => (
                  <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="p-4 md:p-6 font-medium text-sn-dark">{row.param}</td>
                    <td className={`p-4 md:p-6 font-mono font-bold ${row.better ? 'text-sn-success' : 'text-sn-slate'}`}>
                      {row.eco}
                    </td>
                    <td className="p-4 md:p-6 font-mono text-gray-500">{row.clay}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="p-6 bg-gray-50 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex gap-4">
              <span className="flex items-center gap-2 text-sm text-sn-slate">
                <CheckCircle size={16} className="text-sn-success" /> BIS Pending
              </span>
              <span className="flex items-center gap-2 text-sm text-sn-slate">
                <CheckCircle size={16} className="text-sn-success" /> Gov Approved
              </span>
            </div>
            <button className="flex items-center gap-2 px-6 py-2 border-2 border-sn-forest text-sn-forest rounded-lg font-bold hover:bg-sn-forest hover:text-white transition-all text-sm">
              <FileText size={18} />
              Download Technical Report
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Specs;