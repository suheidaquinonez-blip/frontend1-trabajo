//comentario en una sola linea 
/*creamos comentarios 
en varias lineas*/

//texto
let nombre ="mafe"
let apellido ="correa"

//numeros
let age = 20
let height = 8.2

//boleanos
let isAdulta = false
let isNiña = true

//operadores aritmeticos

let a =5
let b =10
console.log(a + b) //suma
console.log(a - b) //resta
console.log(a * b) //mutiplicacion
console.log(a / b) //dvision

console.log(a % b) //modulo
console.log(a ** b) //exponente

a++ // incremento
console.log(a)

b-- //decremento
console.log(b)



//Imprimir el valor
console.log(nombre, age, isAdulta); 

//Imprimir el tipo de dato 
console.log(typeof nombre);   // string
console.log(typeof age);      // number
console.log(typeof isAdulta); // boolean

// Modificar por el MISMO tipo
nombre = "Lucía";
age = 30;

// Modificar por DISTINTO tipo 
isAdulta = "Ya no soy booleano, ahora soy texto"; 
console.log(isAdulta, typeof isAdulta);

// Declarar constantes
const ciudad = "Medellín";
const dni = 123456;


