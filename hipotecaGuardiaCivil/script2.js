const boton = document.getElementById("scrollSol");

boton.addEventListener("click", () => {
    document.getElementById("sol").scrollIntoView({
        behavior: "smooth"
    });
});