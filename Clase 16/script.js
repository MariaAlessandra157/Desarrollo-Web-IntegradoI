//destructuring con objetos
/*const objeto ={nombre:"Juan", edad: 20};
//const {nombre,edad} = objeto;
let {nombre,edad} = objeto;
console.log(edad);
//destructy un array
const array = [{name:"Juan", edad: 20}];
const {name} = array [0];
console.log(name);*/


const productos = [
    { id: 1, nombre: "Auriculares Bluetooth", categoria: "Audio", precio: 25000, stock: 12, imagen: "https://picsum.photos/seed/auriculares/400/260" },
    { id: 2, nombre: "Teclado Mecánico", categoria: "Periféricos", precio: 48000, stock: 0, imagen: "https://picsum.photos/seed/teclado/400/      260" },
    { id: 3, nombre: "Mouse Inalámbrico", categoria: "Periféricos", precio: 15000, stock: 5, imagen: "https://picsum.photos/seed/mouse/400/260" },
    { id: 4, nombre: "Monitor 24 pulgadas", categoria: "Pantallas", precio: 180000, stock: 3, imagen: "https://picsum.photos/seed/monitor/400/260" },
    { id: 5, nombre: "Webcam Full HD", categoria: "Video", precio: 32000, stock: 0, imagen: "https://picsum.photos/seed/webcam/400/260" }
];


let productos1 = document.querySelector(".principal");


productos.forEach(e => {
    let {nombre, categoria, precio, stock, imagen} = e

    let status = "Stock"

    if (stock < 3){
        status = "Agotado"
    }

    productos1.innerHTML += `
    
        <div class="card">
            <img scr="${imagen}" alt="${nombre}">
            <p>${nombre}</p>
            <p>${categoria}</p>
            <p>$ ${precio}</p>
            <p class="${status}">${status}</p>
        </div>
   
    `
});
