const saldoOutput = document.querySelector("p#valorSaldo")
const btn = document.querySelector("button#ocultarSaldo")
let con = 2
btn.addEventListener("click", () =>{
    if (btn.className === "open"){
        btn.className = "closed"
        saldoOutput.innerHTML = "R$ ####,##"
    }else{
        btn.className = "open"
        saldoOutput.innerHTML = "R$ 200,00"
    }
})