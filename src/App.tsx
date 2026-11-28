import { useCallback, useState } from 'react';
import { FormulaAnalyzerPage } from './components/FormulaAnalyzerPage';
import { FormulaBuilderGame } from './components/FormulaBuilderGame';
import { HomePage } from './components/HomePage';
import { Navbar } from './components/Navbar';
import { ProgressPage } from './components/ProgressPage';
import { ValencyLearnPage } from './components/ValencyLearnPage';
import { AchievementId, DifficultyLevel, NavPage, StudentProgress } from './types/chemistry';
import {
  clearProgress,
  evaluateUnlockedAchievements,
  loadProgress,
  saveProgress,
} from './utils/storage';

export default function App() {
  const [activePage, setActivePage] = useState<NavPage>(NavPage.Home);
  const [progress, setProgress] = useState<StudentProgress>(() => loadProgress());
  const [selectedLevel, setSelectedLevel] = useState<DifficultyLevel>(
    () => loadProgress().currentLevel
  );

  const updateProgress = useCallback(
    (updater: (prev: StudentProgress) => StudentProgress) => {
      setProgress((prev) => {
        const next = updater(prev);
        saveProgress(next);
        return next;
      });
    },
    []
  );

  const handleNavigate = (page: NavPage) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartGame = (level?: DifficultyLevel) => {
    const targetLevel = level ?? selectedLevel;
    setSelectedLevel(targetLevel);
    updateProgress((prev) => ({
      ...prev,
      currentLevel: targetLevel,
    }));
    handleNavigate(NavPage.Game);
  };

  const handleLevelChange = useCallback(
    (level: DifficultyLevel) => {
      setSelectedLevel(level);
      updateProgress((prev) => ({
        ...prev,
        currentLevel: level,
      }));
    },
    [updateProgress]
  );

  const handleRecordQuestionResult = useCallback(
    ({
      level,
      isCorrect,
      pointsEarned,
    }: {
      level: DifficultyLevel;
      isCorrect: boolean;
      pointsEarned: number;
    }) => {
      updateProgress((prev) => {
        const prevLvl = prev.levelStats[level];
        const draft: StudentProgress = {
          ...prev,
          totalPoints: prev.totalPoints + pointsEarned,
          completedChallenges: prev.completedChallenges + 1,
          correctChallenges: prev.correctChallenges + (isCorrect ? 1 : 0),
          levelStats: {
            ...prev.levelStats,
            [level]: {
              ...prevLvl,
              completedCount: prevLvl.completedCount + 1,
              correctCount: prevLvl.correctCount + (isCorrect ? 1 : 0),
            },
          },
          lastUpdatedAt: new Date().toISOString(),
        };

        return {
          ...draft,
          unlockedAchievements: evaluateUnlockedAchievements(draft),
        };
      });
    },
    [updateProgress]
  );

  const handleCompleteRound = useCallback(
    ({
      level,
      roundScore,
      correctCount,
      totalCount,
    }: {
      level: DifficultyLevel;
      roundScore: number;
      correctCount: number;
      totalCount: number;
    }): AchievementId[] => {
      const accuracyPercent = Math.round((correctCount / totalCount) * 100);
      const prev = loadProgress();
      const prevLvl = prev.levelStats[level];

      const draft: StudentProgress = {
        ...prev,
        roundsCompleted: prev.roundsCompleted + 1,
        bestScore: Math.max(prev.bestScore, roundScore),
        levelStats: {
          ...prev.levelStats,
          [level]: {
            ...prevLvl,
            playedRounds: prevLvl.playedRounds + 1,
            bestRoundScore: Math.max(prevLvl.bestRoundScore, roundScore),
          },
        },
        lastUpdatedAt: new Date().toISOString(),
      };

      const updatedAchievements = evaluateUnlockedAchievements(draft, {
        level,
        accuracyPercent,
        roundScore,
      });

      const newlyUnlocked = updatedAchievements.filter(
        (id) => !prev.unlockedAchievements.includes(id)
      );

      const finalState: StudentProgress = {
        ...draft,
        unlockedAchievements: updatedAchievements,
      };

      saveProgress(finalState);
      setProgress(finalState);

      return newlyUnlocked;
    },
    []
  );

  const handleResetProgress = () => {
    const fresh = clearProgress();
    setProgress(fresh);
    setSelectedLevel(fresh.currentLevel);
  };

  return (
    <div className="lab-canvas min-h-screen flex flex-col text-slate-100">
      <Navbar activePage={activePage} onNavigate={handleNavigate} />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pt-6 sm:px-6 sm:pt-8">
        {activePage === NavPage.Home && (
          <HomePage
            progress={progress}
            onStartGame={handleStartGame}
            onNavigate={handleNavigate}
          />
        )}

        {activePage === NavPage.Game && (
          <FormulaBuilderGame
            initialLevel={selectedLevel}
            progress={progress}
            onLevelChange={handleLevelChange}
            onRecordQuestionResult={handleRecordQuestionResult}
            onCompleteRound={handleCompleteRound}
            onGoHome={() => handleNavigate(NavPage.Home)}
          />
        )}

        {activePage === NavPage.Learn && (
          <ValencyLearnPage onStartGame={() => handleStartGame()} />
        )}

        {activePage === NavPage.Analyzer && <FormulaAnalyzerPage />}

        {activePage === NavPage.Progress && (
          <ProgressPage
            progress={progress}
            onResetProgress={handleResetProgress}
            onStartLevel={handleStartGame}
          />
        )}
      </main>

      <footer className="border-t border-white/10 py-6 text-center text-xs text-slate-400">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 sm:flex-row sm:px-6">
          <span>MolekulLab — Formulanı qur!</span>
          <span>Orta və yuxarı sinif şagirdləri üçün interaktiv kimya platforması</span>
        </div>
      </footer>
    </div>
  );
}
