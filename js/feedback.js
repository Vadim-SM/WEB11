import { requireElement } from './dom.js';
import { FEEDBACK_RULES } from './validators.js';
import { attachValidation, clearAllErrors, createFieldHandlers, hideErrorSummary, renderErrorSummary, validateForm } from './form-validation.js';
import { getNow } from './clock.js';
const form = requireElement('#feedback-form');
const summary = requireElement('#feedback-summary');
const status = requireElement('#feedback-status');
const getContext = () => ({ now: getNow() });
attachValidation(form, createFieldHandlers(form, FEEDBACK_RULES, {}, getContext));
form.addEventListener('submit', (event) => {
    event.preventDefault();
    status.textContent = '';
    const errors = validateForm(form, FEEDBACK_RULES, getContext());
    if (errors.length > 0) {
        renderErrorSummary(summary, errors);
        return;
    }
    hideErrorSummary(summary);
    form.reset();
    status.textContent = 'Дякуємо! Відгук надіслано.';
});
form.addEventListener('reset', () => {
    clearAllErrors(form);
    hideErrorSummary(summary);
});
//# sourceMappingURL=feedback.js.map