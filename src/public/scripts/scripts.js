import { API_ROUTES } from '../../routes.js';

// CAPTURANDO ELEMENTOS DO DOM
const livroForm = document.getElementById("livroForm");
const livroId = document.getElementById("livroId");

const titulo = document.getElementById("titulo");
const autor = document.getElementById("autor");
const ano = document.getElementById("ano");
const genero = document.getElementById("genero");

const listaLivros = document.getElementById("listaLivros");
const mensagem = document.getElementById("mensagem");

const formTitulo = document.getElementById("formTitulo");
const btnSalvar = document.getElementById("btnSalvar");
const btnCancelar = document.getElementById("btnCancelar");

// EXIBIR MENSAGENS
function mostrarMensagem(texto, tipo = "sucesso") {
    mensagem.textContent = texto;
    mensagem.className = tipo;
}

// LIMPAR FORMULÁRIO
function limparFormulario() {
    livroForm.reset();
    livroId.value = "";

    formTitulo.textContent = "Cadastrar Livro";
    btnSalvar.textContent = "Cadastrar Livro";
}

// VALIDAR CAMPOS
function validarFormulario() {
    if (!titulo.value.trim() || !autor.value.trim()) {
        mostrarMensagem(
            "Preencha o título e o autor!",
            "erro"
        );

        return false;
    }

    if (ano.value && (
        !Number.isInteger(Number(ano.value)) ||
        Number(ano.value) < 0 ||
        Number(ano.value) > new Date().getFullYear()
    )) {
        mostrarMensagem("Informe um ano válido.", "erro");
        return false;
    }

    return true;
}

// LISTAR LIVROS
async function listarLivros() {
    try {
        const response = await fetch(`/${API_ROUTES.list}`);

        if (!response.ok) {
            throw new Error("Erro ao buscar livros.");
        }

        const livros = await response.json();

        listaLivros.innerHTML = "";

        if (livros.length === 0) {
            listaLivros.textContent = "Nenhum livro cadastrado.";
            return;
        }

        livros.forEach((livro) => {

            const card = document.createElement("div");
            card.classList.add("livro-card");

            const tituloLivro = document.createElement("h3");
            tituloLivro.textContent = livro.titulo;

            const autorLivro = document.createElement("p");
            autorLivro.textContent = `Autor: ${livro.autor}`;

            const anoLivro = document.createElement("p");
            anoLivro.textContent = `Ano: ${livro.ano ?? "Não informado"}`;

            const generoLivro = document.createElement("p");
            generoLivro.textContent = `Gênero: ${livro.genero ?? "Não informado"}`;

            // BOTÃO EDITAR
            const btnEditar = document.createElement("button");
            btnEditar.textContent = "Editar";

            btnEditar.addEventListener("click", () => {
                prepararEdicao(livro);
            });

            // BOTÃO EXCLUIR
            const btnExcluir = document.createElement("button");
            btnExcluir.textContent = "Excluir";

            btnExcluir.addEventListener("click", () => {
                excluirLivro(livro.id);
            });

            card.append(
                tituloLivro,
                autorLivro,
                anoLivro,
                generoLivro,
                btnEditar,
                btnExcluir
            );

            listaLivros.appendChild(card);
        });

    } catch (error) {
        mostrarMensagem(error.message, "erro");
    }
}

// CADASTRAR LIVRO
async function cadastrarLivro(dados) {
    const response = await fetch(`${API_ROUTES.create}`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(dados)
    });

    if (!response.ok) {
        throw new Error("Erro ao cadastrar livro.");
    }

    mostrarMensagem("Livro cadastrado com sucesso!");
}

// PREPARAR EDIÇÃO
function prepararEdicao(livro) {
    livroId.value = livro.id;

    titulo.value = livro.titulo;
    autor.value = livro.autor;
    ano.value = livro.ano ?? "";
    genero.value = livro.genero ?? "";

    formTitulo.textContent = "Editar Livro";
    btnSalvar.textContent = "Salvar Alterações";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// ATUALIZAR LIVRO
async function editarLivro(id, dados) {
    const response = await fetch(`${API_ROUTES.update}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(dados)
    });

    if (!response.ok) {
        throw new Error("Erro ao atualizar livro.");
    }

    mostrarMensagem("Livro atualizado com sucesso!");
}

// EXCLUIR LIVRO
async function excluirLivro(id) {
    const confirmar = window.confirm(
        "Tem certeza que deseja excluir este livro?"
    );

    if (!confirmar) return;

    try {
        const response = await fetch(`${API_ROUTES.delete}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Erro ao excluir livro.");
        }

        mostrarMensagem("Livro excluído com sucesso!");

        await listarLivros();

        // Se o livro excluído estava sendo editado, limpa o formulário.
        if (Number(livroId.value) === Number(id)) {
            limparFormulario();
        }

    } catch (error) {
        mostrarMensagem(error.message, "erro");
    }
}

// EVENTO DE ENVIO DO FORMULÁRIO
livroForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!validarFormulario()) return;

    const dados = {
        titulo: titulo.value.trim(),
        autor: autor.value.trim(),
        ano: ano.value ? Number(ano.value) : null,
        genero: genero.value.trim()
    };

    try {
        if (livroId.value) {
            await editarLivro(livroId.value, dados);
        } else {
            await cadastrarLivro(dados);
        }

        limparFormulario();

        await listarLivros();

    } catch (error) {
        mostrarMensagem(error.message, "erro");
    }
});

// EVENTO DO BOTÃO CANCELAR
btnCancelar.addEventListener("click", () => {
    limparFormulario();
});

// INICIALIZAR A APLICAÇÃO
document.addEventListener("DOMContentLoaded", () => {
    listarLivros();
});
