const API_URL = 'https://rickandmortyapi.com/api/character';

// --- Referências aos elementos da UI ---
const mainContainer = document.getElementById('personagens-container');
const paginacaoContainer = document.getElementById('paginacao-container');
const buscaContainer = document.getElementById('busca-container');
const detalhesContainer = document.getElementById('detalhes-container');

window.addEventListener('DOMContentLoaded', () => {
    // Carrega os personagens iniciais
    buscarPersonagensAsync(API_URL);

    // --- LÓGICA DA BUSCA ---
    const buscaBtn = document.getElementById('busca-btn');
    const buscaInput = document.getElementById('busca-input');

    buscaBtn.addEventListener('click', () => {
        realizarBusca(buscaInput.value);
    });

    buscaInput.addEventListener('keyup', (event) => {
        if (event.key === 'Enter') {
            realizarBusca(buscaInput.value);
        }
    });
});

/**
 * Monta a URL de busca e chama a função principal
 */
function realizarBusca(nome) {
    const urlBusca = `${API_URL}?name=${encodeURIComponent(nome)}`;
    buscarPersonagensAsync(urlBusca);
}

/**
 * Busca personagens na API (agora aceita uma URL específica)
 * e atualiza a paginação.
 */
async function buscarPersonagensAsync(url) {
    // Feedback de carregamento e limpa resultados/botões antigos
    mainContainer.innerHTML = "<p>Carregando...</p>";
    paginacaoContainer.innerHTML = "";

    try {
        const response = await fetch(url);

        if (!response.ok) {
            if (response.status === 404) {
                mainContainer.innerHTML = "<p>Nenhum personagem encontrado com esse nome.</p>";
            } else {
                throw new Error('Erro HTTP: ' + response.status);
            }
            return; // Para a execução se não encontrou
        }

        const data = await response.json();
        exibirPersonagens(data.results);
        
        // --- LÓGICA DA PAGINAÇÃO ---
        exibirPaginacao(data.info);

    } catch (error) {
        console.error('Falha ao buscar personagens:', error);
        mainContainer.innerHTML = "<p>Erro ao carregar dados. Tente novamente.</p>";
    }
}

/**
 * Renderiza os botões de paginação (Anterior/Próxima)
 */
function exibirPaginacao(info) {
    const prevButton = info.prev
        ? `<button onclick="buscarPersonagensAsync('${info.prev}')">Anterior</button>`
        : '<button disabled>Anterior</button>';

    const nextButton = info.next
        ? `<button onclick="buscarPersonagensAsync('${info.next}')">Proxima</button>`
        : '<button disabled>Proxima</button>';

    paginacaoContainer.innerHTML = `${prevButton} ${nextButton}`;
}

/**
 * Exibe os cards dos personagens.
 * (Modificado para adicionar evento de clique para detalhes)
 */
function exibirPersonagens(personagens) {
    const htmlPersonagens = personagens.map(personagem => {
        // --- LÓGICA DE DETALHES ---
        // Adiciona um evento 'onclick' no card para chamar a função de detalhes
        return `
            <article class="card" onclick="mostrarDetalhes(${personagem.id})">
                <img src="${personagem.image}" alt="${personagem.name}">
                <div class="card-info">
                    <h3>${personagem.name}</h3>
                    <p>Status: ${personagem.status}</p>
                    <p>Especie: ${personagem.species}</p>
                </div>
            </article>
        `;
    }).join(''); 

    mainContainer.innerHTML = htmlPersonagens;
}


// --- NOVAS FUNÇÕES PARA A TELA DE DETALHES ---

/**
 * Busca um personagem específico por ID e exibe a tela de detalhes.
 */
async function mostrarDetalhes(id) {
    // Feedback de carregamento
    detalhesContainer.innerHTML = "<p>Carregando detalhes...</p>";

    // 1. Esconde a interface principal (lista, busca, paginação)
    mainContainer.classList.add('hidden');
    paginacaoContainer.classList.add('hidden');
    buscaContainer.classList.add('hidden');

    // 2. Mostra o container de detalhes
    detalhesContainer.classList.remove('hidden');

    try {
        // 3. Busca os dados do personagem específico (Ex: /api/character/5)
        const response = await fetch(`${API_URL}/${id}`);
        if (!response.ok) {
            throw new Error('Erro ao buscar detalhes do personagem.');
        }
        const personagem = await response.json();

        // 4. Popula o container de detalhes com as informações
        detalhesContainer.innerHTML = `
            <article class="card-detalhe">
                <img src="${personagem.image}" alt="${personagem.name}">
                <div class="card-info-detalhe">
                    <h3>${personagem.name}</h3>
                    <p><strong>Status:</strong> ${personagem.status}</p>
                    <p><strong>Espécie:</strong> ${personagem.species}</p>
                    <p><strong>Gênero:</strong> ${personagem.gender}</p>
                    <p><strong>Origem:</strong> ${personagem.origin.name}</p>
                    <p><strong>Localização Atual:</strong> ${personagem.location.name}</p>
                </div>
            </article>
            <button onclick="esconderDetalhes()" class="back-button">Voltar</button>
        `;

    } catch (error) {
        console.error('Falha ao mostrar detalhes:', error);
        detalhesContainer.innerHTML = "<p>Erro ao carregar detalhes. <button onclick='esconderDetalhes()'>Voltar</button></p>";
    }
}

/**
 * Esconde a tela de detalhes e volta para a lista principal.
 */
function esconderDetalhes() {
    // 1. Esconde o container de detalhes e o limpa
    detalhesContainer.classList.add('hidden');
    detalhesContainer.innerHTML = "";

    // 2. Mostra a interface principal novamente
    mainContainer.classList.remove('hidden');
    paginacaoContainer.classList.remove('hidden');
    buscaContainer.classList.remove('hidden');
}