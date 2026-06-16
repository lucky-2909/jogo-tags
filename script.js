const htmlTags = [
    { name: "html", desc: "Define a raiz de todo o documento HTML.", ex: "[?]...[/?]" },
    { name: "head", desc: "Contém metadados sobre a página (título, scripts, estilos).", ex: "[?][title]Página[/title][/?]" },
    { name: "title", desc: "Define o título da página que aparece na aba do navegador.", ex: "[?]Meu Site[/?]" },
    { name: "body", desc: "Contém todo o conteúdo visível do site.", ex: "[?]Conteúdo aqui[/?]" },
    { name: "h1", desc: "Cria o título principal e mais importante da página.", ex: "[?]Título Principal[/?]" },
    { name: "h2", desc: "Cria um subtítulo de segundo nível.", ex: "[?]Subtítulo[/?]" },
    { name: "p", desc: "Define um parágrafo de texto comum.", ex: "[?]Isto é um parágrafo.[/?]" },
    { name: "a", desc: "Cria links para outras páginas ou seções.", ex: "[? href='url']Visite o site[/?]" },
    { name: "img", desc: "Exibe uma imagem na tela (não precisa fechar).", ex: "[? src='foto.jpg' alt='Foto']" },
    { name: "br", desc: "Insere uma quebra de linha no texto.", ex: "Linha 1 [?] Linha 2" },
    { name: "hr", desc: "Desenha uma linha horizontal temática para separar conteúdos.", ex: "[?]" },
    { name: "strong", desc: "Deixa o texto em negrito e indica forte importância.", ex: "Texto [?]importante[/?]" },
    { name: "em", desc: "Deixa o texto em itálico e indica ênfase.", ex: "Texto em [?]itálico[/?]" },
    { name: "div", desc: "Uma caixa genérica usada para agrupar elementos e aplicar estilos.", ex: "[?]Conteúdo[/?]" },
    { name: "span", desc: "Usado para agrupar e estilizar pedaços de texto em linha.", ex: "Texto [?]colorido[/?]" },
    { name: "ul", desc: "Cria uma lista não ordenada (com marcadores/bolinhas).", ex: "[?][li]Item[/li][/?]" },
    { name: "ol", desc: "Cria uma lista ordenada (numerada sequencialmente).", ex: "[?][li]Primeiro[/li][/?]" },
    { name: "li", desc: "Define um item dentro de uma lista.", ex: "[?]Item da lista[/?]" },
    { name: "button", desc: "Cria um botão clicável na página.", ex: "[?]Clique aqui[/?]" },
    { name: "input", desc: "Cria um campo de entrada onde o usuário pode digitar dados.", ex: "[? type='text']" },
    { name: "form", desc: "Define um formulário para coletar dados do usuário.", ex: "[?]...[/?]" },
    { name: "header", desc: "Define o cabeçalho de uma página ou de uma seção.", ex: "[?]Menu e Logo[/?]" },
    { name: "footer", desc: "Define o rodapé com informações de direitos ou contato.", ex: "[?]© 2026 Site[/?]" },
    { name: "main", desc: "Indica o conteúdo principal e exclusivo da página.", ex: "[?]Conteúdo central[/?]" },
    { name: "section", desc: "Divide a página em seções de conteúdo genérico.", ex: "[?][h2]Sobre nós[/h2][/?]" }
];

