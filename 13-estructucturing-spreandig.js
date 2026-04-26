/*Crea un Array
let myAarray = [1, 2, 3, 4, 5];
let [num1, num2, num3, num4, num5] = myAarray;
console.log(num2); // 2

let fullstack = ["HTML", "CSS", "JAVASCRIT"]
["JAVA", "SPRINGBOOT", "POSTGRESQL"];
 
console.log(fullstack);

let [frontEnd, , backEnd] = fullstack;
let [lenguaje1, lenguaje2,Lenguaje3] = frontEnd
console.log(Lenguaje3); 

console.log(frontEnd); 
console.log(backEnd); 

let myArray2 = [1, 2, 3];

let [,num7,num8] = myArray2;
console.log(num7); 
console.log(num8); 

//Sintaxis objetos
let person = {
    nombre: "Genesis",
    age: 23,
    alias: "Risitas"
}

let {nombre, age, alias} = person;
console.log(nombre)
console.log(age)
console.log(alias)

let { nombre: nom, age: edad, alias: apodo, email="genesis17@getComputedStyle.net" } = person;
console.log(nom, edad, apodo, email)

let person2 = {
    nombre2: "Maria",
    altura: 1.65,
    edad2: 30,
    trabajo:{
        empresa: "Google",
        cargo: "Desarrolladora"
    }
}
let {nombre2, trabajo: {empresa, cargo}} = person2;
console.log(nombre2);
console.log(empresa);
console.log(cargo);

// Desestructuración durante la iteración

const countries = [
  ["Finland", "Helsinki"],
  ["Sweden", "Stockholm"],
  ["Norway", "Oslo"],
];

for(let [country,city] of countries)
    console.log("La capital de " + country + " es " + city);

function saludar({ nombre, edad }) {
  console.log(`Hola, mi nombre es ${nombre} y tengo ${edad} años.`);
}

//Propagacion-Spread (...)

//Sintaxis arrays

let myArray = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
let [num1, num2, num3, ...resto] = myArray
console.log(num1, num2, num3)
console.log(resto)

let myArray2 = [11, 12, 13]

let numeros = [...myArray, ...myArray2]

console.log(numeros)

let myArray3 = [...myArray2,14,15,16]

let person = {
    nombre: "Genesis",
    age: 23,
    alias: "Risitas"
}

let persona3 = {...person,email:"genesis17@getComputedStyle.net"}
console.log(persona3)


//spred en funciones flecha

let sumar =(...numeros) => {
    let resultado = 0;
    for (let numero of numeros) {
        resultado += numero;
    }
    return resultado;
}

console.log(sumar(1, 2, 3, 4, 5)); */

//Ejercicios

// 1. Usa desestructuración para extraer los dos primeros elementos de un array 


