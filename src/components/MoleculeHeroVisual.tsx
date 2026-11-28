import React, { useState } from 'react';
import { motion } from 'motion/react';
import { RichFormulaText } from './FormulaDisplay';

interface ShowcaseMolecule {
  id: string;
  formula: string;
  nameAz: string;
  valencyNoteAz: string;
  massLabel: string;
  atoms: Array<{
    id: string;
    symbol: string;
    x: number;
    y: number;
    r: number;
    fill: string;
    stroke: string;
    textColor: string;
  }>;
  bonds: Array<{
    x1: number;
    y1: number;
    x2: number;
    y2: number;
    double?: boolean;
  }>;
}

const SHOWCASE_MOLECULES: ShowcaseMolecule[] = [
  {
    id: 'al2o3',
    formula: 'Al₂O₃',
    nameAz: 'Alüminium oksid',
    valencyNoteAz: 'Al(III) + O(II)',
    massLabel: 'Mr = 102',
    atoms: [
      { id: 'o1', symbol: 'O', x: 96, y: 112, r: 22, fill: '#311D5E', stroke: '#A78BFA', textColor: '#EDE9FE' },
      { id: 'al1', symbol: 'Al', x: 168, y: 162, r: 28, fill: '#0F334D', stroke: '#22D3EE', textColor: '#CFFAFE' },
      { id: 'o2', symbol: 'O', x: 240, y: 112, r: 22, fill: '#311D5E', stroke: '#A78BFA', textColor: '#EDE9FE' },
      { id: 'al2', symbol: 'Al', x: 312, y: 162, r: 28, fill: '#0F334D', stroke: '#22D3EE', textColor: '#CFFAFE' },
      { id: 'o3', symbol: 'O', x: 384, y: 112, r: 22, fill: '#311D5E', stroke: '#A78BFA', textColor: '#EDE9FE' },
    ],
    bonds: [
      { x1: 96, y1: 112, x2: 168, y2: 162, double: true },
      { x1: 168, y1: 162, x2: 240, y2: 112 },
      { x1: 240, y1: 112, x2: 312, y2: 162 },
      { x1: 312, y1: 162, x2: 384, y2: 112, double: true },
    ],
  },
  {
    id: 'h2o',
    formula: 'H₂O',
    nameAz: 'Su molekulu',
    valencyNoteAz: 'H(I) + O(II)',
    massLabel: 'Mr = 18',
    atoms: [
      { id: 'o', symbol: 'O', x: 240, y: 118, r: 32, fill: '#311D5E', stroke: '#A78BFA', textColor: '#EDE9FE' },
      { id: 'h1', symbol: 'H', x: 146, y: 196, r: 22, fill: '#0D3B44', stroke: '#2DD4BF', textColor: '#CCFBF1' },
      { id: 'h2', symbol: 'H', x: 334, y: 196, r: 22, fill: '#0D3B44', stroke: '#2DD4BF', textColor: '#CCFBF1' },
    ],
    bonds: [
      { x1: 146, y1: 196, x2: 240, y2: 118 },
      { x1: 240, y1: 118, x2: 334, y2: 196 },
    ],
  },
  {
    id: 'co2',
    formula: 'CO₂',
    nameAz: 'Karbon(IV) oksid',
    valencyNoteAz: 'C(IV) + O(II)',
    massLabel: 'Mr = 44',
    atoms: [
      { id: 'o1', symbol: 'O', x: 120, y: 150, r: 25, fill: '#311D5E', stroke: '#A78BFA', textColor: '#EDE9FE' },
      { id: 'c', symbol: 'C', x: 240, y: 150, r: 30, fill: '#0F334D', stroke: '#22D3EE', textColor: '#CFFAFE' },
      { id: 'o2', symbol: 'O', x: 360, y: 150, r: 25, fill: '#311D5E', stroke: '#A78BFA', textColor: '#EDE9FE' },
    ],
    bonds: [
      { x1: 120, y1: 150, x2: 240, y2: 150, double: true },
      { x1: 240, y1: 150, x2: 360, y2: 150, double: true },
    ],
  },
  {
    id: 'ch4',
    formula: 'CH₄',
    nameAz: 'Metan',
    valencyNoteAz: 'C(IV) + H(I)',
    massLabel: 'Mr = 16',
    atoms: [
      { id: 'c', symbol: 'C', x: 240, y: 150, r: 30, fill: '#0F334D', stroke: '#22D3EE', textColor: '#CFFAFE' },
      { id: 'h1', symbol: 'H', x: 240, y: 62, r: 20, fill: '#0D3B44', stroke: '#2DD4BF', textColor: '#CCFBF1' },
      { id: 'h2', symbol: 'H', x: 144, y: 198, r: 20, fill: '#0D3B44', stroke: '#2DD4BF', textColor: '#CCFBF1' },
      { id: 'h3', symbol: 'H', x: 336, y: 198, r: 20, fill: '#0D3B44', stroke: '#2DD4BF', textColor: '#CCFBF1' },
      { id: 'h4', symbol: 'H', x: 240, y: 238, r: 20, fill: '#0D3B44', stroke: '#2DD4BF', textColor: '#CCFBF1' },
    ],
    bonds: [
      { x1: 240, y1: 150, x2: 240, y2: 62 },
      { x1: 240, y1: 150, x2: 144, y2: 198 },
      { x1: 240, y1: 150, x2: 336, y2: 198 },
      { x1: 240, y1: 150, x2: 240, y2: 238 },
    ],
  },
];

