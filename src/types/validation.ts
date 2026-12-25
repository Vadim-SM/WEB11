import type { Exercise } from './exercise.js';

export interface ValidationContext {
  items: readonly Exercise[];
  currentId: string | null;
  today: string;
  now: string;
  values: Readonly<Record<string, string>>;
}

export type Validator = (value: string, context: ValidationContext) => string;
