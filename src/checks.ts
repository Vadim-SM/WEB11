// ТИМЧАСОВО: видаліть разом із js/checks.js перед комітом.
import { items } from './data.js';
import { applyFilters, calculateStats, countByCategory, filterByQuery, lookupItem, matchesQuery } from './collection.js';
import { categoryLabel, levelLabel, pluralize } from './format.js';
import { validateNotInFuture, validateTitleUnique, validateTrimmedLength } from './validators.js';
import { MUSCLE_GROUPS } from './types/exercise.js';
import type { Exercise } from './types/exercise.js';
import type { ValidationContext } from './types/validation.js';

const make = (title: string, extra: Partial<Exercise> = {}): Exercise => ({
  id: title, title, code: 'EX-000', category: 'legs', level: 'beginner', duration: 30, reps: 1,
  addedAt: '2026-01-01', done: false, description: '', fullDescription: '', image: null, imageAlt: '',
  programLevels: [], ...extra,
});
const context: ValidationContext = { items, currentId: null, today: '2026-12-24', now: '2026-12-24T12:00', values: {} };
const FORMS = { one: 'вправа', few: 'вправи', many: 'вправ', other: 'вправи' };

function checkSearch(): void {
  console.assert(matchesQuery(make('Присідання'), '  ПРИСІД '), 'регістр і пробіли');
  console.assert(matchesQuery(make('Планка'), ''), 'порожній запит');
  console.assert(filterByQuery(items, 'zzz').length === 0, 'порожній результат');
  const before = items.map((item) => item.id).join();
  applyFilters(items, { query: 'при', category: 'legs', sort: 'reps-desc' });
  console.assert(items.map((item) => item.id).join() === before, 'вихідний масив не змінено');
}

function checkStats(): void {
  const empty = calculateStats([]);
  console.assert(empty.average === null && empty.min === null && empty.max === null, 'статистика порожнього масиву');
  console.assert(countByCategory(items).cardio === 0, 'категорія без елементів');
  console.assert(countByCategory(items).legs > 0, 'категорія з елементами');
}

function checkLookup(): void {
  const found = lookupItem(items, 'ex-1');
  console.assert(found.status === 'found' && found.item.id === 'ex-1', 'наявний id');
  console.assert(lookupItem(items, 'nope').status === 'not-found', 'неіснуючий id');
  console.assert(lookupItem(items, null).status === 'not-found', 'id null');
}

function checkFormat(): void {
  const results = [1, 2, 5, 11, 21, 1.5].map((count) => pluralize(count, FORMS));
  console.assert(results.join() === 'вправа,вправи,вправ,вправ,вправа,вправи', `pluralize: ${results.join()}`);
  console.assert(MUSCLE_GROUPS.every((group) => categoryLabel(group) !== ''), 'підписи категорій');
  console.assert(levelLabel('high') === 'Високий', 'підпис рівня');
}

function checkValidators(): void {
  console.assert(validateTitleUnique('  присідання ', context) !== '', 'дублікат з іншим регістром');
  console.assert(validateTitleUnique('Присідання', { ...context, currentId: 'ex-1' }) === '', 'сама себе не дублікат');
  console.assert(validateNotInFuture('2026-12-24', context) === '', 'сьогодні');
  console.assert(validateNotInFuture('2026-12-25', context) !== '', 'завтра');
  console.assert(validateTrimmedLength(2)('   ', context) !== '', 'самі пробіли');
}

function main(): void {
  checkSearch();
  checkStats();
  checkLookup();
  checkFormat();
  checkValidators();
  console.log('Перевірки завершено');
}

main();
