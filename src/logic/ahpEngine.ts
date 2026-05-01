import { RI } from '../constants/saatyRI';

export interface AHPResult {
  priorityVector: number[];
  lambdaMax: number;
  ci: number;
  cr: number;
  isConsistent: boolean;
}

/**
 * Calcule les résultats AHP pour une matrice de comparaison par paire.
 */
export const calculateAHP = (matrix: number[][]): AHPResult => {
  const n = matrix.length;
  if (n === 0) throw new Error("Matrix cannot be empty");

  // 1. Calculer la somme de chaque colonne
  const colSums = new Array(n).fill(0);
  for (let j = 0; j < n; j++) {
    for (let i = 0; i < n; i++) {
      colSums[j] += matrix[i][j];
    }
  }

  // 2. Normaliser la matrice et calculer le vecteur de priorité (moyenne des lignes)
  const priorityVector = new Array(n).fill(0);
  for (let i = 0; i < n; i++) {
    let rowSumNormalized = 0;
    for (let j = 0; j < n; j++) {
      rowSumNormalized += matrix[i][j] / colSums[j];
    }
    priorityVector[i] = rowSumNormalized / n;
  }

  // 3. Calculer lambdaMax
  // On multiplie la matrice originale par le vecteur de priorité
  let lambdaMax = 0;
  for (let i = 0; i < n; i++) {
    let weightedSum = 0;
    for (let j = 0; j < n; j++) {
      weightedSum += matrix[i][j] * priorityVector[j];
    }
    lambdaMax += weightedSum / priorityVector[i];
  }
  lambdaMax = lambdaMax / n;

  // 4. Calculer CI (Indice de Cohérence)
  const ci = (lambdaMax - n) / (n - 1 || 1);

  // 5. Calculer CR (Ratio de Cohérence)
  const riValue = RI[n] || 1.49; // Fallback pour n > 10
  const cr = n <= 2 ? 0 : ci / riValue;

  return {
    priorityVector,
    lambdaMax,
    ci,
    cr,
    isConsistent: cr < 0.1
  };
};

/**
 * Synthèse finale : agrège les poids des alternatives par rapport aux critères.
 */
export const synthesize = (
  criteriaWeights: number[],
  alternativesWeightsByCriteria: number[][] // [critèreIndex][alternativeIndex]
): number[] => {
  const numAlternatives = alternativesWeightsByCriteria[0].length;
  const finalWeights = new Array(numAlternatives).fill(0);

  for (let a = 0; a < numAlternatives; a++) {
    for (let c = 0; c < criteriaWeights.length; c++) {
      finalWeights[a] += criteriaWeights[c] * alternativesWeightsByCriteria[c][a];
    }
  }

  return finalWeights;
};
