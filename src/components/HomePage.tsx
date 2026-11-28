import React from 'react';
import { ArrowRight, BookOpen, Calculator, Trophy } from 'lucide-react';
import { LEVEL_META } from '../data/questions';
import { DifficultyLevel, NavPage, StudentProgress } from '../types/chemistry';
import { MoleculeHeroVisual } from './MoleculeHeroVisual';

interface HomePageProps {
  progress: StudentProgress;
  onStartGame: (level?: DifficultyLevel) => void;
  onNavigate: (page: NavPage) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  progress,
  onStartGame,
  onNavigate,
}) => {
  const currentLevelLabel = LEVEL_META[progress.currentLevel].labelAz;

  return (
    <div className="space-y-12 pb-12">
      {/* Hero Split */}
      <section className="grid items-center gap-8 pt-4 lg:grid-cols-12 lg:gap-10">
        <div className="space-y-6 lg:col-span-6">
          <div className="text-sm font-medium text-cyan-300">
            MolekulLab — Formulanı qur!
          </div>

          <h1
            className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]"
            style={{ textWrap: 'balance' }}
          >
            Elementləri birləşdir, formulunu qur, kimyanı kəşf et!
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Valentlik qaydalarını öyrən, kimyəvi formulaları qur və biliklərini
            interaktiv tapşırıqlarla yoxla.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            <button
              type="button"
              onClick={() => onStartGame()}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 via-teal-400 to-cyan-300 px-6 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-500/25 transition hover:brightness-105 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
            >
              <span>Oyuna başla</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate(NavPage.Learn)}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:bg-white/10 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
            >
              <BookOpen className="h-4 w-4 text-violet-300" />
              <span>Valentliyi öyrən</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <MoleculeHeroVisual />
        </div>
      </section>

      {/* Live Student Progress Summary Strip */}
      <section aria-label="Şagird nəticələri">
        <div className="glass-panel grid grid-cols-1 divide-y divide-white/10 rounded-2xl sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="px-6 py-5">
            <p className="text-xs font-medium text-slate-400">Ən yaxşı xal</p>
            <p className="font-mono-num mt-1.5 text-3xl font-semibold text-cyan-300">
              {progress.bestScore}
            </p>
          </div>
          <div className="px-6 py-5">
            <p className="text-xs font-medium text-slate-400">
              Tamamlanan tapşırıq
            </p>
            <p className="font-mono-num mt-1.5 text-3xl font-semibold text-violet-300">
              {progress.completedChallenges}
            </p>
          </div>
          <div className="px-6 py-5">
            <p className="text-xs font-medium text-slate-400">Cari səviyyə</p>
            <p className="font-display mt-1.5 text-3xl font-semibold text-teal-300">
              {currentLevelLabel}
            </p>
          </div>
        </div>
      </section>

      {/* Challenge Levels Quick Selection */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
              Səviyyəni seç və başla
            </h2>
            <p className="mt-1 text-sm text-slate-300">
              Hər raundda 10 təsadüfi tapşırıq verilir. İlk cəhddə doğru cavab +100 xal qazandırır.
            </p>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {([
            DifficultyLevel.Easy,
            DifficultyLevel.Medium,
            DifficultyLevel.Hard,
          ] as DifficultyLevel[]).map((lvl) => {
            const meta = LEVEL_META[lvl];
            const stats = progress.levelStats[lvl];
            const accentClass =
              lvl === DifficultyLevel.Easy
                ? 'text-teal-300 hover:border-teal-400/40'
                : lvl === DifficultyLevel.Medium
                ? 'text-cyan-300 hover:border-cyan-400/40'
                : 'text-violet-300 hover:border-violet-400/40';

            return (
              <button
                key={lvl}
                type="button"
                onClick={() => onStartGame(lvl)}
                className={`glass-panel group flex flex-col justify-between rounded-2xl p-6 text-left transition duration-200 hover:-translate-y-0.5 ${accentClass}`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>{meta.valencyRangeAz}</span>
                    <span className="font-mono-num">
                      Ən yaxşı: {stats.bestRoundScore}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    {meta.labelAz}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-300">
                    {meta.shortDescAz}
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-2 text-sm font-semibold">
                  <span>Bu səviyyədə oyna</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Secondary Tools Row */}
      <section className="grid gap-5 md:grid-cols-2">
        <button
          type="button"
          onClick={() => onNavigate(NavPage.Analyzer)}
          className="glass-panel group flex items-start gap-4 rounded-2xl p-6 text-left transition hover:border-cyan-400/35"
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-400/15 text-cyan-300">
            <Calculator className="h-5 w-5" />
          </div>
          <div className="space-y-1.5">
            <h3 className="font-display text-lg font-semibold text-white group-hover:text-cyan-200">
              Formulanı analiz et
            </h3>
            <p className="text-sm leading-relaxed text-slate-300">
              H₂SO₄, Ca(OH)₂ və ya Al₂(SO₄)₃ kimi istənilən formulu yaz, atom sayını,
              nisbi molekul kütləsini (Mr) və elementlərin kütlə payını hesabla.
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate(NavPage.Progress)}
          className="glass-panel group flex items-start gap-4 rounded-2xl p-6 text-left transition hover:border-violet-400/35"
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-400/15 text-violet-300">
            <Trophy className="h-5 w-5" />
          </div>
          <div className="space-y-1.5">
            <h3 className="font-display text-lg font-semibold text-white group-hover:text-violet-200">
              Nailiyyətlərim və statistika
            </h3>
            <p className="text-sm leading-relaxed text-slate-300">
              Topladığın xalları, dəqiqlik faizini və qazandığın kimya nişanlarını
              izlə.
            </p>
          </div>
        </button>
      </section>
    </div>
  );
};
