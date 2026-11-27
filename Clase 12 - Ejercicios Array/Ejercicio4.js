//REVISAR!!

let arr = [5,9,2,9,7];

console.log(`Arreglo: ${arr}`);

function segundoMayor(arr){
    let mayor =  0;//-Infinity; //-Infinity asegura que cualquier array sea mayor
    let segundo = 0;//-Infinity; //Evita errores cuando el array tiene numeros negativos.
    
    for (i = 0; i < arr.length; i++){
        let valor = arr[i];

        if (valor > mayor){
            segundo = mayor;
            mayor = valor;
        } else if (valor < segundo && valor > mayor){
            segundo = valor;
        }
    }

    console.log(`El segundo mayor es: ${segundo}`);
}

segundoMayor(arr);