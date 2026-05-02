
const boton=document.querySelector("button");
//boton.addEventListener("click", saludar ());

 /*function saludar() {
    console.log("Hola mundo");
 }

 boton.addEventListener("mouseover", function() {
   boton.style.backgroundColor = "red";
   });

   boton.removeEventListener("mouseover", function() {
      boton.style.backgroundColor = "red";
      });

      boton.addEventListener("contextmenu", saludar);*/
      
      boton.addEventListener("dblclick", saludar);

      function saludar(evento) {
         console.log("Hola mundo");
      }

 /*boton.ouclick = function() {
    console.log("hola mundo");
    }*/

