import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { LEARN_ELEMENTS } from '../data/elements';
import {
  computeExpectedSubscripts,
  formatMassNumber,
  toRoman,
} from '../utils/chemistryEngine';
import { BinaryFormula, RichFormulaText } from './FormulaDisplay';

interface CrissCrossExample {
  id: string;
  label: string;
  leftSymbol: string;
  leftNameAz: string;
  leftValency: number;
  rightSymbol: string;
  rightNameAz: string;
  rightValency: number;
  compoundNameAz: string;
}

const CRISS_CROSS_EXAMPLES: CrissCrossExample[] = [
  {
    id: 'al2o3',
    label: 'Al(III) + O(II)',
    leftSymbol: 'Al',
    leftNameAz: 'Alüminium',
    leftValency: 3,
    rightSymbol: 'O',
    rightNameAz: 'Oksigen',
    rightValency: 2,
    compoundNameAz: 'Alüminium oksid',
  },
  {
    id: 'cao',
    label: 'Ca(II) + O(II)',
    leftSymbol: 'Ca',
    leftNameAz: 'Kalsium',
    leftValency: 2,
    rightSymbol: 'O',
    rightNameAz: 'Oksigen',
    rightValency: 2,
    compoundNameAz: 'Kalsium oksid',
  },
  {
    id: 'mgcl2',
    label: 'Mg(II) + Cl(I)',
    leftSymbol: 'Mg',
    leftNameAz: 'Maqnezium',
    leftValency: 2,
    rightSymbol: 'Cl',
    rightNameAz: 'Xlor',
    rightValency: 1,
    compoundNameAz: 'Maqnezium xlorid',
  },
  {
    id: 'ca3n2',
    label: 'Ca(II) + N(III)',
    leftSymbol: 'Ca',
    leftNameAz: 'Kalsium',
    leftValency: 2,
    rightSymbol: 'N',
    rightNameAz: 'Azot',
    rightValency: 3,
    compoundNameAz: 'Kalsium nitrid',
  },
  {
    id: 'so3',
    label: 'S(VI) + O(II)',
    leftSymbol: 'S',
    leftNameAz: 'Kükürd',
    leftValency: 6,
    rightSymbol: 'O',
    rightNameAz: 'Oksigen',
    rightValency: 2,
    compoundNameAz: 'Kükürd(VI) oksid',
  },
];

interface ValencyLearnPageProps {
  onStartGame: () => void;
}

