// 1. Seleccionamos el div vacío donde irá el texto
let contenedor = document.getElementById("contenedor-texto");

// 2. Guardamos tu texto en una variable
let miOpinion = "Me pareció muy bueno y entretenido aprender a programar páginas web. En un tiempo atrás, cuando estuve estudiando una carrera similar, vi la programación de páginas web. HTML no me costó tanto como JavaScript, ya que HTML sí lo recordaba más.";

// 3. Usamos innerHTML para inyectarlo en el HTML
contenedor.innerHTML = "<p>" + miOpinion + "</p>";

// Nota: Podrías usar contenedor.innerHTML = `<p>${miOpinion}</p>` (Template literals) 
// si ya vieron esa forma en clase. Ambas funcionan perfecto.