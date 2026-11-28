export enum NavPage {
  Home = 'home',
  Game = 'game',
  Learn = 'learn',
  Analyzer = 'analyzer',
  Progress = 'progress',
}

export enum DifficultyLevel {
  Easy = 'asan',
  Medium = 'orta',
  Hard = 'cetin',
}

export interface ElementLearningCard {
  symbol: string;
  atomicNumber: number;
  nameAz: string;
  atomicMass: number;
  valencies: string[];
  isFixedValency: boolean;
  categoryAz: string;
  accentColor: 'cyan' | 'violet' | 'teal';
  explanationAz: string;
  examples: {
    formula: string;
    nameAz: string;
  }[];
}

export interface AtomicMassEntry {
  symbol: string;
  nameAz: string;
  atomicMass: number;
  atomicNumber: number;
}

export interface QuestionElement {
  symbol: string;
  nameAz: string;
  valency: number;
  atomicMass: number;
}

export interface ValencyQuestion {
  id: string;
  level: DifficultyLevel;
  left: QuestionElement;
  right: QuestionElement;
  compoundNameAz?: string;
  noteAz?: string;
}

export interface FormulaValidationResult {
  isCorrect: boolean;
  reasonType:
    | 'correct'
    | 'needs_simplification'
    | 'swapped_valencies'
    | 'valency_mismatch';
  expectedN1: number;
  expectedN2: number;
  gcdValue: number;
  molecularMass: number;
  feedbackTitleAz: string;
  feedbackDetailAz: string;
  stepsAz: string[];
}

export interface ParsedElementBreakdown {
  symbol: string;
  nameAz: string;
  count: number;
  atomicMass: number;
  totalElementMass: number;
  massPercent: number;
}

export interface FormulaAnalysisSuccess {
  ok: true;
  normalizedInput: string;
  formattedSegments: { type: 'text' | 'sub'; value: string }[];
  totalAtoms: number;
  molecularMass: number;
  elements: ParsedElementBreakdown[];
}

export interface FormulaAnalysisError {
  ok: false;
  errorAz: string;
}

export type FormulaAnalysisResult =
  | FormulaAnalysisSuccess
  | FormulaAnalysisError;

export type AchievementId =
  | 'first_formula'
  | 'chemistry_lover'
  | 'formula_master'
  | 'perfect_round'
  | 'medium_conqueror'
  | 'hard_champion';

export interface AchievementDefinition {
  id: AchievementId;
  titleAz: string;
  descriptionAz: string;
  targetValue: number;
}

export interface LevelStats {
  playedRounds: number;
  bestRoundScore: number;
  correctCount: number;
  completedCount: number;
}

export interface StudentProgress {
  totalPoints: number;
  completedChallenges: number;
  correctChallenges: number;
  roundsCompleted: number;
  bestScore: number;
  currentLevel: DifficultyLevel;
  unlockedAchievements: AchievementId[];
  levelStats: Record<DifficultyLevel, LevelStats>;
  lastUpdatedAt: string | null;
}
