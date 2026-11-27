let Array = [
    {
        dispositivo: "Telefono",
        marca: "Samsung",
        stock:0,
        vendido: true

    },
    {
        dispositivo: "Celular",
        marca: "Motorola",
        stock:3,
        vendido: false

    },
    {
        dispositivo: "Telefono",
        marca: "Redmi",
        stock:0,
        vendido: true

    },
    {
        dispositivo: "Tablet",
        marca: "Xiomi",
        stock:0,
        vendido: true

    },
    {
        dispositivo: "Tablet",
        marca: "Xiomi",
        stock:5,
        vendido: false

    }
]

Array.forEach(e => {
    if (e.vendido === true ){
        console.log(`Ya no queda stock de ${e.dispositivo} marca ${e.marca}`);
    }
    //console.log(`${e.dispositivo} disponibilidad: ${e.vendido}`)
});

for (let i=0; i<Array.length; i++){
    
    if(Array[i].stock > 0){
        console.log(`Quedan stock del dispositivo ${Array[i].dispositivo} marca ${Array[i].marca}, cantidad disponible ${Array[i].stock}`);
    }
}

