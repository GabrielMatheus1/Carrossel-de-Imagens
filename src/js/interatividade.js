const botoesFlex = document.querySelectorAll(".botao");
const imagens = document.querySelectorAll(".imagem");
const informacao = document.querySelectorAll(".informacao");
const audio = document.querySelector("audio");
const btnSom = document.querySelector("#som");

function atualizarBotaoSom() {
    const tocando = !audio.paused;
    btnSom.textContent = tocando ? "⏸" : "▶";
    btnSom.setAttribute("aria-label", tocando ? "Pausar música" : "Reproduzir música");
}

audio.addEventListener("play", atualizarBotaoSom);
audio.addEventListener("pause", atualizarBotaoSom);
atualizarBotaoSom();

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


btnSom.addEventListener("click", async () => {
    if (audio.paused) {
        try {
            await audio.play();
        } catch (erro) {
            console.error("Não foi possível reproduzir a música:", erro);
            atualizarBotaoSom();
        }
    } else {
        audio.pause();
    }
});
