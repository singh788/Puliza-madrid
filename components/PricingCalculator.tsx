
import React, { useState, useEffect } from 'react';
import { SERVICE_PACKAGES } from '../constants';
import { CalculationResult } from '../types';

interface PricingCalculatorProps {
  onContactClick: (e: React.MouseEvent) => void;
}

const PricingCalculator: React.FC<PricingCalculatorProps> = ({ onContactClick }) => {
  const [sqm, setSqm] = useState<number>(100);
  const [selectedPackage, setSelectedPackage] = useState(SERVICE_PACKAGES[0]);
  const [result, setResult] = useState<CalculationResult | null>(null);

  useEffect(() => {
    const totalPrice = sqm * selectedPackage.pricePerSqm;
    const estimatedHours = Math.ceil(sqm / 15); // Logic: 15sqm per hour with industrial equipment
    
    setResult({
      totalPrice,
      estimatedHours,
      equipmentUsed: [
        'Aspiradora Industrial Húmedo/Seco',
        'Vaporeta Kärcher Profesional',
        'Kit de químicos Fin de Obra'
      ]
    });
  }, [sqm, selectedPackage]);

  return (
    <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100" id="calculadora">
      <h2 className="text-3xl font-bold font-outfit mb-6 text-slate-900">Calculadora de Presupuesto</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Metros Cuadrados (m²)</label>
            <input 
              type="range" 
              min="20" 
              max="2000" 
              step="10" 
              value={sqm}
              onChange={(e) => setSqm(parseInt(e.target.value))}
              className="w-full h-2 bg-blue-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
            <div className="mt-2 text-3xl font-bold text-blue-600">{sqm} m²</div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-4">Tipo de Proyecto</label>
            <div className="grid grid-cols-1 gap-3">
              {SERVICE_PACKAGES.map((pkg) => (
                <button
                  key={pkg.id}
                  onClick={() => setSelectedPackage(pkg)}
                  className={`text-left p-4 rounded-xl border-2 transition-all ${
                    selectedPackage.id === pkg.id 
                    ? 'border-blue-600 bg-blue-50' 
                    : 'border-gray-100 hover:border-blue-200'
                  }`}
                >
                  <div className="font-bold text-slate-900">{pkg.name}</div>
                  <div className="text-xs text-slate-500">{pkg.description}</div>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-slate-900 rounded-2xl p-8 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
             <svg className="w-32 h-32" fill="currentColor" viewBox="0 0 24 24"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-2 10h-4v4h-2v-4H7v-2h4V7h2v4h4v2z"/></svg>
          </div>
          
          <h3 className="text-xl font-semibold mb-8 border-b border-slate-700 pb-4 text-blue-400">Estimación de Coste</h3>
          
          <div className="space-y-6">
            <div className="flex justify-between items-baseline">
              <span className="text-slate-400">Precio Total Estimado</span>
              <span className="text-4xl font-bold text-white">€{result?.totalPrice.toLocaleString()}</span>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-slate-400">Tiempo de ejecución</span>
              <span className="font-semibold">{result?.estimatedHours} horas laborables</span>
            </div>

            <div className="mt-6 pt-6 border-t border-slate-700">
              <span className="text-sm font-semibold text-blue-400 uppercase tracking-wider">Logística Pro:</span>
              <ul className="mt-2 space-y-2">
                {result?.equipmentUsed.map((item, idx) => (
                  <li key={idx} className="flex items-center text-sm text-slate-300">
                    <svg className="w-4 h-4 mr-2 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <button 
            onClick={onContactClick}
            className="block w-full mt-10 bg-blue-600 hover:bg-blue-500 text-white py-4 rounded-xl font-bold transition transform hover:scale-[1.02] text-center"
          >
            Solicitar Presupuesto Formal
          </button>
        </div>
      </div>
    </div>
  );
};

export default PricingCalculator;
