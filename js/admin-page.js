import { items } from './data.js';
import { requireElement } from './dom.js';
import { ADMIN_RULES, DEPENDENTS } from './validators.js';
import { attachValidation, clearAllErrors, createFieldHandlers, hideErrorSummary, renderErrorSummary, validateForm } from './form-validation.js';
import { formDataToItem } from './form-data.js';
import { renderPreview } from './preview.js';
import { getToday } from './clock.js';
const form = requireElement('#add-form');
const summary = requireElement('#error-summary');
const status = requireElement('#form-status');
const preview = {
    section: requireElement('#preview'),
    list: requireElement('#preview-card'),
    json: requireElement('#preview-json'),
    template: requireElement('#card-template'),
};
const getContext = () => ({ items, currentId: null, today: getToday() });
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
    renderPreview(formDataToItem(new FormData(form), crypto.randomUUID()), preview);
    status.textContent = 'Дані коректні. Нижче показано попередній перегляд нової вправи.';
});
form.addEventListener('reset', () => {
    clearAllErrors(form);
    hideErrorSummary(summary);
    status.textContent = '';
    preview.section.hidden = true;
});
//# sourceMappingURL=admin-page.js.map