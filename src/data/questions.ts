import { DifficultyLevel, ValencyQuestion } from '../types/chemistry';

export const VALENCY_QUESTIONS: ValencyQuestion[] = [
  // ASAN (Valencies I & II) — 12 questions
  {
    id: 'easy-1',
    level: DifficultyLevel.Easy,
    left: { symbol: 'Na', nameAz: 'Natrium', valency: 1, atomicMass: 23 },
    right: { symbol: 'Cl', nameAz: 'Xlor', valency: 1, atomicMass: 35.5 },
    compoundNameAz: 'Natrium xlorid (Xörək duzu)',
  },
  {
    id: 'easy-2',
    level: DifficultyLevel.Easy,
    left: { symbol: 'H', nameAz: 'Hidrogen', valency: 1, atomicMass: 1 },
    right: { symbol: 'O', nameAz: 'Oksigen', valency: 2, atomicMass: 16 },
    compoundNameAz: 'Su',
  },
  {
    id: 'easy-3',
    level: DifficultyLevel.Easy,
    left: { symbol: 'Mg', nameAz: 'Maqnezium', valency: 2, atomicMass: 24 },
    right: { symbol: 'Cl', nameAz: 'Xlor', valency: 1, atomicMass: 35.5 },
    compoundNameAz: 'Maqnezium xlorid',
  },
  {
    id: 'easy-4',
    level: DifficultyLevel.Easy,
    left: { symbol: 'Ca', nameAz: 'Kalsium', valency: 2, atomicMass: 40 },
    right: { symbol: 'O', nameAz: 'Oksigen', valency: 2, atomicMass: 16 },
    compoundNameAz: 'Kalsium oksid (Sönməmiş əhəng)',
  },
  {
    id: 'easy-5',
    level: DifficultyLevel.Easy,
    left: { symbol: 'K', nameAz: 'Kalium', valency: 1, atomicMass: 39 },
    right: { symbol: 'S', nameAz: 'Kükürd', valency: 2, atomicMass: 32 },
    compoundNameAz: 'Kalium sulfid',
  },
  {
    id: 'easy-6',
    level: DifficultyLevel.Easy,
    left: { symbol: 'Na', nameAz: 'Natrium', valency: 1, atomicMass: 23 },
    right: { symbol: 'O', nameAz: 'Oksigen', valency: 2, atomicMass: 16 },
    compoundNameAz: 'Natrium oksid',
  },
  {
    id: 'easy-7',
    level: DifficultyLevel.Easy,
    left: { symbol: 'Zn', nameAz: 'Sink', valency: 2, atomicMass: 65 },
    right: { symbol: 'O', nameAz: 'Oksigen', valency: 2, atomicMass: 16 },
    compoundNameAz: 'Sink oksid',
  },
  {
    id: 'easy-8',
    level: DifficultyLevel.Easy,
    left: { symbol: 'Ca', nameAz: 'Kalsium', valency: 2, atomicMass: 40 },
    right: { symbol: 'Cl', nameAz: 'Xlor', valency: 1, atomicMass: 35.5 },
    compoundNameAz: 'Kalsium xlorid',
  },
  {
    id: 'easy-9',
    level: DifficultyLevel.Easy,
    left: { symbol: 'K', nameAz: 'Kalium', valency: 1, atomicMass: 39 },
    right: { symbol: 'Cl', nameAz: 'Xlor', valency: 1, atomicMass: 35.5 },
    compoundNameAz: 'Kalium xlorid',
  },
  {
    id: 'easy-10',
    level: DifficultyLevel.Easy,
    left: { symbol: 'H', nameAz: 'Hidrogen', valency: 1, atomicMass: 1 },
    right: { symbol: 'S', nameAz: 'Kükürd', valency: 2, atomicMass: 32 },
    compoundNameAz: 'Hidrogen sulfid',
  },
  {
    id: 'easy-11',
    level: DifficultyLevel.Easy,
    left: { symbol: 'Mg', nameAz: 'Maqnezium', valency: 2, atomicMass: 24 },
    right: { symbol: 'O', nameAz: 'Oksigen', valency: 2, atomicMass: 16 },
    compoundNameAz: 'Maqnezium oksid',
  },
  {
    id: 'easy-12',
    level: DifficultyLevel.Easy,
    left: { symbol: 'Li', nameAz: 'Litium', valency: 1, atomicMass: 7 },
    right: { symbol: 'O', nameAz: 'Oksigen', valency: 2, atomicMass: 16 },
    compoundNameAz: 'Litium oksid',
  },

  // ORTA (Valencies II & III, and I/III) — 12 questions
  {
    id: 'med-1',
    level: DifficultyLevel.Medium,
    left: { symbol: 'Al', nameAz: 'Alüminium', valency: 3, atomicMass: 27 },
    right: { symbol: 'O', nameAz: 'Oksigen', valency: 2, atomicMass: 16 },
    compoundNameAz: 'Alüminium oksid',
  },
  {
    id: 'med-2',
    level: DifficultyLevel.Medium,
    left: { symbol: 'Ca', nameAz: 'Kalsium', valency: 2, atomicMass: 40 },
    right: { symbol: 'N', nameAz: 'Azot', valency: 3, atomicMass: 14 },
    compoundNameAz: 'Kalsium nitrid',
  },
  {
    id: 'med-3',
    level: DifficultyLevel.Medium,
    left: { symbol: 'Mg', nameAz: 'Maqnezium', valency: 2, atomicMass: 24 },
    right: { symbol: 'N', nameAz: 'Azot', valency: 3, atomicMass: 14 },
    compoundNameAz: 'Maqnezium nitrid',
  },
  {
    id: 'med-4',
    level: DifficultyLevel.Medium,
    left: { symbol: 'Al', nameAz: 'Alüminium', valency: 3, atomicMass: 27 },
    right: { symbol: 'S', nameAz: 'Kükürd', valency: 2, atomicMass: 32 },
    compoundNameAz: 'Alüminium sulfid',
  },
  {
    id: 'med-5',
    level: DifficultyLevel.Medium,
    left: { symbol: 'Fe', nameAz: 'Dəmir', valency: 3, atomicMass: 56 },
    right: { symbol: 'O', nameAz: 'Oksigen', valency: 2, atomicMass: 16 },
    compoundNameAz: 'Dəmir(III) oksid',
  },
  {
    id: 'med-6',
    level: DifficultyLevel.Medium,
    left: { symbol: 'Al', nameAz: 'Alüminium', valency: 3, atomicMass: 27 },
    right: { symbol: 'Cl', nameAz: 'Xlor', valency: 1, atomicMass: 35.5 },
    compoundNameAz: 'Alüminium xlorid',
  },
  {
    id: 'med-7',
    level: DifficultyLevel.Medium,
    left: { symbol: 'Fe', nameAz: 'Dəmir', valency: 3, atomicMass: 56 },
    right: { symbol: 'Cl', nameAz: 'Xlor', valency: 1, atomicMass: 35.5 },
    compoundNameAz: 'Dəmir(III) xlorid',
  },
  {
    id: 'med-8',
    level: DifficultyLevel.Medium,
    left: { symbol: 'Al', nameAz: 'Alüminium', valency: 3, atomicMass: 27 },
    right: { symbol: 'N', nameAz: 'Azot', valency: 3, atomicMass: 14 },
    compoundNameAz: 'Alüminium nitrid',
  },
  {
    id: 'med-9',
    level: DifficultyLevel.Medium,
    left: { symbol: 'Fe', nameAz: 'Dəmir', valency: 2, atomicMass: 56 },
    right: { symbol: 'S', nameAz: 'Kükürd', valency: 2, atomicMass: 32 },
    compoundNameAz: 'Dəmir(II) sulfid',
  },
  {
    id: 'med-10',
    level: DifficultyLevel.Medium,
    left: { symbol: 'Cu', nameAz: 'Mis', valency: 2, atomicMass: 64 },
    right: { symbol: 'O', nameAz: 'Oksigen', valency: 2, atomicMass: 16 },
    compoundNameAz: 'Mis(II) oksid',
  },
  {
    id: 'med-11',
    level: DifficultyLevel.Medium,
    left: { symbol: 'N', nameAz: 'Azot', valency: 3, atomicMass: 14 },
    right: { symbol: 'H', nameAz: 'Hidrogen', valency: 1, atomicMass: 1 },
    compoundNameAz: 'Ammonyak',
  },
  {
    id: 'med-12',
    level: DifficultyLevel.Medium,
    left: { symbol: 'Zn', nameAz: 'Sink', valency: 2, atomicMass: 65 },
    right: { symbol: 'N', nameAz: 'Azot', valency: 3, atomicMass: 14 },
    compoundNameAz: 'Sink nitrid',
  },

  // ÇƏTİN (Mixed higher valencies: IV, V, VI, variable valencies) — 12 questions
  {
    id: 'hard-1',
    level: DifficultyLevel.Hard,
    left: { symbol: 'C', nameAz: 'Karbon', valency: 4, atomicMass: 12 },
    right: { symbol: 'O', nameAz: 'Oksigen', valency: 2, atomicMass: 16 },
    compoundNameAz: 'Karbon(IV) oksid (Karbon qazı)',
  },
  {
    id: 'hard-2',
    level: DifficultyLevel.Hard,
    left: { symbol: 'S', nameAz: 'Kükürd', valency: 6, atomicMass: 32 },
    right: { symbol: 'O', nameAz: 'Oksigen', valency: 2, atomicMass: 16 },
    compoundNameAz: 'Kükürd(VI) oksid',
  },
  {
    id: 'hard-3',
    level: DifficultyLevel.Hard,
    left: { symbol: 'P', nameAz: 'Fosfor', valency: 5, atomicMass: 31 },
    right: { symbol: 'O', nameAz: 'Oksigen', valency: 2, atomicMass: 16 },
    compoundNameAz: 'Fosfor(V) oksid',
  },
  {
    id: 'hard-4',
    level: DifficultyLevel.Hard,
    left: { symbol: 'N', nameAz: 'Azot', valency: 5, atomicMass: 14 },
    right: { symbol: 'O', nameAz: 'Oksigen', valency: 2, atomicMass: 16 },
    compoundNameAz: 'Azot(V) oksid',
  },
  {
    id: 'hard-5',
    level: DifficultyLevel.Hard,
    left: { symbol: 'C', nameAz: 'Karbon', valency: 4, atomicMass: 12 },
    right: { symbol: 'H', nameAz: 'Hidrogen', valency: 1, atomicMass: 1 },
    compoundNameAz: 'Metan',
  },
  {
    id: 'hard-6',
    level: DifficultyLevel.Hard,
    left: { symbol: 'Si', nameAz: 'Silisium', valency: 4, atomicMass: 28 },
    right: { symbol: 'O', nameAz: 'Oksigen', valency: 2, atomicMass: 16 },
    compoundNameAz: 'Silisium(IV) oksid (Kvars)',
  },
  {
    id: 'hard-7',
    level: DifficultyLevel.Hard,
    left: { symbol: 'S', nameAz: 'Kükürd', valency: 4, atomicMass: 32 },
    right: { symbol: 'O', nameAz: 'Oksigen', valency: 2, atomicMass: 16 },
    compoundNameAz: 'Kükürd(IV) oksid',
  },
  {
    id: 'hard-8',
    level: DifficultyLevel.Hard,
    left: { symbol: 'Al', nameAz: 'Alüminium', valency: 3, atomicMass: 27 },
    right: { symbol: 'C', nameAz: 'Karbon', valency: 4, atomicMass: 12 },
    compoundNameAz: 'Alüminium karbid',
  },
  {
    id: 'hard-9',
    level: DifficultyLevel.Hard,
    left: { symbol: 'Ca', nameAz: 'Kalsium', valency: 2, atomicMass: 40 },
    right: { symbol: 'P', nameAz: 'Fosfor', valency: 3, atomicMass: 31 },
    compoundNameAz: 'Kalsium fosfid',
  },
  {
    id: 'hard-10',
    level: DifficultyLevel.Hard,
    left: { symbol: 'Mn', nameAz: 'Manqan', valency: 4, atomicMass: 55 },
    right: { symbol: 'O', nameAz: 'Oksigen', valency: 2, atomicMass: 16 },
    compoundNameAz: 'Manqan(IV) oksid',
  },
  {
    id: 'hard-11',
    level: DifficultyLevel.Hard,
    left: { symbol: 'Cr', nameAz: 'Xrom', valency: 3, atomicMass: 52 },
    right: { symbol: 'O', nameAz: 'Oksigen', valency: 2, atomicMass: 16 },
    compoundNameAz: 'Xrom(III) oksid',
  },
  {
    id: 'hard-12',
    level: DifficultyLevel.Hard,
    left: { symbol: 'P', nameAz: 'Fosfor', valency: 5, atomicMass: 31 },
    right: { symbol: 'Cl', nameAz: 'Xlor', valency: 1, atomicMass: 35.5 },
    compoundNameAz: 'Fosfor(V) xlorid',
  },
];

export const LEVEL_META: Record<
  DifficultyLevel,
  {
    labelAz: string;
    shortDescAz: string;
    valencyRangeAz: string;
  }
> = {
  [DifficultyLevel.Easy]: {
    labelAz: 'Asan',
    shortDescAz: 'I və II valentli sadə birləşmələr',
    valencyRangeAz: 'Valentlik: I – II',
  },
  [DifficultyLevel.Medium]: {
    labelAz: 'Orta',
    shortDescAz: 'II və III valentli oksidlər, xloridlər və nitridlər',
    valencyRangeAz: 'Valentlik: I – III',
  },
  [DifficultyLevel.Hard]: {
    labelAz: 'Çətin',
    shortDescAz: 'IV–VI dəyişkən valentliklər və ixtisar olunan indekslər',
    valencyRangeAz: 'Valentlik: I – VI',
  },
};
