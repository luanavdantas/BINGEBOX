const API = 'http://localhost:3000';

const sectionUser = document.querySelector('.user');
const mobile = window.matchMedia('(max-width: 767px)');
const logout = document.getElementById('logout');
let serieSelecionada = null;
logout.addEventListener('click', sair);

function sair() {
    window.location.href = 'index.html';
}

function atualizar() {
    if (!mobile.matches) window.location.href = 'home.html';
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