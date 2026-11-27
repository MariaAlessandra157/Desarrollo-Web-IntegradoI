let numero = [];  //array vacio

//Cargamos el array
for (let i= 1; i <= 100; i++){
    numero.push(i);         //.push() se utiliza para agregar elementos al final de un array. Metodo utilizado en arreglos (Toma un valor lo coloca al final del array, devuelve la nueva longuitud del array)

}
    
for (let i= 0; i <= numero.length; i++){
    let valor = numero[i];
    let resultado = "";

    if (valor % 3 === 0 && valor % 5 === 0){
        resultado ="FizzBuzz";
    } else if (valor % 3 === 0){
        resultado +="Fizz";
    } else if (valor % 5 === 0){
        resultado += "Buzz";
    } else {
        resultado = valor;
    }

    console.log(resultado);
}