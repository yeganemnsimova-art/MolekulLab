import { ATOMIC_MASS_TABLE } from '../data/elements';
import {
  FormulaAnalysisResult,
  FormulaValidationResult,
  ParsedElementBreakdown,
  ValencyQuestion,
} from '../types/chemistry';

export function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

export function lcm(a: number, b: number): number {
  return Math.abs(a * b) / gcd(a, b);
}

const ROMAN_MAP: Record<number, string> = {
  1: 'I',
  2: 'II',
  3: 'III',
  4: 'IV',
  5: 'V',
  6: 'VI',
  7: 'VII',
  8: 'VIII',
};

export function toRoman(n: number): string {
  return ROMAN_MAP[n] ?? String(n);
}

const SUBSCRIPT_DIGITS = ['₀', '₁', '₂', '₃', '₄', '₅', '₆', '₇', '₈', '₉'];

export function toSubscriptString(n: number): string {
  if (n <= 1) return '';
  return String(n)
    .split('')
    .map((d) => SUBSCRIPT_DIGITS[Number(d)] ?? d)
    .join('');
}

export function formatBinaryFormulaText(
  sym1: string,
  n1: number,
  sym2: string,
  n2: number
): string {
  return `${sym1}${toSubscriptString(n1)}${sym2}${toSubscriptString(n2)}`;
}

export function formatMassNumber(value: number): string {
  const rounded = Math.round(value * 100) / 100;
  return Number.isInteger(rounded)
    ? String(rounded)
    : rounded.toFixed(1).replace(/\.0$/, '');
}

/**
 * Computes the chemically valid binary formula subscripts via the criss-cross
 * valency method and greatest common divisor (GCD) simplification.
 */
export function computeExpectedSubscripts(v1: number, v2: number) {
  const g = gcd(v1, v2);
  const expectedN1 = v2 / g;
  const expectedN2 = v1 / g;
  return {
    expectedN1,
    expectedN2,
    gcdValue: g,
    rawN1: v2,
    rawN2: v1,
  };
}

/**
 * Genuinely validates the student's chosen subscripts against chemical valency rules.
 */
