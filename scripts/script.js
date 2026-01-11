
// Elementos do documento HTML
const inputItem = document.getElementById("item-input");
const botaoItem = document.getElementById("adicionar-botao");
const listaCompras = document.getElementById("lista-de-compras");
const listaComprados = document.getElementById("lista-comprados");    
const listaVaziaMsg = document.getElementById("mensagem-lista-vazia");
const listaCompradosSection = document.querySelector(".lista-compras--realizada");
const listaComprasGeralSection = document.querySelector(".compras");

// Contador de id simples
let contador = 1;

if (listaComprados.childElementCount < 1) {
    listaCompradosSection.classList.add("hidden");
}

// Listener de eventos na lista de compras
listaComprasGeralSection.addEventListener("click", (evento) => {

    // Verifica qual elemento foi clicado
    const elementoClicado = evento.target;
    
    // Pega o item que foi "selecionado" no clique
    const itemSelecionado = elementoClicado.closest(".item-lista");

    // Se a seleção foi o checkbox
    if (elementoClicado.closest(".checkbox-input")) {

        const nomeItem = itemSelecionado.querySelector(".nome-item");

        if (elementoClicado.checked) {
            console.log("teste");
            animarElemento(nomeItem, "checkbox-label--riscado", () => {
                animarElemento(itemSelecionado, "fade-out-anim", () => {
                    listaComprados.appendChild(itemSelecionado);
                    nomeItem.classList.add("texto-opaco");
                    verificarListaVazia();
                })
            }, 200, false);
        } else {
            
            nomeItem.classList.remove("checkbox-label--riscado");
            nomeItem.classList.remove("texto-opaco");

            listaCompras.appendChild(itemSelecionado);
            verificarListaVazia();
        }

    // Se a seleção foi a opção de exclusão
    } else if (elementoClicado.closest(".excluir")) {
        removerItem(itemSelecionado);
    
    // Se a seleção foi a opção de edição
    } else if (elementoClicado.closest(".editar")) {
        const formularioItem = itemSelecionado.querySelector(".formulario");

        if (formularioItem.classList.contains("hidden")) {
            abrirEdicaoItem(formularioItem);
        } else {
            fecharEdicaoItem(formularioItem);
        }
    } else if (elementoClicado.closest(".formulario__botao")) {

        evento.preventDefault();
        
        const formularioItem = elementoClicado.closest(".formulario");
        const novoNomeItem = itemSelecionado.querySelector(".formulario__input").value;
        const nomeItem = itemSelecionado.querySelector(".nome-item");

        if (novoNomeItem) {
            nomeItem.textContent = novoNomeItem;
            animarElemento(nomeItem, "fade-in-anim");
            fecharEdicaoItem(formularioItem);
        }
    }
});

// Função para abrir a edição do item
function abrirEdicaoItem(formularioItem) {
    
    // ABRIR
    formularioItem.classList.remove("fade-out-anim", "fade-in-anim");

    formularioItem.classList.remove("hidden");
    animarElemento(formularioItem, "fade-in-anim");
}

// Função para fechar a edição do item
function fecharEdicaoItem(formularioItem) {
    
    // FECHAR
    formularioItem.classList.remove("fade-out-anim", "fade-in-anim");
    campoFormulario = formularioItem.querySelector(".formulario__input");

    animarElemento(formularioItem, "fade-out-anim", () => {
        formularioItem.classList.add("hidden");
        campoFormulario.value = null
    }, 100, false);
}

// Função para remover um item da lista
function removerItem(itemParaRemover) {
    
    // Adicionar uma classe de animação de saída antes de remover
    animarElemento(itemParaRemover, "fade-out-anim", () => {
        itemParaRemover.remove();
        verificarListaVazia();
    }, 100, false);
}

