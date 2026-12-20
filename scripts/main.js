const hora = new Date().getHours();

const saudacao = document.getElementById("saudacao");
const user = document.getElementById("nomeUser")

if (hora < 12) {
    saudacao.textContent = "Bom dia,";
} else if (hora < 18) {
    saudacao.textContent = "Boa tarde,";
} else {
    saudacao.textContent = "Boa noite,";
}
let nome = localStorage.getItem("nome")?.trim() ?? "";

if (!nome) {
    nome = prompt("Por favor, informe seu primeiro nome:")?.trim() ?? "";

    if (nome) {
        localStorage.setItem("nome", nome);
    }
}

user.textContent = nome;
