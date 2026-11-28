import React, { useState } from 'react';
import { Award, CheckCircle2, Lock, RotateCcw, Trash2 } from 'lucide-react';
import { LEVEL_META } from '../data/questions';
import { DifficultyLevel, StudentProgress } from '../types/chemistry';
import { ACHIEVEMENTS } from '../utils/storage';

interface ProgressPageProps {
  progress: StudentProgress;
  onResetProgress: () => void;
  onStartLevel: (level: DifficultyLevel) => void;
}

export const ProgressPage: React.FC<ProgressPageProps> = ({
  progress,
  onResetProgress,
  onStartLevel,
}) => {
  const [confirmOpen, setConfirmOpen] = useState(false);

  const accuracy =
    progress.completedChallenges > 0
      ? Math.round(
          (progress.correctChallenges / progress.completedChallenges) * 100
        )
      : 0;

  const handleConfirmReset = () => {
    onResetProgress();
    setConfirmOpen(false);
  };

  return (
    <div className="mx-auto max-w-5xl space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-cyan-300">
            Şəxsi təlim statistikası
          </p>
          <h1 className="font-display mt-1 text-3xl font-bold text-white sm:text-4xl">
            Nailiyyətlərim
          </h1>
          <p className="mt-1 text-sm text-slate-300">
            Bütün nəticələrin brauzerində avtomatik olaraq yadda saxlanılır.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setConfirmOpen(true)}
          className="inline-flex items-center gap-2 rounded-xl border border-rose-400/30 bg-rose-500/10 px-4 py-2.5 text-xs font-semibold text-rose-200 transition hover:bg-rose-500/20 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-rose-400"
        >
          <Trash2 className="h-4 w-4" />
          <span>Tərəqqini sıfırla</span>
        </button>
      </div>

      {/* Main 4 KPI Metrics */}
      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="glass-panel rounded-2xl p-5">
          <p className="text-xs text-slate-400">Ümumi xal</p>
          <p className="font-mono-num mt-2 text-3xl font-bold text-cyan-300">
            {progress.totalPoints}
          </p>
        </div>

        <div className="glass-panel rounded-2xl p-5">
          <p className="text-xs text-slate-400">Tamamlanan tapşırıqlar</p>
          <p className="font-mono-num mt-2 text-3xl font-bold text-violet-300">
            {progress.completedChallenges}
          </p>
        </div>

        <div className="glass-panel rounded-2xl p-5">
          <p className="text-xs text-slate-400">Dəqiqlik</p>
          <p className="font-mono-num mt-2 text-3xl font-bold text-teal-300">
            {accuracy}%
          </p>
        </div>

        <div className="glass-panel rounded-2xl p-5">
          <p className="text-xs text-slate-400">Ən yaxşı xal</p>
          <p className="font-mono-num mt-2 text-3xl font-bold text-amber-300">
            {progress.bestScore}
          </p>
        </div>
      </section>

      {/* Achievement Badges */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl font-bold text-white">
            Nailiyyət nişanları
          </h2>
          <span className="font-mono-num text-sm text-slate-400">
            {progress.unlockedAchievements.length}/{ACHIEVEMENTS.length} qazanılıb
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ACHIEVEMENTS.map((ach) => {
            const unlocked = progress.unlockedAchievements.includes(ach.id);
            return (
              <div
                key={ach.id}
                className={`rounded-2xl border p-5 transition ${
                  unlocked
                    ? 'glass-panel-elevated border-cyan-400/40'
                    : 'border-white/10 bg-slate-900/40 opacity-75'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                      unlocked
                        ? 'bg-gradient-to-br from-cyan-400/25 to-violet-500/25 text-cyan-300'
                        : 'bg-white/5 text-slate-500'
                    }`}
                  >
                    {unlocked ? (
                      <Award className="h-5 w-5" />
                    ) : (
                      <Lock className="h-5 w-5" />
                    )}
                  </div>

                  <span
                    className={`text-xs font-semibold ${
                      unlocked ? 'text-teal-300' : 'text-slate-500'
                    }`}
                  >
                    {unlocked ? 'Qazanıldı' : 'Bağlıdır'}
                  </span>
                </div>

                <h3 className="font-display mt-4 text-lg font-bold text-white">
                  {ach.titleAz}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-300">
                  {ach.descriptionAz}
                </p>

                {unlocked && (
                  <div className="mt-3 flex items-center gap-1.5 text-xs font-medium text-teal-300">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>Tamamlandı</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Level Breakdown */}
      <section className="space-y-4">
        <h2 className="font-display text-2xl font-bold text-white">
          Səviyyələr üzrə nəticələr
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {([
            DifficultyLevel.Easy,
            DifficultyLevel.Medium,
            DifficultyLevel.Hard,
          ] as DifficultyLevel[]).map((lvl) => {
            const stats = progress.levelStats[lvl];
            const lvlAccuracy =
              stats.completedCount > 0
                ? Math.round((stats.correctCount / stats.completedCount) * 100)
                : 0;
            return (
              <div key={lvl} className="glass-panel rounded-2xl p-5">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-lg font-bold text-white">
                    {LEVEL_META[lvl].labelAz}
                  </h3>
                  <button
                    type="button"
                    onClick={() => onStartLevel(lvl)}
                    className="text-xs font-semibold text-cyan-300 hover:text-cyan-200"
                  >
                    Oyna →
                  </button>
                </div>

                <dl className="mt-4 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-slate-400">Bitmiş raundlar</dt>
                    <dd className="font-mono-num font-semibold text-white">
                      {stats.playedRounds}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-slate-400">Ən yaxşı raund xalı</dt>
                    <dd className="font-mono-num font-semibold text-cyan-300">
                      {stats.bestRoundScore}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-slate-400">Düzgün / Cəmi</dt>
                    <dd className="font-mono-num font-semibold text-slate-200">
                      {stats.correctCount}/{stats.completedCount} ({lvlAccuracy}%)
                    </dd>
                  </div>
                </dl>
              </div>
            );
          })}
        </div>
      </section>

      {/* Confirmation Modal */}
      {confirmOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-dialog-title"
        >
          <div className="glass-panel-elevated w-full max-w-md rounded-3xl p-6">
            <h2
              id="reset-dialog-title"
              className="font-display text-xl font-bold text-white"
            >
              Tərəqqini sıfırlamaq istəyirsən?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Bu əməliyyat topladığın bütün xalları, tamamlanan tapşırıq sayını
              və qazanılmış nailiyyət nişanlarını siləcək. Bu addım geri
              qaytarıla bilməz.
            </p>
            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmOpen(false)}
                className="rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-slate-200 transition hover:bg-white/10"
              >
                Ləğv et
              </button>
              <button
                type="button"
                onClick={handleConfirmReset}
                className="inline-flex items-center gap-2 rounded-xl bg-rose-500 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-rose-400"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Bəli, sıfırla</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
