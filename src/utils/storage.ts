import {
  AchievementDefinition,
  AchievementId,
  DifficultyLevel,
  StudentProgress,
} from '../types/chemistry';

const STORAGE_KEY = 'molekullab_student_progress_v1';

export const ACHIEVEMENTS: AchievementDefinition[] = [
  {
    id: 'first_formula',
    titleAz: 'İlk formulun',
    descriptionAz: 'İlk kimyəvi formul tapşırığını tamamla.',
    targetValue: 1,
  },
  {
    id: 'chemistry_lover',
    titleAz: 'Kimya həvəskarı',
    descriptionAz: 'Ümumilikdə 10 tapşırıq tamamla.',
    targetValue: 10,
  },
  {
    id: 'formula_master',
    titleAz: 'Formula ustası',
    descriptionAz: '10 suala düzgün cavab ver.',
    targetValue: 10,
  },
  {
    id: 'perfect_round',
    titleAz: 'Mükəmməl nəticə',
    descriptionAz: 'Bir oyun raundunu 100% dəqiqliklə bitir.',
    targetValue: 1,
  },
  {
    id: 'medium_conqueror',
    titleAz: 'Orta səviyyə fatehi',
    descriptionAz: 'Orta səviyyədə bir raundu tamamla.',
    targetValue: 1,
  },
  {
    id: 'hard_champion',
    titleAz: 'Çətinlik qalibi',
    descriptionAz: 'Çətin səviyyədə bir raundda 700+ xal topla.',
    targetValue: 700,
  },
];

export function createInitialProgress(): StudentProgress {
  return {
    totalPoints: 0,
    completedChallenges: 0,
    correctChallenges: 0,
    roundsCompleted: 0,
    bestScore: 0,
    currentLevel: DifficultyLevel.Easy,
    unlockedAchievements: [],
    levelStats: {
      [DifficultyLevel.Easy]: {
        playedRounds: 0,
        bestRoundScore: 0,
        correctCount: 0,
        completedCount: 0,
      },
      [DifficultyLevel.Medium]: {
        playedRounds: 0,
        bestRoundScore: 0,
        correctCount: 0,
        completedCount: 0,
      },
      [DifficultyLevel.Hard]: {
        playedRounds: 0,
        bestRoundScore: 0,
        correctCount: 0,
        completedCount: 0,
      },
    },
    lastUpdatedAt: null,
  };
}

export function loadProgress(): StudentProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialProgress();
    const parsed = JSON.parse(raw) as Partial<StudentProgress>;
    const base = createInitialProgress();
    return {
      ...base,
      ...parsed,
      levelStats: {
        ...base.levelStats,
        ...(parsed.levelStats ?? {}),
      },
      unlockedAchievements: Array.isArray(parsed.unlockedAchievements)
        ? parsed.unlockedAchievements
        : [],
    };
  } catch {
    return createInitialProgress();
  }
}

export function saveProgress(progress: StudentProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function clearProgress(): StudentProgress {
  const initial = createInitialProgress();
  saveProgress(initial);
  return initial;
}

export function evaluateUnlockedAchievements(
  progress: StudentProgress,
  roundContext?: {
    level: DifficultyLevel;
    accuracyPercent: number;
    roundScore: number;
  }
): AchievementId[] {
  const set = new Set<AchievementId>(progress.unlockedAchievements);

  if (progress.completedChallenges >= 1) {
    set.add('first_formula');
  }
  if (progress.completedChallenges >= 10) {
    set.add('chemistry_lover');
  }
  if (progress.correctChallenges >= 10) {
    set.add('formula_master');
  }
  if (roundContext) {
    if (roundContext.accuracyPercent === 100) {
      set.add('perfect_round');
    }
    if (roundContext.level === DifficultyLevel.Medium) {
      set.add('medium_conqueror');
    }
    if (
      roundContext.level === DifficultyLevel.Hard &&
      roundContext.roundScore >= 700
    ) {
      set.add('hard_champion');
    }
  }

  return Array.from(set);
}
