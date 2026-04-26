/*Ejercicio 1
Crea un Set con nombres de estudiantes.
Luego:
agrega 3 nombres
muestra cuántos hay
verifica si existe uno de ellos

let NombreEstudiantes = new Set();
NombreEstudiantes.add("Genesis");
NombreEstudiantes.add("Luis");
NombreEstudiantes.add("Pedro");

// Mostrar cuántos hay
console.log("Cantidad de Estudiantes:", NombreEstudiantes.size);

// Verificar si existe uno de ellos
console.log("¿Existe Genesis?", NombreEstudiantes.has("Genesis")); 
console.log("¿Existe Maria?", NombreEstudiantes.has("Maria"));

/*Ejercicio 2
Dado el siguiente array:
let numeros = [5,5,6,7,7,8,9];
Convierte el array en un Set para eliminar duplicados.

let numeros = [5,5,6,7,7,8,9];
let numerosSet = new Set(numeros);
console.log(numerosSet);*/

/*Ejercicio 3
Crea un programa que:
Cree un Set de ciudades
Agregue 4 ciudades
Recorra el Set con un for...of
Imprima cada ciudad.

let ciudades = new Set();
ciudades.add("Bogota");
ciudades.add("Rio de Janeiro");
ciudades.add("San Cristobal");
ciudades.add("Medellin");

for (let ciudad of ciudades) 
    console.log(ciudad);*/


/*Ejercicio 4
Crea un programa que:

1 Reciba un array de correos electrónicos
2 Elimine los correos duplicados usando Set
3 Muestre cuántos correos únicos hay.

function eliminarCorreosDuplicados(correos) {
    let correosSet = new Set(correos);
    console.log("Cantidad de correos únicos:", correosSet.size);
}
let correos = ["Angel@ejemplo.com", "maria@ejemplo.com", "juan@ejemplo.com", "Andrea@ejemplo.com"];
eliminarCorreosDuplicados(correos);*/

//Mapa de ejercicios 

/*1-Crea un mapa que asocie el número del mes a su nombre
const meses = new Map([
  [1, "Enero"], [2, "Febrero"], [3, "Marzo"], [4, "Abril"],
  [5, "Mayo"], [6, "Junio"], [7, "Julio"], [8, "Agosto"],
  [9, "Septiembre"], [10, "Octubre"], [11, "Noviembre"], [12, "Diciembre"]
]);*/

/* 2-Comprueba si el mes número 5 existe en el map e imprime su valor
if (meses.has(5)) {
  console.log("Mes 5:", meses.get(5));
}*/

/*3-Añade al mapa una clave con un array que almacene los meses de verano
meses.set("verano", ["Junio", "Julio", "Agosto"]);
console.log("Meses de verano:", meses.get("verano"));*/

/* 4_Crea un Array, transfórmalo a un Set y almacénalo en un Map
const numeros = [1, 2, 2, 3, 4, 4, 5];
const setNumeros = new Set(numeros);
const mapaConSet = new Map();
mapaConSet.set("sinDuplicados", setNumeros);
console.log("Set en Map:", mapaConSet.get("sinDuplicados"));*/

/*5_Crea un Map llamado paisCapital. 

const paisCapital = new Map([
  ["Colombia", "Bogotá"],
  ["Perú", "Lima"],
  ["Chile", "Santiago"]
]);
console.log("Capital de Colombia:", paisCapital.get("Colombia"));*/

/*6_ Crea un Map llamado inventario. Agrega:
  teclado → 10
    mouse → 20
    monitor → 5
    Muestra todos los productos con for...of.

const inventario = new Map([
  ["teclado", 10],
  ["mouse", 20],
  ["monitor", 5]
]);
for (let [producto, cantidad] of inventario) {
  console.log(`${producto}: ${cantidad}`);
}*/



