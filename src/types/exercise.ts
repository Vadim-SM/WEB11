export const MUSCLE_GROUPS = [
  'legs', 'chest', 'core', 'back', 'shoulders', 'full', 'cardio',
] as const;
export type MuscleGroup = (typeof MUSCLE_GROUPS)[number];

export const LEVELS = ['beginner', 'medium', 'high'] as const;
export type Level = (typeof LEVELS)[number];

export interface ProgramLevel {
  level: string;
  sets: number;
  reps: number;
}

export interface Exercise {
  readonly id: string;
  title: string;
  code: string;
  category: MuscleGroup;
  level: Level;
  duration: number;
  reps: number;
  addedAt: string;
  done: boolean;
  description: string;
  fullDescription: string;
  image: string | null;
  imageAlt: string;
  programLevels: readonly ProgramLevel[];
}

export type NewExercise = Omit<Exercise, 'id'>;
