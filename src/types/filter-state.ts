import type { MuscleGroup } from './exercise.js';

export const SORT_KEYS = [
  'title-asc', 'reps-asc', 'reps-desc', 'level-asc', 'date-desc',
] as const;
export type SortKey = (typeof SORT_KEYS)[number];

export interface FilterState {
  query: string;
  category: MuscleGroup | 'all';
  sort: SortKey;
}

export const DEFAULT_STATE: FilterState = {
  query: '', category: 'all', sort: 'title-asc',
};
