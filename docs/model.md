# Словник полів моделі (оновлено в ЛР11: стовпець «Тип TypeScript»)

| Поле | Опис | Вбудовані обмеження та правила | Тип TypeScript |
|---|---|---|---|
| id | унікальний ідентифікатор (`ex-1`) | призначається кодом | `readonly string` |
| title | назва вправи | required, 2–60 символів, унікальна | `string` |
| code | код за шаблоном `AA-000` | required, pattern, унікальний | `string` |
| category | група м’язів | required, одне зі значень переліку | `MuscleGroup` (виведено з `MUSCLE_GROUPS`) |
| level | рівень складності | required | `Level` (виведено з `LEVELS`) |
| duration | тривалість, секунд | required, 5–600, крок 1 | `number` |
| reps | кількість повторень | required, 1–100, крок 1 | `number` |
| addedAt | дата `РРРР-ММ-ДД` | required, не пізніше сьогодні | `string` |
| description | короткий опис | maxlength 500; для `high` понад 50 символів | `string` |
| fullDescription | повний опис | – | `string` |
| done | ознака «виконано» | прапорець | `boolean` |
| image | шлях або URL зображення | необов’язкове, `type=url` у формі | `string \| null` |
| imageAlt | альтернативний текст | – | `string` |
| programLevels | таблиця програми за рівнями | – | `readonly ProgramLevel[]` |

`ProgramLevel`: `level: string`, `sets: number`, `reps: number`.
Похідний тип нової вправи: `NewExercise = Omit<Exercise, 'id'>`.
Стан фільтрів: `FilterState = { query: string; category: MuscleGroup | 'all'; sort: SortKey }`.
