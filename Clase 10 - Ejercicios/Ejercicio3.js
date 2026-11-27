// 1. Capturar nombre y apellido
let nombreCompleto = prompt("Ingrese su nombre y apellido:");

// 2. Capturar el importe del préstamo
let importePrestamo = Number(prompt("Ingrese el importe del préstamo:"));

// Validación básica
function CalculaPrestamoMP(){
    if (isNaN(importePrestamo) || importePrestamo <= 0) {
    console.log("El importe ingresado no es válido.");
    } else {

    // Datos del ejercicio
    let tasaInteresAnual = 0.35;   // 35%
    let cuotas = 4;

    // 3. Calcular el costo de cada cuota
    // Interés total aplicado al préstamo
    let interesTotal = importePrestamo * (tasaInteresAnual/12);

    // Monto total a pagar
    let totalAPagar = importePrestamo + interesTotal;

    // Valor de cada cuota
    let valorCuota = totalAPagar / cuotas;

    // 4. Mostrar resumen por consola
    console.log("===== RESUMEN DEL PRÉSTAMO =====");
    console.log("Cliente: " + nombreCompleto);
    console.log("Importe solicitado: $" + importePrestamo.toFixed(2));
    console.log("Interés total (35% anual): $" + interesTotal.toFixed(2));
    console.log("Total a pagar: $" + totalAPagar.toFixed(2));
    console.log("Cantidad de cuotas: " + cuotas);
    console.log("Valor de cada cuota: $" + valorCuota.toFixed(2));
    console.log("================================");
    }


}

CalculaPrestamoMP();
