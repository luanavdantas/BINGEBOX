const API = 'http://localhost:3000'

const CORES = [
    '#B91C1C',  // vermelho (combina com a faixa dos cards)
    '#F59E0B',  // âmbar
    '#0F766E',  // verde-petróleo
    '#2563EB',  // azul
    '#2d096a',  // roxo
    '#EA580C',  // laranja queimado
];
const CORES_BORDA = CORES.map(c => c.replace('0.7', '1'));
const load = document.getElementById('loading');
const chartArea = document.getElementById('charts-area');
const movieList = document.getElementById("movie-list");
const logout = document.getElementById('logout');
logout.addEventListener('click', sair);
function sair(){
    window.location.href = 'index.html';
}
async function renderCategories() {
    const resp = await fetch(`${API}/series`);
    const series = await resp.json();
    load.style.display = 'none';
    chartArea.style.display = 'block';
    movieList.innerHTML = `<h1>Selecione uma categoria pra visualizar suas séries</h1>`
    createPieChart(series);
}
function createPieChart(data) {
    const categorias = [...new Set(data.map(d => d.categoria))];
    const totais = categorias.map(cat =>
        data.filter(d => d.categoria === cat).length
    );

    new Chart(document.getElementById('divPieChart'), {
        type: 'pie',
        data: {
            labels: categorias,
            datasets: [{
                data: totais,
                backgroundColor: CORES,
                borderColor: CORES_BORDA,
                borderWidth: 1
            }]
        },
        options: {
            // Evento de clique nativo do Chart.js
            onClick: (event, elements, chart) => {
                // Verifica se o usuário clicou em um elemento de dados real (barra, ponto, etc.)
                if (elements.length > 0) {
                    const firstElement = elements[0];
                    const index = firstElement.index;
                    const label = chart.data.labels[index];

                    fetchSeries(label);
                } else {
                    console.log("Clique fora de um elemento de dados válido.");
                }
            },
            responsive: true,
            plugins: { legend: { position: 'bottom' } }
        }
    });
}

async function fetchSeries(categoria) {
    const resp = await fetch(`${API}/series`);
    const series = await resp.json();
    const filtraCategoria = series.filter((item) => { return item.categoria == categoria;});
    movieList.innerHTML='';
    filtraCategoria.forEach((movie) => {
        movieList.appendChild(createMovieCard(movie));
    });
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

const toggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('.menu');

toggle.addEventListener('click', () => {
  const aberto = menu.classList.toggle('aberto');
  toggle.setAttribute('aria-expanded', aberto);
  toggle.textContent = aberto ? '✕' : '☰';
});
renderCategories();