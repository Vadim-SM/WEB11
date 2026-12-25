const MESSAGES = {
    valueMissing: (field) => field.dataset.requiredMessage ?? 'Заповніть це поле',
    tooShort: (field) => `Введіть щонайменше ${field.minLength} символів`,
    tooLong: (field) => `Введіть не більше ${field.maxLength} символів`,
    rangeUnderflow: (field) => `Значення має бути не менше ${field.min}`,
    rangeOverflow: (field) => `Значення має бути не більше ${field.max}`,
    stepMismatch: (field) => `Введіть значення з кроком ${field.step}`,
    patternMismatch: (field) => field.dataset.patternMessage ?? 'Значення не відповідає потрібному формату',
    typeMismatch: (field) => (field.type === 'email'
        ? 'Введіть адресу у форматі name@example.com'
        : 'Введіть значення у правильному форматі'),
    badInput: () => 'Введіть число',
};
export function getNativeMessage(field) {
    const failed = Object.keys(MESSAGES).find((key) => field.validity[key]);
    return failed === undefined ? '' : MESSAGES[failed](field);
}
//# sourceMappingURL=messages.js.map