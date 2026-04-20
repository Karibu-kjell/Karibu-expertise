
import React from 'react';
import { Material } from '../types';

interface Props {
  material: Material;
  onRemove: (id: string) => void;
}

const MaterialCard: React.FC<Props> = ({ material, onRemove }) => {
  return (
    <div className="arch-card p-5 group">
      <div className="flex justify-between items-start mb-6">
        <div>
          <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold block mb-1">
            {material.category} asset
          </span>
          <h3 className="text-xl font-serif font-medium text-slate-900">{material.name}</h3>
        </div>
        <button 
          onClick={() => onRemove(material.id)}
          className="opacity-0 group-hover:opacity-100 transition-opacity text-slate-300 hover:text-red-500"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12" strokeWidth={1} strokeLinecap="round" strokeLinejoin="round"/></svg>
        </button>
      </div>
      
      <div className="space-y-3 pt-4 border-t border-slate-50">
        <div className="flex justify-between items-center text-xs">
          <span className="text-slate-400">Inventory</span>
          <span className="font-medium">{material.quantity}</span>
        </div>
        <div className="flex justify-between items-center text-xs">
          <span className="text-slate-400">Quality</span>
          <span className="flex items-center gap-1.5">
            <span className={`w-1.5 h-1.5 rounded-full ${
              material.condition === 'Excellent' ? 'bg-emerald-400' :
              material.condition === 'Good' ? 'bg-blue-400' :
              material.condition === 'Fair' ? 'bg-amber-400' : 'bg-rose-400'
            }`}></span>
            {material.condition}
          </span>
        </div>
      </div>
    </div>
  );
};

export default MaterialCard;
