
/*| Método    | Función          |
| --------- | ---------------- |
| push()    | Agrega al final  |
| pop()     | Borra último     |
| unshift() | Agrega al inicio |
| shift()   | Borra primero    |
| splice()   | Agrega o borra en cualquier posición |
| slice()    | Crea un nuevo array con una parte del original |
| indexOf()  | Busca un elemento y devuelve su índice |
| includes() | Verifica si un elemento existe en el array |

let nombres = "Genesis,Maria,Luisa,Yurany";
console.log(`Listado original: ${nombres}`);

//Agregar al final
nombres.push("Camila");
console.log("Despues de agregar:"+ nombres);

//Eliminar el ultimo elemento
nombres.pop();
console.log("Despues de eliminar :"+ nombres);

//Cambiar un valor
nombres[1] = "Genesis";
console.log(`Despues de cambiar : ${nombres}`);

//Mostrar uno
console.log(`Primer nombre : ${nombres[0]}`); 

//Splice()-Agregar o eliminar elementos en cualquier posicion
let frutas = ["Manzana","Pera","banano","Mango","Uva"];
console.log(`Listado de frutas : ${frutas}`);
frutas.splice(2, 0, "Fresa2", "kiwi");

console.log(Frutas);*/

//slice()-Crear un nuevo array con una parte del original
let subFrutas = frutas.slice(1, 3);
console.log(`Array original : ${frutas}`);
console.log(subFrutas);
 
if(nombres.includes("Genesis")){
    console.log("Existe Genesis en el array");
}
else{
    console.log("No existe Genesis en el array");
}

let pos = nombres.indexOf("Genesis");
console.log(pos)

//Recorrer un for...of
for (let nombre of nombres) {
    console.log(nombre);
}

myArray = [3]
myArray2 = new Array(3)

console.log(myArray) // [3]
console.log(myArray2) // [undefined, undefined, undefined]
console.log(myArray)