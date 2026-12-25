import { normalize } from './collection.js';
export function validateTrimmedLength(min) {
    return (value) => (value.trim().length < min
        ? `Введіть щонайменше ${min} символів без пробілів на краях`
        : '');
}
export function validateTitleUnique(value, context) {
    const needle = normalize(value);
    const duplicate = context.items.some((item) => item.id !== context.currentId && normalize(item.title) === needle);
    return duplicate ? 'Вправа з такою назвою вже є в каталозі' : '';
}
export function validateCodeUnique(value, context) {
    const needle = normalize(value);
    const duplicate = context.items.some((item) => item.id !== context.currentId && normalize(item.code) === needle);
    return duplicate ? 'Вправа з таким кодом уже є в каталозі' : '';
}
export function validateNotInFuture(value, context) {
    return value !== '' && value > context.today ? 'Дата додавання не може бути в майбутньому' : '';
}
export function validateDescriptionForHigh(value, context) {
    return context.values['level'] === 'high' && value.trim().length <= 50
        ? 'Для високого рівня складності опишіть техніку детальніше: понад 50 символів'
        : '';
}
export function validateCommentLength(value) {
    if (value === '') {
        return '';
    }
    return value.trim().length < 10 ? 'Коментар має містити щонайменше 10 символів без пробілів на краях' : '';
}
export function validateSessionTime(value, context) {
    if (value === '') {
        return '';
    }
    if (value <= context.now) {
        return 'Оберіть дату й час у майбутньому';
    }
    const time = value.slice(11, 16);
    return time < '08:00' || time > '21:00' ? 'Тренування проходять з 08:00 до 21:00' : '';
}
export const ADMIN_RULES = {
    title: [validateTrimmedLength(2), validateTitleUnique],
    code: [validateCodeUnique],
    addedAt: [validateNotInFuture],
    description: [validateDescriptionForHigh],
};
export const FEEDBACK_RULES = {
    comment: [validateCommentLength],
    sessionAt: [validateSessionTime],
};
export const DEPENDENTS = {
    level: ['description'],
};
//# sourceMappingURL=validators.js.map