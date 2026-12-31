document.addEventListener("DOMContentLoaded", () => {
    const btn = document.querySelector("#salvarPerfil");
    const inpSaldo = document.querySelector("#saldoPerfil")
    const inpNome = document.querySelector("#nomePerfil")
    const Contas = document.querySelector("#modalTrocarConta .list-group");
    inpNome.value = localStorage.getItem("nome") || ""

    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || []

    for (let ind = 0; ind < usuarios.length; ind++){
        const caixa = document.createElement("div")
            const btnTrocar = document.createElement("button")
            btnTrocar.dataset.id = usuarios[ind].id;
            btnTrocar.classList.add("btn", "btn-info", "btn-sm", "btn-trocar");
            btnTrocar.textContent = "Trocar";

            caixa.classList.add(
                "list-group-item",
                "d-flex",
                "justify-content-between",
                "align-items-center"
            );
            caixa.textContent = `${usuarios[ind].nome} — ID: ${usuarios[ind].id}`;
            caixa.appendChild(btnTrocar);
            Contas.appendChild(caixa);
    }


    btn.addEventListener("click", () => {
        if (inpNome.value === "" || inpSaldo.value === ""){
            alert("informe as informaçoes pedidas")
        }else{
            let resposta = 0
            let repetido = true
            resposta = Math.floor(Math.random() * 100) + 1
            let id = ""
            if(localStorage.getItem("usuarios") != null){
                usuarios = JSON.parse(localStorage.getItem("usuarios"))
                if (usuarios.length >= 100){
                        alert("limite de usuarios atingidos")
                        return
                    }
                while (repetido) {
                    resposta = Math.floor(Math.random() * 100) + 1;

                    repetido = false;

                    for (let i = 0; i < usuarios.length; i++) {
                        if (resposta === usuarios[i].id) {
                            repetido = true;
                        }
                    }

                    if (!repetido) {
                        id = resposta;
                        
                    }
                }


            }else{
                resposta = Math.floor(Math.random() * 100) + 1
                id = resposta
                
            }
            usuarios.push({
                id: id,
                nome:inpNome.value,
                saldo: inpSaldo.value,
                movimentacoes: [],
                receitas: 0,
                despesas:[],
                transaçoesMensais: [],
                })
            localStorage.setItem("usuarios", JSON.stringify(usuarios));
            alert(`Usuário "${inpNome.value}" adicionado com sucesso!\n\nAtualize a página para garantir que todas as informações sejam carregadas corretamente.`);
            
            const caixa = document.createElement("div")
            const btnTrocar = document.createElement("button")
            btnTrocar.dataset.id = usuarios[ind].id;
            btnTrocar.classList.add("btn", "btn-info", "btn-sm", "btn-trocar");
            btnTrocar.textContent = "Trocar";

            caixa.classList.add(
                "list-group-item",
                "d-flex",
                "justify-content-between",
                "align-items-center"
            );
            caixa.textContent = `${inpNome.value} — ID: ${id}`;
            caixa.appendChild(btnTrocar);
            Contas.appendChild(caixa);


        }

    });
});