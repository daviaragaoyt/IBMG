// Decisão do projeto: as animações rodam sempre, mesmo em aparelhos com "reduzir movimento".
// A liquid-glass pergunta isso ao navegador, então aqui a resposta é sempre "não reduzir".
const original = window.matchMedia.bind(window);

window.matchMedia = (query: string) =>
    original(query.includes('prefers-reduced-motion') ? 'not all' : query);

export {};