// Listener de eventos no botão
botaoItem.addEventListener("click", (evento) => {

    evento.preventDefault();  // Impede a página de ser atualizada
    
    // Verifica se o nome que está sendo passado é vazio
    const nomeItem = inputItem.value;
    if (!nomeItem) {
        return;
    }

    // Atribui o id do item
    const idNovoItem = contador;

    // Cria o item
    const novoItem = criarItem(idNovoItem, nomeItem);

    // Insere o item na lista
    listaCompras.appendChild(novoItem);

    // Move o scroll suavemente até o novo item
    novoItem.scrollIntoView({
        behavior: "smooth", 
        block: "end"        
    });
    
    // Verifica se a lista contém itens e atualiza a página
    verificarListaVazia();
    limparInput();
    contador++;  
})

// Função para criar um novo item e inserí-lo na lista
function criarItem(id, nomeItem) {

    // Cria o elemento e o adiciona à lista
    const novoItem = document.createElement("li");
    novoItem.classList.add("item-lista"); // Classe do item
    novoItem.id = `item-lista-${id}`; // Id do item

    // Estrutura HTML do elemento
    novoItem.innerHTML = `
        <div class="item-opcoes">
            <label class="checkbox-container">
                <input type="checkbox" class="checkbox-input" id="item-checkbox-${id}">
                <span class="checkbox-customizado"></span>
                <span class="checkbox-label">
                    <span class="nome-item"></span>
                </span>
            </label>
            <div class="opcoes-icones">
                <button type="button" class="opcoes-btn editar" aria-label="Editar item">
                    <img src="./assets/editar.svg" alt="">
                </button>
                <button type="button" class="opcoes-btn excluir" aria-label="Excluir item">
                    <img src="./assets/excluir.svg" alt="">
                </button>                                
            </div>
        </div>
        <p class="item-dados">${obterDataAtual()}</p>
        <form class="formulario hidden" aria-label="formulário de inclusão de itens">
            <label for="item-edicao-${id}" class="visually-hidden">Alterar nome do produto</label>
            <input 
                type="text" 
                id="item-edicao-${id}" 
                class="formulario__input" 
                placeholder="Digite o novo nome do item"
                required
            >
            <button type="submit" class="formulario__botao" id="item-botao-${id}">
                <span>Alterar</span>
            </button>
        </form>
    `;

    const campoNomeItem = novoItem.querySelector(".nome-item");
    campoNomeItem.textContent = nomeItem;

    return novoItem;
}

// Obter e formatar a data atual
function obterDataAtual() {
    const agora = new Date();
    return agora.toLocaleDateString("pt-BR", {
        weekday: "long",
        day: "2-digit",
        month: "2-digit",
        year: "numeric"
    }) + " às " + agora.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
}

// Verifica se as listas de compras e comprados estão vazias e aplica estilos específicos
function verificarListaVazia() {

    // Verifica se a lista de compras está vazia
    if (listaCompras.childElementCount > 0) {
        listaVaziaMsg.classList.add("hidden");
    } else {
        if (listaVaziaMsg.classList.contains("hidden")) {
            listaVaziaMsg.classList.remove("hidden");
            animarElemento(listaVaziaMsg, "fade-in-anim")
        }
    }

    // Verifica se a lista de comprados está vazia
    listaComprados.childElementCount > 0 ? listaCompradosSection.classList.remove("hidden") : listaCompradosSection.classList.add("hidden");
}

// Função para animar um elemento e fazer com que qualquer processo posterior nele aguarde antes de continuar
function animarElemento(elemento, animation, callback, postAnimationDelay=0, removeClass=true) {

    elemento.classList.add(animation);
    elemento.addEventListener("animationend", () => {
        if (removeClass) {
            elemento.classList.remove(animation);
        }
        if (callback) {
            setTimeout(() => {
                callback();
            }, postAnimationDelay)
        }
    }, { once: true }); 
}

// Limpa o valor que havia sido preenchido no campo de texto
const limparInput = () => inputItem.value = null;