import { levels } from './data.js';
const collator = new Intl.Collator('uk-UA');
export function normalize(text) {
    return text.trim().toLocaleLowerCase('uk-UA');
}
function matchesNeedle(item, needle) {
    return needle === ''
        || normalize(item.title).includes(needle)
        || normalize(item.description).includes(needle);
}
export function matchesQuery(item, query) {
    return matchesNeedle(item, normalize(query));
}
export function filterByQuery(items, query) {
    const needle = normalize(query);
    return items.filter((item) => matchesNeedle(item, needle));
}
export function filterByCategory(items, category) {
    return category === 'all' ? items.slice() : items.filter((item) => item.category === category);
}
export function compareByTitle(a, b) {
    return collator.compare(a.title, b.title);
}
export function compareByRepsAsc(a, b) {
    return a.reps - b.reps;
}
export function compareByLevelAsc(a, b) {
    return levels[a.level].step - levels[b.level].step;
}
export function compareByDateDesc(a, b) {
    return b.addedAt.localeCompare(a.addedAt);
}
const COMPARATORS = {
    'title-asc': compareByTitle,
    'reps-asc': compareByRepsAsc,
    'reps-desc': (a, b) => compareByRepsAsc(b, a),
    'level-asc': compareByLevelAsc,
    'date-desc': compareByDateDesc,
};
export function getComparator(sortKey) {
    return COMPARATORS[sortKey];
}
export function applyFilters(items, state) {
    return filterByCategory(filterByQuery(items, state.query), state.category)
        .toSorted(getComparator(state.sort));
}
export function calculateStats(items) {
    const initial = { count: 0, total: 0, min: Infinity, max: -Infinity, done: 0 };
    const acc = items.reduce((result, item) => ({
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
function createEmptyCategoryCounts() {
    return { legs: 0, chest: 0, core: 0, back: 0, shoulders: 0, full: 0, cardio: 0 };
}
export function countByCategory(items) {
    const counts = createEmptyCategoryCounts();
    for (const item of items) {
        counts[item.category] += 1;
    }
    return counts;
}
export function countByLevel(items) {
    const counts = { beginner: 0, medium: 0, high: 0 };
    for (const item of items) {
        counts[item.level] += 1;
    }
    return counts;
}
export function findById(items, id) {
    return items.find((item) => item.id === id);
}
export function lookupItem(items, id) {
    const item = id === null ? undefined : findById(items, id);
    return item === undefined ? { status: 'not-found', id } : { status: 'found', item };
}
//# sourceMappingURL=collection.js.map