export const ValencyLearnPage: React.FC<ValencyLearnPageProps> = ({
  onStartGame,
}) => {
  const [selectedSymbol, setSelectedSymbol] = useState<string>('Al');
  const [selectedExampleId, setSelectedExampleId] = useState<string>('al2o3');

  const selectedElement =
    LEARN_ELEMENTS.find((el) => el.symbol === selectedSymbol) ??
    LEARN_ELEMENTS[0];

  const example =
    CRISS_CROSS_EXAMPLES.find((ex) => ex.id === selectedExampleId) ??
    CRISS_CROSS_EXAMPLES[0];

  const { expectedN1, expectedN2, gcdValue, rawN1, rawN2 } =
    computeExpectedSubscripts(example.leftValency, example.rightValency);

  return (
    <div className="space-y-10 pb-12">
      {/* Section Header & Core Explanation */}
      <section className="glass-panel-elevated rounded-3xl p-6 sm:p-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="space-y-4 lg:col-span-7">
            <p className="text-sm font-medium text-cyan-300">
              Kimya bələdçisi
            </p>
            <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">
              Valentlik nədir?
            </h1>
            <p className="text-base leading-relaxed text-slate-300">
              <strong className="text-white">Valentlik</strong> — bir kimyəvi
              element atomunun digər element atomlarının müəyyən sayını özünə
              birləşdirmə qabiliyyətidir. Sadə desək, valentlik atomun neçə
              kimyəvi rabitə yarada biləcəyini göstərir və Roma rəqəmləri ilə
              (I, II, III, IV, V, VI, VII) işarə olunur.
            </p>
            <div className="grid gap-4 pt-2 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <h2 className="font-display text-base font-semibold text-teal-300">
                  Sabit valentli elementlər
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                  H (I), Na (I), K (I), O (II), Mg (II), Ca (II), Zn (II) və Al
                  (III) demək olar bütün birləşmələrdə eyni valentlik göstərir.
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <h2 className="font-display text-base font-semibold text-violet-300">
                  Dəyişkən valentli elementlər
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                  Fe (II, III), C (II, IV), S (II, IV, VI), N (I–V) və P (III,
                  V) birləşmədən asılı olaraq fərqli valentliklər ala bilir.
                </p>
              </div>
            </div>
          </div>

          {/* Visual Criss-Cross Simulator */}
          <div className="rounded-2xl border border-white/10 bg-[#080D1F]/80 p-5 lg:col-span-5">
            <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3">
              <h2 className="font-display text-base font-semibold text-white">
                Çarpaz qayda sxemi
              </h2>
              <span className="text-xs text-cyan-300">
                {example.compoundNameAz}
              </span>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {CRISS_CROSS_EXAMPLES.map((ex) => (
                <button
                  key={ex.id}
                  type="button"
                  onClick={() => setSelectedExampleId(ex.id)}
                  className={`whitespace-nowrap rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                    ex.id === example.id
                      ? 'bg-cyan-400 text-slate-950'
                      : 'bg-white/5 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  {ex.label}
                </button>
              ))}
            </div>

            {/* Visual Crossing Diagram */}
            <div className="mt-5 flex flex-col items-center rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-5">
              <div className="grid w-full max-w-[260px] grid-cols-2 items-center text-center">
                <div>
                  <span className="font-mono-num text-sm font-bold text-cyan-300">
                    {toRoman(example.leftValency)}
                  </span>
                  <div className="font-display mt-1 text-3xl font-bold text-white">
                    {example.leftSymbol}
                  </div>
                </div>
                <div>
                  <span className="font-mono-num text-sm font-bold text-violet-300">
                    {toRoman(example.rightValency)}
                  </span>
                  <div className="font-display mt-1 text-3xl font-bold text-white">
                    {example.rightSymbol}
                  </div>
                </div>
              </div>

              {/* SVG Crossing Arrows */}
              <svg
                viewBox="0 0 220 56"
                className="my-1 h-12 w-52"
                aria-hidden="true"
              >
                <defs>
                  <marker
                    id="arrowCyan"
                    markerWidth="6"
                    markerHeight="6"
                    refX="5"
                    refY="3"
                    orient="auto"
                  >
                    <path d="M0,0 L6,3 L0,6 Z" fill="#22D3EE" />
                  </marker>
                  <marker
                    id="arrowViolet"
                    markerWidth="6"
                    markerHeight="6"
                    refX="5"
                    refY="3"
                    orient="auto"
                  >
                    <path d="M0,0 L6,3 L0,6 Z" fill="#A78BFA" />
                  </marker>
                </defs>
                <path
                  d="M 55 8 L 162 46"
                  stroke="#22D3EE"
                  strokeWidth="2"
                  fill="none"
                  markerEnd="url(#arrowCyan)"
                />
                <path
                  d="M 165 8 L 58 46"
                  stroke="#A78BFA"
                  strokeWidth="2"
                  fill="none"
                  markerEnd="url(#arrowViolet)"
                />
              </svg>

              <div className="flex items-center gap-3 text-sm text-slate-300">
                <span className="font-mono-num">
                  {example.leftSymbol}
                  <sub>{rawN1}</sub>
                  {example.rightSymbol}
                  <sub>{rawN2}</sub>
                </span>
                {gcdValue > 1 && (
                  <>
                    <span className="text-slate-500">÷ {gcdValue} →</span>
                  </>
                )}
                <span className="font-display text-2xl font-bold text-teal-300">
                  <BinaryFormula
                    leftSymbol={example.leftSymbol}
                    leftSubscript={expectedN1}
                    rightSymbol={example.rightSymbol}
                    rightSubscript={expectedN2}
                  />
                </span>
              </div>

              <p className="mt-3 text-center text-xs text-slate-400">
                {gcdValue > 1
                  ? `Hər iki indeks ƏBOB(${rawN1}, ${rawN2}) = ${gcdValue} ədədinə bölünür və 1 indeksi yazılmır.`
                  : '1 indeksi kimyəvi formulda yazılmır.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Element Grid (14 Required Elements) */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
              İnteraktiv element cədvəli
            </h2>
            <p className="mt-1 text-sm text-slate-300">
              İstənilən elementin üzərinə klikləyərək valentliyini, nisbi atom
              kütləsini və nümunə birləşmələrini öyrən.
            </p>
          </div>
          <button
            type="button"
            onClick={onStartGame}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-teal-400 px-4 py-2.5 text-sm font-bold text-slate-950 transition hover:brightness-105"
          >
            <span>Biliklərini oyunda yoxla</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Periodic-like Element Tiles */}
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-7 lg:col-span-7 lg:grid-cols-5">
            {LEARN_ELEMENTS.map((el) => {
              const isSelected = el.symbol === selectedElement.symbol;
              const tileRing =
                el.accentColor === 'cyan'
                  ? 'hover:border-cyan-400/50'
                  : el.accentColor === 'violet'
                  ? 'hover:border-violet-400/50'
                  : 'hover:border-teal-400/50';

              return (
                <button
                  key={el.symbol}
                  type="button"
                  onClick={() => setSelectedSymbol(el.symbol)}
                  className={`flex flex-col justify-between rounded-2xl border p-3.5 text-left transition ${tileRing} focus-visible:outline-2 focus-visible:outline-cyan-400 ${
                    isSelected
                      ? 'border-cyan-400 bg-cyan-400/15 shadow-lg shadow-cyan-500/15'
                      : 'border-white/10 bg-[#0E152E]/70'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] text-slate-400">
                    <span className="font-mono-num">{el.atomicNumber}</span>
                    <span className="font-mono-num">
                      {formatMassNumber(el.atomicMass)}
                    </span>
                  </div>
                  <div className="font-display my-1.5 text-2xl font-bold text-white">
                    {el.symbol}
                  </div>
                  <div className="truncate text-xs font-medium text-slate-300">
                    {el.nameAz}
                  </div>
                  <div className="font-mono-num mt-1 truncate text-[11px] text-cyan-300">
                    {el.valencies.join(', ')}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Element Detail Card */}
          <div className="glass-panel-elevated rounded-3xl p-6 lg:col-span-5">
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <p className="text-xs font-medium text-cyan-300">
                  {selectedElement.categoryAz} · Atom nömrəsi{' '}
                  {selectedElement.atomicNumber}
                </p>
                <h3 className="font-display mt-1 text-3xl font-bold text-white">
                  {selectedElement.nameAz}
                </h3>
                <p className="mt-1 text-sm text-slate-400">
                  {selectedElement.isFixedValency
                    ? 'Sabit valentli element'
                    : 'Dəyişkən valentli element'}
                </p>
              </div>

              <div className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-2xl border border-cyan-400/35 bg-cyan-400/10">
                <span className="font-display text-3xl font-bold text-white">
                  {selectedElement.symbol}
                </span>
                <span className="font-mono-num text-xs text-cyan-200">
                  Ar = {formatMassNumber(selectedElement.atomicMass)}
                </span>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5">
                <p className="text-xs text-slate-400">Valentlik(lər)</p>
                <p className="font-mono-num mt-1 text-lg font-bold text-cyan-300">
                  {selectedElement.valencies.join(', ')}
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5">
                <p className="text-xs text-slate-400">Nisbi atom kütləsi</p>
                <p className="font-mono-num mt-1 text-lg font-bold text-violet-300">
                  {formatMassNumber(selectedElement.atomicMass)}
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-2">
              <h4 className="text-xs font-semibold text-slate-300">
                Sadə izah
              </h4>
              <p className="text-sm leading-relaxed text-slate-200">
                {selectedElement.explanationAz}
              </p>
            </div>

            <div className="mt-5 space-y-2.5 border-t border-white/10 pt-4">
              <h4 className="text-xs font-semibold text-slate-300">
                Nümunə birləşmələr
              </h4>
              <div className="grid gap-2">
                {selectedElement.examples.map((ex, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm"
                  >
                    <span className="font-display text-base font-bold text-white">
                      <RichFormulaText formula={ex.formula} />
                    </span>
                    <span className="text-slate-300">{ex.nameAz}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
