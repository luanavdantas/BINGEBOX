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

    const setasFavs = document.querySelectorAll(
        '#carouselFavoritos .carousel-control-prev, #carouselFavoritos .carousel-control-next'
    );
    setasFavs.forEach(seta => {
        seta.style.display = favs.length === 0 ? 'none' : '';
    });

    if (favs.length === 0) {
        const item = document.createElement('h4');
        item.textContent = 'Você ainda não favoritou nenhuma série.';
        carouselFavoritos.appendChild(item);
    }
    else {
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

}
function atualizar() {
    renderSeries(mobile.matches ? 4 : 5);
}
const iconeMais = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-circle-plus preview-icon"><circle cx="12" cy="12" r="10"/><path d="M8 12h8"/><path d="M12 8v8"/></svg>`;

const iconeLapis = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-pencil preview-icon"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/></svg>`;

let divSerieFav, modal, listaFavoritas, btnSalvar;

function salvarUsuarioCorrente() {
    sessionStorage.setItem('usuarioCorrente', JSON.stringify(usuarioCorrente));
}
function criarModal() {
    modal = document.createElement('dialog');
    modal.id = 'modal-serie';
    modal.innerHTML = `
        <h2>Alterar série destacada</h2>
        <div id="lista-favoritas" class="lista-favoritas"></div>
        <div class="modal-acoes">
            <button type="button" id="salvar-destaque" disabled>Salvar</button>
            <button type="button" id="fechar-modal">Cancelar</button>
        </div>`;
    document.body.appendChild(modal);

    listaFavoritas = modal.querySelector('#lista-favoritas');
    btnSalvar = modal.querySelector('#salvar-destaque');

    modal.querySelector('#fechar-modal').addEventListener('click', () => modal.close());

    btnSalvar.addEventListener('click', async () => {
        const resp = await fetch(`${API}/usuarios/${usuarioCorrente.id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ serie_destaque: serieSelecionada.id })
        });
        if (!resp.ok) {
            console.error('Falha ao salvar a série em destaque');
            return;
        }

        usuarioCorrente.serie_destaque = serieSelecionada.id;
        salvarUsuarioCorrente();
        modal.close();
        alteraSerieDestaque();
    });
}

function renderUser() {
    const img = document.createElement('img');
    img.src = usuarioCorrente.foto;
    sectionUser.appendChild(img);

    const login = document.createElement('h3');
    login.textContent = usuarioCorrente.login;
    sectionUser.appendChild(login);
    const texto = document.createElement('h4');
    texto.innerHTML = `<b>Série em destaque</b>`;
    sectionUser.appendChild(texto);

    divSerieFav = document.createElement('div');
    divSerieFav.classList.add('serie-fav');
    sectionUser.appendChild(divSerieFav);

    criarModal();
    alteraSerieDestaque();
}

async function alteraSerieDestaque() {
    divSerieFav.innerHTML = '';
    divSerieFav.classList.remove('ativo');

    let serieDestaque = null;
    if (usuarioCorrente.serie_destaque != null) {
        const resp = await fetch(`${API}/series/${usuarioCorrente.serie_destaque}`);
        if (resp.ok) serieDestaque = await resp.json();
    }

    if (serieDestaque) {
        divSerieFav.classList.add('ativo');

        const link = document.createElement('a');
        link.href = `detalhe.html?id=${serieDestaque.id}`;
        link.innerHTML = `<img class="serie-destaque" src="${serieDestaque.poster}" alt="${serieDestaque.nome}" referrerpolicy="no-referrer">`;
        divSerieFav.appendChild(link);
        const minhaDiv = document.createElement('div');
        minhaDiv.classList.add('minha-div');
        const nome = document.createElement('h5');
        nome.textContent = serieDestaque.nome;
        minhaDiv.appendChild(nome);

        const lapis = document.createElement('button');
        lapis.className = 'editar-destaque';
        lapis.innerHTML = iconeLapis;
        lapis.addEventListener('click', abrirModalDestaque);
        minhaDiv.appendChild(lapis);
        divSerieFav.appendChild(minhaDiv);
    } else {
        // Sem série em destaque: mensagem e botão de "+"
        const texto = document.createElement('h4');
        texto.textContent = 'Destaque uma série favorita';
        divSerieFav.appendChild(texto);

        const botao = document.createElement('button');
        botao.className = 'abrir-modal';
        botao.innerHTML = iconeMais;
        botao.addEventListener('click', abrirModalDestaque);
        divSerieFav.appendChild(botao);
    }
}

async function abrirModalDestaque() {
    serieSelecionada = null;
    btnSalvar.disabled = true;

    const resp = await fetch(`${API}/series?favorito=true`);
    const favoritas = await resp.json();

    listaFavoritas.innerHTML = '';

    if (favoritas.length === 0) {
        listaFavoritas.textContent = 'Você ainda não favoritou nenhuma série.';
    } else {
        favoritas.forEach((s) => {
            const opcao = document.createElement('button');
            opcao.type = 'button';
            opcao.className = 'opcao-serie';
            opcao.innerHTML = `<img src="${s.poster}" alt="" referrerpolicy="no-referrer"><span>${s.nome}</span>`;

            opcao.addEventListener('click', () => {
                listaFavoritas.querySelectorAll('.opcao-serie').forEach((o) => o.classList.remove('selecionada'));
                opcao.classList.add('selecionada');
                serieSelecionada = s;
                btnSalvar.disabled = false;
            });

            listaFavoritas.appendChild(opcao);
        });
    }

    modal.showModal();
}

atualizar();
renderUser();
mobile.addEventListener('change', atualizar);

const toggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('.menu');

toggle.addEventListener('click', () => {
    const aberto = menu.classList.toggle('aberto');
    toggle.textContent = aberto ? '✕' : '☰';
});

