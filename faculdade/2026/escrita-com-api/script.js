const form = document.getElementById('formulario');
const loading = document.getElementById('loading');
const errorMsg = document.getElementById('error-msg');
const btnSubmit = document.getElementById('btn-submit');
const postsContainer = document.getElementById('posts-container');


const API_URL = 'https://jsonplaceholder.typicode.com/posts';


const setCarregando = (estado) => {
    loading.style.display = estado ? 'block' : 'none';
    errorMsg.style.display = 'none'; 
};


const mostrarErro = (mensagem) => {
    errorMsg.textContent = `❌ ${mensagem}`;
    errorMsg.style.display = 'block';
};


const buscaPosts = async () => {
    setCarregando(true);
    try {
        const response = await axios.get(`${API_URL}?_limit=5`);
        const posts = response.data;
        
        postsContainer.innerHTML = ''; 
        
        posts.forEach((post) => {
            const postElement = document.createElement('div');
            postElement.innerHTML = `
                <h3>${post.title}</h3>
                <p>${post.body}</p>
                <hr>
            `;
            postsContainer.appendChild(postElement);
        });
    } catch (error) {
        mostrarErro('Não foi possível carregar a lista de posts. Tente novamente.');
        console.error('Erro ao buscar posts:', error);
    } finally {
        setCarregando(false);
    }
};

async function enviarPost(novoPost) {
    setCarregando(true);
    try {
        const response = await axios.post(API_URL, novoPost);
        console.log('Post enviado com sucesso para a API :', response.data);

        alert('Post enviado com sucesso!');
        
        form.reset(); 
    } catch (error) {
        mostrarErro('Falha ao cadastrar o post. Verifique sua conexão.');
        console.error('Erro ao enviar post:', error);
    } finally {
        setCarregando(false);
    }
}

form.addEventListener('submit', async (event) => {
    event.preventDefault();
    btnSubmit.disabled = true; 
    
    const title = document.getElementById('titulo').value;
    const body = document.getElementById('corpo').value;
    
    if (!title || !body) {
        mostrarErro('Por favor, preencha o título e o corpo do post.');
        btnSubmit.disabled = false;
        return;
    }
    
    const post = { 
        title: title, 
        body: body, 
        userId: 1 
    };
    
    await enviarPost(post);
    btnSubmit.disabled = false; 
});

buscaPosts();