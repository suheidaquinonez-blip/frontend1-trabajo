//  Operador ternario 

let logueado = false;

let mensaje = logueado
  ? "Bienvenido al sistema"
  : "Por favor inicie sesión";

console.log(mensaje);


//  Cine operador lógico y ternario 

let tieneBoleta1= true;
let edad1 = 17;
const EDAD_MINIMA = 18;

let aprobacion = (tieneBoleta1 && edad1 >= EDAD_MINIMA)
  ? "Puede ingresar a la función"
  : "No se le es permitido entrar";

console.log(aprobacion);


// ejercicio anterior pero con IF

let tieneBoleta = true;
let edad2 = 28;

if (tieneBoleta && edad2 >= EDAD_MINIMA) {
  console.log("Puede ingresar a la función");
} else {
  console.log("No se le es permitido entrar");
}


//  EJERCICIO SWITCH —  meses del año

let mesSeleccionado = 2; 

switch (mesSeleccionado) {
    case 1:
        console.log("Has seleccionado el mes de Enero.");
        break;
    case 2:
        console.log("Has seleccionado el mes de Febrero.");
        break;
    case 3:
        console.log("Has seleccionado el mes de Marzo.");
        break;
    case 4:
        console.log("Has seleccionado el mes de Abril.");
        break;
    case 5:
        console.log("Has seleccionado el mes de Mayo.");
        break;
    case 6:
        console.log("Has seleccionado el mes de Junio.");
        break;
    case 7:
        console.log("Has seleccionado el mes de Julio.");
        break;
    case 8:
        console.log("Has seleccionado el mes de Agosto.");
        break;
    case 9:
        console.log("Has seleccionado el mes de Septiembre.");
        break;
    case 10:
        console.log("Has seleccionado el mes de Octubre.");
        break;
    case 11:
        console.log("Has seleccionado el mes de Noviembre.");
        break;
    case 12:
        console.log("Has seleccionado el mes de Diciembre.");
        break;
    default:
        console.log("El número no es válido, intenta con uno del 1 al 12.");
        break;
}