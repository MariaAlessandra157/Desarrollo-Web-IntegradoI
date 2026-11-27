

const alumnos = [
    {nombre: "Ana", curso: "3° A", nota: 8},
    {nombre: "Sofia", curso: "3° B", nota: 6},
    {nombre: "Juan", curso: "2° A", nota: 3},
    {nombre: "Luis", curso: "3° C", nota: 10},
    {nombre: "Pedro", curso: "3° B", nota: 2},
    {nombre: "Mariana", curso: "2° A", nota: 4}
];

let objeto = document.querySelector(".principal")




alumnos.forEach (e => {
    let status = "aprobado"

    if (e.nota < 6){
        status = "desaprobado"
    }

    objeto.innerHTML += `
    <div class="card">
        <p>${e.nombre}</p>
        <p>${e.curso}</p>
        <p class="${status}">${e.nota}</p>
    </div>
    `

})