const formBusca = document.getElementById('form-busca');
const campoNome = document.getElementById('nome-personagem');
const areaResultados = document.getElementById('resultados');
const mensagem = document.getElementById('mensagem');

formBusca.addEventListener('submit', async (evento) => {
    evento.preventDefault();

    const termo = campoNome.value.trim();

    if (!termo) {
        mensagem.textContent = 'Digite o nome de um personagem.';
        return;
    }

    areaResultados.innerHTML = '';
    mensagem.textContent = 'Buscando personagens...';

    try {
        const url = `https://dragonball-api.com/api/characters?name=${encodeURIComponent(termo)}`;

        const resposta = await axios.get(url);

        // A API retorna uma lista de personagens
        const personagens = Array.isArray(resposta.data)
            ? resposta.data
            : resposta.data.items || [];

        if (personagens.length === 0) {
            mensagem.textContent = 'Nenhum personagem encontrado.';
            return;
        }

        mensagem.textContent = '';

        personagens.forEach((personagem) => {
            const card = document.createElement('div');
            card.classList.add('card');

            card.innerHTML = `
                <img
                    src="${personagem.image}"
                    alt="${personagem.name}"
                >
                <h2>${personagem.name}</h2>
                <p><strong>Raça:</strong> ${personagem.race || 'Não informada'}</p>
                <p><strong>Ki:</strong> ${personagem.ki || 'Não informado'}</p>
            `;

            areaResultados.appendChild(card);
        });

    } catch (erro) {
        console.error('Erro ao consultar a API:', erro);

        if (erro.response && erro.response.status === 404) {
            mensagem.textContent = 'Personagem não encontrado.';
        } else {
            mensagem.textContent = 'Não foi possível consultar a API. Tente novamente.';
        }
    }
});
