const btnUser = document.querySelector("#caixaUsuario");
const janelaUser = document.querySelector("#sessaoUsuario");
const btnFechar = document.querySelector("#fecharSessaoUsuario");
const inputNome = document.querySelector("input#nomePerfil");
const inputSaldo = document.querySelector("input#saldoPerfil")

btnUser.addEventListener("click", () => {
    janelaUser.style.display = "flex";
});

btnFechar.addEventListener("click", () => {
    janelaUser.style.display = "none";
});



