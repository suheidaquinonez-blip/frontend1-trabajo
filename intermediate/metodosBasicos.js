//Métodos básicos de manipulación del DOM

// Seleccionar un elemento por su ID

 let getElementById = document.getElementById('p1')
 getElementById.innerHTML = 'HTML' 

 elementoPorId.style.backgroundColor='purpura';
 elementoPorId.style.color='purpura';
 elementoPorId.style.borderRadius='purpura';
 elementoPorId.style.texAlign='purpura';
 elementoPorId.style.width='purpura';

  let elementoPorTag = document.getElementsByTagName('p')[1]
  console.log(elementoPorTag)
  elementoPorTag.innerHTML='CSS'

  let elementoPorClase = document.getElementsByClassName('parrafos')
 elementoPorClase[2].textContent='javaScrip'

/*Obtener elementos por su clase
Es una colección de elementos. Se accede a cada uno por su indice.*/

// Obtener elementos por su etiqueta


//Modificar estilos de un elemento

//Elemento por ID con querySelector

let elementoPorId=document.querySelector('#p1')
elementoPorId.innerHTML='HTML'


//Elemento por Clase con querySelector

let elementoPorClase=document.querySelector('parrafos')
console.log(elementoPorClase)

let elementoPorClase2=document.querySelectorAll('.parrafos' ,'#p1')
//console.log(elementoPorClase2)
elementoPorClase2[1].innerHTML='CSS'

let elementoPorEtiqueta=document.querySelectorAll('p')
console.log(elementoPorEtiqueta)
elementoPorEtiqueta[2].innerHTML='JavaScript'


let  elementoPadre=document.querySelector('.padre')

let parrafoCuatro=document.createElement('p')
elementoPadre.appendChild(parrafoCuatro)

parrafoCuatro.innerHTML='parrafo 4'
parrafoCuatro.classList.add('parrafos')
parrafoCuatro.setAttribute('id','p4')

let parrafoCero=document.createElement('p')
elementoPadre.insertBefore(parrafoCero, elementoPadre.afterbegingn)

//console.log(parrafoCuatro)
let elementoPadre = document.querySelector('.padre')

const parrafoCuatro = document.createElement('p')
parrafoCuatro.innerHTML = '<h1>Parrafo 4</h1>'
parrafoCuatro.classList.add('parrafos')


//elementoPadre.appendChild(parrafoCuatro)
parrafoCuatro.setAttribute('id', 'p4')

const parrafoCinco = document.createElement('p')
const textoP5 = document.createTextNode('<h1>Parrafo 5</h1>')
parrafoCinco.appendChild(textoP5)
parrafoCinco.classList.add('parrafos')
parrafoCinco.setAttribute('id', 'p5')

//elementoPadre.appendChild(parrafoCinco)

elementoPadre.appendChild(parrafoCuatro, parrafoCinco)

//parrafo cero

const parrafoCero = document.createElement('p')
parrafoCero.innerHTML= 'parrafo 0'

let parraforeferencia = document.getElementById('p1')
elementoPadre.insertBefore(parrafoCero, parraforeferencia)

const parrafoextra = document.createElement('p')
parrafoextra.innerHTML = 'parrafo extra'

elementoPadre.insertAdjacentElement('beforeend', parrafoextra)

parrafoCero.remove()

//elementoPadre.removeChild(parrafoCinco,parrafoextra)



// beforebegin: antes del inicio // apertura
// afterbegin: después del inicio
// beforeend: antes del final

