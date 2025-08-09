function calcularEsfera() {
    let radio = parseFloat(prompt("Ingrese el radio:"));
    let pi = 3.1416;
    let area = 4 * pi * (radio ** 2);
    document.getElementById("resultado").innerHTML =
        `<p>Área: ${area}</p>`;
}