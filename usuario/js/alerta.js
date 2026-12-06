const btn = document.getElementById("btnCompartilhar");
const modal = document.getElementById("modalCompartilhar");
const fechar = document.getElementById("fecharModal");

btn.addEventListener("click", () => {
    modal.style.display = "flex";
});

fechar.addEventListener("click", () => {
    modal.style.display = "none";
});