function calcularTriangulo() {
    let base = parseFloat(prompt("Ingrese la base:"));
    let altura = parseFloat(prompt("Ingrese la altura:"));
    let area = (base * altura) / 2;
    document.getElementById("resultado").innerHTML =
        `<p>Área: ${area}</p>`;
}