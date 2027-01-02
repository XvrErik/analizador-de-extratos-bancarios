const saldoOutput = document.querySelector("#valorSaldo");
const btn = document.querySelector("#ocultarSaldo");

let saldoOculto = false;
let saldoAtual = "";
function atualizarSaldo() {
    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || []
    const idAtual = Number(localStorage.getItem("contaAtual"))

    const usuario = usuarios.find(user => user.id === idAtual)

    if (!usuario || usuario.saldo === undefined || usuario.saldo === null || usuario.saldo === "") {
        saldoOutput.innerText = "Cadastre suas informações para visualizar o saldo."
        return
    }

    saldoAtual = Number(usuario.saldo).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    })

    saldoOutput.innerText = saldoOculto ? "R$ ••••••" : saldoAtual
}
atualizarSaldo()
btn.addEventListener("click", () => {
    saldoOculto = !saldoOculto;

    btn.className = saldoOculto ? "closed" : "open";

    atualizarSaldo();
});