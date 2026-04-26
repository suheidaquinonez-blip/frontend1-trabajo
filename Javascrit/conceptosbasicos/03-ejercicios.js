/* 1. Concatena dos cadenas de texto*/
let texto1 = "Hola,";
let texto2 = "soy Mafe!";

let resultado = texto1 + texto2;
console.log(resultado);

/*2. Muestra la longitud de una cadena de texto*/
let texto = "Programación";
console.log(texto.length);

/*3. Muestra el primer y último carácter de un string*/
let primerCaracter = resultado.charAt(0);
let ultimoCaracter = resultado.charAt(14);

console.log("Primer caracter:", primerCaracter);
console.log("Ultimo caracter:", ultimoCaracter);

/*4. convierte a mayusculas y minusculas un string */
 
console.log(texto1 + texto2.toUpperCase ());
console.log (texto1 + texto2.toLowerCase ())

/*5. crea una cadena de texto en varias lineas*/

console.log (`haci se realiza 
una cadena en varias lineas`)

/*6. interpola el valor de una variable en un string*/

const edad = 16;
const saludo = `Hola, ${texto2} y tengo ${edad} años.`;
console.log(saludo); 

/*7. remplaza todos los espacios en blanco de un string por guiones*/

let frase = "Hoy es un dia genial, vamos a brillar";
const remplazar = frase.replaceAll(" ", "-");
console.log(remplazar); 

/*8. comprueba si una cadena de texto contiene una palabra concreta*/

console.log(Message.includes("genial"))

/*9. comprueba si dos strings son iguales*/

let n1 = 5
let n2 = 6
let comparacion = n1 === n2 
console.log (comparacion)

/*10.comprueba si dos strings tiene la misma longitud */

console.log(texto1.length === texto2.length)








