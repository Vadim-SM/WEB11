import { getNativeMessage } from './messages.js';
const CONTROL_TAGS = ['INPUT', 'SELECT', 'TEXTAREA'];
export function getControls(form) {
    const seen = new Set();
    const result = [];
    for (const element of form.elements) {
        if (CONTROL_TAGS.includes(element.tagName) && element.name !== '' && element.type !== 'hidden' && !seen.has(element.name)) {
            seen.add(element.name);
            result.push(element);
        }
    }
    return result;
}
export function findControl(form, name) {
    return [...form.elements].find((el) => el.name === name && CONTROL_TAGS.includes(el.tagName));
}
const elementsOf = (form, name) => [...form.elements].filter((el) => el.name === name);
export function collectValues(form) {
    return Object.fromEntries(new FormData(form));
}
function readValue(field) {
    if (field.type === 'radio') {
        return field.form.elements[field.name].value;
    }
    if (field.type === 'checkbox') {
        return field.checked ? field.value : '';
    }
    return field.value;
}
export function validateField(field, rules, context) {
    field.setCustomValidity('');
    const nativeMessage = getNativeMessage(field);
    if (nativeMessage !== '') {
        return nativeMessage;
    }
    for (const rule of rules[field.name] ?? []) {
        const message = rule(readValue(field), context);
        if (message !== '') {
            field.setCustomValidity(message);
            return message;
        }
    }
    return '';
}
function setErrorText(form, name, message) {
    const target = form.querySelector(`[data-error-for="${name}"]`);
    if (target !== null) {
        target.textContent = message;
    }
}
export function showFieldError(form, field, message) {
    setErrorText(form, field.name, message);
    elementsOf(form, field.name).forEach((el) => el.setAttribute('aria-invalid', 'true'));
}
export function clearFieldError(form, field) {
    setErrorText(form, field.name, '');
    elementsOf(form, field.name).forEach((el) => el.removeAttribute('aria-invalid'));
}
export function clearAllErrors(form) {
    getControls(form).forEach((field) => {
        field.setCustomValidity('');
        clearFieldError(form, field);
    });
}
export function validateForm(form, rules, context) {
    const fullContext = { ...context, values: collectValues(form) };
    const errors = [];
    for (const field of getControls(form)) {
        const message = validateField(field, rules, fullContext);
        if (message === '') {
            clearFieldError(form, field);
        }
        else {
            showFieldError(form, field, message);
            errors.push({ field, message });
        }
    }
    return errors;
}
function getFieldLabel(field) {
    if (field.type === 'radio') {
        return field.closest('fieldset').querySelector('legend').textContent.trim();
    }
    return field.labels[0].textContent.trim();
}
export function renderErrorSummary(summary, errors) {
    const doc = summary.ownerDocument;
    summary.querySelector('[data-summary-title]').textContent = `У формі є помилки: ${errors.length}`;
    summary.querySelector('[data-summary-list]').replaceChildren(...errors.map(({ field, message }) => {
        const item = doc.createElement('li');
        const link = doc.createElement('a');
        link.href = `#${field.id}`;
        link.textContent = `${getFieldLabel(field)}: ${message}`;
        item.append(link);
        return item;
    }));
    summary.hidden = false;
    summary.focus();
}
export function hideErrorSummary(summary) {
    summary.hidden = true;
}
export function createFieldHandlers(form, rules, dependents, getContext) {
    const buildContext = () => ({ ...getContext(), values: collectValues(form) });
    function check(field) {
        const message = validateField(field, rules, buildContext());
        if (message === '') {
            clearFieldError(form, field);
        }
        else {
            showFieldError(form, field, message);
        }
    }
    function recheckDependents(field) {
        for (const name of dependents[field.name] ?? []) {
            const dependent = findControl(form, name);
            if (dependent !== undefined && dependent.getAttribute('aria-invalid') === 'true') {
                check(dependent);
            }
        }
    }
    const controlOf = (event) => (event.target.name ? findControl(form, event.target.name) : undefined);
    return {
        focusout(event) {
            const field = controlOf(event);
            if (field !== undefined) {
                check(field);
                recheckDependents(field);
            }
        },
        input(event) {
            const field = controlOf(event);
            if (field !== undefined && field.getAttribute('aria-invalid') === 'true') {
                check(field);
                recheckDependents(field);
            }
        },
        change(event) {
            const field = controlOf(event);
            if (field !== undefined && ['radio', 'checkbox', 'select-one'].includes(event.target.type)) {
                check(field);
                recheckDependents(field);
            }
        },
    };
}
export function attachValidation(form, handlers) {
    form.noValidate = true;
    form.addEventListener('focusout', handlers.focusout);
    form.addEventListener('input', handlers.input);
    form.addEventListener('change', handlers.change);
}
//# sourceMappingURL=form-validation.js.map