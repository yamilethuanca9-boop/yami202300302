// EJERCICIO 5
let baseRectangulo = 10;
let alturaRectangulo = 5;

let areaRectangulo = baseRectangulo * alturaRectangulo;

document.getElementById("resultado5").innerHTML =
    "Base: 10 <br>" +
    "Altura: 5 <br>" +
    "Área del rectángulo: " + areaRectangulo;


// EJERCICIO 6

let temperaturaCelsius = 25;

let temperaturaFahrenheit = (temperaturaCelsius * 9 / 5) + 32;

document.getElementById("resultado6").innerHTML =
    "Temperatura en Celsius: 25 °C <br>" +
    "Temperatura en Fahrenheit: " + temperaturaFahrenheit + " °F";

// EJERCICIO 7

let precioProducto = 100;

let porcentajeDescuento = 20;

let montoDescuentoProducto =
    precioProducto * (porcentajeDescuento / 100);

let precioFinalProducto =
    precioProducto - montoDescuentoProducto;

document.getElementById("resultado7").innerHTML =
    "Precio original: S/ 100 <br>" +
    "Descuento: 20% <br>" +
    "Precio final: S/ " + precioFinalProducto;

// EJERCICIO 8

let tablaMultiplicar = "";

for (let i = 1; i <= 10; i++) {

    tablaMultiplicar +=
        "7 x " + i + " = " + (7 * i) + "<br>";

}

document.getElementById("resultado8").innerHTML =
    tablaMultiplicar;

// EJERCICIO 9

let listaNumeros = [4, 7, 10, 13, 16, 21];

let cantidadNumerosPares = 0;

for (let i = 0; i < listaNumeros.length; i++) {

    if (listaNumeros[i] % 2 === 0) {

        cantidadNumerosPares++;

    }

}

document.getElementById("resultado9").innerHTML =
    "Lista de números: 4, 7, 10, 13, 16, 21 <br>" +
    "Cantidad de números pares: " +
    cantidadNumerosPares;

// EJERCICIO 10

let promedioEstudiante = 17;

let nivelRendimiento = "";

if (promedioEstudiante < 11) {

    nivelRendimiento = "Bajo";

}
else if (promedioEstudiante >= 11 &&
    promedioEstudiante <= 13) {

    nivelRendimiento = "Regular";

}
else if (promedioEstudiante >= 14 &&
    promedioEstudiante <= 16) {

    nivelRendimiento = "Bueno";

}
else {

    nivelRendimiento = "Excelente";

}

document.getElementById("resultado10").innerHTML =
    "Promedio del estudiante: 17 <br>" +
    "Nivel de rendimiento: " +
    nivelRendimiento;