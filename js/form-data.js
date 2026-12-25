const FIELD_NAMES = ['title', 'code', 'category', 'image', 'duration', 'reps', 'addedAt', 'description'];
export function normalizeText(value) {
    return value.trim().replace(/\s+/g, ' ');
}
export function formDataToItem(formData, id) {
    const text = (name) => normalizeText(String(formData.get(name) ?? ''));
    const number = (name) => {
        const raw = String(formData.get(name) ?? '').trim();
        return raw === '' ? null : Number(raw);
    };
    const title = text('title');
    const description = text('description');
    const image = text('image');
    return {
        id,
        title,
        code: text('code'),
        category: text('category'),
        level: text('level'),
        duration: number('duration'),
        reps: number('reps'),
        addedAt: String(formData.get('addedAt') ?? ''),
        description,
        fullDescription: description,
        done: formData.has('done'),
        image: image === '' ? null : image,
        imageAlt: `Зображення вправи «${title}»`,
        programLevels: [],
    };
}
export function fillForm(form, item, baseUrl) {
    const imageUrl = item.image === null ? '' : new URL(`${item.image}-800.jpg`, baseUrl).href;
    const values = { ...item, image: imageUrl };
    for (const name of FIELD_NAMES) {
        form.elements[name].value = values[name] ?? '';
    }
    form.elements.level.value = item.level;
    form.elements.done.checked = item.done;
    form.elements.id.value = item.id;
}
//# sourceMappingURL=form-data.js.map