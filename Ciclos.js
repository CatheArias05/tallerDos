// Parte 3: Ciclos

// Ejercicio 5 – Ciclo For
// Mostrar en consola los números del 1 al 10
console.log("Números del 1 al 10:");
for (let i = 1; i <= 10; i++) {
    console.log(i);
}

// Ejercicio 6 – Ciclo While
// Pedir un número y repetir "Hola" esa cantidad de veces
let repeticiones = 5; 
let contador = 0;

console.log(`Repetir "Hola" ${repeticiones} veces:`);

while (contador < repeticiones) {
    console.log("Hola");
    contador++;
}
