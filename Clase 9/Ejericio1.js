//Ingreso de datos
let nombre = prompt("Ingrese su nombre: ")
let edad = prompt("Ingrese su edad: ")

//Convertimos edad String a Number
let numero = Number(edad)

console.log(`Hola ${nombre}!`)
console.log(`Su edad es ${edad}`)

//Validamos si la persona es mayor o menor de edad
if(isNaN(numero)){
    alert("Ingrese un numero valido.");
} else if (numero >= 18){
    alert("Eres mayor de edad.");
} else {
    alert("Lo siento, no cumples con la edad requerida.");
}


