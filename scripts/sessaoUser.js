document.addEventListener("DOMContentLoaded", () => {
    const btn = document.querySelector("#salvarPerfil");
    const inpSaldo = document.querySelector("#saldoPerfil")
    const inpNome = document.querySelector("#nomePerfil")

    console.log(btn);

    btn.addEventListener("click", () => {
        if (inpNome.value === "" || inpSaldo.value === ""){
            alert("informe as informaçoes pedidas")
        }else{
            let usuarios = []
            let resposta = 0
            let repetido = false
            resposta = Math.floor(Math.random() * 100) + 1
            let id = resposta
            if(localStorage.getItem("usuarios") != null){
                usuarios = JSON.parse(localStorage.getItem("usuarios"))
                
                    resposta = Math.floor(Math.random() * 100) + 1
                    if (resposta === usuarios[i].id){
                        repetido = true
                        while(repetido){
                            resposta = Math.floor(Math.random() * 100) + 1
                            for (let ind = 0; ind < usuarios.length; ind++){
                                if (resposta === usuarios[i].id){
                                    repetido = true
                                }else{
                                    repetido = false
                                    id = resposta
                                }
                            }
                        }
                    }else{
                        id = resposta
                    }
                    /*while(usuarios[i].id === resposta){
                        resposta = Math.floor(Math.random() * 100) + 1
                        if (resposta === usuarios[i].id){
                            resposta = Math.floor(Math.random() * 100) + 1
                        }else{
                            id = resposta
                        }
                         break
                    }*/
                }
            }

            
        }/*else{
            usuarios.push({id: id, nome:inpNome.value, saldo: inpSaldo.value})
            localStorage.setItem("usuarios", JSON.stringify(usuarios));
            alert("adicionado confira o localstorage")
        }*/
    });
});