const btnAdd = document.querySelector("button#adicionarMovimentacao")
const output = document.querySelector("#listaMovimentacoes")
const btnHistorico = document.querySelector("#f4")
const modalHistorico = new bootstrap.Modal(
    document.querySelector("#modalMovimentacoes")
)

function carregarMovimentacoes() {
    output.innerHTML = ""

    const usuarioSessao = Number(localStorage.getItem("contaAtual"))
    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || []

    const usuario = usuarios.find(user => user.id === usuarioSessao)

    if (!usuario) return
    const recentes = usuario.movimentacoes.slice(-3).reverse()

    for (let ind = 0; ind < recentes.length; ind++) {
        const novaMovimentacao = document.createElement("li")

        novaMovimentacao.innerText =
            `${recentes[ind].nome} - R$ ${recentes[ind].valor}`

        output.appendChild(novaMovimentacao)
    }
}

btnAdd.addEventListener("click", () => {

    // 1. Receber o nome
    const nomeMovimentacao = prompt("Nome da movimentação:")

    if (nomeMovimentacao === null) return

    if (nomeMovimentacao.trim() === "") {
        alert("Informe o nome da movimentação!")
        return
    }

    // 2. Receber o valor
    const valorDigitado = prompt("Valor da movimentação (use - ou +):")

    if (valorDigitado === null) return

    if (valorDigitado.trim() === "") {
        alert("Informe o valor da movimentação!")
        return
    }

    const valorMovimentacao = Number(valorDigitado)

    if (!Number.isFinite(valorMovimentacao)) {
        alert("Valor não suportado!")
        return
    }

    // 3. Recuperar os usuários
    const usuarioSessao = Number(localStorage.getItem("contaAtual"))
    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || []

    // 4. Encontrar a conta atual
    const usuario = usuarios.find(user => user.id === usuarioSessao)

    if (!usuario) {
        alert("Conta não encontrada!")
        return
    }

    // 5. Adicionar movimentação
    usuario.movimentacoes.push({
        nome: nomeMovimentacao.trim(),
        valor: valorMovimentacao
    })

    // 6. Salvar no localStorage
    localStorage.setItem("usuarios", JSON.stringify(usuarios))

    alert("Movimentação adicionada com sucesso!")
    carregarMovimentacoes()

    /*for(let ind = 0; ind < usuario.movimentacoes.length; ind++){
        const novaMovimentacao = document.createElement("li")
        novaMovimentacao.innerText = `${usuario.movimentacoes[ind].nome} - R$ ${usuario.movimentacoes[ind].valor}`
        output.appendChild(novaMovimentacao)
        console.log(novaMovimentacao)
    }*/

})
carregarMovimentacoes()


btnHistorico.addEventListener("click", () => {
    modalHistorico.show()
})
