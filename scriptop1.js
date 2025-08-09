function calcularCuadrado() {
    let lado = parseFloat(prompt("Ingrese el lado del cuadrado:"));
    let area = lado * lado;
    let perimetro = lado * 4;
    document.getElementById("resultado").innerHTML =
        `<p>Área: ${area}</p>
         <p>Perímetro: ${perimetro}</p>`;
}