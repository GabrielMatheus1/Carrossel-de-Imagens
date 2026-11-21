const botoesFlex = document.querySelectorAll(".botao");
const imagens = document.querySelectorAll(".imagem");
const informacao = document.querySelectorAll(".informacao");
const audios = document.getElementsByTagName("audio");
const btnSom = document.querySelector("#som")
let musica = true

botoesFlex.forEach((botao, indice) => {

    botao.addEventListener("click", () => {

        const botaoSelecionado = document.querySelector(".selecionado");
        const imagemselecionado = document.querySelector(".selecionada");
        const informacaoAtiva = document.querySelector(".ativa");


        botaoSelecionado.classList.remove("selecionado");
        imagemselecionado.classList.remove("selecionada");
        informacaoAtiva.classList.remove("ativa");


        botao.classList.add("selecionado");
        imagens[indice].classList.add("selecionada");
        informacao[indice].classList.add("ativa");

    });

});


btnSom.addEventListener("click", () => {

    if (musica) {
        audios[0].muted = true;
        audios[0].setAttribute("muted", "");
        btnSom.textContent = '▶'
        musica = false
        
    } else {
        
        audios[0].muted = false;
        audios[0].setAttribute("muted", "");
        btnSom.textContent = '⏸'
        musica = true

    }

})