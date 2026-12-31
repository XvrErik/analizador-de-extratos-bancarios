
const btnUser = document.querySelector("#caixaUsuario");
const janelaUser = document.querySelector("#sessaoUsuario");
const btnFechar = document.querySelector("#fecharSessaoUsuario");
const inputNome = document.querySelector("input#nomePerfil");
const inputSaldo = document.querySelector("input#saldoPerfil");
const btnAtualizar = document.querySelector("button#atualizarSaldo");

btnUser.addEventListener("click", () => {
    janelaUser.style.display = "flex";
<<<<<<< HEAD
=======

    if (localStorage.getItem("nome") === null) {
        localStorage.setItem("nome", inputNome.value);
    }
>>>>>>> refs/remotes/origin/backend
});

btnFechar.addEventListener("click", () => {
    janelaUser.style.display = "none";
});

btnAtualizar.addEventListener("click", () => {
    const novoSaldo = prompt("Novo saldo:");

    if (novoSaldo === null || novoSaldo.trim() === "") return;

    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    const idAtual = Number(localStorage.getItem("contaAtual"));

    const usuario = usuarios.find(user => user.id === idAtual);

    if (!usuario) {
        alert("Nenhuma conta selecionada!");
        return;
    }

    usuario.saldo = novoSaldo;

    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    atualizarSaldo(novoSaldo);
});
