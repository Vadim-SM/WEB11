import { items } from './data.js';
import { requireElement } from './dom.js';
import { lookupItem } from './collection.js';
import { renderDetails } from './details.js';
const refs = {
    title: requireElement('#item-title'),
    crumb: requireElement('#crumb-current'),
    image: requireElement('#item-image'),
    caption: requireElement('#item-caption'),
    definitions: requireElement('#item-definitions'),
    description: requireElement('#item-description'),
    program: requireElement('#item-program'),
};
const content = requireElement('#item-content');
const notFound = requireElement('#not-found');
const id = new URLSearchParams(window.location.search).get('id');
const result = lookupItem(items, id);
if (result.status === 'not-found') {
    document.title = 'Позицію не знайдено – Каталог вправ';
    refs.title.textContent = 'Позицію не знайдено';
    refs.crumb.textContent = 'Не знайдено';
    notFound.hidden = false;
}
else {
    renderDetails(result.item, refs);
    document.title = `${result.item.title} – Каталог вправ`;
    content.hidden = false;
}
//# sourceMappingURL=details-page.js.map