const saldoOutput = document.querySelector("#valorSaldo");
const btn = document.querySelector("#ocultarSaldo");

let saldoOculto = false;
let saldoAtual = "";

function atualizarSaldo(saldo) {
    saldoAtual = saldo;

    if (saldoOculto) {
        saldoOutput.textContent = "R$ ####,##";
    } else {
        saldoOutput.textContent = `R$ ${saldoAtual}`;
    }
}

btn.addEventListener("click", () => {
    saldoOculto = !saldoOculto;

    btn.className = saldoOculto ? "closed" : "open";

    atualizarSaldo(saldoAtual);
});