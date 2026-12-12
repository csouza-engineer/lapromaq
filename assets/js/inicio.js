const botaoMenu = document.querySelector('.menu-btn');
const menu = document.getElementById('menu');
botaoMenu.addEventListener('click', () => {
    botaoMenu.setAttribute('aria-expanded', String(menu.classList.toggle('aberto')));
});
document.getElementById('ano').textContent = new Date().getFullYear();

// Os totais no HTML também funcionam ao abrir o site em arquivo local.
async function consultarTotal(indicador) {
    if (location.protocol === 'file:') return;
    try {
        const resposta = await fetch(indicador.closest('a').href);
        if (!resposta.ok) return;
        const pagina = new DOMParser().parseFromString(await resposta.text(), 'text/html');
        const total = pagina.querySelectorAll(indicador.dataset.contar).length;
        if (total) indicador.textContent = total;
    } catch {
        // Preserva o valor disponível se a página estiver fora do ar.
    }
}

async function atualizarIndicadores() {
    const indicadores = [...document.querySelectorAll('[data-contar]')];
    await Promise.all(indicadores.map(consultarTotal));
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const totais = indicadores.map(item => Number(item.textContent));
    const inicio = performance.now();
    function contar(agora) {
        const progresso = Math.min(1, Math.max(0, (agora - inicio) / 700));
        indicadores.forEach((item, i) => {
            item.textContent = Math.round(totais[i] * (1 - (1 - progresso) ** 3));
        });
        if (progresso < 1) requestAnimationFrame(contar);
    }
    requestAnimationFrame(contar);
}
atualizarIndicadores();
