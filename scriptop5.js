function calcularVector() {
    let numeros = [];
    for (let i = 0; i < 10; i++) {
        let num = parseFloat(prompt(`Ingrese el número ${i+1}:`));
        numeros.push(num);
    }
    document.getElementById("resultado").innerHTML =
        `<p>Original: ${numeros.join(", ")}</p>
         <p>Inverso: ${numeros.reverse().join(", ")}</p>`;
}