export function validateFormulaAttempt(
  question: ValencyQuestion,
  n1: number,
  n2: number
): FormulaValidationResult {
  const { left, right } = question;
  const v1 = left.valency;
  const v2 = right.valency;

  const { expectedN1, expectedN2, gcdValue, rawN1, rawN2 } =
    computeExpectedSubscripts(v1, v2);

  const molecularMass =
    Math.round(
      (expectedN1 * left.atomicMass + expectedN2 * right.atomicMass) * 100
    ) / 100;

  const expectedFormulaText = formatBinaryFormulaText(
    left.symbol,
    expectedN1,
    right.symbol,
    expectedN2
  );

  const stepsAz: string[] = [
    `1. Elementlərin valentliklərini yazaq: ${left.symbol} (${toRoman(v1)}) və ${right.symbol} (${toRoman(v2)}).`,
    `2. Çarpaz qayda ilə valentlikləri qarşı tərəfin indeksi kimi köçürək: ${left.symbol} → ${rawN1}, ${right.symbol} → ${rawN2}.`,
  ];

  if (gcdValue > 1) {
    stepsAz.push(
      `3. Hər iki indeksin ən böyük ortaq böləni ƏBOB(${rawN1}, ${rawN2}) = ${gcdValue} olduğu üçün indeksləri ${gcdValue}-ə bölərək ixtisar edək: ${expectedN1} və ${expectedN2}.`
    );
  } else {
    stepsAz.push(
      `3. İndekslər qarşılıqlı sadə ədədlərdir (ƏBOB(${rawN1}, ${rawN2}) = 1), ixtisar olunmur.`
    );
  }

  stepsAz.push(
    `4. 1 indeksi yazılmadığı üçün yekun formul: ${expectedFormulaText} (yoxlama: ${expectedN1}×${v1} = ${expectedN2}×${v2} = ${expectedN1 * v1}).`
  );

  if (n1 === expectedN1 && n2 === expectedN2) {
    return {
      isCorrect: true,
      reasonType: 'correct',
      expectedN1,
      expectedN2,
      gcdValue,
      molecularMass,
      feedbackTitleAz: 'Əla! Düzgün formul qurdun!',
      feedbackDetailAz: `Hər iki elementin ümumi valentlik vahidləri tam tarazlaşdı (${n1} × ${v1} = ${n2} × ${v2} = ${n1 * v1}).`,
      stepsAz,
    };
  }

  const userTotalLeft = n1 * v1;
  const userTotalRight = n2 * v2;

  // Case 1: Balanced valencies, but subscripts are not reduced to simplest whole-number ratio
  if (userTotalLeft === userTotalRight && gcd(n1, n2) > 1) {
    const userGcd = gcd(n1, n2);
    return {
      isCorrect: false,
      reasonType: 'needs_simplification',
      expectedN1,
      expectedN2,
      gcdValue,
      molecularMass,
      feedbackTitleAz: 'Demək olar düzdür, amma ixtisar lazımdır!',
      feedbackDetailAz: `Seçdiyin ${formatBinaryFormulaText(left.symbol, n1, right.symbol, n2)} formulunda valentliklər bərabərləşir (${n1}×${v1} = ${n2}×${v2} = ${userTotalLeft}), lakin kimyəvi formul ən sadə tam nisbətlə yazılmalıdır. Hər iki indeksi ${userGcd}-ə bölərək sadələşdirməyə çalış.`,
      stepsAz,
    };
  }

  // Case 2: Student put valencies directly without crossing (n1 === v1 && n2 === v2 when v1 !== v2)
  if (v1 !== v2 && n1 === v1 && n2 === v2) {
    return {
      isCorrect: false,
      reasonType: 'swapped_valencies',
      expectedN1,
      expectedN2,
      gcdValue,
      molecularMass,
      feedbackTitleAz: 'İndeksləri çarpazlaşdırmağı unutmusan',
      feedbackDetailAz: `Sən ${left.symbol} üçün ${n1}, ${right.symbol} üçün ${n2} seçdin. Valentliklər çarpaz köçürülməlidir: ${left.symbol}-in valentliyi (${v1}) ${right.symbol}-in indeksinə, ${right.symbol}-in valentliyi (${v2}) isə ${left.symbol}-in indeksinə keçməlidir (${left.symbol}: ${n1}×${v1}=${userTotalLeft} ≠ ${right.symbol}: ${n2}×${v2}=${userTotalRight}).`,
      stepsAz,
    };
  }

  // Case 3: General valency mismatch
  return {
    isCorrect: false,
    reasonType: 'valency_mismatch',
    expectedN1,
    expectedN2,
    gcdValue,
    molecularMass,
    feedbackTitleAz: 'Valentliklər tarazlaşmadı',
    feedbackDetailAz: `Seçiminə görə ${left.symbol} elementinin ümumi valentliyi ${n1} × ${v1} = ${userTotalLeft}, ${right.symbol} elementinin ümumi valentliyi isə ${n2} × ${v2} = ${userTotalRight} edir. Düzgün formulda bu iki hasil bərabər olmalıdır (${userTotalLeft} ≠ ${userTotalRight}).`,
    stepsAz,
  };
}

// Replace Unicode subscript digits with ASCII digits so pasted formulas like Al₂(SO₄)₃ work seamlessly
const UNICODE_SUB_MAP: Record<string, string> = {
  '₀': '0',
  '₁': '1',
  '₂': '2',
  '₃': '3',
  '₄': '4',
  '₅': '5',
  '₆': '6',
  '₇': '7',
  '₈': '8',
  '₉': '9',
};

export function normalizeFormulaInput(raw: string): string {
  return raw
    .trim()
    .replace(/\s+/g, '')
    .replace(/[₀-₉]/g, (ch) => UNICODE_SUB_MAP[ch] ?? ch)
    .replace(/\[/g, '(')
    .replace(/\]/g, ')');
}

export function buildFormattedSegments(
  normalized: string
): { type: 'text' | 'sub'; value: string }[] {
  const segments: { type: 'text' | 'sub'; value: string }[] = [];
  let i = 0;
  while (i < normalized.length) {
    const ch = normalized[i];
    if (/\d/.test(ch)) {
      let numStr = '';
      while (i < normalized.length && /\d/.test(normalized[i])) {
        numStr += normalized[i];
        i++;
      }
      segments.push({ type: 'sub', value: numStr });
    } else {
      let textStr = '';
      while (i < normalized.length && !/\d/.test(normalized[i])) {
        textStr += normalized[i];
        i++;
      }
      segments.push({ type: 'text', value: textStr });
    }
  }
  return segments;
}

/**
 * Full stack-based chemical formula parser with parentheses support,
 * element validation, atomic mass calculation, and mass percentage breakdown.
 */
