
const Contas = document.querySelector("#modalTrocarConta .list-group");
const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
const usuarioSessao = document.querySelector("#nomeUser");

// Recuperar a conta ao carregar a página
let idAtual = Number(localStorage.getItem("contaAtual"));

let usuarioAtual = usuarios.find(user => user.id === idAtual);

if (!usuarioAtual && usuarios.length > 0) {
    usuarioAtual = usuarios[0];
    localStorage.setItem("contaAtual", usuarioAtual.id);
}

if (usuarioAtual) {
    atualizarSaldo(usuarioAtual.saldo);
    usuarioSessao.textContent = usuarioAtual.nome;
}

// Delegação de eventos
Contas.addEventListener("click", (event) => {
    if (event.target.classList.contains("btn-trocar")) {
        const id = Number(event.target.dataset.id);
        const usuario = usuarios.find(user => user.id === id);

        if (!usuario) return;

        localStorage.setItem("contaAtual", id);

        atualizarSaldo(usuario.saldo);
        usuarioSessao.textContent = usuario.nome;
    }
});
