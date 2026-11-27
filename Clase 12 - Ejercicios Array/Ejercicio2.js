let arr = [1,2,3,4,5,6,7,8,9,10];
let counter = 0; //Counter es un contador, en este caso lo utilizamos para sumar los numeros pares del array sumaPares[]
console.log(`Mi arreglo: ${arr}`)

function sumaPares(arr){

    for (let i = 1; i <= arr.length; i++){
        let valor = arr[i];

        if (valor % 2 === 0){
            counter = counter + valor;
        }
    }
    console.log(`La suma de los números pares del arreglo es: ${counter}`)
}

sumaPares(arr);





