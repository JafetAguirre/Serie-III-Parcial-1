function calcularRectangulo() {
    let base = parseFloat(prompt("Ingrese la base:"));
    let altura = parseFloat(prompt("Ingrese la altura:"));
    let area = base * altura;
    let perimetro = 2 * (base + altura);
    document.getElementById("resultado").innerHTML =
        `<p>Área: ${area}</p>
         <p>Perímetro: ${perimetro}</p>`;
}