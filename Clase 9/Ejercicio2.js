let nombre = prompt("Ingresa tu Nombre y Apellido:");
let importe = parseFloat(prompt("Ingresa el importe del préstamo:"));

let tasaAnual = 0.35;
let cuotas = 4;
let montoTotalAPagar = importe + (importe * tasaAnual);
let valorCuota = montoTotalAPagar / cuotas;

console.log("--- RESUMEN DE LA OPERACIÓN ---");
console.log("Cliente: " + nombre);
console.log("Importe: $" + importe);
console.log("Tasa: 35% anual");
console.log("Cuotas: " + cuotas);
console.log("Valor por cuota: $" + valorCuota.toFixed(2));