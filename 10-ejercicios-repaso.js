 
 /*Promedio de notas

/*Crea una función que reciba un array de notas.
Usa for para sumarlas.
Devuelve el promedio.
Di si aprueba (>=3.0) o no

function promedioNotas(notas) {
    let suma = 0;
    for (let i = 0; i < notas.length; i++) {
        suma += notas[i];
    }
    let promedio = suma / notas.length;
    console.log("Promedio:", promedio);
    if (promedio >= 3.0) {
        console.log("Aprueba");
    } else {
        console.log("No aprueba");
    }
}

//1 Crea una función que reciba un nombre y muestre: Hola, ___ Bienvenido.

function saludar(nombre) {
    console.log(`Hola, ${nombre} Bienvenid@.`);
}
saludar("Mafe");*/

/* Crea una función que reciba dos números y retorne la suma.
function sumar(a, b) {
    return a + b;
}
console.log(sumar(8,9));*/

/*3 Crea una función que reciba dos números y retorne la resta.
function restar(a, b) {
    return a - b;
}
    console.log(restar(8,9));*/

/*4 Crea una función que reciba dos números y retorne el mayor.
function mayor(a, b) {
    return a > b ? a : b;
}
console.log(mayor(8,9));*/

/*5 Crea una función que reciba una palabra y cuente cuántas vocales tiene.
function contarVocales(palabra) {
    let vocales = "aeiouAEIOU";
    let contador = 0;
    for (let i = 0; i < palabra.length; i++) {
        if (vocales.includes(palabra[i])) {
            contador++;
        }
    }
    return contador;
}
console.log(contarVocales("Hola"));*/

/*6 Crea una función que reciba un array y un valor, y diga si el valor existe o no
function existeEnArray(array, valor) {
    let contador = 0;
    for (let i = 0; i < array.length; i++) {
        if (array[i] === valor) {
            contador++;
        }
    }
    return contador;
}
console.log(existeEnArray([1, 2, 3, 4, 5], 9));*/


/*7 Crea una función que reciba un número y muestre su tabla del 1 al 10
function tablaDelNumero(numero) {
    for (let i = 1; i <= 10; i++) {
        console.log(`${numero} x ${i} = ${numero * i}`);
    }
}

tablaDelNumero(7);*/

/*8 Crea una función que calcule el factorial de un número usando while.
function factorial(numero) {
    let resultado = 1;
    let i = 1;
    while (i <= numero) {
        resultado *= i;
        i++;
    }
    console.log(`El factorial de ${numero} es: ${resultado}`);
}

factorial(6);*/

//10 Crea una función que reciba un número y muestre si es par o impar.
function parOImpar(numero) {
    if (numero % 2 === 0) {
        console.log(`${numero} es par`);
    } else {
        console.log(`${numero} es impar`);
    }
}

parOImpar(7);
