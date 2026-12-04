const API = 'http://localhost:3000';
const carouselSeries = document.getElementById('series');
const carouselSugestoes = document.getElementById('sugestoes');
const carouselFavoritos = document.getElementById('favs');
const sectionUser = document.querySelector('.user');
const mobile = window.matchMedia('(max-width: 767px)');
const logout = document.getElementById('logout');
let serieSelecionada = null;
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
async function renderUser() {
    const img = document.createElement('img');
    img.src = usuarioCorrente.foto;
    sectionUser.appendChild(img);
    const login = document.createElement('h3');
    login.textContent = usuarioCorrente.login;
    sectionUser.appendChild(login);
    const divSerieFav = document.createElement('div');
    divSerieFav.classList.add('serie-fav');
    if (usuarioCorrente.serie_destaque != null) {
        const respDestaque = await fetch(`${API}/series/${usuarioCorrente.serie_destaque}`);
        const serieDestaque = await respDestaque.json();
        divSerieFav.classList.add('ativo');
        const link = document.createElement('container');
        link.innerHTML = `<a href="detalhe.html?id=${serieDestaque.id}"><img src="${serieDestaque.poster}" referrerpolicy="no-referrer"></a>`;
        divSerieFav.appendChild(link);
        const nome = document.createElement('p');
        nome.textContent = serieDestaque.nome;
        divSerieFav.appendChild(nome);
    }
    else{
        const texto = document.createElement('h4');
        texto.textContent = 'Destaque uma série favorita';
        divSerieFav.appendChild(texto);
        const botao = document.createElement('button');
        botao.id = 'abrir-modal';
        botao.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-circle-plus preview-icon"><circle cx="12" cy="12" r="10"/><path d="M8 12h8"/><path d="M12 8v8"/></svg>'
        divSerieFav.appendChild(botao);
    }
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
        <div id="lista-favoritas" class="lista-favoritas"></div>
        <div>
            <button id="salvar-destaque">Salvar</button>
            <button id="fechar-modal">Cancelar</button>
        </div>
        </dialog>
        `
    alteraSerieDestaque();
}
async function alteraSerieDestaque() {
    const divSerieFav = document.querySelector('.serie-fav');
    if (usuarioCorrente.serie_destaque != null) {
        const respDestaque = await fetch(`${API}/series/${usuarioCorrente.serie_destaque}`);
        const serieDestaque = await respDestaque.json();
        divSerieFav.innerHTML = '';
        divSerieFav.classList.add('ativo');
        const link = document.createElement('container');
        link.innerHTML = `<a href="detalhe.html?id=${serieDestaque.id}"><img src="${serieDestaque.poster}" referrerpolicy="no-referrer"></a>`;
        divSerieFav.appendChild(link);
        const nome = document.createElement('p');
        nome.textContent = serieDestaque.nome;
        divSerieFav.appendChild(nome);
    }
    else {
        divSerieFav.innerHTML = `
        <h4>Destaque uma série favorita</h4>
        <button id="abrir-modal"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-circle-plus preview-icon"><circle cx="12" cy="12" r="10"/><path d="M8 12h8"/><path d="M12 8v8"/></svg></button>
        `;
       
    }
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



const lista = document.getElementById('lista-favoritas');
const btnSalvar = document.getElementById('salvar-destaque');
 const modal = document.getElementById('modal-serie');
        document.getElementById('abrir-modal').addEventListener('click', abrirModalDestaque);

        document.getElementById('fechar-modal').addEventListener('click', () => {
            modal.close();
        });

async function abrirModalDestaque() {
    serieSelecionada = null;
    btnSalvar.disabled = true;

    const resp = await fetch(`${API}/series?favorito=true`);
    const favoritas = await resp.json();

    if (favoritas.length === 0) {
        lista.textContent = 'Você ainda não favoritou nenhuma série.';
    } else {
        lista.innerHTML = '';
        favoritas.forEach((s) => {
            const opcao = document.createElement('button');
            opcao.type = 'button';
            opcao.className = 'opcao-serie';
            opcao.innerHTML = `<img src="${s.poster}" alt="" referrerpolicy="no-referrer"><span>${s.nome}</span>`;

            opcao.addEventListener('click', () => {
                lista.querySelectorAll('.opcao-serie').forEach((o) => o.classList.remove('selecionada'));
                opcao.classList.add('selecionada');
                serieSelecionada = s;
                btnSalvar.disabled = false;
            });

            lista.appendChild(opcao);
        });
    }

    modal.showModal();
}

btnSalvar.addEventListener('click', async () => {
    await fetch(`${API}/usuarios/${usuarioCorrente.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ serie_destaque: serieSelecionada.id })
    });

    alteraSerieDestaque();
    modal.close();
});