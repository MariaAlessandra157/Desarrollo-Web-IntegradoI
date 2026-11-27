let alumno1 = ["Ana", 8]           //Primer elemento del arreglo
let alumno2 = ["Bruno", 5]         //Segundo elemento del arreglo
let alumno3 = ["Carla", 9]        //Tercer elemento del arreglo
let alumno4 = ["Diego", 6]        //Cuarto elemento del arreglo
let alumno5 = ["Elena", 4]        //Quinto elemento del arreglo

//Definimos al arreglo alumnos[]
let alumnos = [alumno1, alumno2, alumno3, alumno4, alumno5]

//Mostramos el arreglo por medio de un bucle For.
for (let i=0; i<alumnos.length; i++){
    console.log(`Nombre: ${alumnos[i][0]}, Nota: ${alumnos[i][1]}`);
}

//Funcion que calcula el promedio de todas las notas y se muestra por console llamando a la funcion.
function Promedio (alumnos){
    let suma = 0;
    for (let i=0; i<alumnos.length; i++){
        suma = suma + alumnos[i][1];
    }
    return suma / alumnos.length;

}

console.log(`El promedio de las notas general es: ${Promedio(alumnos)}`)

//Utiliacion de los metodos:
//  push() para agregar un alumno al arreglo
let nombre = prompt("Ingrese el nombre del alumno: ");
let nota = Number(prompt("Ingrese la nota del alumno"));
alumnos.push[nombre,nota];
console.log(alumnos);

//filter() para mostrar solo los aprobados
let aprobados = alumnos.filter(nota => nota[1] >= 6);

aprobados.forEach(a => {
    console.log(`Aprobado: ${a[0]} con nota ${a[1]}`);
});

