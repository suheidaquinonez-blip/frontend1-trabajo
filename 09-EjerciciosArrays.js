//Crea un array con 5 ciudades
let ciudades = ["Rionegro", "Medellin", "Villavicencio","Manizales"];
console.log(`Listado de ciudades: ${ciudades}`);

//Muestra todas con for
for (let i = 0; i < ciudades.length; i++);
console.log(ciudades[i]);

//Agrega una ciudad nueva
ciudades.push("Marinilla");
console.log(`Listado de ciudades: ${ciudades}`);

//Elimina la primera ciudad
ciudades.shift();
console.log(`Listado de ciudades: ${ciudades}`);

//Cambia la tercera
ciudades[2] = "El Carmen de viboral";

//Pide nombres hasta escribir "fin" (do...while).
const nombres = [];
let nombre;

do {
    nombre = prompt("Ingresa su nombre o escribe 'fin' para terminar");
    if (nombre !== "fin") {
        nombres.push(nombre);
    }
} while (nombre !== "fin");

console.log(`Listado de nombres: ${nombres}`);

//Guarda los nombres en un array
let nombresArray = [nombres];

//Muestra cuántos hay
console.log(`Cantidad de nombres: ${nombresArray.length}`);



