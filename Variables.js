// Parte 1: Variables
// Ejercicio 1 – Tipos de variables

let nombre = "Catherine";   
let edad = 26;              
let gustaProgramar = true;  

console.log("Nombre:", nombre);
console.log("Edad:", edad);
console.log("¿Me gusta programar?:", gustaProgramar);

// Ejercicio 2 – Diferencias entre let, const y var


// 1. Variable con let
let ciudad = "Manizales";
console.log("Ciudad inicial:", ciudad);
ciudad = "Bogotá"; 
console.log("Ciudad cambiada:", ciudad);

// 2. Variable con const
const pais = "Colombia";
console.log("País:", pais);

// 3. Variable con var
var color = "Rojo";
console.log("Color inicial:", color);

{
    var color = "Azul"; // var va ignorar el bloque y cambia el valor global
    console.log("Color dentro del bloque:", color);
}
console.log("Color fuera del bloque:", color);

// Diferencia observada:
// - let respeta el ámbito de bloque ({}).
// - var NO respeta el bloque, se reasigna globalmente.
