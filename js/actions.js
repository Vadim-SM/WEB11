import { pluralize } from './format.js';
const FORMS = { one: 'вправа', few: 'вправи', many: 'вправ', other: 'вправи' };
export function updateFavoritesCount(list, counter) {
    const count = list.querySelectorAll('[data-action="favorite"][aria-pressed="true"]').length;
    counter.textContent = `У вибраному ${count} ${pluralize(count, FORMS)}`;
}
function toggleFavorite(button) {
    const pressed = button.getAttribute('aria-pressed') === 'true';
    button.setAttribute('aria-pressed', String(!pressed));
    button.textContent = pressed ? 'У вибране' : 'У вибраному';
}
function toggleDescription(button, card) {
    const expanded = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!expanded));
    button.textContent = expanded ? 'Показати опис' : 'Сховати опис';
    card.querySelector('.card__full').hidden = expanded;
}
export function createCatalogHandler(counter) {
    return function handleCatalogClick(event) {
        const button = event.target.closest('[data-action]');
        if (button === null || !event.currentTarget.contains(button)) {
            return;
        }
        const card = button.closest('.card');
        if (button.dataset.action === 'favorite') {
            toggleFavorite(button);
            updateFavoritesCount(event.currentTarget, counter);
        }
        else if (button.dataset.action === 'toggle-description') {
            toggleDescription(button, card);
        }
    };
}
//# sourceMappingURL=actions.js.map