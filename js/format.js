const durationFormat = new Intl.NumberFormat('uk-UA', { style: 'unit', unit: 'second', unitDisplay: 'long' });
const dateFormat = new Intl.DateTimeFormat('uk-UA', { dateStyle: 'long', timeZone: 'UTC' });
const pluralRules = new Intl.PluralRules('uk-UA');
function assertNever(value) {
    throw new Error(`Непередбачене значення: ${String(value)}`);
}
export function formatDuration(seconds) {
    return durationFormat.format(seconds);
}
export function formatDate(isoDate) {
    return dateFormat.format(new Date(isoDate));
}
export function pluralize(count, forms) {
    const rule = pluralRules.select(count);
    switch (rule) {
        case 'one':
        case 'few':
        case 'many':
            return forms[rule];
        default:
            return forms.other;
    }
}
export function formatReps(count) {
    const word = pluralize(count, { one: 'раз', few: 'рази', many: 'разів', other: 'раза' });
    return `${count} ${word}`;
}
export function buildDetailsUrl(id) {
    return `details.html?${new URLSearchParams({ id })}`;
}
export function buildImageSources(image) {
    if (image === null || image === '') {
        return { src: 'images/avatar.jpg', srcset: '' };
    }
    if (/\.(jpe?g|png|webp|avif|gif|svg)(\?.*)?$/i.test(image)) {
        return { src: image, srcset: '' };
    }
    return { src: `${image}-400.jpg`, srcset: `${image}-400.jpg 400w, ${image}-800.jpg 800w` };
}
export function categoryLabel(category) {
    switch (category) {
        case 'legs': return 'Ноги';
        case 'chest': return 'Груди';
        case 'core': return 'Прес';
        case 'back': return 'Спина';
        case 'shoulders': return 'Плечі';
        case 'full': return 'Все тіло';
        case 'cardio': return 'Кардіо';
        default: return assertNever(category);
    }
}
export function levelLabel(level) {
    switch (level) {
        case 'beginner': return 'Початковий';
        case 'medium': return 'Середній';
        case 'high': return 'Високий';
        default: return assertNever(level);
    }
}
//# sourceMappingURL=format.js.map