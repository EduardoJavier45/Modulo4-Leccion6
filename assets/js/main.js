// Algoritmo para encontrar el mayor y menor de 3 números
// Usando Ordenamiento Burbuja (Bubble Sort)

// Declarar array vacío
var lista = [];

// Solicitar 3 números al usuario usando bucle for
for (var i = 0; i < 3; i++) {
    var num = prompt("Ingrese el número " + (i + 1) + ":");
    num = parseFloat(num);
    lista.push(num); // Agregar el número al array
}

// Mostrar los números ingresados
console.log("Números ingresados: " + lista);
document.write("<h2>Números Ingresados</h2>");
document.write("<p>" + lista.join(", ") + "</p>");

// Verificar si los 3 números son iguales
if (lista[0] === lista[1] && lista[1] === lista[2]) {
    console.log("Los tres números son iguales");
    document.write("<div class='igual'>");
    document.write("<h3>Los tres números son iguales</h3>");
    document.write("<p>Valor: " + lista[0] + "</p>");
    document.write("</div>");
} else {
    // Ordenamiento Burbuja usando do-while
    var intercambio;
    do {
        intercambio = false;
        for (var i = 0; i < lista.length - 1; i++) {
            if (lista[i] > lista[i + 1]) {
                // Intercambiar elementos
                var temp = lista[i];
                lista[i] = lista[i + 1];
                lista[i + 1] = temp;
                intercambio = true;
            }
        }
    } while (intercambio);
    
    // Después del ordenamiento:
    // El primer elemento es el menor
    // El último elemento es el mayor
    var menor = lista[0];
    var mayor = lista[lista.length - 1];
    
    // Mostrar resultados en consola
    console.log("Lista ordenada: " + lista);
    console.log("Número menor: " + menor);
    console.log("Número mayor: " + mayor);
    
    // Mostrar resultados en la página
    document.write("<hr>");
    document.write("<h2>Resultados del Ordenamiento</h2>");
    document.write("<p><strong>Lista ordenada:</strong> " + lista.join(", ") + "</p>");
    document.write("<div class='resultado'>");
    document.write("<p class='menor'><strong>Número MENOR:</strong> " + menor + "</p>");
    document.write("<p class='mayor'><strong>Número MAYOR:</strong> " + mayor + "</p>");
    document.write("</div>");
}

document.write("<hr>");
document.write("<p class='footer'><em>Algoritmo: Ordenamiento Burbuja (Bubble Sort)</em></p>");
