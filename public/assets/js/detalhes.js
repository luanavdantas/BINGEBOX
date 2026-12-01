const API = 'http://localhost:3000';
const p = new URLSearchParams(location.search);
const id = p.get('id');
const container = document.getElementById('infos');
const message = document.getElementById("message");
const logout = document.getElementById('logout');
logout.addEventListener('click', sair);
function sair(){
    window.location.href = 'index.html';
}
async function renderDetails(serie) {
    const respostaPersonagens = await fetch(`${API}/personagens`);
    const personas = await respostaPersonagens.json();
    
    const img = document.createElement('img');
    img.src = serie.poster;
    img.referrerPolicy = "no-referrer";
    container.appendChild(img);
    const texto = document.createElement('div');
    const icons = document.createElement('div');
    icons.classList.add('div-tags');
    const nome = document.createElement('h2');
    nome.textContent = `${serie.nome} (${serie.ano})`;
    texto.appendChild(nome);
    const nota = document.createElement('div');
    nota.classList.add('nota');
    nota.innerHTML = `<p>${serie.nota_imdb}</p>`;
    icons.appendChild(nota);
    const tagsSeries = serie.tags;
    tagsSeries.forEach(t=>{
        const tags = document.createElement('div');
        tags.classList.add('tags');
        tags.innerHTML = `<p>${t}</p>`;
        icons.appendChild(tags);
    })
    texto.appendChild(icons);
    const descricao = document.createElement('h1');
    descricao.textContent = serie.descricaoCompleta;
    texto.appendChild(descricao);
    container.appendChild(texto);

    const personagens = document.querySelector('.personagens');
    const filtro = personas.filter(p => p.id_serie == id);
    filtro.forEach(p => {
        const card = document.createElement('div');
        const foto = document.createElement('img');
        foto.src = p.foto;
        foto.referrerPolicy = "no-referrer";
        card.appendChild(foto);
        const nome = document.createElement('p');
        nome.textContent = p.nome;
        card.appendChild(nome);
        personagens.appendChild(card);
    });
}
async function verificacao() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");

    if (!id) {
        message.textContent = "Nenhuma série foi selecionada. Volte para a lista e escolha uma.";
        return;
    }

    message.textContent = "Carregando...";

    try {
        const resp = await fetch(`${API}/series/${id}`);

        
        if (!resp.ok) {
            message.textContent = "Série não encontrada. Ela pode ter sido removida ou o link está incorreto.";
            return;
        }

        const serie = await resp.json();
        message.textContent = "";
        renderDetails(serie);
    } catch (erro) {
        message.textContent = "Não foi possível carregar a série. Verifique se o servidor está rodando.";
        console.error(erro);
    }
}
const toggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('.menu');

toggle.addEventListener('click', () => {
  const aberto = menu.classList.toggle('aberto');
  toggle.setAttribute('aria-expanded', aberto);
  toggle.textContent = aberto ? '✕' : '☰';
});
verificacao();