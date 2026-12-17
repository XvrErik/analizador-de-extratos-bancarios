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
let nome = ""
while (localStorage.getItem("nome") === null || localStorage.getItem("nome") === "") {
    nome = prompt("por favor informe seu primeiro nome: ")
    if (nome === null) {
        nome = prompt("por favor informe seu primeiro nome: ")
    }else{
        localStorage.setItem("nome", nome)
        user.innerHTML = localStorage.getItem("nome")
    }

}
