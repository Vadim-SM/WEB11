import { levels } from './data.js';
import type { Exercise, Level, MuscleGroup } from './types/exercise.js';
import type { FilterState, SortKey } from './types/filter-state.js';

export type Comparator<T> = (a: T, b: T) => number;

export interface Stats {
  count: number;
  average: number | null;
  min: number | null;
  max: number | null;
  done: number;
}

export type LookupResult =
  | { status: 'found'; item: Exercise }
  | { status: 'not-found'; id: string | null };

const collator = new Intl.Collator('uk-UA');

export function normalize(text: string): string {
  return text.trim().toLocaleLowerCase('uk-UA');
}

function matchesNeedle(item: Exercise, needle: string): boolean {
  return needle === ''
    || normalize(item.title).includes(needle)
    || normalize(item.description).includes(needle);
}

export function matchesQuery(item: Exercise, query: string): boolean {
  return matchesNeedle(item, normalize(query));
}

export function filterByQuery(items: readonly Exercise[], query: string): Exercise[] {
  const needle = normalize(query);
  return items.filter((item) => matchesNeedle(item, needle));
}

export function filterByCategory(
  items: readonly Exercise[],
  category: MuscleGroup | 'all',
): Exercise[] {
  return category === 'all' ? items.slice() : items.filter((item) => item.category === category);
}

export function compareByTitle(a: Exercise, b: Exercise): number {
  return collator.compare(a.title, b.title);
}
export function compareByRepsAsc(a: Exercise, b: Exercise): number {
  return a.reps - b.reps;
}
export function compareByLevelAsc(a: Exercise, b: Exercise): number {
  return levels[a.level].step - levels[b.level].step;
}
export function compareByDateDesc(a: Exercise, b: Exercise): number {
  return b.addedAt.localeCompare(a.addedAt);
}

const COMPARATORS = {
  'title-asc': compareByTitle,
  'reps-asc': compareByRepsAsc,
  'reps-desc': (a, b) => compareByRepsAsc(b, a),
  'level-asc': compareByLevelAsc,
  'date-desc': compareByDateDesc,
} satisfies Record<SortKey, Comparator<Exercise>>;

export function getComparator(sortKey: SortKey): Comparator<Exercise> {
  return COMPARATORS[sortKey];
}

export function applyFilters(items: readonly Exercise[], state: FilterState): Exercise[] {
  return filterByCategory(filterByQuery(items, state.query), state.category)
    .toSorted(getComparator(state.sort));
}

interface StatsAccumulator {
  count: number;
  total: number;
  min: number;
  max: number;
  done: number;
}

export function calculateStats(items: readonly Exercise[]): Stats {
  const initial: StatsAccumulator = { count: 0, total: 0, min: Infinity, max: -Infinity, done: 0 };
  const acc = items.reduce<StatsAccumulator>((result, item) => ({
    count: result.count + 1,
    total: result.total + item.reps,
    min: Math.min(result.min, item.reps),
    max: Math.max(result.max, item.reps),
    done: result.done + (item.done ? 1 : 0),
  }), initial);
  return {
    count: acc.count,
    average: acc.count === 0 ? null : acc.total / acc.count,
    min: acc.count === 0 ? null : acc.min,
    max: acc.count === 0 ? null : acc.max,
    done: acc.done,
  };
}

function createEmptyCategoryCounts(): Record<MuscleGroup, number> {
  return { legs: 0, chest: 0, core: 0, back: 0, shoulders: 0, full: 0, cardio: 0 };
}

export function countByCategory(items: readonly Exercise[]): Record<MuscleGroup, number> {
  const counts = createEmptyCategoryCounts();
  for (const item of items) {
    counts[item.category] += 1;
  }
  return counts;
}

export function countByLevel(items: readonly Exercise[]): Record<Level, number> {
  const counts: Record<Level, number> = { beginner: 0, medium: 0, high: 0 };
  for (const item of items) {
    counts[item.level] += 1;
  }
  return counts;
}

export function findById<T extends { readonly id: string }>(
  items: readonly T[],
  id: string,
): T | undefined {
  return items.find((item) => item.id === id);
}

export function lookupItem(items: readonly Exercise[], id: string | null): LookupResult {
  const item = id === null ? undefined : findById(items, id);
  return item === undefined ? { status: 'not-found', id } : { status: 'found', item };
}
