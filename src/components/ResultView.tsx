import React, { useMemo } from 'react';
import { Trophy, RefreshCcw, CheckCircle2, TrendingUp } from 'lucide-react';
import type { Criterion, Alternative } from '../types';
import { calculateAHP, synthesize } from '../logic/ahpEngine';
import { cn } from '../utils/cn';

interface ResultViewProps {
  criteria: Criterion[];
  alternatives: Alternative[];
  criteriaMatrix: number[][];
  alternativesMatrices: Record<string, number[][]>;
  onReset: () => void;
}

const ResultView: React.FC<ResultViewProps> = ({
  criteria,
  alternatives,
  criteriaMatrix,
  alternativesMatrices,
  onReset
}) => {
  const results = useMemo(() => {
    // 1. Calculer les poids des critères
    const criteriaResult = calculateAHP(criteriaMatrix);
    
    // 2. Calculer les poids des alternatives pour chaque critère
    const altWeightsByCrit: number[][] = criteria.map(crit => {
      const matrix = alternativesMatrices[crit.id];
      const res = calculateAHP(matrix);
      return res.priorityVector;
    });
    
    // 3. Synthèse finale
    const finalWeights = synthesize(criteriaResult.priorityVector, altWeightsByCrit);
    
    // 4. Mapper avec les noms et trier
    const rankedAlternatives = alternatives.map((alt, i) => ({
      ...alt,
      score: finalWeights[i]
    })).sort((a, b) => b.score - a.score);
    
    return {
      criteriaWeights: criteriaResult.priorityVector,
      rankedAlternatives,
      winner: rankedAlternatives[0]
    };
  }, [criteria, alternatives, criteriaMatrix, alternativesMatrices]);

  return (
    <div className="space-y-8 pb-12">
      <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-10 text-white shadow-xl shadow-blue-100 text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <Trophy size={160} />
        </div>
        
        <div className="relative z-10">
          <div className="inline-flex p-3 bg-white/20 backdrop-blur-md rounded-2xl mb-6">
            <Trophy className="w-8 h-8 text-yellow-300" />
          </div>
          <h2 className="text-sm font-bold uppercase tracking-[0.2em] opacity-80 mb-2">Meilleure Alternative</h2>
          <div className="text-4xl md:text-5xl font-black mb-4">
            {results.winner.name}
          </div>
          <div className="text-xl font-medium opacity-90">
            Score de performance : {(results.winner.score * 100).toFixed(2)}%
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-blue-600" />
            Classement Final
          </h3>
          <div className="space-y-6">
            {results.rankedAlternatives.map((alt, i) => (
              <div key={alt.id} className="space-y-2">
                <div className="flex justify-between items-end">
                  <span className="font-bold text-slate-700">
                    {i + 1}. {alt.name}
                  </span>
                  <span className="text-sm font-bold text-blue-600">
                    {(alt.score * 100).toFixed(2)}%
                  </span>
                </div>
                <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                  <div 
                    className={cn(
                      "h-full rounded-full transition-all duration-1000",
                      i === 0 ? "bg-blue-600" : "bg-slate-400"
                    )}
                    style={{ width: `${alt.score * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-slate-900">
            <CheckCircle2 className="w-5 h-5 text-emerald-500" />
            Poids des Critères
          </h3>
          <div className="space-y-4">
            {criteria.map((crit, i) => (
              <div key={crit.id} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                <span className="font-semibold text-slate-600">{crit.name}</span>
                <span className="bg-white px-3 py-1 rounded-lg border border-slate-200 text-sm font-bold text-slate-700">
                  {(results.criteriaWeights[i] * 100).toFixed(1)}%
                </span>
              </div>
            ))}
          </div>
          
          <div className="mt-8 p-4 bg-emerald-50 rounded-xl border border-emerald-100 flex gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
            <p className="text-xs text-emerald-800 leading-relaxed">
              Toutes les matrices de comparaison ont été validées avec un ratio de cohérence (CR) inférieur à 10%. Les résultats sont donc statistiquement fiables.
            </p>
          </div>
        </div>
      </div>

      <div className="flex justify-center">
        <button
          onClick={onReset}
          className="flex items-center gap-2 text-slate-500 hover:text-blue-600 font-bold transition-all p-4"
        >
          <RefreshCcw className="w-5 h-5" />
          Recommencer une nouvelle analyse
        </button>
      </div>
    </div>
  );
};

export default ResultView;
