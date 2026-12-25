export function getToday() {
    return new Date().toLocaleDateString('sv-SE');
}
export function getNow() {
    return new Date().toLocaleString('sv-SE').slice(0, 16).replace(' ', 'T');
}
//# sourceMappingURL=clock.js.map