export function parseChemicalFormula(rawInput: string): FormulaAnalysisResult {
  const normalized = normalizeFormulaInput(rawInput);

  if (!normalized) {
    return {
      ok: false,
      errorAz: 'Zəhmət olmasa təhlil etmək üçün kimyəvi formul daxil et (məsələn: H₂O, CaCO₃, Al₂(SO₄)₃).',
    };
  }

  if (/[^A-Za-z0-9()]/.test(normalized)) {
    return {
      ok: false,
      errorAz:
        'Formulda icazə verilməyən simvol var. Yalnız element işarələri, rəqəmlər və mötərizələrdən istifadə et.',
    };
  }

  if (/^\d/.test(normalized)) {
    return {
      ok: false,
      errorAz:
        'Formul rəqəmlə başlaya bilməz. Stexiometrik əmsal olmadan tək molekul formulunu yaz (məsələn: 2H₂O əvəzinə H₂O).',
    };
  }

  const stack: Array<Record<string, number>> = [{}];
  const elementOrder: string[] = [];
  let i = 0;

  const readNumber = (): number | null => {
    const start = i;
    while (i < normalized.length && /\d/.test(normalized[i])) {
      i++;
    }
    if (i === start) return null;
    const num = parseInt(normalized.slice(start, i), 10);
    return num;
  };

  while (i < normalized.length) {
    const ch = normalized[i];

    if (ch === '(') {
      stack.push({});
      i++;
      if (i < normalized.length && normalized[i] === ')') {
        return {
          ok: false,
          errorAz: 'Boş mötərizə "()" istifadə edilə bilməz.',
        };
      }
    } else if (ch === ')') {
      if (stack.length === 1) {
        return {
          ok: false,
          errorAz: 'Açılmamış bağlanan mötərizə ")" aşkar edildi.',
        };
      }
      i++;
      const parsedMultiplier = readNumber();
      if (parsedMultiplier !== null && parsedMultiplier <= 0) {
        return {
          ok: false,
          errorAz: 'Mötərizə indeksi 0 ola bilməz.',
        };
      }
      const multiplier = parsedMultiplier ?? 1;
      const top = stack.pop()!;
      const parent = stack[stack.length - 1];
      for (const [sym, count] of Object.entries(top)) {
        parent[sym] = (parent[sym] ?? 0) + count * multiplier;
      }
    } else if (/[A-Z]/.test(ch)) {
      let symbol = ch;
      i++;
      while (i < normalized.length && /[a-z]/.test(normalized[i])) {
        symbol += normalized[i];
        i++;
      }

      const entry = ATOMIC_MASS_TABLE[symbol];
      if (!entry) {
        return {
          ok: false,
          errorAz: `"${symbol}" adlı kimyəvi element tapılmadı. Böyük və kiçik hərflərə diqqət et (məsələn: Cl, Na, Ca).`,
        };
      }

      const parsedCount = readNumber();
      if (parsedCount !== null && parsedCount <= 0) {
        return {
          ok: false,
          errorAz: `"${symbol}" elementinin indeksi 0 ola bilməz.`,
        };
      }
      const count = parsedCount ?? 1;

      if (!elementOrder.includes(symbol)) {
        elementOrder.push(symbol);
      }
      const currentScope = stack[stack.length - 1];
      currentScope[symbol] = (currentScope[symbol] ?? 0) + count;
    } else {
      return {
        ok: false,
        errorAz: `Sintaksis xətası: "${normalized[i]}" simvolu gözlənilməyən yerdədir. Element simvolları böyük hərflə başlamalıdır.`,
      };
    }
  }

  if (stack.length > 1) {
    return {
      ok: false,
      errorAz: 'Açılmış mötərizə "(" bağlanmayıb.',
    };
  }

  const finalCounts = stack[0];
  const entries = Object.entries(finalCounts);
  if (entries.length === 0) {
    return {
      ok: false,
      errorAz: 'Formulda heç bir kimyəvi element tapılmadı.',
    };
  }

  let totalAtoms = 0;
  let totalMass = 0;

  for (const [sym, count] of entries) {
    totalAtoms += count;
    totalMass += count * ATOMIC_MASS_TABLE[sym].atomicMass;
  }

  const molecularMass = Math.round(totalMass * 100) / 100;

  const elements: ParsedElementBreakdown[] = elementOrder
    .filter((sym) => (finalCounts[sym] ?? 0) > 0)
    .map((sym) => {
      const info = ATOMIC_MASS_TABLE[sym];
      const count = finalCounts[sym];
      const totalElementMass =
        Math.round(count * info.atomicMass * 100) / 100;
      const massPercent =
        molecularMass > 0
          ? Math.round((totalElementMass / molecularMass) * 1000) / 10
          : 0;

      return {
        symbol: sym,
        nameAz: info.nameAz,
        count,
        atomicMass: info.atomicMass,
        totalElementMass,
        massPercent,
      };
    });

  return {
    ok: true,
    normalizedInput: normalized,
    formattedSegments: buildFormattedSegments(normalized),
    totalAtoms,
    molecularMass,
    elements,
  };
}
