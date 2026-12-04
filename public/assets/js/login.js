// Trabalho Interdisciplinar 1 - Aplicações Web
//
// Esse módulo realiza o registro de novos usuários e login para aplicações com
// backend baseado em API REST provida pelo JSON Server local.
// Os dados de usuário ficam em server/db/db.json e são expostos em /api/usuarios.
//
// Rode o servidor com "npm start" (porta 3000) e abra o site pelo servidor.
//
// Autor: Rommel Vieira Carneiro (rommelcarneiro@gmail.com)
// Data: 29/04/2024
//
// Código LoginApp


// Página inicial de Login
const LOGIN_URL = "index.html";
const apiUrl = '/usuarios';  // rota /api definida em server/api/routes.json

// Objeto para o banco de dados de usuários baseado em JSON
var db_usuarios = [];

// Objeto para o usuário corrente
var usuarioCorrente = {};


// Inicializa o usuarioCorrente e banco de dados de usuários da aplicação de Login
function initLoginApp () {
    // PARTE 1 - INICIALIZA USUARIOCORRENTE A PARTIR DE DADOS NO LOCAL STORAGE, CASO EXISTA
    const usuarioCorrenteJSON = sessionStorage.getItem('usuarioCorrente');
    if (usuarioCorrenteJSON) {
        usuarioCorrente = JSON.parse (usuarioCorrenteJSON);
    }

    // PARTE 2 - INICIALIZA BANCO DE DADOS DE USUÁRIOS
    fetch(apiUrl)
        .then(response => response.json())
        .then(data => {
            db_usuarios = data;
        })
        .catch(error => {
            console.error('Erro ao ler usuários via API JSONServer:', error);
        });
};


// Verifica se o login do usuário está ok e, se positivo, direciona para a página inicial
function loginUser (login, senha) {

    if (!Array.isArray(db_usuarios) || db_usuarios.length === 0) {
        alert('Aguarde: os dados ainda estão sendo carregados. Tente novamente em instantes.');
        return false;
    }

    // Verifica todos os itens do banco de dados de usuarios
    // para localizar o usuário informado no formulario de login
    for (var i = 0; i < db_usuarios.length; i++) {
        var usuario = db_usuarios[i];

        // Se encontrou login, carrega usuário corrente e salva no Session Storage
        if (login == usuario.login && senha == usuario.senha) {
            usuarioCorrente.id = usuario.id;
            usuarioCorrente.login = usuario.login;
            usuarioCorrente.email = usuario.email;
            usuarioCorrente.nome = usuario.nome;
            usuarioCorrente.foto = usuario.foto;
            usuarioCorrente.serie_destaque = usuario.serie_destaque;
            // Salva os dados do usuário corrente no Session Storage, mas antes converte para string
            sessionStorage.setItem ('usuarioCorrente', JSON.stringify (usuarioCorrente));

            // Retorna true para usuário encontrado
            return true;
        }
    }

    // Se chegou até aqui é por que não encontrou o usuário e retorna falso
    return false;
}

// Apaga os dados do usuário corrente no sessionStorage
function logoutUser () {
    usuarioCorrente = {};
    sessionStorage.setItem ('usuarioCorrente', JSON.stringify (usuarioCorrente));
    window.location = LOGIN_URL;
}

function addUser (nome, login, senha, email) {

    // Cria um objeto de usuario para o novo usuario 
    let newId = generateUUID ();
    let usuario = { "id": newId, "login": login, "senha": senha, "nome": nome, "email": email };

    // Envia dados do novo usuário para ser inserido no JSON Server
    fetch(apiUrl, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(usuario),
    })
        .then(response => response.json())
        .then(data => {
            // Adiciona o novo usuário na variável db_usuarios em memória
            db_usuarios.push(usuario);
            alert('Usuário cadastrado com sucesso! Faça login para continuar.');
        })
        .catch(error => {
            console.error('Erro ao inserir usuário via API JSONServer:', error);
            alert('Erro ao cadastrar usuário. Verifique se o JSON Server está rodando.');
        });
}

// Inicializa as estruturas utilizadas pelo LoginApp
initLoginApp ();