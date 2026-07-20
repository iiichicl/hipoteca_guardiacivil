const formulario = document.getElementById("miFormulario");

formulario.addEventListener("submit", async (e) => {
    e.preventDefault();
    const consulta = {
        nombre: document.getElementById("name").value,
        email: document.getElementById("email").value,
        telefono: document.getElementById("number").value,
        ayuda: document.getElementById("options").value,
        situacion: document.getElementById("situation").value,
        politica: document.getElementById("politica").checked
    };

    localStorage.setItem("consulta", JSON.stringify(consulta));
    const datos = new FormData(formulario);
    datos.set("politica", document.getElementById("politica").checked);

    try {
        const respuesta = await fetch("https://formspree.io/f/xwvdwjdk", {
            method: "POST",
            body: datos,
            headers: {
                "Accept": "application/json"
            }
        });

        if (respuesta.ok) {
            alert("Consulta enviada correctamente.");
            formulario.reset();
        } else {
            alert("No se pudo enviar el formulario.");
        }
    } catch (error) {
        console.error(error);
        alert("Error de conexión.");
    }
});