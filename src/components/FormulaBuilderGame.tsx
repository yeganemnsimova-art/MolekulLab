import React, { useCallback, useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  HelpCircle,
  Home,
  Lightbulb,
  Minus,
  Plus,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { LEVEL_META, VALENCY_QUESTIONS } from '../data/questions';
import {
  AchievementId,
  DifficultyLevel,
  FormulaValidationResult,
  StudentProgress,
  ValencyQuestion,
} from '../types/chemistry';
import {
  computeExpectedSubscripts,
  formatMassNumber,
  lcm,
  toRoman,
  validateFormulaAttempt,
} from '../utils/chemistryEngine';
import { ACHIEVEMENTS } from '../utils/storage';
import { BinaryFormula } from './FormulaDisplay';

const QUESTIONS_PER_ROUND = 10;

interface FormulaBuilderGameProps {
  initialLevel: DifficultyLevel;
  progress: StudentProgress;
  onLevelChange: (level: DifficultyLevel) => void;
  onRecordQuestionResult: (payload: {
    level: DifficultyLevel;
    isCorrect: boolean;
    pointsEarned: number;
  }) => void;
  onCompleteRound: (payload: {
    level: DifficultyLevel;
    roundScore: number;
    correctCount: number;
    totalCount: number;
  }) => AchievementId[];
  onGoHome: () => void;
}

function buildRoundQuestions(
  level: DifficultyLevel,
  lastQuestionId?: string
): ValencyQuestion[] {
  const pool = [...VALENCY_QUESTIONS.filter((q) => q.level === level)];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  // Prevent repeating the exact last question consecutively across rounds
  if (lastQuestionId && pool.length > 1 && pool[0].id === lastQuestionId) {
    const swapIdx = Math.floor(Math.random() * (pool.length - 1)) + 1;
    [pool[0], pool[swapIdx]] = [pool[swapIdx], pool[0]];
  }
  return pool.slice(0, QUESTIONS_PER_ROUND);
}

function calculatePoints(attemptNumber: number, hintUsed: boolean): number {
  const base =
    attemptNumber === 1 ? 100 : attemptNumber === 2 ? 60 : attemptNumber === 3 ? 30 : 0;
  if (base === 0) return 0;
  if (!hintUsed) return base;
  return attemptNumber === 1 ? 75 : attemptNumber === 2 ? 45 : 20;
}

export const FormulaBuilderGame: React.FC<FormulaBuilderGameProps> = ({
  initialLevel,
  progress,
  onLevelChange,
  onRecordQuestionResult,
  onCompleteRound,
  onGoHome,
}) => {
  const [level, setLevel] = useState<DifficultyLevel>(initialLevel);
  const [questions, setQuestions] = useState<ValencyQuestion[]>(() =>
    buildRoundQuestions(initialLevel)
  );
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  const [leftSub, setLeftSub] = useState<number>(1);
  const [rightSub, setRightSub] = useState<number>(1);

  const [attemptsUsed, setAttemptsUsed] = useState<number>(0);
  const [hintUsed, setHintUsed] = useState<boolean>(false);
  const [showHintBox, setShowHintBox] = useState<boolean>(false);

  const [questionStatus, setQuestionStatus] = useState<
    'playing' | 'correct' | 'failed'
  >('playing');
  const [validation, setValidation] = useState<FormulaValidationResult | null>(
    null
  );
  const [lastPointsAwarded, setLastPointsAwarded] = useState<number>(0);

  const [roundScore, setRoundScore] = useState<number>(0);
  const [correctCount, setCorrectCount] = useState<number>(0);
  const [incorrectCount, setIncorrectCount] = useState<number>(0);
  const [roundFinished, setRoundFinished] = useState<boolean>(false);
  const [newlyUnlocked, setNewlyUnlocked] = useState<AchievementId[]>([]);

  const currentQuestion = questions[currentIndex];

  const startNewRound = useCallback(
    (targetLevel: DifficultyLevel) => {
      const lastId = questions[questions.length - 1]?.id;
      setLevel(targetLevel);
      onLevelChange(targetLevel);
      setQuestions(buildRoundQuestions(targetLevel, lastId));
      setCurrentIndex(0);
      setLeftSub(1);
      setRightSub(1);
      setAttemptsUsed(0);
      setHintUsed(false);
      setShowHintBox(false);
      setQuestionStatus('playing');
      setValidation(null);
      setLastPointsAwarded(0);
      setRoundScore(0);
      setCorrectCount(0);
      setIncorrectCount(0);
      setRoundFinished(false);
      setNewlyUnlocked([]);
    },
    [onLevelChange, questions]
  );

  // Sync if initialLevel prop changes from external navigation
  useEffect(() => {
    if (initialLevel !== level) {
      startNewRound(initialLevel);
    }
  }, [initialLevel]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleSelectLevel = (newLevel: DifficultyLevel) => {
    if (newLevel === level && !roundFinished) return;
    startNewRound(newLevel);
  };

  const handleCheckAnswer = () => {
    if (!currentQuestion || questionStatus !== 'playing') return;

    const nextAttempt = attemptsUsed + 1;
    const result = validateFormulaAttempt(currentQuestion, leftSub, rightSub);
    setValidation(result);
    setAttemptsUsed(nextAttempt);

    if (result.isCorrect) {
      const pts = calculatePoints(nextAttempt, hintUsed);
      setLastPointsAwarded(pts);
      setRoundScore((prev) => prev + pts);
      setCorrectCount((prev) => prev + 1);
      setQuestionStatus('correct');
      onRecordQuestionResult({
        level,
        isCorrect: true,
        pointsEarned: pts,
      });
    } else if (nextAttempt >= 3) {
      setLastPointsAwarded(0);
      setIncorrectCount((prev) => prev + 1);
      setQuestionStatus('failed');
      onRecordQuestionResult({
        level,
        isCorrect: false,
        pointsEarned: 0,
      });
    }
  };

  const handleNextQuestion = () => {
    if (currentIndex + 1 >= questions.length) {
      const unlocked = onCompleteRound({
        level,
        roundScore,
        correctCount,
        totalCount: questions.length,
      });
      setNewlyUnlocked(unlocked);
      setRoundFinished(true);
      return;
    }

    setCurrentIndex((prev) => prev + 1);
    setLeftSub(1);
    setRightSub(1);
    setAttemptsUsed(0);
    setHintUsed(false);
    setShowHintBox(false);
    setQuestionStatus('playing');
    setValidation(null);
    setLastPointsAwarded(0);
  };

  const handleUseHint = () => {
    if (questionStatus !== 'playing') return;
    setHintUsed(true);
    setShowHintBox(true);
  };

  const potentialPoints = calculatePoints(attemptsUsed + 1, hintUsed);

  // Compute helpful non-spoilery hint for current question
  const getSmartHintText = (q: ValencyQuestion): string => {
    const v1 = q.left.valency;
    const v2 = q.right.valency;
    const commonLcm = lcm(v1, v2);
    const { gcdValue } = computeExpectedSubscripts(v1, v2);

    if (v1 === v2) {
      return `Hər iki elementin valentliyi bərabərdir (${toRoman(v1)} və ${toRoman(v2)}). Eyni ədədə ixtisar etdikdə hər ikisinin indeksi 1 olur!`;
    }
    if (gcdValue > 1) {
      return `${q.left.symbol} (${toRoman(v1)}) və ${q.right.symbol} (${toRoman(v2)}) valentliklərinin ən kiçik ortaq bölünəni ${commonLcm}-dir. İndeksləri çarpaz yazdıqdan sonra ƏBOB(${v2}, ${v1}) = ${gcdValue} ədədinə bölməyi unutma.`;
    }
    return `Çarpaz qayda: ${q.left.symbol} elementinin valentliyi (${v1}) ${q.right.symbol} elementinin indeksinə, ${q.right.symbol} elementinin valentliyi (${v2}) isə ${q.left.symbol} elementinin indeksinə yazılır. Ümumi valentlik ${commonLcm} olmalıdır.`;
  };

  // Round Results Screen
  if (roundFinished) {
    const accuracy = Math.round((correctCount / questions.length) * 100);
    const bestOverall = Math.max(progress.bestScore, roundScore);

    let motivationAz =
      'Yaxşı cəhddir! Valentlik bölməsini təkrar edib yenidən sına, nəticən sürətlə yüksələcək.';
    if (accuracy === 100) {
      motivationAz =
        'Möhtəşəm! Bütün tapşırıqlara səhvsiz cavab verdin — əsl kimya ustasısan!';
    } else if (accuracy >= 80) {
      motivationAz =
        'Əla nəticə! Valentlik və çarpaz qaydanı çox yaxşı mənimsəmisən.';
    } else if (accuracy >= 50) {
      motivationAz =
        'Yaxşı gedirsən! İxtisar olunmuş indekslərə biraz daha diqqət etsən, 100% yığa bilərsən.';
    }

    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto max-w-3xl space-y-6 pb-12"
      >
        <div className="glass-panel-elevated rounded-3xl p-6 sm:p-8">
          <div className="text-center">
            <p className="text-sm font-medium text-cyan-300">
              Raund tamamlandı · {LEVEL_META[level].labelAz} səviyyəsi
            </p>
            <h1 className="font-display mt-2 text-3xl font-bold text-white sm:text-4xl">
              Oyun nəticələrin
            </h1>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
              {motivationAz}
            </p>
          </div>

          {/* 5 Metrics */}
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-5">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center">
              <p className="text-xs text-slate-400">Doğru cavablar</p>
              <p className="font-mono-num mt-1.5 text-2xl font-bold text-teal-300">
                {correctCount}
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center">
              <p className="text-xs text-slate-400">Səhv cavablar</p>
              <p className="font-mono-num mt-1.5 text-2xl font-bold text-rose-300">
                {incorrectCount}
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center">
              <p className="text-xs text-slate-400">Ümumi xal</p>
              <p className="font-mono-num mt-1.5 text-2xl font-bold text-cyan-300">
                {roundScore}
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center">
              <p className="text-xs text-slate-400">Dəqiqlik</p>
              <p className="font-mono-num mt-1.5 text-2xl font-bold text-violet-300">
                {accuracy}%
              </p>
            </div>
            <div className="col-span-2 rounded-2xl border border-white/10 bg-white/5 p-4 text-center sm:col-span-1">
              <p className="text-xs text-slate-400">Ən yaxşı xal</p>
              <p className="font-mono-num mt-1.5 text-2xl font-bold text-amber-300">
                {bestOverall}
              </p>
            </div>
          </div>

          {newlyUnlocked.length > 0 && (
            <div className="mt-6 rounded-2xl border border-cyan-400/25 bg-cyan-400/10 p-4">
              <p className="text-xs font-semibold text-cyan-200">
                Yeni nailiyyət qazanıldı:
              </p>
              <div className="mt-2 flex flex-wrap gap-3">
                {newlyUnlocked.map((id) => {
                  const def = ACHIEVEMENTS.find((a) => a.id === id);
                  if (!def) return null;
                  return (
                    <div
                      key={id}
                      className="rounded-xl border border-cyan-300/20 bg-slate-900/60 px-3.5 py-2 text-sm text-white"
                    >
                      <span className="font-semibold text-cyan-300">
                        {def.titleAz}
                      </span>
                      <span className="ml-2 text-xs text-slate-300">
                        {def.descriptionAz}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={() => startNewRound(level)}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-teal-400 px-6 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:brightness-105"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Yenidən oyna</span>
            </button>

            <button
              type="button"
              onClick={onGoHome}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:bg-white/10"
            >
              <Home className="h-4 w-4" />
              <span>Ana səhifəyə qayıt</span>
            </button>
          </div>
        </div>
      </motion.div>
    );
  }

  if (!currentQuestion) return null;

  const expected = computeExpectedSubscripts(
    currentQuestion.left.valency,
    currentQuestion.right.valency
  );

  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-12">
      {/* Level Selector + Round Progress Header */}
      <div className="glass-panel flex flex-col gap-4 rounded-2xl p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Çətinlik səviyyəsi">
          <span className="mr-1 text-xs font-medium text-slate-400">
            Səviyyə:
          </span>
          {([
            DifficultyLevel.Easy,
            DifficultyLevel.Medium,
            DifficultyLevel.Hard,
          ] as DifficultyLevel[]).map((lvl) => {
            const active = lvl === level;
            return (
              <button
                key={lvl}
                type="button"
                onClick={() => handleSelectLevel(lvl)}
                className={`whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-cyan-400 ${
                  active
                    ? 'bg-cyan-400 text-slate-950 shadow-sm'
                    : 'bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                {LEVEL_META[lvl].labelAz}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-4 text-sm">
          <div className="text-slate-300">
            <span className="font-mono-num font-semibold text-white">
              Tapşırıq {currentIndex + 1}/{questions.length}
            </span>
          </div>
          <span className="text-slate-600" aria-hidden="true">
            ·
          </span>
          <div className="text-slate-300">
            Xal:{' '}
            <span className="font-mono-num font-bold text-cyan-300">
              {roundScore}
            </span>
          </div>
          <span className="text-slate-600" aria-hidden="true">
            ·
          </span>
          <div className="text-slate-300">
            Qalan cəhd:{' '}
            <span className="font-mono-num font-semibold text-violet-300">
              {Math.max(0, 3 - attemptsUsed)}/3
            </span>
          </div>
        </div>
      </div>

      {/* Linear Progress Bar */}
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-teal-400 to-violet-400 transition-all duration-300"
          style={{
            width: `${((currentIndex + (questionStatus !== 'playing' ? 1 : 0)) / questions.length) * 100}%`,
          }}
        />
      </div>

      {/* Main Game Workspace */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left & Right Element Cards + Subscript Controls */}
        <div className="space-y-6 lg:col-span-7">
          <div className="grid gap-4 sm:grid-cols-2">
            {/* Element 1 Card */}
            <ElementControlCard
              label="1-ci element"
              symbol={currentQuestion.left.symbol}
              nameAz={currentQuestion.left.nameAz}
              valency={currentQuestion.left.valency}
              atomicMass={currentQuestion.left.atomicMass}
              subscript={leftSub}
              disabled={questionStatus !== 'playing'}
              accent="cyan"
              onChange={setLeftSub}
            />

            {/* Element 2 Card */}
            <ElementControlCard
              label="2-ci element"
              symbol={currentQuestion.right.symbol}
              nameAz={currentQuestion.right.nameAz}
              valency={currentQuestion.right.valency}
              atomicMass={currentQuestion.right.atomicMass}
              subscript={rightSub}
              disabled={questionStatus !== 'playing'}
              accent="violet"
              onChange={setRightSub}
            />
          </div>

          {/* Hint Drawer if activated */}
          <AnimatePresence>
            {showHintBox && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="rounded-2xl border border-amber-400/30 bg-amber-400/10 p-4 text-sm text-amber-100"
              >
                <div className="flex items-start gap-3">
                  <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
                  <div className="space-y-1">
                    <p className="font-semibold text-amber-200">İpucu</p>
                    <p className="leading-relaxed text-amber-100/90">
                      {getSmartHintText(currentQuestion)}
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Live Formula Stage & Validation Panel */}
        <div className="lg:col-span-5">
          <div className="glass-panel-elevated flex h-full flex-col justify-between rounded-3xl p-6">
            <div className="space-y-5">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Qurduğun formul</span>
                {questionStatus === 'playing' && (
                  <span className="font-mono-num text-cyan-300">
                    Potensial: +{potentialPoints} xal
                  </span>
                )}
              </div>

              {/* Big Live Formula Stage */}
              <div
                className={`relative flex flex-col items-center justify-center rounded-2xl border px-4 py-8 transition-colors ${
                  questionStatus === 'correct'
                    ? 'border-teal-400/50 bg-teal-500/10'
                    : questionStatus === 'failed'
                    ? 'border-rose-400/40 bg-rose-500/10'
                    : 'border-white/10 bg-[#080D1F]/80'
                }`}
              >
                <div className="font-display text-5xl font-bold tracking-tight text-white sm:text-6xl">
                  <BinaryFormula
                    leftSymbol={currentQuestion.left.symbol}
                    leftSubscript={leftSub}
                    rightSymbol={currentQuestion.right.symbol}
                    rightSubscript={rightSub}
                  />
                </div>

                <div className="mt-4 flex items-center gap-3 text-xs text-slate-300">
                  <span className="font-mono-num">
                    {leftSub} × {currentQuestion.left.symbol}
                  </span>
                  <span className="text-slate-600" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-mono-num">
                    {rightSub} × {currentQuestion.right.symbol}
                  </span>
                </div>
              </div>

              {/* Action Buttons when playing */}
              {questionStatus === 'playing' && (
                <div className="flex flex-col gap-2.5 sm:flex-row">
                  <button
                    type="button"
                    onClick={handleCheckAnswer}
                    className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-teal-400 px-5 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:brightness-105 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-cyan-300"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Cavabı yoxla</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleUseHint}
                    disabled={hintUsed}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-semibold text-slate-200 transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap"
                  >
                    <HelpCircle className="h-4 w-4 text-amber-300" />
                    <span>{hintUsed ? 'İpucu aktivdir' : 'İpucu al'}</span>
                  </button>
                </div>
              )}

              {/* Validation Feedback */}
              <AnimatePresence mode="wait">
                {validation && (
                  <motion.div
                    key={`${currentQuestion.id}-${attemptsUsed}-${questionStatus}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className={`rounded-2xl border p-4 text-sm ${
                      questionStatus === 'correct'
                        ? 'border-teal-400/35 bg-teal-400/10 text-teal-50'
                        : questionStatus === 'failed'
                        ? 'border-rose-400/35 bg-rose-400/10 text-rose-50'
                        : 'border-amber-400/35 bg-amber-400/10 text-amber-50'
                    }`}
                  >
                    {questionStatus === 'correct' && (
                      <div className="space-y-3">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2 font-bold text-teal-200">
                            <CheckCircle2 className="h-5 w-5 shrink-0 text-teal-300" />
                            <span>{validation.feedbackTitleAz}</span>
                          </div>
                          <span className="font-mono-num shrink-0 font-bold text-cyan-300">
                            +{lastPointsAwarded} xal
                          </span>
                        </div>

                        <div className="rounded-xl bg-slate-950/50 p-3 text-xs leading-relaxed text-slate-200">
                          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2">
                            <span className="font-semibold text-white">
                              {currentQuestion.compoundNameAz ?? 'Birləşmə'}
                            </span>
                            <span className="font-mono-num text-cyan-300">
                              Mr = {formatMassNumber(validation.molecularMass)}
                            </span>
                          </div>
                          <p className="font-mono-num mt-2 text-slate-300">
                            Mr = {expected.expectedN1}×
                            {formatMassNumber(currentQuestion.left.atomicMass)} +{' '}
                            {expected.expectedN2}×
                            {formatMassNumber(currentQuestion.right.atomicMass)} ={' '}
                            {formatMassNumber(validation.molecularMass)}
                          </p>
                        </div>

                        <div className="space-y-1.5 text-xs leading-relaxed text-slate-200">
                          <p className="font-semibold text-teal-200">
                            Çarpaz qayda ilə izahı:
                          </p>
                          {validation.stepsAz.map((step, i) => (
                            <p key={i}>{step}</p>
                          ))}
                        </div>
                      </div>
                    )}

                    {questionStatus === 'playing' && !validation.isCorrect && (
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 font-bold text-amber-200">
                          <XCircle className="h-5 w-5 shrink-0 text-amber-300" />
                          <span>{validation.feedbackTitleAz}</span>
                        </div>
                        <p className="text-xs leading-relaxed text-amber-100/90">
                          {validation.feedbackDetailAz}
                        </p>
                        <p className="text-xs font-medium text-amber-200">
                          İndeksləri dəyişib yenidən yoxla ({3 - attemptsUsed}{' '}
                          cəhdin qaldı).
                        </p>
                      </div>
                    )}

                    {questionStatus === 'failed' && (
                      <div className="space-y-3">
                        <div className="flex items-center gap-2 font-bold text-rose-200">
                          <XCircle className="h-5 w-5 shrink-0 text-rose-300" />
                          <span>3 cəhd tamamlandı — düzgün həll:</span>
                        </div>

                        <div className="flex items-center justify-between rounded-xl bg-slate-950/60 px-4 py-3">
                          <div>
                            <p className="text-xs text-slate-400">Düzgün formul</p>
                            <p className="font-display text-2xl font-bold text-white">
                              <BinaryFormula
                                leftSymbol={currentQuestion.left.symbol}
                                leftSubscript={expected.expectedN1}
                                rightSymbol={currentQuestion.right.symbol}
                                rightSubscript={expected.expectedN2}
                              />
                            </p>
                          </div>
                          <div className="text-right text-xs">
                            <p className="font-medium text-slate-200">
                              {currentQuestion.compoundNameAz}
                            </p>
                            <p className="font-mono-num mt-0.5 text-cyan-300">
                              Mr = {formatMassNumber(validation.molecularMass)}
                            </p>
                          </div>
                        </div>

                        <div className="space-y-1.5 text-xs leading-relaxed text-slate-200">
                          {validation.stepsAz.map((step, i) => (
                            <p key={i}>{step}</p>
                          ))}
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Next Question CTA */}
            {questionStatus !== 'playing' && (
              <button
                type="button"
                onClick={handleNextQuestion}
                className="mt-5 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 to-cyan-400 px-5 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-violet-500/20 transition hover:brightness-105"
              >
                <span>
                  {currentIndex + 1 >= questions.length
                    ? 'Nəticələri gör'
                    : 'Növbəti tapşırıq'}
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

interface ElementControlCardProps {
  label: string;
  symbol: string;
  nameAz: string;
  valency: number;
  atomicMass: number;
  subscript: number;
  disabled: boolean;
  accent: 'cyan' | 'violet';
  onChange: (nextVal: number) => void;
}

const ElementControlCard: React.FC<ElementControlCardProps> = ({
  label,
  symbol,
  nameAz,
  valency,
  atomicMass,
  subscript,
  disabled,
  accent,
  onChange,
}) => {
  const accentRing =
    accent === 'cyan'
      ? 'border-cyan-400/25 bg-cyan-400/10 text-cyan-300'
      : 'border-violet-400/25 bg-violet-400/10 text-violet-300';

  const activeBtn =
    accent === 'cyan'
      ? 'bg-cyan-400 text-slate-950'
      : 'bg-violet-400 text-slate-950';

  return (
    <div className="glass-panel flex flex-col justify-between rounded-3xl p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-slate-400">{label}</p>
          <h3 className="font-display mt-1 text-xl font-bold text-white">
            {nameAz}
          </h3>
          <p className="font-mono-num mt-1 text-xs text-slate-400">
            Ar = {formatMassNumber(atomicMass)}
          </p>
        </div>

        <div
          className={`flex h-16 w-16 flex-col items-center justify-center rounded-2xl border ${accentRing}`}
        >
          <span className="font-display text-2xl font-bold text-white">
            {symbol}
          </span>
          <span className="font-mono-num text-xs font-semibold">
            {toRoman(valency)}
          </span>
        </div>
      </div>

      {/* Subscript Stepper & Direct 1-6 Picker */}
      <div className="mt-6 space-y-3 border-t border-white/10 pt-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-slate-300">
            İndeks seçimi (1–6)
          </span>
          <span className="font-mono-num text-xs text-slate-400">
            Seçilən: <strong className="text-white">{subscript}</strong>
          </span>
        </div>

        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            disabled={disabled || subscript <= 1}
            onClick={() => onChange(Math.max(1, subscript - 1))}
            aria-label={`${nameAz} indeksini azalt`}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Minus className="h-4 w-4" />
          </button>

          <div className="font-mono-num text-2xl font-bold text-white">
            {subscript}
          </div>

          <button
            type="button"
            disabled={disabled || subscript >= 6}
            onClick={() => onChange(Math.min(6, subscript + 1))}
            aria-label={`${nameAz} indeksini artır`}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-6 gap-1.5 pt-1">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <button
              key={n}
              type="button"
              disabled={disabled}
              onClick={() => onChange(n)}
              className={`font-mono-num h-9 rounded-lg text-xs font-semibold transition focus-visible:outline-2 focus-visible:outline-cyan-400 disabled:cursor-not-allowed disabled:opacity-50 ${
                subscript === n
                  ? activeBtn
                  : 'bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              {n}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
