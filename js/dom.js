export function requireElement(selector, root = document) {
    const element = root.querySelector(selector);
    if (element === null) {
        throw new Error(`Елемент не знайдено: ${selector}`);
    }
    return element;
}
//# sourceMappingURL=dom.js.map