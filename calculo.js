function calcular() {

    const precioV = Number(precio.value);
    const plazoV = Number(plazo.value);
    precioTexto.textContent = precioV.toLocaleString("es-ES") + " €";
    plazoTexto.textContent = plazoV + " años";
    const entradaV = precioV * 0.20;
    entrada.textContent = entradaV.toLocaleString("es-ES") + " €";
    const capital = precioV - entradaV;
    const interesMensual = (3.19 / 100) / 12;
    const cuotas = plazoV * 12;
    let cuotaMensual;

    if (interesMensual === 0) {
        cuotaMensual = capital / cuotas;
    } else {
        cuotaMensual =
            capital *
            interesMensual *
            Math.pow(1 + interesMensual, cuotas) /
            (Math.pow(1 + interesMensual, cuotas) - 1);
    }

    cuota.textContent =
        Math.round(cuotaMensual).toLocaleString("es-ES") + " €/mes";
}
precio.addEventListener("input", calcular);
plazo.addEventListener("input", calcular);
calcular();