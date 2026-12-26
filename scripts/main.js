document.addEventListener("DOMContentLoaded", () => {
    const hora = new Date().getHours();
    const saudacao = document.getElementById("saudacao");
    const user = document.getElementById("nomeUser");

    if (hora < 12) {
        saudacao.textContent = "Bom dia,";
    } else if (hora < 18) {
        saudacao.textContent = "Boa tarde,";
    } else {
        saudacao.textContent = "Boa noite,";
    }

    let nome = localStorage.getItem("nome")?.trim() ?? "";

    if(localStorage.getItem("usuarios") != null){
        localStorage.removeItem("nome")
        return
    }
    function solicitarNome() {
        const resposta = prompt("Por favor, informe seu primeiro nome:");
        nome = resposta?.trim() ?? "";

        if (!nome) {
            // Agenda outra tentativa para o navegador poder fechar o prompt atual.
            setTimeout(solicitarNome, 0);
            return;
        }

        localStorage.setItem("nome", nome);
        user.textContent = nome;
    }

    if (nome) {
        user.textContent = nome;
    } else {
        solicitarNome();
    }
});
