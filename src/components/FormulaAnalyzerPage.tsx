import React, { useState } from 'react';
import { AlertCircle, Calculator, Sparkles } from 'lucide-react';
import { FormulaAnalysisResult } from '../types/chemistry';
import { formatMassNumber, parseChemicalFormula } from '../utils/chemistryEngine';
import { RichFormulaText } from './FormulaDisplay';

const SAMPLE_FORMULAS = [
  'H₂O',
  'CO₂',
  'NaCl',
  'CaCO₃',
  'H₂SO₄',
  'Ca(OH)₂',
  'Al₂(SO₄)₃',
];

const BAR_COLORS = [
  'bg-cyan-400',
  'bg-violet-400',
  'bg-teal-400',
  'bg-sky-400',
  'bg-indigo-400',
];

export const FormulaAnalyzerPage: React.FC = () => {
  const [input, setInput] = useState<string>('Al₂(SO₄)₃');
  const [result, setResult] = useState<FormulaAnalysisResult>(() =>
    parseChemicalFormula('Al₂(SO₄)₃')
  );

  const handleAnalyze = (formulaToParse?: string) => {
    const target = formulaToParse ?? input;
    if (formulaToParse !== undefined) {
      setInput(formulaToParse);
    }
    setResult(parseChemicalFormula(target));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleAnalyze();
  };

  return (
    <div className="mx-auto max-w-4xl space-y-8 pb-12">
      {/* Header & Input Card */}
      <section className="glass-panel-elevated rounded-3xl p-6 sm:p-8">
        <div className="space-y-2">
          <p className="text-sm font-medium text-cyan-300">
            Molekul kütləsi və tərkib kalkulyatoru
          </p>
          <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">
            Formulanı analiz et
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            İstənilən kimyəvi formulu daxil et (mötərizəli formullar da daxil
            olmaqla). Sistem atom saylarını, nisbi molekul kütləsini (Mr) və
            elementlərin kütlə payını hesablayacaq.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row">
            <label htmlFor="formula-input" className="sr-only">
              Kimyəvi formul
            </label>
            <input
              id="formula-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Məsələn: H2SO4, Ca(OH)2, Al2(SO4)3"
              className="font-mono-num min-h-[48px] flex-1 rounded-xl border border-white/15 bg-[#080D1F]/90 px-4 py-3 text-base text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-teal-400 px-6 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:brightness-105 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-cyan-300"
            >
              <Calculator className="h-4 w-4" />
              <span>Hesabla</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-slate-400">Nümunələr:</span>
            {SAMPLE_FORMULAS.map((sample) => (
              <button
                key={sample}
                type="button"
                onClick={() => handleAnalyze(sample)}
                className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-cyan-400/40 hover:bg-white/10 hover:text-white"
              >
                <RichFormulaText formula={sample} />
              </button>
            ))}
          </div>
        </form>
      </section>

      {/* Error State */}
      {!result.ok && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-2xl border border-rose-400/40 bg-rose-500/10 p-5 text-sm text-rose-100"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-300" />
          <div>
            <p className="font-semibold text-rose-200">
              Formul təhlil edilə bilmədi
            </p>
            <p className="mt-1 leading-relaxed">{result.errorAz}</p>
          </div>
        </div>
      )}

      {/* Analysis Result */}
      {result.ok && (
        <section className="space-y-6">
          {/* Summary KPI Row */}
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="glass-panel rounded-2xl p-5">
              <p className="text-xs text-slate-400">Təhlil edilən formul</p>
              <p className="font-display mt-2 text-3xl font-bold text-white">
                {result.formattedSegments.map((seg, i) =>
                  seg.type === 'sub' ? (
                    <sub key={i} className="text-[0.65em] align-sub">
                      {seg.value}
                    </sub>
                  ) : (
                    <span key={i}>{seg.value}</span>
                  )
                )}
              </p>
            </div>

            <div className="glass-panel rounded-2xl p-5">
              <p className="text-xs text-slate-400">Ümumi atom sayı</p>
              <p className="font-mono-num mt-2 text-3xl font-bold text-violet-300">
                {result.totalAtoms}
              </p>
            </div>

            <div className="glass-panel rounded-2xl p-5">
              <p className="text-xs text-slate-400">
                Nisbi molekul kütləsi (Mr)
              </p>
              <p className="font-mono-num mt-2 text-3xl font-bold text-cyan-300">
                {formatMassNumber(result.molecularMass)}
              </p>
            </div>
          </div>

          {/* Calculation Formula Breakdown */}
          <div className="glass-panel rounded-2xl p-5 sm:p-6">
            <div className="flex items-center gap-2 text-xs font-semibold text-cyan-300">
              <Sparkles className="h-4 w-4" />
              <span>Hesablama qaydası</span>
            </div>
            <p className="font-mono-num mt-2 text-sm leading-relaxed text-slate-200">
              Mr ={' '}
              {result.elements
                .map(
                  (el) =>
                    `${el.count} × ${formatMassNumber(el.atomicMass)} (${el.symbol})`
                )
                .join(' + ')}{' '}
              ={' '}
              <strong className="text-cyan-300">
                {formatMassNumber(result.molecularMass)}
              </strong>
            </p>
          </div>

          {/* Detailed Element Table & Mass Percentage Bars */}
          <div className="glass-panel-elevated overflow-hidden rounded-3xl">
            <div className="border-b border-white/10 px-6 py-4">
              <h2 className="font-display text-lg font-bold text-white">
                Element tərkibi və kütlə payı
              </h2>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-xs text-slate-400">
                    <th className="px-6 py-3.5 font-medium">Element</th>
                    <th className="px-6 py-3.5 font-medium">Atom sayı</th>
                    <th className="px-6 py-3.5 font-medium">
                      Atom kütləsi (Ar)
                    </th>
                    <th className="px-6 py-3.5 font-medium">Ümumi kütlə</th>
                    <th className="px-6 py-3.5 font-medium">Kütlə payı (%)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {result.elements.map((el, idx) => {
                    const barColor = BAR_COLORS[idx % BAR_COLORS.length];
                    return (
                      <tr key={el.symbol} className="hover:bg-white/[0.02]">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <span className="font-display inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-sm font-bold text-white">
                              {el.symbol}
                            </span>
                            <span className="font-medium text-slate-200">
                              {el.nameAz}
                            </span>
                          </div>
                        </td>
                        <td className="font-mono-num px-6 py-4 font-semibold text-white">
                          {el.count}
                        </td>
                        <td className="font-mono-num px-6 py-4 text-slate-300">
                          {formatMassNumber(el.atomicMass)}
                        </td>
                        <td className="font-mono-num px-6 py-4 text-slate-200">
                          {formatMassNumber(el.totalElementMass)}
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex min-w-[140px] items-center gap-3">
                            <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/10">
                              <div
                                className={`h-full rounded-full ${barColor}`}
                                style={{ width: `${el.massPercent}%` }}
                              />
                            </div>
                            <span className="font-mono-num w-14 text-right font-semibold text-cyan-200">
                              {el.massPercent.toFixed(1)}%
                            </span>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
