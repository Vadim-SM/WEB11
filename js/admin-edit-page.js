import { items } from './data.js';
import { requireElement } from './dom.js';
import { lookupItem } from './collection.js';
import { ADMIN_RULES, DEPENDENTS } from './validators.js';
import { attachValidation, clearAllErrors, createFieldHandlers, hideErrorSummary, renderErrorSummary, validateForm } from './form-validation.js';
import { fillForm, formDataToItem } from './form-data.js';
import { renderPreview } from './preview.js';
import { getToday } from './clock.js';
const form = requireElement('#edit-form');
const summary = requireElement('#error-summary');
const status = requireElement('#form-status');
const content = requireElement('#edit-content');
const notFound = requireElement('#not-found');
const heading = requireElement('#edit-title');
const crumb = requireElement('#crumb-current');
const preview = {
    section: requireElement('#preview'),
    list: requireElement('#preview-card'),
    json: requireElement('#preview-json'),
    template: requireElement('#card-template'),
};
const id = new URLSearchParams(window.location.search).get('id');
const result = lookupItem(items, id);
const item = result.status === 'found' ? result.item : undefined;
if (item === undefined) {
    document.title = 'Вправу не знайдено – Каталог вправ';
    heading.textContent = 'Вправу не знайдено';
    crumb.textContent = 'Не знайдено';
    notFound.hidden = false;
}
else {
    document.title = `Редагування: ${item.title} – Каталог вправ`;
    heading.textContent = `Редагування: ${item.title}`;
    crumb.textContent = `Редагування: ${item.title}`;
    content.hidden = false;
    fillForm(form, item, document.baseURI);
    const getContext = () => ({ items, currentId: item.id, today: getToday() });
    attachValidation(form, createFieldHandlers(form, ADMIN_RULES, DEPENDENTS, getContext));
    form.addEventListener('submit', (event) => {
        event.preventDefault();
        const errors = validateForm(form, ADMIN_RULES, getContext());
        if (errors.length > 0) {
            status.textContent = '';
            preview.section.hidden = true;
            renderErrorSummary(summary, errors);
            return;
        }
        hideErrorSummary(summary);
        renderPreview(formDataToItem(new FormData(form), item.id), preview);
        status.textContent = 'Зміни коректні. Нижче показано попередній перегляд.';
    });
    form.addEventListener('reset', (event) => {
        event.preventDefault();
        fillForm(form, item, document.baseURI);
        clearAllErrors(form);
        hideErrorSummary(summary);
        status.textContent = '';
        preview.section.hidden = true;
    });
}
//# sourceMappingURL=admin-edit-page.js.map