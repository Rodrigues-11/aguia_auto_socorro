console.log("Site Águia Auto-Socorro carregado!");

const botaoFlutuante = document.getElementById("whatsapp-flutuante");
const atalhoWhatsapp = document.getElementById("whatsapp-btn");

if (botaoFlutuante && atalhoWhatsapp) {
    botaoFlutuante.addEventListener("click", () => {
        atalhoWhatsapp.scrollIntoView({ behavior: "smooth", block: "center" });
    });
}
