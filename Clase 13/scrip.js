const obj ={
    key: "value",
    clave: "valor",
    num: 8,
    bool: true
}

console.log(obj.num);
//modificamos
obj.num = 33;
console.log(obj.num);

const persona ={   //Objeto persona
    peso: 70,
    altura: 167,
    edad: 37,
    isloading:true
}

let array = ["pedro","juan","maria"];

let arregloApi = [  //Arreglo que contiene objetos en llaves {} separados por coma ,
    {
        nombre:"pedro",
        apellido:"gomez",
        edad:33
    },
    {
        nombre:"maria",
        apellido:"gomez",
        edad:19
    },
    {
        nombre:"mariana",
        apellido:"gomez",
        edad:23
    }

]

arregloApi.forEach(e => {
    console.log(`Hola tu nombre es ${e.nombre}, tu apellido es ${e.apellido} y tu edad es ${e.edad}`);
    
});

for(let index=0; index < array.length; index++){
    console.log(`Hola tu nombre es ${array}`);
}



/*
1. Crear un Array con n objetos y cada uno debe incluir una propiedad booleana.
2. Utilizar un for each para mostrar los elementos que cumplan o no dicha propiedad booleana 
3. Imprimir por pantalla solo los elementos que correspondan.

*/