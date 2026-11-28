// ===== MENU NO CELULAR (todas as páginas) =====
let botaoMenu = document.querySelector('.botao-menu');
let menu = document.querySelector('.navbar');

botaoMenu.onclick = function () {
    menu.classList.toggle('aberto');
};

// fecha o menu depois de clicar em um link
menu.onclick = function () {
    menu.classList.remove('aberto');
};


// ===== BANNER (página inicial) =====
if (document.querySelector('.slides')) {

    let slides = document.querySelector('.slides');
    let pontos = document.querySelectorAll('.banner-pontos button');
    let numero = 0;

    function mostrarBanner(novo) {
        numero = novo;

        if (numero > 2) {
            numero = 0;
        }

        if (numero < 0) {
            numero = 2;
        }

        // empurra as imagens para o lado
        slides.style.transform = 'translateX(-' + numero * 100 + '%)';

        for (let ponto of pontos) {
            ponto.classList.remove('ativo');
        }

        pontos[numero].classList.add('ativo');
    }

    function proximo() {
        mostrarBanner(numero + 1);
    }

    function anterior() {
        mostrarBanner(numero - 1);
    }

    document.querySelector('[data-banner="1"]').onclick = proximo;
    document.querySelector('[data-banner="-1"]').onclick = anterior;

    pontos[0].onclick = function () { mostrarBanner(0); };
    pontos[1].onclick = function () { mostrarBanner(1); };
    pontos[2].onclick = function () { mostrarBanner(2); };

    // troca a imagem a cada 5 segundos
    setInterval(proximo, 5000);
}


// ===== PESQUISA (página de produtos) =====
let busca = document.getElementById('busca');

if (busca) {

    let produtos = document.querySelectorAll('.grade-produtos .card');
    let botoes = document.querySelectorAll('.filtros button');
    let aviso = document.querySelector('.aviso-vazio');
    let marca = 'todos';

    function pesquisar() {
        let texto = busca.value.toLowerCase();
        let total = 0;

        for (let produto of produtos) {
            let nome = produto.querySelector('h3').textContent.toLowerCase();

            if (marca != 'todos' && produto.dataset.marca != marca) {
                produto.hidden = true; // é de outra marca
            } else if (nome.includes(texto)) {
                produto.hidden = false;
                total++;
            } else {
                produto.hidden = true;
            }
        }

        if (total == 0) {
            aviso.hidden = false;
        } else {
            aviso.hidden = true;
        }
    }

    busca.oninput = pesquisar;

    for (let botao of botoes) {
        botao.onclick = function () {
            for (let outro of botoes) {
                outro.classList.remove('ativo');
            }

            botao.classList.add('ativo');
            marca = botao.dataset.marca;
            pesquisar();
        };
    }

    // quando vem do "Saiba mais", o endereço termina com ?marca=nome
    let marcaDoLink = window.location.search.replace('?marca=', '');

    if (marcaDoLink != '') {
        document.querySelector('.filtros [data-marca="' + marcaDoLink + '"]').click();
    }

    // quando vem da lupa, o cursor vai para a pesquisa
    if (window.location.hash == '#busca') {
        busca.focus();
    }
}


// ===== QUESTIONÁRIO (página da rotina) =====
let quiz = document.getElementById('form-quiz');

if (quiz) {

    let avisoQuiz = document.querySelector('.aviso-quiz');
    let resultado = document.querySelector('.resultado');

    quiz.onsubmit = function (evento) {
        evento.preventDefault(); // não recarrega a página

        let marcadas = document.querySelectorAll('input:checked').length;

        // precisa responder as 4 perguntas
        if (marcadas < 4) {
            avisoQuiz.hidden = false;
        } else {
            quiz.hidden = true;
            resultado.hidden = false;
        }
    };

    // recarrega a página para começar de novo
    document.querySelector('.botao-refazer').onclick = function () {
        window.location.reload();
    };
}
