import React from 'react';
import { ArrowRight, Info, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { calculateAHP } from '../logic/ahpEngine';
import { cn } from '../utils/cn';

interface PairwiseMatrixProps {
  title: string;
  subtitle: string;
  labels: string[];
  matrix: number[][];
  onChange: (matrix: number[][]) => void;
  onNext: () => void;
  progress?: string;
}

const SAATY_SCALE = [
  { value: 9, label: '9 - Importance extrême' },
  { value: 7, label: '7 - Importance très forte' },
  { value: 5, label: '5 - Importance forte' },
  { value: 3, label: '3 - Importance modérée' },
  { value: 1, label: '1 - Égalité' },
  { value: 1/3, label: '1/3 - Importance modérée' },
  { value: 1/5, label: '1/5 - Importance forte' },
  { value: 1/7, label: '1/7 - Importance très forte' },
  { value: 1/9, label: '1/9 - Importance extrême' },
];

const PairwiseMatrix: React.FC<PairwiseMatrixProps> = ({ 
  title, 
  subtitle, 
  labels, 
  matrix, 
  onChange, 
  onNext,
  progress 
}) => {
  const n = labels.length;
  const ahpResult = calculateAHP(matrix);

  const handleCellChange = (i: number, j: number, value: number) => {
    const newMatrix = matrix.map(row => [...row]);
    newMatrix[i][j] = value;
    newMatrix[j][i] = 1 / value;
    onChange(newMatrix);
  };

  // Générer uniquement les paires uniques (i < j)
  const pairs: [number, number][] = [];
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      pairs.push([i, j]);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">{title}</h2>
          <p className="text-slate-500">{subtitle}</p>
        </div>
        {progress && (
          <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-sm font-bold">
            Critère {progress}
          </span>
        )}
      </div>

      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
        <div className="space-y-8">
          {pairs.map(([i, j]) => (
            <div key={`${i}-${j}`} className="flex flex-col gap-4 p-4 rounded-xl border border-slate-50 bg-slate-50/50">
              <div className="flex justify-between items-center px-4">
                <span className="font-bold text-lg text-blue-700">{labels[i]}</span>
                <span className="text-slate-400 font-medium italic">vs</span>
                <span className="font-bold text-lg text-blue-700">{labels[j]}</span>
              </div>
              
              <div className="flex flex-wrap justify-center gap-2">
                {SAATY_SCALE.map((scale) => (
                  <button
                    key={scale.value}
                    type="button"
                    onClick={() => handleCellChange(i, j, scale.value)}
                    className={cn(
                      "px-3 py-2 rounded-lg text-xs font-bold transition-all border",
                      Math.abs(matrix[i][j] - scale.value) < 0.001
                        ? "bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-200"
                        : "bg-white border-slate-200 text-slate-600 hover:border-blue-400"
                    )}
                  >
                    {scale.value >= 1 ? scale.value : `1/${Math.round(1/scale.value)}`}
                  </button>
                ))}
              </div>
              
              <p className="text-center text-sm text-slate-500 font-medium">
                {matrix[i][j] > 1 
                  ? <span><b>{labels[i]}</b> est {Math.round(matrix[i][j])} fois plus important que <b>{labels[j]}</b></span>
                  : matrix[i][j] < 1 
                    ? <span><b>{labels[j]}</b> est {Math.round(1/matrix[i][j])} fois plus important que <b>{labels[i]}</b></span>
                    : <span>Les deux sont d'égale importance</span>
                }
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className={cn(
        "p-6 rounded-2xl border flex items-start gap-4 transition-all",
        ahpResult.isConsistent 
          ? "bg-emerald-50 border-emerald-100 text-emerald-800" 
          : "bg-amber-50 border-amber-100 text-amber-800"
      )}>
        {ahpResult.isConsistent 
          ? <CheckCircle2 className="w-6 h-6 shrink-0 text-emerald-500" />
          : <AlertTriangle className="w-6 h-6 shrink-0 text-amber-500" />
        }
        <div>
          <h3 className="font-bold text-lg leading-tight">
            Ratio de Cohérence (CR) : {(ahpResult.cr * 100).toFixed(2)}%
          </h3>
          <p className="mt-1 text-sm opacity-90">
            {ahpResult.isConsistent 
              ? "Vos jugements sont cohérents. Vous pouvez passer à l'étape suivante."
              : "Vos jugements sont incohérents (CR > 10%). Veuillez réévaluer les comparaisons ci-dessus avant de continuer."
            }
          </p>
        </div>
      </div>

      <div className="flex justify-end gap-4">
        <button
          onClick={onNext}
          disabled={!ahpResult.isConsistent}
          className={cn(
            "px-8 py-3 rounded-xl font-bold flex items-center gap-2 transition-all",
            ahpResult.isConsistent
              ? "bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-200"
              : "bg-slate-200 text-slate-400 cursor-not-allowed"
          )}
        >
          Étape suivante
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
      
      <div className="bg-slate-100 p-4 rounded-xl flex items-start gap-3">
        <Info className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
        <div className="text-xs text-slate-500 leading-relaxed">
          <p className="font-semibold text-slate-700 mb-1">Échelle de Saaty :</p>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-1">
            <li><b>1</b> : Égale importance</li>
            <li><b>3</b> : Importance modérée</li>
            <li><b>5</b> : Importance forte</li>
            <li><b>7</b> : Importance très forte</li>
            <li><b>9</b> : Importance extrême</li>
            <li><b>2, 4, 6, 8</b> : Valeurs intermédiaires</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default PairwiseMatrix;
