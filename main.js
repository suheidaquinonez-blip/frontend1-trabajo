//cree las variables
const agregartarea = document.getElementById('userImpur');
const input = agregartarea.querySelector('input[type="text"]');
const lista = document.getElementById('listContainer');
const status = document.getElementById('status');

//funcion para agregar tareas
agregartarea.addEventListener('submit', function(e) {

//guarda el texto que escribió el usuario temporalmente
    const texto = input.value.trim();
    if (!texto) return;

    //crea una variable div nuevo en la memoria ,que solo existe en ella ,hasta que se le asigne un espacio.
    const div = document.createElement('div'); 
    div.className = 'task-container';//

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.addEventListener('change', actualizar);  

//es la etiqueta visual que aparece en pantalla
    const label = document.createElement('label');
    label.textContent = texto;

    const img = document.createElement('img');
    img.src = './img/bote-de-basura.png';
    img.addEventListener('click', function() {      
        div.remove();
        actualizar();
    });
//cree un elemento dentro de otro en orden.
    div.appendChild(checkbox);
    div.appendChild(label);
    div.appendChild(img);
    lista.appendChild(div);//meto el elemento completo en listContainer

    input.value = '';s
    actualizar();
});

//funcion para actualizar el estado de las tareas
function actualizar() {
    const total = lista.querySelectorAll('.task-container').length;
    const comp = lista.querySelectorAll('input:checked').length;
    status.textContent = 'Tareas pendientes: ' + (total - comp) + '  Tareas completadas: ' + comp;
}

actualizar();