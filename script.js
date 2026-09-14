// Adia o carregamento e a decodificação das imagens que ficam fora da tela.
document.querySelectorAll(".carrossel img").forEach((imagem) => {
    imagem.loading = "lazy";
    imagem.decoding = "async";
});

console.log("Site Águia Auto-Socorro carregado!");
