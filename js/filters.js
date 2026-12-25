import { DEFAULT_STATE } from './types/filter-state.js';
export { DEFAULT_STATE };
export function readFilterState(form) {
    const data = new FormData(form);
    return {
        query: String(data.get('query') ?? DEFAULT_STATE.query),
        category: String(data.get('category') ?? DEFAULT_STATE.category),
        sort: String(data.get('sort') ?? DEFAULT_STATE.sort),
    };
}
//# sourceMappingURL=filters.js.map