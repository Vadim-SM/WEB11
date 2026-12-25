import { categoryLabels, levels } from './data.js';
import { createHighlightedText } from './highlight.js';
import { buildDetailsUrl, buildImageSources, formatDate, formatDuration, formatReps } from './format.js';
export function createCard(item, template, query = '') {
    const fragment = template.content.cloneNode(true);
    const card = fragment.querySelector('.card');
    const field = (name) => card.querySelector(`[data-field="${name}"]`);
    const level = levels[item.level];
    card.dataset.id = item.id;
    card.dataset.category = item.category;
    const link = card.querySelector('.card__link');
    link.replaceChildren(...createHighlightedText(item.title, query));
    link.href = buildDetailsUrl(item.id);
    const image = card.querySelector('.card__image');
    const sources = buildImageSources(item.image);
    image.src = sources.src;
    if (sources.srcset === '') {
        image.removeAttribute('srcset');
        image.removeAttribute('sizes');
    }
    else {
        image.srcset = sources.srcset;
        image.sizes = '(max-width: 600px) 100vw, 400px';
    }
    image.alt = item.imageAlt;
    field('category').textContent = categoryLabels[item.category];
    field('date').textContent = formatDate(item.addedAt);
    field('date').dateTime = item.addedAt;
    field('state').dataset.done = String(item.done);
    field('state').textContent = item.done ? 'Виконано' : 'Ще не виконано';
    field('description').textContent = item.description;
    field('full').textContent = item.fullDescription;
    field('full').id = `description-${item.id}`;
    field('duration').value = item.duration;
    field('duration').textContent = formatDuration(item.duration);
    field('reps').value = item.reps;
    field('reps').textContent = formatReps(item.reps);
    field('level').className = `level level--${level.step}`;
    field('level').textContent = level.label;
    card.querySelector('[data-action="toggle-description"]').setAttribute('aria-controls', `description-${item.id}`);
    return card;
}
//# sourceMappingURL=card.js.map