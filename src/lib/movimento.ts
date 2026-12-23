// Animações: por padrão o site respeita o "reduzir movimento" do sistema.
// Quem quiser ver mesmo assim liga no botão do menu, e a escolha fica salva neste navegador.
const CHAVE = 'animacoes';
const CONSULTA = 'prefers-reduced-motion';

const original = window.matchMedia.bind(window);

export const sistemaReduz = original(`(${CONSULTA}: reduce)`).matches;

const lerEscolha = () => {
    try { return localStorage.getItem(CHAVE) === 'ligadas'; } catch { return false; }
};

export const animacoesLigadas = !sistemaReduz || lerEscolha();

// O index.css usa esta classe para parar as animações
document.documentElement.classList.toggle('menos-movimento', !animacoesLigadas);

// A liquid-glass pergunta direto ao navegador; aqui ela recebe a escolha da pessoa
if (sistemaReduz && animacoesLigadas) {
    window.matchMedia = (query: string) =>
        original(query.includes(CONSULTA) ? 'not all' : query);
}

export const alternarAnimacoes = () => {
    try { localStorage.setItem(CHAVE, animacoesLigadas ? 'desligadas' : 'ligadas'); } catch { /* sem armazenamento */ }
    window.location.reload();
};
