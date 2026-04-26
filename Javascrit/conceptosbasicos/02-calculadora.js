// Almacenar información del usuario
const nombreUsuario = "Mafe Correa"; 
let edad = 42;                        
const peso = 64;                      // Peso en kg
const altura = 1.60;                  // Altura en metros

//Calcula el IMC
// La fórmula es peso divido (altura al cuadrado)
const imc = peso / (altura ** 2);

// Calcular el estado 
let esMayorDeEdad = edad >= 18;

// Reporte 
console.log(`
--- REPORTE DE GIMNASIO ---
Usuario: ${nombreUsuario}
Edad: ${edad} años
¿Es mayor de edad?: ${esMayorDeEdad}
IMC calculado: ${imc.toFixed(2)}
---------------------------
`);