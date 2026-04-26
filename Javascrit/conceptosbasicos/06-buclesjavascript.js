//alert("hola, esto se esta ejecutando desde 06-buclesjavascript.js")


/*let i = 1;
while (i<= 10) {
    document.write(i + "<br>");
    i++

}*/

/*let limite = Number(prompt("ingrese hasta que numero quire ccontar."));
let j = 2;
while (j <= limite) {
    document.write(j + "<br>");
    j++;
}*/

//numeros del 10 al 1 usando while

/*let numero = 1;
let k = 10;
while (k >= numero) {
    document.write(k + "<br>");
    k--
}*/

//numeros pares del 2 al 20

/*let numero2 = 20;
let g = 2;
while (g <= numero2) {
    document.write(i + "<br>");
    g += 2;
}*/


//Suma de los numeros del 1 al 100

/*let numero3 = 100;
let l = 1
let suma = 0;
while (l <= numero3) {
    suma += l;
    l++;
}
document.write("La suma es: " + suma); */


/*i=6
do{
   document.write('hola ${i} <br>')
   i++

} while (i<5);

document.write("saliste");*/


/*do{
    numero=Number(prompt("ingrese un numero mayor que 10:"));
} while (numero<=10);

document.write("numero valido: + numero");*/


//Numeros del 1 al 100 con do...while



/*let i=1;
do{
    document.write(i+"<br>");
    i++;
}while(i<=100);*/


//Simula un menu que se repita hasta que la opcion elegida sea 3

/*let opcion;
do{
    opcion=Number(prompt("Ingrese una opcion: \n1. Inicio \n2. Sobre nosotros \n3. Salir"));
    switch(opcion){
        case 1:
            document.write("Elegiste la opcion 1<br>");
            break;
        case 2:
            document.write("Elegiste la opcion 2<br>");
            break;
        case 3:
            document.write("Saliendo del menu<br>");
            break;
        default:
            document.write("Opcion no valida<br>");
    }
}while(opcion!=3);*/


//Pide un numero mayor que 10 (simulando hasta que sea valido)

/*let numero;
do{
    numero=Number(prompt("Ingrese un numero mayor que 10:"));
}
while(numero<=10);
document.write("numero valido");*/


//muestra la tabla del 7

/*document.write("Tabla del 7" + " ");

for (let i = 1; i <= 10; i++) {
    let resultado = 7 * i;
    document.write("7 x " + i + " = " + resultado + "<br>");

}*/

document.write("Números Impares del 1 al 50" + " ");

for (let i = 1; i <= 50; i++) {
   
 if (i % 2 !== 0) {
        document.write(i + " - ");
    }
}
