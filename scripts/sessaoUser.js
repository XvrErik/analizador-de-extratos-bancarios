document.addEventListener("DOMContentLoaded", () => {
    const btn = document.querySelector("#salvarPerfil");
    const inpSaldo = document.querySelector("#saldoPerfil")
    const inpNome = document.querySelector("#nomePerfil")

    inpNome.value = localStorage.getItem("nome" || "")

    btn.addEventListener("click", () => {
        inpNome.value = localStorage.getItem("nome" || "")
        if (inpNome.value === "" || inpSaldo.value === ""){
            alert("informe as informaçoes pedidas")
        }else{
            inpNome.value = localStorage.getItem("nome" || "")
            let usuarios = []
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
            usuarios.push({id: id, nome:inpNome.value, saldo: inpSaldo.value})
            localStorage.setItem("usuarios", JSON.stringify(usuarios));
            alert(`o usuario "${inpNome.value}" foi adicionado!`)
        }

    });
});