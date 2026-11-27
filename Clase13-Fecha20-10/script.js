alert("Hola!!");

//let objeto = document.querySelector(".contenido") //adentro de la variable objeto esta viviendo el fragmento (div) de codigo  html
//objeto.textContent = "hola"

const alumnos = [
    {nombre: "Ana", nota: 8},
    {nombre: "Luis", nota: 6},
    {nombre: "sofia", nota: 9}
]

let objeto = document.querySelector(".principal")


alumnos.forEach(e => {

    let status = "aprobado"
    if (e.nota<6){
        status = "desaprobado"
    }

    objeto.innerHTML += 

    `
    <div class="card">
            <h3>${e.nombre}</h3>
            <p>Curso: 3°B</p>
            <p>${e.nota}</p>
        </div>
    
    `
});