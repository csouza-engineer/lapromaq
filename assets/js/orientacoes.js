const area = document.querySelector('#orientacoes');
const filtros = area.querySelector('form');

function filtrarOrientacoes() {
    const dados = new FormData(filtros);
    const ano = dados.get('ano');
    const modalidade = dados.get('modalidade');
    const filtroSituacao = dados.get('situacao');
    let total = 0;
    for (const grupo of area.querySelectorAll('section')) {
        const situacao = grupo.querySelector('h3').textContent;
        let visiveis = 0;
        for (const item of grupo.querySelectorAll('article')) {
            item.hidden = Boolean(
                (ano && !item.dataset.ano.split(' ').includes(ano)) ||
                (modalidade && modalidade !== item.dataset.modalidade) ||
                (filtroSituacao && filtroSituacao !== situacao)
            );
            if (!item.hidden) visiveis++;
        }
        grupo.hidden = !visiveis;
        total += visiveis;
    }
    area.querySelector('[role="status"]').textContent = total === 0
        ? 'Nenhum registro encontrado. Tente outros filtros.'
        : total === 1 ? '1 registro' : total + ' registros';
}

filtros.hidden = false;
filtros.addEventListener('change', filtrarOrientacoes);
filtros.addEventListener('reset', () => setTimeout(filtrarOrientacoes, 0));
filtrarOrientacoes();
