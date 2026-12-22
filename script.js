
const formulario = document.querySelector("#form-tarefa");
const campoTarefa = document.querySelector("#campo-tarefa");
const listaTarefas = document.querySelector("#lista-tarefas");

const totalTarefas = document.querySelector("#total-tarefas");
const tarefasPendentes = document.querySelector("#tarefas-pendentes");
const tarefasConcluidas = document.querySelector("#tarefas-concluidas");

const mensagemVazia = document.querySelector("#mensagem-vazia");

// Recupera as tarefas salvas no navegador.
let tarefas = JSON.parse(
    localStorage.getItem("taskflow-tarefas")
) || [];

// Gera IDs que não conflitam com os já existentes.
let proximoId = tarefas.reduce(
    (maiorId, tarefa) => Math.max(maiorId, tarefa.id),
    0
) + 1;

// Salva o array no localStorage.
function salvarTarefas() {
    localStorage.setItem(
        "taskflow-tarefas",
        JSON.stringify(tarefas)
    );
}

// Desenha novamente a lista com base nos dados atuais.
function renderizarTarefas() {
    listaTarefas.replaceChildren();

    tarefas.forEach(function (tarefa) {
        const item = document.createElement("li");
        item.className = "tarefa";

        if (tarefa.concluida) {
            item.classList.add("concluida");
        }

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = tarefa.concluida;
        checkbox.setAttribute(
            "aria-label",
            `Concluir tarefa: ${tarefa.texto}`
        );

        checkbox.addEventListener("change", function () {
            alternarTarefa(tarefa.id);
        });

        const texto = document.createElement("span");
        texto.className = "tarefa-texto";
        texto.textContent = tarefa.texto;

        const botaoExcluir = document.createElement("button");
        botaoExcluir.type = "button";
        botaoExcluir.className = "botao-excluir";
        botaoExcluir.textContent = "Excluir";

        botaoExcluir.addEventListener("click", function () {
            excluirTarefa(tarefa.id);
        });

        item.append(checkbox, texto, botaoExcluir);
        listaTarefas.appendChild(item);
    });

    mensagemVazia.hidden = tarefas.length > 0;

    atualizarContadores();
}

// Adiciona uma tarefa ao array.
function adicionarTarefa(texto) {
    const novaTarefa = {
        id: proximoId,
        texto: texto,
        concluida: false
    };

    tarefas.push(novaTarefa);
    proximoId++;

    salvarTarefas();
    renderizarTarefas();
}

// Marca ou desmarca uma tarefa.
function alternarTarefa(id) {
    tarefas = tarefas.map(function (tarefa) {
        if (tarefa.id === id) {
            return {
                ...tarefa,
                concluida: !tarefa.concluida
            };
        }

        return tarefa;
    });

    salvarTarefas();
    renderizarTarefas();
}

// Exclui uma tarefa pelo ID.
function excluirTarefa(id) {
    tarefas = tarefas.filter(function (tarefa) {
        return tarefa.id !== id;
    });

    salvarTarefas();
    renderizarTarefas();
}

// Calcula os totais a partir do array.
function atualizarContadores() {
    const total = tarefas.length;

    const concluidas = tarefas.filter(function (tarefa) {
        return tarefa.concluida;
    }).length;

    const pendentes = total - concluidas;

    totalTarefas.textContent = total;
    tarefasConcluidas.textContent = concluidas;
    tarefasPendentes.textContent = pendentes;
}

// Trata o envio do formulário.
formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const texto = campoTarefa.value.trim();

    if (texto === "") {
        campoTarefa.focus();
        return;
    }

    adicionarTarefa(texto);

    campoTarefa.value = "";
    campoTarefa.focus();
});

// Exibe os dados existentes ao abrir a página.
renderizarTarefas();
