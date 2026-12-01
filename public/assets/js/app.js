const API = 'http://localhost:3000';
const carouselSeries = document.getElementById('series');
const carouselSugestoes = document.getElementById('sugestoes');
const carouselFavoritos = document.getElementById('favs');
const sectionUser = document.querySelector('.user');
const mobile = window.matchMedia('(max-width: 767px)');
const logout = document.getElementById('logout');
logout.addEventListener('click', sair);
function sair() {
    window.location.href = 'index.html';
}
async function renderSeries(qnt) {
    const resposta = await fetch(`${API}/series`);
    const dados = await resposta.json();
    const coracao = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-heart preview-icon"><path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/></svg>`
    var slideAtual = null;
    carouselSeries.innerHTML = ``;
    dados.forEach(s => {
        if ((s.id - 1) % qnt == 0) {
            const item = document.createElement('div');
            item.classList.add('carousel-item');
            if ((s.id - 1) == 0) item.classList.add('active');
            slideAtual = document.createElement('div');
            slideAtual.classList.add('series');
            item.appendChild(slideAtual);
            carouselSeries.appendChild(item);
        }


        const card = document.createElement('div');
        const link = document.createElement('container');
        link.innerHTML = `<a href="detalhe.html?id=${s.id}"><img src="${s.poster}" referrerpolicy="no-referrer"></a>`;
        card.appendChild(link);
        const nome = document.createElement('p');
        nome.textContent = s.nome;
        card.appendChild(nome);
        const heart = document.createElement('button');
        heart.innerHTML = coracao;
        heart.className = 'favorito';
        if (s.favorito) heart.classList.add('ativo');
        heart.addEventListener('click', async () => {
            const novoValor = !heart.classList.contains('ativo');

            fetch(`${API}/series/${s.id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ favorito: novoValor })
            });
            heart.classList.toggle('ativo', novoValor);
        });
        card.appendChild(heart);
        slideAtual.appendChild(card);
    });

    carouselSugestoes.innerHTML = ``;
    const filtro = dados.filter(s => s.nota_imdb >= 8.7);
    filtro.forEach((f, i) => {
        if (i % qnt == 0) {
            const item = document.createElement('div');
            item.classList.add('carousel-item');
            if (i == 0) item.classList.add('active');
            slideAtual = document.createElement('div');
            slideAtual.classList.add('sugestoes');
            item.appendChild(slideAtual);
            carouselSugestoes.appendChild(item);
        }

        const card = document.createElement('div');
        const link = document.createElement('container');
        link.innerHTML = `<a href=detalhe.html?id=${f.id}><img src="${f.poster}" referrerpolicy="no-referrer"></img></a>`;
        card.appendChild(link);
        const nome = document.createElement('p');
        nome.textContent = f.nome;
        card.appendChild(nome);
        const heart = document.createElement('button');
        heart.innerHTML = coracao;
        heart.className = 'favorito';
        if (f.favorito) heart.classList.add('ativo');
        heart.addEventListener('click', async () => {
            const novoValor = !heart.classList.contains('ativo');

            fetch(`${API}/series/${f.id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ favorito: novoValor })
            });
            heart.classList.toggle('ativo', novoValor);
        });
        card.appendChild(heart);
        slideAtual.appendChild(card);
    });

    carouselFavoritos.innerHTML = ``;
    const favs = dados.filter(s => s.favorito == true);
    favs.forEach((a, i) => {
        if (i % qnt == 0) {
            const item = document.createElement('div');
            item.classList.add('carousel-item');
            if (i == 0) item.classList.add('active');
            slideAtual = document.createElement('div');
            slideAtual.classList.add('favs');
            item.appendChild(slideAtual);
            carouselFavoritos.appendChild(item);
        }

        const card = document.createElement('div');
        const link = document.createElement('container');
        link.innerHTML = `<a href=detalhe.html?id=${a.id}><img src="${a.poster}" referrerpolicy="no-referrer"></img></a>`;
        card.appendChild(link);
        const nome = document.createElement('p');
        nome.textContent = a.nome;
        card.appendChild(nome);
        const heart = document.createElement('button');
        heart.innerHTML = coracao;
        heart.className = 'favorito';
        heart.classList.add('ativo');
        heart.addEventListener('click', async () => {
            const novoValor = !heart.classList.contains('ativo');

            fetch(`${API}/series/${a.id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ favorito: novoValor })
            });
            heart.classList.toggle('ativo', novoValor);
        });
        card.appendChild(heart);
        slideAtual.appendChild(card);
    });
}
function atualizar() {
    renderSeries(mobile.matches ? 4 : 5);
}
function renderUser() {
    sectionUser.innerHTML =
        `   
        <img src="${usuarioCorrente.foto}" alt="Foto de perfil">
        <h3>${usuarioCorrente.login}</h3>
        <h2><b>Série favorita</b></h2>
        <div class="serie-fav">
            <h4>Destaque uma série favorita</h4>
            <button id="abrir-modal"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-circle-plus preview-icon"><circle cx="12" cy="12" r="10"/><path d="M8 12h8"/><path d="M12 8v8"/></svg></button>
        </div>
        <dialog id="modal-serie">
        <h2><b>Alterar série destacada</b></h2>
        <div>
            <button id="salvar-foto">Salvar</button>
            <button id="fechar-modal">Cancelar</button>
        </div>
        </dialog>
        `
}
atualizar();
renderUser();
mobile.addEventListener('change', atualizar);
const toggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('.menu');

toggle.addEventListener('click', () => {
    const aberto = menu.classList.toggle('aberto');
    toggle.setAttribute('aria-expanded', aberto);
    toggle.textContent = aberto ? '✕' : '☰';
});
const modal = document.getElementById('modal-serie');

document.getElementById('abrir-modal').addEventListener('click', () => {
  modal.showModal();
});

document.getElementById('fechar-modal').addEventListener('click', () => {
  modal.close();
});