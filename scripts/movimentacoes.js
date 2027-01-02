const btnAdd = document.querySelector("button#adicionarMovimentacao")
const output = document.querySelector("#listaMovimentacoes")
const btnHistorico = document.querySelector("#f4")
const modalHistorico = new bootstrap.Modal(
    document.querySelector("#modalMovimentacoes")
)
function carregarHistorico() {

    const movimentacoes = JSON.parse(localStorage.getItem("usuarios")) || []
    const userAtual = Number(localStorage.getItem("contaAtual"))

    const usuario = movimentacoes.find(user => user.id === userAtual)

    const historico = document.querySelector("#historicoMovimentacoes")

    historico.innerHTML = ""

    if (!usuario) return

    const recentes = usuario.movimentacoes.slice().reverse()

    recentes.forEach(movimentacao => {
        const item = document.createElement("div")
        const valor = document.createElement("span")

        item.classList.add(
            "list-group-item",
            "d-flex",
            "justify-content-between",
            "align-items-center",
            "mb-2",
            "rounded"
        )

        valor.classList.add("valor-movimentacao")
        valor.innerText = `R$ ${movimentacao.valor.toFixed(2)}`

        item.innerText = movimentacao.nome
        item.appendChild(valor)

        if (movimentacao.valor < 0) {
            item.classList.add("movimentacao-negativa")
        } else {
            item.classList.add("movimentacao-positiva")
        }

        historico.appendChild(item)
    })
}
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
function adicionarMovimentacao() {

    const nomeMovimentacao = prompt("Nome da movimentação:")

    if (nomeMovimentacao === null) return

    if (nomeMovimentacao.trim() === "") {
        alert("Informe o nome da movimentação!")
        return
    }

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

    const usuarioSessao = Number(localStorage.getItem("contaAtual"))
    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || []

    const usuario = usuarios.find(user => user.id === usuarioSessao)

    if (!usuario) {
        alert("Conta não encontrada!")
        return
    }

    usuario.movimentacoes.push({
        nome: nomeMovimentacao.trim(),
        valor: valorMovimentacao
    })

    localStorage.setItem("usuarios", JSON.stringify(usuarios))

    alert("Movimentação adicionada com sucesso!")

    carregarMovimentacoes()
    carregarHistorico()
}

btnHistorico.addEventListener("click", () => {
    modalHistorico.show()

    const movimentacoes = JSON.parse(localStorage.getItem("usuarios")) || []
    const userAtual = Number(localStorage.getItem("contaAtual"))

    const usuario = movimentacoes.find(user => user.id === userAtual)

    if (!usuario) return
    const historico = document.querySelector("#historicoMovimentacoes")

    historico.innerHTML = ""

    const recentes = usuario.movimentacoes.slice().reverse()

    recentes.forEach(movimentacao => {
        const item = document.createElement("div")
        const valor = document.createElement("span")

        item.classList.add("list-group-item", "d-flex", "justify-content-between", "align-items-center")

        valor.classList.add("valor-movimentacao")

        valor.innerText = `R$ ${movimentacao.valor.toFixed(2)}`

        item.innerText = movimentacao.nome
        item.appendChild(valor)

        if (movimentacao.valor < 0) {
            item.classList.add("movimentacao-negativa")
        } else {
            item.classList.add("movimentacao-positiva")
        }

        item.classList.add(
            "list-group-item",
            "d-flex",
            "justify-content-between",
            "align-items-center",
            "mb-2",
            "rounded"
        )
        historico.appendChild(item)
    })

})
btnAdd.addEventListener("click", adicionarMovimentacao)

const btnAddHistorico = document.querySelector("#adicionarMovimentacaoHistorico")

btnAddHistorico.addEventListener("click", adicionarMovimentacao)