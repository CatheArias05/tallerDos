// Parte 2: Condicionales

// Ejercicio 3 – If / Else
let numero = 20; 

if (numero >= 18) {
    console.log("Eres mayor de edad");
} else {
    console.log("Eres menor de edad");
}

// Ejercicio 4 – Switch

let dia = "sábado"; 
switch (dia.toLowerCase()) {
    case "lunes":
        console.log("Es lunes, inicio de semana");
        break;
    case "viernes":
        console.log("Es viernes, casi fin de semana");
        break;
    case "sábado":
    case "sabado":
    case "domingo":
        console.log("Es sábado o domingo, fin de semana");
        break;
    default:
        console.log("Es un día entre semana");
        break;
}
