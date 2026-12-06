const saldoOutput = document.querySelector("p#valorSaldo")
const btn = document.querySelector("button#ocultarSaldo")
let con = 2
btn.addEventListener("click", () =>{
    saldoOutput.innerHTML = "****,**"
    con++
    if (con %2 == 0){
        saldoOutput.innerHTML = "R$ 200,00"
    }
})