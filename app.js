const pantalla = document.getElementById("pantalla");
const numeros = document.querySelectorAll(".numero");
const suma = document.getElementById("suma");
const resta = document.getElementById("resta");
const multi = document.getElementById("multi");
const divi = document.getElementById("div");
const borrar = document.getElementById("borrar");
const igual = document.getElementById("igual");

let valorAnterior = "";
let operador = "";

// Agregar números a la pantalla
numeros.forEach(boton => {
    boton.addEventListener("click", () => {
        pantalla.textContent += boton.textContent;
    });
});

// Función para seleccionar la operación
function seleccionarOperacion(op) {
    valorAnterior = pantalla.textContent;
    operador = op;
    pantalla.textContent = "";
}

suma.addEventListener("click", () => seleccionarOperacion("+"));
resta.addEventListener("click", () => seleccionarOperacion("-"));
multi.addEventListener("click", () => seleccionarOperacion("*"));
divi.addEventListener("click", () => seleccionarOperacion("/"));

// Botón igual
igual.addEventListener("click", () => {
    const valorActual = pantalla.textContent;

    if (!valorAnterior || !valorActual) return;

    const num1 = parseFloat(valorAnterior);
    const num2 = parseFloat(valorActual);
    let resultado;

    switch (operador) {
        case "+":
            resultado = num1 + num2;
            break;
        case "-":
            resultado = num1 - num2;
            break;
        case "*":
            resultado = num1 * num2;
            break;
        case "/":
            resultado = num2 === 0 ? "Error" : num1 / num2;
            break;
    }

    pantalla.textContent = resultado;
});

// Botón borrar
borrar.addEventListener("click", () => {
    pantalla.textContent = "";
    valorAnterior = "";
    operador = "";
}); 
