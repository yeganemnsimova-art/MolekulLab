import React from 'react';
import { buildFormattedSegments, normalizeFormulaInput } from '../utils/chemistryEngine';

interface BinaryFormulaProps {
  leftSymbol: string;
  leftSubscript: number;
  rightSymbol: string;
  rightSubscript: number;
  className?: string;
  subClassName?: string;
}

export const BinaryFormula: React.FC<BinaryFormulaProps> = ({
  leftSymbol,
  leftSubscript,
  rightSymbol,
  rightSubscript,
  className = '',
  subClassName = 'text-[0.65em] align-sub font-semibold',
}) => {
  return (
    <span className={`inline-flex items-baseline tracking-tight ${className}`}>
      <span>{leftSymbol}</span>
      {leftSubscript > 1 && <sub className={subClassName}>{leftSubscript}</sub>}
      <span>{rightSymbol}</span>
      {rightSubscript > 1 && <sub className={subClassName}>{rightSubscript}</sub>}
    </span>
  );
};

interface RichFormulaTextProps {
  formula: string;
  className?: string;
  subClassName?: string;
}

export const RichFormulaText: React.FC<RichFormulaTextProps> = ({
  formula,
  className = '',
  subClassName = 'text-[0.68em] align-sub font-semibold',
}) => {
  const normalized = normalizeFormulaInput(formula);
  const segments = buildFormattedSegments(normalized);

  return (
    <span className={`inline-flex items-baseline ${className}`}>
      {segments.map((seg, idx) =>
        seg.type === 'sub' ? (
          <sub key={idx} className={subClassName}>
            {seg.value}
          </sub>
        ) : (
          <span key={idx}>{seg.value}</span>
        )
      )}
    </span>
  );
};