export const MoleculeHeroVisual: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('al2o3');
  const active =
    SHOWCASE_MOLECULES.find((m) => m.id === selectedId) ?? SHOWCASE_MOLECULES[0];

  return (
    <div className="glass-panel-elevated relative overflow-hidden rounded-3xl p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <p className="text-xs font-medium text-cyan-300">İnteraktiv molekul modeli</p>
          <div className="mt-1 flex items-baseline gap-2.5">
            <span className="font-display text-2xl font-bold text-white">
              <RichFormulaText formula={active.formula} />
            </span>
            <span className="text-sm text-slate-300">{active.nameAz}</span>
          </div>
        </div>
        <div className="text-right text-xs text-slate-400">
          <div className="font-mono-num text-slate-200">{active.valencyNoteAz}</div>
          <div className="font-mono-num mt-0.5 text-teal-300">{active.massLabel}</div>
        </div>
      </div>

      {/* SVG Orbital & Molecule Canvas */}
      <div className="relative my-3 flex items-center justify-center">
        <svg
          viewBox="0 0 480 290"
          className="h-60 w-full max-w-[480px] sm:h-72"
          role="img"
          aria-label={`${active.nameAz} molekul strukturu`}
        >
          <defs>
            <radialGradient id="heroGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(34, 211, 238, 0.22)" />
              <stop offset="60%" stopColor="rgba(139, 92, 246, 0.08)" />
              <stop offset="100%" stopColor="rgba(7, 11, 25, 0)" />
            </radialGradient>
            <linearGradient id="bondGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#A78BFA" stopOpacity="0.8" />
            </linearGradient>
          </defs>

          <circle cx="240" cy="148" r="135" fill="url(#heroGlow)" />

          {/* Subtle orbital rings */}
          <g className="animate-orbit-slow" style={{ transformOrigin: '240px 148px' }}>
            <ellipse
              cx="240"
              cy="148"
              rx="182"
              ry="72"
              fill="none"
              stroke="rgba(34, 211, 238, 0.16)"
              strokeWidth="1"
              strokeDasharray="5 7"
            />
            <circle cx="422" cy="148" r="3.5" fill="#22D3EE" opacity="0.8" />
          </g>

          <g className="animate-orbit-reverse" style={{ transformOrigin: '240px 148px' }}>
            <ellipse
              cx="240"
              cy="148"
              rx="154"
              ry="104"
              fill="none"
              stroke="rgba(167, 139, 250, 0.16)"
              strokeWidth="1"
              strokeDasharray="4 8"
              transform="rotate(-18 240 148)"
            />
            <circle cx="96" cy="196" r="3" fill="#A78BFA" opacity="0.8" />
          </g>

          {/* Chemical bonds */}
          {active.bonds.map((bond, i) => {
            const dx = bond.x2 - bond.x1;
            const dy = bond.y2 - bond.y1;
            const len = Math.hypot(dx, dy) || 1;
            const nx = (-dy / len) * 4.5;
            const ny = (dx / len) * 4.5;

            if (bond.double) {
              return (
                <g key={`${active.id}-b-${i}`}>
                  <line
                    x1={bond.x1 + nx}
                    y1={bond.y1 + ny}
                    x2={bond.x2 + nx}
                    y2={bond.y2 + ny}
                    stroke="url(#bondGrad)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <line
                    x1={bond.x1 - nx}
                    y1={bond.y1 - ny}
                    x2={bond.x2 - nx}
                    y2={bond.y2 - ny}
                    stroke="url(#bondGrad)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </g>
              );
            }
            return (
              <line
                key={`${active.id}-b-${i}`}
                x1={bond.x1}
                y1={bond.y1}
                x2={bond.x2}
                y2={bond.y2}
                stroke="url(#bondGrad)"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
            );
          })}

          {/* Atoms */}
          {active.atoms.map((atom, idx) => (
            <motion.g
              key={`${active.id}-${atom.id}`}
              initial={{ scale: 0.75, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.25, delay: idx * 0.04 }}
              className="animate-float-slow"
              style={{ animationDelay: `${idx * 0.6}s` }}
            >
              <circle
                cx={atom.x}
                cy={atom.y}
                r={atom.r + 6}
                fill={atom.stroke}
                opacity="0.14"
              />
              <circle
                cx={atom.x}
                cy={atom.y}
                r={atom.r}
                fill={atom.fill}
                stroke={atom.stroke}
                strokeWidth="2.2"
              />
              <text
                x={atom.x}
                y={atom.y + 6}
                textAnchor="middle"
                fill={atom.textColor}
                fontSize={atom.r > 25 ? '18' : '15'}
                fontWeight="700"
                fontFamily="Bricolage Grotesque, Manrope, sans-serif"
              >
                {atom.symbol}
              </text>
            </motion.g>
          ))}
        </svg>
      </div>

      {/* Molecule switcher controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3.5">
        <span className="text-xs text-slate-400">Nümunə seç:</span>
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Molekul nümunələri">
          {SHOWCASE_MOLECULES.map((mol) => {
            const isSelected = mol.id === active.id;
            return (
              <button
                key={mol.id}
                type="button"
                onClick={() => setSelectedId(mol.id)}
                className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 ${
                  isSelected
                    ? 'bg-cyan-400/20 text-cyan-200 ring-1 ring-cyan-400/50'
                    : 'bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <RichFormulaText formula={mol.formula} />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
