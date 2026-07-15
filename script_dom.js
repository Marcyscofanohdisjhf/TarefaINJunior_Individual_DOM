const modalAdicionar = document.getElementById("modal_adicionar_itens"); /*tela escura de fundo*/
const botaoAbrirModal = document.getElementById("adicionar_itens"); /*botao de adicionar itens*/
const botaoFecharX = document.getElementById("botao_fechar"); /*botao X de fechar a aba de adicionar itens*/
const botaoCancelar = document.getElementById("botao_cancelar"); /*botao de Cancelar na aba de adicionar itens*/

/*exibe o modal na tela*/
function abrirModal (){
    modalAdicionar.style.display = "flex";
}

/*esconde o modal da tela*/
function fecharModal (){
    modalAdicionar.style.display = "none";
}

/*configurando os cliques*/
botaoAbrirModal.addEventListener("click", abrirModal); /*clicar no botao abre o modal*/
botaoFecharX.addEventListener("click", fecharModal); /*clicar no botao fecha o modal*/
botaoCancelar.addEventListener("click", fecharModal);

/*se o usuario clicar na area escura fora da aba de adicionar, a aba fecha*/
modalAdicionar.addEventListener("click", function(evento){
    if(evento.target === modalAdicionar){
        fecharModal();
    }
});

/*botao de editar lista*/
const botaoEditarLista = document.getElementById("editar_lista");
let modoEdicao = false; /*variavel pra saber se o modo de edicao esta desativado ou não*/

/*lista que vai armazenar os produtos*/
let listaDeCompras = [];

const formulario = document.getElementById("formulario_itens"); /*pega o fomrulario de cadastro dos itens*/
const inputNome = document.getElementById("nome_item"); /* pega o campo de texto onde vc digita o nome do produto*/
const inputQuantidade = document.getElementById("quantidade_item"); /*pega o campo texto ou numero onde vc digita a quantidade do produto*/
const estadoVazio = document.getElementById("estado_vazio"); /* pega o estado vazio*/
const listaItenUl = document.getElementById("lista_itens"); /*pega a lista ul onde as tags li dos itens são colocadas*/
const contadorItens = document.getElementById("Contador_itens"); /*pega o contador de itens no cabeçalho*/

/*adiciona novo item a lista*/
function adicionarNovoItem (evento){
    evento.preventDefault(); /*impede o formulario de recarregar a pagina ao dar submit*/

    /*pega o nome e quantidade do produto digitados nos espaços*/
    const nome = inputNome.value.trim();
    const quantidade = inputQuantidade.value.trim();

    /*se o campo de nome for vazio, a execucao para aqui*/
    if (nome === "") return;

    /*cria um objeto com id igual ao tempo em que ela foi criada*/
    const novoItem = {
        id: Date.now(),
        nome: nome,
        quantidade: quantidade,
    };

    /*adiciona o novo item no final da listaDeCompras*/
    listaDeCompras.push(novoItem);
    formulario.reset(); /*limpa todos os campos do formulario*/
    fecharModal(); /*fecha a janela do modal*/
    renderizarLista(); /*a tela atualiza com a lista com os novos itens adicionados*/
}
formulario.addEventListener("submit", adicionarNovoItem); /*registra o submit no formulario*/

function renderizarLista(){
    listaItenUl.innerHTML = ""; /*evita dupliucações da lista ul ao renderizar novamente*/

    /*se a lista estiver vazia, a tela inicial será mostrada com a imagem do carrinho, os elementos são retirados e o contador zera*/
    if(listaDeCompras.length === 0){
        estadoVazio.style.display = "flex";
        listaItenUl.style.display = "none";
        contadorItens.textContent = "0 itens";

        /*reseta o visual do botao para o modo padrão*/
        botaoEditarLista.innerHTML = "<span></span> Editar lista";
        botaoEditarLista.style.backgroundColor = "#896dff";
        return;
    }

    /*se a lista tiver itens*/
    estadoVazio.style.display = "none"; /*esconde a imagem*/
    listaItenUl.style.display = "flex"; /*existe a lista ul na tela*/

    /*percorre cada objeto dentro da lista de compras*/
    listaDeCompras.forEach(item =>{
        const li = document.createElement("li");
        li.className = "item-lista-visual";

        /*define uma estrutura interna de html da li usando template string*/
        /*o operador ?: verifica se deve exibir a quantidade e o botao vermelho*/
        li.innerHTML = `
            <div class="item-conteudo">
                <span class="ponto-decorativo"></span> 
                <span class="item-nome-texto">${item.nome}</span>
                ${item.quantidade ? `<span class="item-badge-qtd">${item.quantidade}</span>` : ''}
                
                ${modoEdicao ? `<button class="botao_deletar" data-id="${item.id}">&times;</button>` : ''}
            </div>
        `;

        /*se o modo edicao estiver ativado*/
        if(modoEdicao){
            /*procura o botao de deletar dentro da li*/
            const botaoDeletar = li.querySelector(".botao_deletar");
            /*adiciona o evento clique que vai remover o item de acordo com seu id*/
            botaoDeletar.addEventListener("click", () => removerItem(item.id));
        }
        /*coloca a tag li criada dentro da lista ul na pagina*/
        listaItenUl.appendChild(li);
    });

    if (modoEdicao){
        /*se a edicao estiver ativada, muda o texto para concluir e o fundo fica vermelho*/
        botaoEditarLista.innerHTML = "<span></span> Concluir";
        botaoEditarLista.style.backgroundColor = "#e11d48";
    } else {
        /*se ta desativada, mantem o texto normal e a cor original */
        botaoEditarLista.innerHTML = "<span></span> Editar lista";
        botaoEditarLista.style.backgroundColor = "#896dff";
    }

    /*atualizando o contador, se tiver 1 item, ele fica no singular, se tiver mais, ele fica no plural*/
    contadorItens.textContent = `${listaDeCompras.length} ${listaDeCompras.length === 1 ? 'item' : 'itens'}`;
}

function abrirModal (){
    modalAdicionar.style.display = "flex";
}

function fecharModal (){
    modalAdicionar.style.display = "none";
}

function alternarModoEdicao (){
    if(listaDeCompras.length === 0) return; /*se nao tiver itens cadastrados*/

    modoEdicao = !modoEdicao; /*inverte o valor booleano atribuido primordialmente a variavel*/
    renderizarLista(); /*renderiza a tela para mostrar as mudanças*/
}
/*registra o evento de clicar no botao de editar*/
botaoEditarLista.addEventListener("click", alternarModoEdicao);


function removerItem (idItem){
    listaDeCompras = listaDeCompras.filter(item => item.id !== idItem); /*filtra o array recriando ele apenas com os itens que possuem id diferentes do item selecionado */

    if(listaDeCompras.length === 0){ /*se após a remocao nao sobrou nenhum item na lista, o modo edicao é desativado*/
        modoEdicao = false;
    }

    /*atualiza a tela pra msotrar o novo estado da lista*/
    renderizarLista();
}


