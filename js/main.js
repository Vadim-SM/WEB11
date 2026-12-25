import { items, categoryLabels } from './data.js';
import { requireElement } from './dom.js';
import { renderCatalog } from './catalog.js';
import { createCatalogHandler, updateFavoritesCount } from './actions.js';
import { applyFilters, calculateStats, countByCategory, countByLevel } from './collection.js';
import { DEFAULT_STATE, readFilterState } from './filters.js';
import { debounce } from './debounce.js';
import { renderStats } from './stats.js';
import { pluralize } from './format.js';
const form = requireElement('#filters-form');
const list = requireElement('#catalog-list');
const template = requireElement('#card-template');
const counter = requireElement('#favorites-count');
const message = requireElement('#results-message');
const statsList = requireElement('#stats-list');
const FORMS = { one: 'вправу', few: 'вправи', many: 'вправ', other: 'вправи' };
function update(state) {
    // console.count('update');
    const result = applyFilters(items, state);
    const context = { query: state.query, categoryLabel: categoryLabels[state.category] ?? 'Усі', total: items.length };
    renderCatalog(result, list, template, context);
    renderStats(calculateStats(result), countByCategory(result), countByLevel(result), statsList);
    message.textContent = `Знайдено ${result.length} ${pluralize(result.length, FORMS)}`;
    updateFavoritesCount(list, counter);
}
const updateFromForm = () => update(readFilterState(form));
const updateDebounced = debounce(updateFromForm, 250);
form.addEventListener('input', (event) => {
    if (event.target.name === 'query') {
        updateDebounced();
    }
});
form.addEventListener('change', (event) => {
    if (event.target.name !== 'query') {
        updateFromForm();
    }
});
form.addEventListener('submit', (event) => {
    event.preventDefault();
    updateFromForm();
});
form.addEventListener('reset', () => update(DEFAULT_STATE));
list.addEventListener('click', createCatalogHandler(counter));
list.addEventListener('click', (event) => {
    if (event.target.closest('[data-action="reset-filters"]') !== null) {
        form.reset();
        requireElement('#query').focus();
    }
});
update(DEFAULT_STATE);
//# sourceMappingURL=main.js.map