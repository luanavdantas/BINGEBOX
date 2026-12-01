const API = 'http://localhost:3000'

const movieList = document.getElementById("movie-list");
const message = document.getElementById("message");
const searchInput = document.getElementById("search");
const categ = document.querySelector(`#category`);
const logout = document.getElementById('logout');
logout.addEventListener('click', sair);
function sair(){
    window.location.href = 'index.html';
}
async function fetchSeries() {
    const resp = await fetch(`${API}/series`);
    const series = await resp.json();
    const busca = searchInput.value.toLowerCase();
    const filtraCategoria = series.filter((item) => { return (categ.value == `todas` || item.categoria == categ.value) && item.nome.toLowerCase().includes(busca); });
    return filtraCategoria;
}

function createMovieCard(movie) {
    const card = document.createElement("div");
    card.classList.add("card");

    const link = document.createElement("a");
    link.classList.add("card-link");
    link.href = `detalhe.html?id=${movie.id}`;
    link.referrerPolicy = "no-referrer";

    const img = document.createElement("img");
    img.classList.add("card-poster");
    img.src = movie.poster;
    img.alt = movie.nome;

    link.appendChild(img);
    card.appendChild(link);

    const info = document.createElement("div");
    info.classList.add("card-info");

    const titulo = document.createElement("h2");
    titulo.classList.add("card-title");
    titulo.textContent = movie.nome;

    const ano = movie.ano;
    const nota = movie.nota_imdb;
    const cat = movie.categoria;
    const dados = document.createElement("p");
    dados.classList.add("card-dados");
    dados.textContent = `${ano} - Nota ${nota} / ${cat}`;

    const resumo = document.createElement("p");
    resumo.classList.add("card-overview");
    resumo.textContent = movie.descricaoCurta;

    info.appendChild(titulo);
    info.appendChild(dados);
    info.appendChild(resumo);
    card.appendChild(info);

    return card;
}

// ===== Renderização =====
function renderMovies(movies) {
    movieList.innerHTML = "";

    if (movies.length === 0) {
        message.textContent = "Nenhuma série encontrada. Tente outro título.";
        return;
    }

    message.textContent = "";
    movies.forEach((movie) => {
        movieList.appendChild(createMovieCard(movie));
    });
}


// ===== Busca =====


async function carregarSeries() {
    message.textContent = "Carregando...";
    movieList.innerHTML = "";
    const movies = await fetchSeries();
    //console.log(movies);
    renderMovies(movies);
}

async function renderCategories() {
    const resp = await fetch(`${API}/series`);
    const series = await resp.json();
    const categorias = [...new Set(series.map((s) => s.categoria))];
    categorias.forEach((item) => {
        const op = document.createElement(`option`);
        op.textContent = item;
        op.value = item;
        categ.appendChild(op);
    });
}
searchInput.addEventListener("input", carregarSeries);
categ.addEventListener("change", carregarSeries);
const toggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('.menu');

toggle.addEventListener('click', () => {
  const aberto = menu.classList.toggle('aberto');
  toggle.setAttribute('aria-expanded', aberto);
  toggle.textContent = aberto ? '✕' : '☰';
});
carregarSeries();
renderCategories();