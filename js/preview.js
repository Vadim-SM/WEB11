import { createCard } from './card.js';
export function renderPreview(item, refs) {
    const element = refs.list.ownerDocument.createElement('li');
    element.append(createCard(item, refs.template));
    refs.list.replaceChildren(element);
    refs.json.textContent = JSON.stringify(item, null, 2);
    refs.section.hidden = false;
}
//# sourceMappingURL=preview.js.map