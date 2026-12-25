import { normalize } from './collection.js';
import type { NewExercise } from './types/exercise.js';
import type { ValidationContext, Validator } from './types/validation.js';

export function validateTrimmedLength(min: number): Validator {
  return (value) => (value.trim().length < min
    ? `Введіть щонайменше ${min} символів без пробілів на краях`
    : '');
}

export function validateTitleUnique(value: string, context: ValidationContext): string {
  const needle = normalize(value);
  const duplicate = context.items.some((item) => item.id !== context.currentId && normalize(item.title) === needle);
  return duplicate ? 'Вправа з такою назвою вже є в каталозі' : '';
}

export function validateCodeUnique(value: string, context: ValidationContext): string {
  const needle = normalize(value);
  const duplicate = context.items.some((item) => item.id !== context.currentId && normalize(item.code) === needle);
  return duplicate ? 'Вправа з таким кодом уже є в каталозі' : '';
}

export function validateNotInFuture(value: string, context: ValidationContext): string {
  return value !== '' && value > context.today ? 'Дата додавання не може бути в майбутньому' : '';
}

export function validateDescriptionForHigh(value: string, context: ValidationContext): string {
  return context.values['level'] === 'high' && value.trim().length <= 50
    ? 'Для високого рівня складності опишіть техніку детальніше: понад 50 символів'
    : '';
}

export function validateCommentLength(value: string): string {
  if (value === '') {
    return '';
  }
  return value.trim().length < 10 ? 'Коментар має містити щонайменше 10 символів без пробілів на краях' : '';
}

export function validateSessionTime(value: string, context: ValidationContext): string {
  if (value === '') {
    return '';
  }
  if (value <= context.now) {
    return 'Оберіть дату й час у майбутньому';
  }
  const time = value.slice(11, 16);
  return time < '08:00' || time > '21:00' ? 'Тренування проходять з 08:00 до 21:00' : '';
}

type FeedbackField = 'name' | 'email' | 'phone' | 'sessionAt' | 'place' | 'rating' | 'comment' | 'agree';

export const ADMIN_RULES = {
  title: [validateTrimmedLength(2), validateTitleUnique],
  code: [validateCodeUnique],
  addedAt: [validateNotInFuture],
  description: [validateDescriptionForHigh],
} satisfies Partial<Record<keyof NewExercise, readonly Validator[]>>;

export const FEEDBACK_RULES = {
  comment: [validateCommentLength],
  sessionAt: [validateSessionTime],
} satisfies Partial<Record<FeedbackField, readonly Validator[]>>;

export const DEPENDENTS = {
  level: ['description'],
} satisfies Partial<Record<keyof NewExercise, readonly (keyof NewExercise)[]>>;
