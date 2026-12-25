import { createCard } from './card.js';
export function createEmptyState(context) {
    const element = document.createElement('li');
    element.className = 'catalog__empty';
    const text = document.createElement('p');
    element.append(text);
    if (context.total === 0) {
        text.textContent = 'Каталог поки порожній.';
        return element;
    }
    const query = context.query.trim();
    text.textContent = query === ''
        ? `У категорії «${context.categoryLabel}» нічого не знайдено.`
        : `За запитом «${query}» у категорії «${context.categoryLabel}» нічого не знайдено.`;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'button button--secondary';
    button.dataset.action = 'reset-filters';
    button.textContent = 'Скинути фільтри';
    element.append(button);
    return element;
}
export function renderCatalog(items, container, template, context = { query: '', categoryLabel: 'Усі', total: items.length }) {
    if (items.length === 0) {
        container.replaceChildren(createEmptyState(context));
        return 0;
    }
    const elements = items.map((item) => {
        const element = document.createElement('li');
        element.append(createCard(item, template, context.query));
        return element;
    });
    container.replaceChildren(...elements);
    return items.length;
}
//# sourceMappingURL=catalog.js.map