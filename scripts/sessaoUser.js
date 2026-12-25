document.addEventListener("DOMContentLoaded", () => {
    const btn = document.querySelector("#salvarPerfil");
    const inpSaldo = document.querySelector("#saldoPerfil")
    const inpNome = document.querySelector("#nomePerfil")

    console.log(btn);

    btn.addEventListener("click", () => {
        if (inpNome.value === "" || inpSaldo.value === ""){
            alert("informe as informaçoes pedidas")
        }else{
            let resposta = 0
            usuarios = JSON.stringify(localStorage.getItem("usuarios"))
            for (let i = 0; i < usuarios.length; i++){
                resposta = Math.floor(Math.random() * 100) + 1
                while(usuarios[i].id === resposta){
                    id = Math.floor(Math.random() * 100) + 1
                    const id = resposta
                }
            }
            const id = resposta

            let usuarios = [{id: id, nome:inpNome.value, saldo: inpSaldo.value}]
            localStorage.setItem("usuarios", JSON.stringify(usuarios));
        }
    });
});