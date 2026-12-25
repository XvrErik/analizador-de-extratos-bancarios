document.addEventListener("DOMContentLoaded", () => {
    const btn = document.querySelector("#salvarPerfil");
    const inpSaldo = document.querySelector("#saldoPerfil")
    const inpNome = document.querySelector("#nomePerfil")

    console.log(btn);

    btn.addEventListener("click", () => {
        if (inpNome.value === "" || inpSaldo.value === ""){
            alert("informe as informaçoes pedidas")
        }else{
            let id = 0
            usuarios = JSON.stringify(localStorage.getItem("usuarios"))
            for (let i = 0; i < usuarios.length; i++){
                id = Math.floor(Math.random() * 100) + 1
                if (usuarios[i].id === id){
                    id = Math.floor(Math.random() * 100) + 1
                }else{
                    break
                }
            }

            let usuarios = [{id: id, nome:inpNome.value, saldo: inpSaldo.value}]
            localStorage.setItem("usuarios", JSON.stringify(usuarios));
        }
    });
});