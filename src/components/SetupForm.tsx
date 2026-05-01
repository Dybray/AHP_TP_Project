import React, { useState } from 'react';
import { Plus, Trash2, Play } from 'lucide-react';
import type { Criterion, Alternative } from '../types';

interface SetupFormProps {
  onSubmit: (criteria: Criterion[], alternatives: Alternative[]) => void;
}

const SetupForm: React.FC<SetupFormProps> = ({ onSubmit }) => {
  const [criteriaNames, setCriteriaNames] = useState<string[]>(['Qualité', 'Prix', 'Service']);
  const [alternativeNames, setAlternativeNames] = useState<string[]>(['Option A', 'Option B']);

  const addCriterion = () => setCriteriaNames([...criteriaNames, '']);
  const removeCriterion = (index: number) => {
    if (criteriaNames.length > 2) {
      setCriteriaNames(criteriaNames.filter((_, i) => i !== index));
    }
  };

  const addAlternative = () => setAlternativeNames([...alternativeNames, '']);
  const removeAlternative = (index: number) => {
    if (alternativeNames.length > 2) {
      setAlternativeNames(alternativeNames.filter((_, i) => i !== index));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const criteria: Criterion[] = criteriaNames
      .filter(n => n.trim() !== '')
      .map((name, i) => ({ id: `c${i}`, name }));
      
    const alternatives: Alternative[] = alternativeNames
      .filter(n => n.trim() !== '')
      .map((name, i) => ({ id: `a${i}`, name }));

    if (criteria.length >= 2 && alternatives.length >= 2) {
      onSubmit(criteria, alternatives);
    } else {
      alert("Veuillez définir au moins 2 critères et 2 alternatives.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
          <span className="bg-blue-100 text-blue-700 w-8 h-8 rounded-full flex items-center justify-center text-sm">1</span>
          Définir les Critères
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {criteriaNames.map((name, i) => (
            <div key={i} className="flex gap-2">
              <input
                type="text"
                value={name}
                onChange={(e) => {
                  const newNames = [...criteriaNames];
                  newNames[i] = e.target.value;
                  setCriteriaNames(newNames);
                }}
                placeholder={`Critère ${i + 1}`}
                className="flex-1 px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                required
              />
              <button
                type="button"
                onClick={() => removeCriterion(i)}
                className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                disabled={criteriaNames.length <= 2}
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={addCriterion}
          className="mt-4 flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors"
        >
          <Plus className="w-4 h-4" /> Ajouter un critère
        </button>
      </div>

      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
          <span className="bg-blue-100 text-blue-700 w-8 h-8 rounded-full flex items-center justify-center text-sm">2</span>
          Définir les Alternatives
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {alternativeNames.map((name, i) => (
            <div key={i} className="flex gap-2">
              <input
                type="text"
                value={name}
                onChange={(e) => {
                  const newNames = [...alternativeNames];
                  newNames[i] = e.target.value;
                  setAlternativeNames(newNames);
                }}
                placeholder={`Alternative ${i + 1}`}
                className="flex-1 px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                required
              />
              <button
                type="button"
                onClick={() => removeAlternative(i)}
                className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                disabled={alternativeNames.length <= 2}
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={addAlternative}
          className="mt-4 flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors"
        >
          <Plus className="w-4 h-4" /> Ajouter une alternative
        </button>
      </div>

      <div className="flex justify-center pt-4">
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-blue-200 transition-all hover:-translate-y-0.5 active:translate-y-0"
        >
          <Play className="w-5 h-5 fill-current" />
          Commencer les comparaisons
        </button>
      </div>
    </form>
  );
};

export default SetupForm;
