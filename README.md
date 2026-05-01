# AHP Decision Maker - Application d'Aide à la Décision

Une application web moderne basée sur la méthode **AHP (Analytical Hierarchy Process)** de Thomas Saaty. Cet outil permet de décomposer des problèmes de décision complexes en une hiérarchie de critères et d'alternatives pour identifier mathématiquement la meilleure option.

## 🚀 Fonctionnalités

- **Configuration Flexible** : Définissez un nombre illimité de critères et d'alternatives.
- **Comparaison par Paire** : Interface intuitive utilisant l'échelle de Saaty (1-9).
- **Validation en Temps Réel** : Calcul automatique du Ratio de Cohérence (CR).
- **Analyse de Cohérence** : Blocage du processus si le CR > 0.1 pour garantir la fiabilité des résultats.
- **Résultats Détaillés** : Synthèse finale avec classement des alternatives et poids des critères.
- **Design Réactif** : Interface épurée avec Tailwind CSS et Lucide React.

## 📚 Théorie AHP

La méthode AHP repose sur trois principes :
1. **Décomposition** : Structuration du problème en hiérarchie.
2. **Jugement Comparatif** : Comparaison des éléments par paires par rapport à un critère.
3. **Synthèse des Priorités** : Calcul des poids globaux.

### L'Échelle de Saaty
| Valeur | Définition |
| :--- | :--- |
| 1 | Égale importance |
| 3 | Importance modérée d'un élément sur un autre |
| 5 | Importance forte |
| 7 | Importance très forte |
| 9 | Importance extrême |
| 2,4,6,8 | Valeurs intermédiaires |

### Ratio de Cohérence (CR)
L'application calcule l'Indice de Cohérence (CI) via la valeur propre maximale ($\lambda_{max}$). Le Ratio de Cohérence est alors $CR = CI / RI$.
- **Si CR < 0.1** : Les jugements sont considérés comme cohérents.
- **Si CR ≥ 0.1** : L'utilisateur doit revoir ses jugements car ils sont mathématiquement incohérents (ex: A > B, B > C, mais C > A).

## 🛠️ Installation

### Prérequis
- [Node.js](https://nodejs.org/) (v18 ou supérieur)
- npm ou yarn

### Étapes
1. Cloner le dépôt :
   ```bash
   git clone <url-du-repo>
   cd ahp-tp-project
   ```

2. Installer les dépendances :
   ```bash
   npm install
   ```

3. Lancer l'application en mode développement :
   ```bash
   npm run dev
   ```

4. Construire pour la production :
   ```bash
   npm run build
   ```

## 🏗️ Structure du Projet

- `src/logic/ahpEngine.ts` : Moteur de calcul mathématique (Matrices, Vecteurs propres, CR).
- `src/components/` : Composants UI modulaires (Setup, Matrices, Résultats).
- `src/types/` : Définitions TypeScript pour la sécurité du code.
- `src/constants/` : Table RI de Saaty.

## Lien de deploiement Vercel
https://ahp-tp-project.vercel.app/
