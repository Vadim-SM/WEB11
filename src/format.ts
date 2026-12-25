import type { Level, MuscleGroup } from './types/exercise.js';

const durationFormat = new Intl.NumberFormat('uk-UA', { style: 'unit', unit: 'second', unitDisplay: 'long' });
const dateFormat = new Intl.DateTimeFormat('uk-UA', { dateStyle: 'long', timeZone: 'UTC' });
const pluralRules = new Intl.PluralRules('uk-UA');

export interface PluralForms {
  one: string;
  few: string;
  many: string;
  other: string;
}

export interface ImageSources {
  src: string;
  srcset: string;
}

function assertNever(value: never): never {
  throw new Error(`Непередбачене значення: ${String(value)}`);
}

export function formatDuration(seconds: number): string {
  return durationFormat.format(seconds);
}

export function formatDate(isoDate: string): string {
  return dateFormat.format(new Date(isoDate));
}

export function pluralize(count: number, forms: PluralForms): string {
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

export function formatReps(count: number): string {
  const word = pluralize(count, { one: 'раз', few: 'рази', many: 'разів', other: 'раза' });
  return `${count} ${word}`;
}

export function buildDetailsUrl(id: string): string {
  return `details.html?${new URLSearchParams({ id })}`;
}

export function buildImageSources(image: string | null): ImageSources {
  if (image === null || image === '') {
    return { src: 'images/avatar.jpg', srcset: '' };
  }
  if (/\.(jpe?g|png|webp|avif|gif|svg)(\?.*)?$/i.test(image)) {
    return { src: image, srcset: '' };
  }
  return { src: `${image}-400.jpg`, srcset: `${image}-400.jpg 400w, ${image}-800.jpg 800w` };
}

export function categoryLabel(category: MuscleGroup): string {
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

export function levelLabel(level: Level): string {
  switch (level) {
    case 'beginner': return 'Початковий';
    case 'medium': return 'Середній';
    case 'high': return 'Високий';
    default: return assertNever(level);
  }
}
