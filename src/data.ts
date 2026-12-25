import type { Exercise, Level, MuscleGroup, ProgramLevel } from './types/exercise.js';
import { categoryLabel, levelLabel } from './format.js';

export const categoryLabels: Record<MuscleGroup, string> = {
  legs: categoryLabel('legs'),
  chest: categoryLabel('chest'),
  core: categoryLabel('core'),
  back: categoryLabel('back'),
  shoulders: categoryLabel('shoulders'),
  full: categoryLabel('full'),
  cardio: categoryLabel('cardio'),
};

export interface LevelInfo {
  label: string;
  step: number;
}

export const levels: Record<Level, LevelInfo> = {
  beginner: { label: levelLabel('beginner'), step: 1 },
  medium: { label: levelLabel('medium'), step: 2 },
  high: { label: levelLabel('high'), step: 3 },
};

type SetsReps = readonly [sets: number, reps: number];

const program = (a: SetsReps, b: SetsReps, c: SetsReps): ProgramLevel[] => [
  { level: levelLabel('beginner'), sets: a[0], reps: a[1] },
  { level: levelLabel('medium'), sets: b[0], reps: b[1] },
  { level: levelLabel('high'), sets: c[0], reps: c[1] },
];

export const items: readonly Exercise[] = [
  { id: 'ex-1', title: 'Присідання', code: 'EX-001', category: 'legs', level: 'beginner', duration: 60, reps: 15, addedAt: '2026-12-01', done: true,
    image: 'images/squat', imageAlt: 'Людина виконує присідання з рівною спиною',
    description: 'Ноги на ширині плечей, спина рівна. Відводьте таз назад і опускайтеся до паралелі стегон з підлогою.',
    fullDescription: 'Присідання – базова вправа, що навантажує стегна та сідниці. Поставте ноги на ширині плечей, відведіть таз назад і опускайтеся до паралелі стегон із підлогою. Тримайте спину рівною, а коліна спрямованими в напрямку стоп. Почніть із власної ваги, а обтяження додавайте після того, як освоїте правильну техніку.',
    programLevels: program([2, 10], [3, 15], [4, 20]) },
  { id: 'ex-2', title: 'Віджимання', code: 'EX-002', category: 'chest', level: 'medium', duration: 40, reps: 12, addedAt: '2026-12-03', done: true,
    image: 'images/pushup', imageAlt: 'Людина віджимається від підлоги',
    description: 'Долоні трохи ширше плечей, тіло утворює пряму лінію. Опускайтеся, доки груди майже не торкнуться підлоги.',
    fullDescription: 'Віджимання розвивають груди, плечі та трицепси. Тримайте тіло прямим від голови до п’ят, не прогинайте поперек і не піднімайте таз.',
    programLevels: program([2, 8], [3, 12], [4, 16]) },
  { id: 'ex-3', title: 'Планка', code: 'EX-003', category: 'core', level: 'beginner', duration: 45, reps: 3, addedAt: '2026-12-05', done: false,
    image: 'images/plank', imageAlt: 'Людина стоїть у планці на передпліччях',
    description: 'Упор на передпліччя, лікті під плечима. Напружте прес і не прогинайте поперек.',
    fullDescription: 'Планка зміцнює м’язи кора. Дивіться у підлогу, дихайте рівно й утримуйте положення задану кількість секунд.',
    programLevels: program([2, 3], [3, 4], [4, 5]) },
  { id: 'ex-4', title: 'Підтягування', code: 'EX-004', category: 'back', level: 'high', duration: 30, reps: 8, addedAt: '2026-12-08', done: false,
    image: 'images/pullup', imageAlt: 'Людина підтягується на перекладині',
    description: 'Хват трохи ширше плечей. Тягніться грудьми до перекладини без ривків і плавно опускайтеся.',
    fullDescription: 'Підтягування розвивають спину та біцепси. Починайте з повного вису, тягніться грудьми до перекладини й контрольовано опускайтеся. Якщо складно, користуйтеся гумкою для підтримки.',
    programLevels: program([2, 3], [3, 6], [4, 10]) },
  { id: 'ex-5', title: 'Жим гантелей угору', code: 'EX-005', category: 'shoulders', level: 'medium', duration: 45, reps: 10, addedAt: '2026-12-10', done: false,
    image: 'images/press', imageAlt: 'Людина тисне гантелі над головою',
    description: 'Гантелі на рівні плечей. На видиху вижміть їх угору, не прогинаючи спину.',
    fullDescription: 'Вправа розвиває плечі. Тримайте лікті під гантелями, а прес напруженим, щоб не прогинатися в попереку.',
    programLevels: program([2, 8], [3, 10], [4, 12]) },
  { id: 'ex-6', title: 'Берпі', code: 'EX-006', category: 'full', level: 'high', duration: 30, reps: 12, addedAt: '2026-12-14', done: true,
    image: 'images/burpee', imageAlt: 'Людина виконує стрибкову фазу берпі',
    description: 'З присіду перейдіть в упор лежачи, поверніть ноги назад і вистрибніть угору.',
    fullDescription: 'Берпі навантажують усе тіло й добре тренують витривалість. Виконуйте в рівному темпі, а на початку знижуйте інтенсивність, пропускаючи стрибок.',
    programLevels: program([2, 6], [3, 10], [4, 15]) },
  { id: 'ex-7', title: 'Випади з гантелями вперед і назад по черзі з утриманням рівноваги', code: 'EX-007', category: 'legs', level: 'medium', duration: 50, reps: 12, addedAt: '2026-12-16', done: false,
    image: 'images/lunge', imageAlt: 'Людина виконує випад з гантелями в руках',
    description: 'Крок уперед, опустіться до кута 90° у обох колінах і поверніться. Чергуйте ноги.',
    fullDescription: 'Випади тренують стегна, сідниці та баланс. Тримайте корпус прямо, коліно передньої ноги не виносьте далеко за стопу. Починайте без обтяження.',
    programLevels: program([2, 8], [3, 12], [4, 16]) },
  { id: 'ex-8', title: 'Скручування', code: 'EX-008', category: 'core', level: 'beginner', duration: 30, reps: 20, addedAt: '2026-12-18', done: true,
    image: 'images/crunch', imageAlt: 'Людина виконує скручування лежачи на спині',
    description: 'Скручуйте корпус на видиху.',
    fullDescription: 'Лягте на спину, зігніть коліна й руки покладіть за голову. На видиху піднімайте плечі, не тягнучи шию руками.',
    programLevels: program([2, 10], [3, 15], [4, 20]) },
  { id: 'ex-9', title: 'Єгипетський міст', code: 'EX-009', category: 'legs', level: 'beginner', duration: 40, reps: 15, addedAt: '2026-12-20', done: false,
    image: 'images/bridge', imageAlt: 'Людина виконує ягодичний міст лежачи на спині',
    description: 'Лежачи на спині, піднімайте таз, напружуючи сідниці.',
    fullDescription: 'Лягте на спину, зігніть коліна, стопи на підлозі. Піднімайте таз до прямої лінії від плечей до колін і повільно опускайтеся.',
    programLevels: program([2, 10], [3, 15], [4, 20]) },
  { id: 'ex-10', title: 'Ізометричний присід біля стіни', code: 'EX-010', category: 'legs', level: 'medium', duration: 45, reps: 3, addedAt: '2026-12-21', done: true,
    image: 'images/wallsit', imageAlt: 'Людина сидить спиною до стіни без стільця',
    description: 'Притисніться спиною до стіни й утримуйте положення сидячи.',
    fullDescription: 'Сядьте спиною до стіни так, щоб коліна були зігнуті під кутом 90°. Утримуйте положення, дихайте рівно, не спирайтеся руками на ноги.',
    programLevels: program([2, 2], [3, 3], [4, 4]) },
  { id: 'ex-11', title: 'Їжачок: скручування з підтягнутими колінами', code: 'EX-011', category: 'core', level: 'medium', duration: 35, reps: 14, addedAt: '2026-12-22', done: false,
    image: 'images/hedgehog', imageAlt: 'Людина лежить на спині та підтягує коліна до грудей',
    description: 'Підтягуйте коліна до грудей, відриваючи таз від підлоги.',
    fullDescription: 'Лежачи на спині, підтягніть коліна до грудей і трохи відірвіть таз. Повільно повертайтеся у вихідне положення без ривків.',
    programLevels: program([2, 8], [3, 14], [4, 18]) },
  { id: 'ex-12', title: 'Ґрунтовна розтяжка спини', code: 'EX-012', category: 'back', level: 'beginner', duration: 60, reps: 6, addedAt: '2026-12-22', done: true,
    image: 'images/stretch', imageAlt: 'Людина розтягує спину в положенні стоячи на колінах',
    description: 'Повільний нахил уперед із витягнутими руками.',
    fullDescription: 'Станьте на коліна, витягніть руки вперед і опустіть груди до підлоги. Тримайте положення, плавно дихаючи, і розслабте м’язи спини.',
    programLevels: program([1, 4], [2, 6], [3, 8]) },
  { id: 'ex-13', title: 'Жим лежачи', code: 'EX-013', category: 'chest', level: 'high', duration: 50, reps: 8, addedAt: '2026-12-23', done: false,
    image: 'images/bench', imageAlt: 'Людина жме штангу лежачи на лаві',
    description: 'Опустіть штангу до грудей і вижміть угору.',
    fullDescription: 'Лежачи на лаві, візьміть штангу хватом трохи ширше плечей, опустіть до грудей і вижміть угору. Працюйте зі страхувальником.',
    programLevels: program([3, 5], [4, 8], [5, 10]) },
];
