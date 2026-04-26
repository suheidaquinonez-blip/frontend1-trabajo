let cuenta = 0;

function aumentar() {
    cuenta++;
    document.getElementById("numero").innerHTML = cuenta;
    alerta();
}

const disminuir = () => {
    cuenta--;
    document.getElementById("numero").innerHTML = cuenta;
    alerta();
}

const reiniciar = () => {
    cuenta = 0;
    document.getElementById("numero").innerHTML = cuenta;
    document.getElementById("numero").style.color = "black";
    alerta();
}
  
// alert color rojo si el numero es mayor a 10
 function alerta() {
    if (cuenta === 10) {
        alert("El número es igual o mayor a 10");
        document.body.classList.add("alerta");
    }
    else {
        document.body.classList.remove("alerta");
    }
}
 