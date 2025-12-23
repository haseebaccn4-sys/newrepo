
import React from 'react';
import { Greeting } from '../types';

interface GreetingCardProps {
  greeting: Greeting;
}

export const GreetingCard: React.FC<GreetingCardProps> = ({ greeting }) => {
  return (
    <div className="w-full max-w-lg bg-white rounded-3xl shadow-xl shadow-slate-200/50 p-8 border border-slate-100 transform transition-all hover:scale-[1.02]">
      <div className="flex items-center justify-between mb-6">
        <span className="px-3 py-1 bg-indigo-100 text-indigo-700 text-xs font-semibold rounded-full uppercase tracking-wider">
          {greeting.language}
        </span>
        <div className="flex space-x-1">
          <div className="w-2 h-2 rounded-full bg-slate-200"></div>
          <div className="w-2 h-2 rounded-full bg-slate-200"></div>
          <div className="w-2 h-2 rounded-full bg-slate-200"></div>
        </div>
      </div>
      
      <h2 className="text-4xl font-bold text-slate-800 mb-2 leading-tight">
        {greeting.message}
      </h2>
      
      {greeting.pronunciation && (
        <p className="text-sm font-medium text-slate-400 mb-6 italic">
          "{greeting.pronunciation}"
        </p>
      )}
      
      <div className="pt-6 border-t border-slate-50">
        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Context</h4>
        <p className="text-slate-600 leading-relaxed">
          {greeting.context}
        </p>
      </div>
    </div>
  );
};
