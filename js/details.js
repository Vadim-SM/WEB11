import { categoryLabels, levels } from './data.js';
import { formatDate, formatDuration, formatReps } from './format.js';
function createPair(doc, term, valueNode) {
    const pair = doc.createElement('div');
    pair.className = 'pair';
    const dt = doc.createElement('dt');
    dt.textContent = term;
    const dd = doc.createElement('dd');
    dd.append(valueNode);
    pair.append(dt, dd);
    return pair;
}
export function renderDetails(item, refs) {
    const doc = refs.definitions.ownerDocument;
    refs.title.textContent = item.title;
    refs.crumb.textContent = item.title;
    refs.image.src = `${item.image}-800.jpg`;
    refs.image.srcset = `${item.image}-400.jpg 400w, ${item.image}-800.jpg 800w`;
    refs.image.sizes = '(max-width: 600px) 100vw, 800px';
    refs.image.alt = item.imageAlt;
    refs.caption.textContent = `Вправа «${item.title}»`;
    refs.description.textContent = item.fullDescription;
    const duration = doc.createElement('data');
    duration.value = item.duration;
    duration.textContent = formatDuration(item.duration);
    const reps = doc.createElement('data');
    reps.value = item.reps;
    reps.textContent = formatReps(item.reps);
    const date = doc.createElement('time');
    date.dateTime = item.addedAt;
    date.textContent = formatDate(item.addedAt);
    const level = levels[item.level];
    const levelNode = doc.createElement('span');
    levelNode.className = `level level--${level.step}`;
    levelNode.textContent = level.label;
    const state = doc.createElement('span');
    state.dataset.done = String(item.done);
    state.textContent = item.done ? 'Виконано' : 'Ще не виконано';
    refs.definitions.replaceChildren(createPair(doc, 'Група м’язів', doc.createTextNode(categoryLabels[item.category])), createPair(doc, 'Тривалість', duration), createPair(doc, 'Повторення', reps), createPair(doc, 'Рівень складності', levelNode), createPair(doc, 'Додано', date), createPair(doc, 'Стан', state));
    refs.program.replaceChildren(...item.programLevels.map((row) => {
        const tr = doc.createElement('tr');
        const th = doc.createElement('th');
        th.scope = 'row';
        th.textContent = row.level;
        const sets = doc.createElement('td');
        sets.textContent = String(row.sets);
        const repetitions = doc.createElement('td');
        repetitions.textContent = String(row.reps);
        tr.append(th, sets, repetitions);
        return tr;
    }));
}
//# sourceMappingURL=details.js.map