const cssProps = [
    { name: "color", desc: "Altera a cor do texto do elemento.", ex: "[?]: red;" },
    { name: "background-color", desc: "Define a cor de fundo de um elemento.", ex: "[?]: #f0f0f0;" },
    { name: "font-size", desc: "Modifica o tamanho da fonte do texto.", ex: "[?]: 16px;" },
    { name: "font-family", desc: "Define a família da fonte (tipo de letra).", ex: "[?]: Arial, sans-serif;" },
    { name: "font-weight", desc: "Controla a espessura da fonte (negrito).", ex: "[?]: bold;" },
    { name: "text-align", desc: "Alinha o texto horizontalmente.", ex: "[?]: center;" },
    { name: "text-decoration", desc: "Adiciona ou remove decorações como sublinhados.", ex: "[?]: none;" },
    { name: "width", desc: "Ajusta a largura de um elemento.", ex: "[?]: 300px;" },
    { name: "height", desc: "Ajusta a altura de um elemento.", ex: "[?]: 150px;" },
    { name: "padding", desc: "Gera espaço interno entre o conteúdo e a borda.", ex: "[?]: 20px;" },
    { name: "margin", desc: "Cria espaço externo em volta e fora do elemento.", ex: "[?]: 10px;" },
    { name: "border", desc: "Define a borda (espessura, estilo e cor).", ex: "[?]: 2px solid black;" },
    { name: "border-radius", desc: "Arredonda os cantos das bordas do elemento.", ex: "[?]: 8px;" },
    { name: "opacity", desc: "Define o nível de transparência (de 0 a 1).", ex: "[?]: 0.5;" },
    { name: "cursor", desc: "Muda o tipo de seta do mouse ao passar por cima.", ex: "[?]: pointer;" },
    { name: "display", desc: "Define o comportamento de exibição estrutural.", ex: "[?]: flex;" },
    { name: "box-shadow", desc: "Adiciona um efeito de sombra ao redor do elemento.", ex: "[?]: 2px 2px 5px gray;" },
    { name: "list-style", desc: "Remove ou altera os marcadores de listas.", ex: "[?]: none;" },
    { name: "letter-spacing", desc: "Aumenta ou diminui o espaço entre as letras.", ex: "[?]: 2px;" },
    { name: "line-height", desc: "Define o espaçamento vertical entre linhas de texto.", ex: "[?]: 1.5;" },
    { name: "text-transform", desc: "Força o texto a ficar em maiúsculo ou minúsculo.", ex: "[?]: uppercase;" },
    { name: "background-image", desc: "Define uma imagem como fundo de um elemento.", ex: "[?]: url('fundo.jpg');" },
    { name: "overflow", desc: "Controla o que acontece se o conteúdo transbordar.", ex: "[?]: hidden;" },
    { name: "max-width", desc: "Define a largura máxima limite para o elemento.", ex: "[?]: 100%;" },
    { name: "transition", desc: "Cria animações suaves ao mudar propriedades.", ex: "[?]: all 0.3s ease;" }
];

let currentMode = 'html';
let currentQuestion = null;
let score = 0;

function setMode(mode) {
    currentMode = mode;
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    nextQuestion();
}

function nextQuestion() {
    const list = currentMode === 'html' ? htmlTags : cssProps;
    currentQuestion = list[Math.floor(Math.random() * list.length)];
    
    document.getElementById('hint-type').innerText = currentMode.toUpperCase();
    document.getElementById('hint-desc').innerText = currentQuestion.desc;
    document.getElementById('hint-ex').innerText = currentQuestion.ex;
    
    document.getElementById('feedback').innerText = '';
    document.getElementById('feedback').className = 'feedback';
    document.getElementById('user-guess').value = '';
    document.getElementById('user-guess').disabled = false;
    document.getElementById('next-btn').classList.add('hide');
}

function checkAnswer() {
    if (document.getElementById('user-guess').disabled) return;

    const guess = document.getElementById('user-guess').value.trim().toLowerCase();
    // Remove os caracteres < > ou ; caso o usuário digite junto por costume
    const cleanGuess = guess.replace(/[<>;/]/g, ""); 
    const correctAnswer = currentQuestion.name.toLowerCase();

    const feedback = document.getElementById('feedback');

    if (cleanGuess === correctAnswer) {
        feedback.innerText = "Acertou em cheio! 🎉";
        feedback.className = "feedback correct";
        score++;
        document.getElementById('score').innerText = score;
    } else {
        feedback.innerText = `Errou! A resposta certa era: ${currentQuestion.name}`;
        feedback.className = "feedback wrong";
    }

    document.getElementById('user-guess').disabled = true;
    document.getElementById('next-btn').classList.remove('hide');
}

// Permite apertar 'Enter' para enviar a resposta
document.getElementById('user-guess').addEventListener('keyup', function(e) {
    if (e.key === 'Enter') checkAnswer();
});

// Iniciar primeiro desafio
nextQuestion();
