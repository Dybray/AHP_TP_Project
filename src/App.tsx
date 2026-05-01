import { useState } from 'react';
import type { AppStep, Criterion, Alternative } from './types';
import SetupForm from './components/SetupForm';
import PairwiseMatrix from './components/PairwiseMatrix';
import ResultView from './components/ResultView';
import { Layout } from './components/Layout';

function App() {
  const [step, setStep] = useState<AppStep>('SETUP');
  const [criteria, setCriteria] = useState<Criterion[]>([]);
  const [alternatives, setAlternatives] = useState<Alternative[]>([]);
  
  // Matrice de comparaison des critères
  const [criteriaMatrix, setCriteriaMatrix] = useState<number[][]>([]);
  
  // Matrices de comparaison des alternatives pour chaque critère
  // structure: { [criterionId]: number[][] }
  const [alternativesMatrices, setAlternativesMatrices] = useState<Record<string, number[][]>>({});
  
  // Index du critère actuel lors de la comparaison des alternatives
  const [currentCriterionIndex, setCurrentCriterionIndex] = useState(0);

  const handleSetupSubmit = (c: Criterion[], a: Alternative[]) => {
    setCriteria(c);
    setAlternatives(a);
    
    // Initialiser les matrices avec des 1
    const n = c.length;
    const m = a.length;
    
    setCriteriaMatrix(Array(n).fill(0).map(() => Array(n).fill(1)));
    
    const initialAltMatrices: Record<string, number[][]> = {};
    c.forEach(crit => {
      initialAltMatrices[crit.id] = Array(m).fill(0).map(() => Array(m).fill(1));
    });
    setAlternativesMatrices(initialAltMatrices);
    
    setStep('CRITERIA_COMPARISON');
  };

  const handleCriteriaMatrixChange = (newMatrix: number[][]) => {
    setCriteriaMatrix(newMatrix);
  };

  const handleAlternativesMatrixChange = (newMatrix: number[][]) => {
    const currentCrit = criteria[currentCriterionIndex];
    setAlternativesMatrices(prev => ({
      ...prev,
      [currentCrit.id]: newMatrix
    }));
  };

  const goToNextStep = () => {
    if (step === 'CRITERIA_COMPARISON') {
      setCurrentCriterionIndex(0);
      setStep('ALTERNATIVES_COMPARISON');
    } else if (step === 'ALTERNATIVES_COMPARISON') {
      if (currentCriterionIndex < criteria.length - 1) {
        setCurrentCriterionIndex(currentCriterionIndex + 1);
      } else {
        setStep('RESULTS');
      }
    }
  };

  const goToPrevStep = () => {
    if (step === 'CRITERIA_COMPARISON') {
      setStep('SETUP');
    } else if (step === 'ALTERNATIVES_COMPARISON') {
      if (currentCriterionIndex > 0) {
        setCurrentCriterionIndex(currentCriterionIndex - 1);
      } else {
        setStep('CRITERIA_COMPARISON');
      }
    } else if (step === 'RESULTS') {
      setStep('ALTERNATIVES_COMPARISON');
      setCurrentCriterionIndex(criteria.length - 1);
    }
  };

  return (
    <Layout step={step} onBack={step !== 'SETUP' ? goToPrevStep : undefined}>
      {step === 'SETUP' && (
        <SetupForm onSubmit={handleSetupSubmit} />
      )}
      
      {step === 'CRITERIA_COMPARISON' && (
        <PairwiseMatrix
          title="Comparaison des Critères"
          subtitle="Comparez l'importance relative des critères entre eux."
          labels={criteria.map(c => c.name)}
          matrix={criteriaMatrix}
          onChange={handleCriteriaMatrixChange}
          onNext={goToNextStep}
        />
      )}
      
      {step === 'ALTERNATIVES_COMPARISON' && (
        <PairwiseMatrix
          title={`Comparaison des Alternatives`}
          subtitle={`Selon le critère : ${criteria[currentCriterionIndex].name}`}
          labels={alternatives.map(a => a.name)}
          matrix={alternativesMatrices[criteria[currentCriterionIndex].id]}
          onChange={handleAlternativesMatrixChange}
          onNext={goToNextStep}
          progress={`${currentCriterionIndex + 1} / ${criteria.length}`}
        />
      )}
      
      {step === 'RESULTS' && (
        <ResultView 
          criteria={criteria}
          alternatives={alternatives}
          criteriaMatrix={criteriaMatrix}
          alternativesMatrices={alternativesMatrices}
          onReset={() => setStep('SETUP')}
        />
      )}
    </Layout>
  );
}

export default App;
