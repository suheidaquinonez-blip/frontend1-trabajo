let cuenta = 0;

function aumentar() {
    cuenta++;
    document.getElementById("numero").innerHTML = cuenta;
    alerta();
}

function disminuir() {
    cuenta--;
    document.getElementById("numero").innerHTML = cuenta;
    alerta();
}

function reiniciar() {
    cuenta = 0;
    document.getElementById("numero").innerHTML = cuenta;
    document.getElementById("numero").style.color = "black";
    alerta();
}
  
// alert color rojo si llegamos a 10 ,si bajamos o subimos de 10 el color vuelve a un color normal
 function alerta() {
    if (cuenta === 10) {
        alert("El número es igual o mayor a 10");
        document.body.classList.add("alerta");
    }
    else {
        document.body.classList.remove("alerta");
    }
}
 