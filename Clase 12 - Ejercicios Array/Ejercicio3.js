let arr = [4, -1, 0, 8, -3, 0]


console.log(`Arreglo: ${arr}`);

function clasificar (arr){
    let positivo = 0;  //Contador de positivos
    let negativo = 0;  //Contador de negativos
    let cero = 0;     //Contador de ceros

    for (i = 0; i < arr.length; i++){
        let valor = arr[i];

        if (valor > 0){
            positivo++;
        } else if (valor < 0){
            negativo++;
        } else {
            cero++;
        }
    }

    console.log(`Positivos: ${positivo}, Negativos: ${negativo}, Ceros: ${cero}`);

}

clasificar(arr);