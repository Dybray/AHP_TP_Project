import React from 'react';
import { ArrowLeft, BarChart3 } from 'lucide-react';
import type { AppStep } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  step: AppStep;
  onBack?: () => void;
}

const stepLabels: Record<AppStep, string> = {
  SETUP: 'Configuration',
  CRITERIA_COMPARISON: 'Comparaison des Critères',
  ALTERNATIVES_COMPARISON: 'Comparaison des Alternatives',
  RESULTS: 'Résultats'
};

export const Layout: React.FC<LayoutProps> = ({ children, step, onBack }) => {
  return (
    <div className="min-h-screen w-full flex flex-col">
      <header className="bg-white border-b border-slate-200 py-4 px-6 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg">
              <BarChart3 className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="font-bold text-xl text-slate-900 leading-tight">AHP Decision Maker</h1>
              <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">{stepLabels[step]}</p>
            </div>
          </div>
          
          {onBack && (
            <button 
              onClick={onBack}
              className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Retour
            </button>
          )}
        </div>
      </header>
      
      <main className="flex-1 max-w-5xl mx-auto w-full p-6">
        <div className="animate-in fade-in duration-500">
          {children}
        </div>
      </main>
      
      <footer className="py-8 px-6 text-center text-slate-400 text-sm border-t border-slate-100 mt-12">
        <p>© 2026 - Outil d'aide à la décision multi-critères (AHP)</p>
      </footer>
    </div>
  );
};
