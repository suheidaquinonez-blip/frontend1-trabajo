//1 Crea un objeto con 3 propiedades

let persona ={
    nombre: "Genesis",
    edad: 23,
    ciudad: "Rionegro"
}

//2. Accede y muestra su valor
console.log(persona.nombre);
console.log(persona.edad);
console.log(persona.ciudad);

//3. Agrega una nueva propiedad
persona.profesion = "Programadora";
console.log(persona.profesion);

//4. Elimina una de las 3 primeras propiedades
delete persona.ciudad;
console.log(persona.ciudad); 

//5. Agrega una función e invócala

persona.saludar = function() {
    console.log("Hola, soy " + this.nombre);
};
persona.saludar();

//6. Itera las propiedades del objeto
for (let clave in persona) {
    console.log(clave + ": " + persona[clave]);
}

//7. Crea un objeto anidado
let empresa = {
    nombre: "Golden Software",
    ubicacion: "Medellín",
}

//8. Accede y muestra el valor de las propiedades anidadas
console.log(empresa.nombre);
console.log(empresa.ubicacion);

//9. Comprueba si los dos objetos creados son iguales
console.log(persona === empresa)

//10. Comprueba si dos propiedades diferentes son iguales
console.log(persona.nombre === empresa.nombre); 

// Ejercicio práctico 

// Crea un objeto llamado "libro" con las siguientes propiedades:
// título, autor, año de publicación y género. 
// Luego, muestra cada una de las propiedades del libro en la consola.
let libro = {
    titulo: "La Vida de Genesis",
    autor: "Genesis Quiñonez",
    anoPublicacion: 2026,
    genero: "Novela"
};

console.log(libro.titulo);
console.log(libro.autor);
console.log(libro.anoPublicacion);
console.log(libro.genero); 

// Crea un objeto llamado "pelicula" con las siguientes propiedades: //
// título, director, año de estreno y género. //
// Luego, crea un método dentro del objeto que imprima una// 
// descripción completa de la película utilizando sus propiedades//
let pelicula = {
    titulo: "La Vida de Genesis",
    director: "Genesis Quiñonez",
    anoEstreno: 2026,
    genero: "Novela",
    descripcion() {
        console.log(`La película "${this.titulo}" fue dirigida por ${this.director},`);
        console.log(`su año de estreno es ${this.anoEstreno}`);
        console.log(`y es de género ${this.genero}.`);
    }
};

pelicula.descripcion();

//Ejercicios clases

// 1. Crea una clase que reciba dos propiedades
class Persona {
    constructor(nombre, apellido) {
        this.nombre   = nombre;
        this.apellido = apellido;
    }

// 2. Añade un método a la clase que utilice las propiedades
    presentarse() {
        return `Hola, me llamo ${this.nombre} ${this.apellido}.`;
    }
}

// 3. Muestra los valores de las propiedades e invoca a la función
const persona1 = new Persona("Genesis", "Quiñonez");
console.log(persona1.nombre);
console.log(persona1.apellido);
console.log(persona1.presentarse());

// 4. Añade un método estático a la primera clase
class PersonaConEstatico extends Persona {
    static bienvenida() {
        return "¡Bienvenido al registro de personas!";
    }
}

// 5. Haz uso del método estático
console.log(PersonaConEstatico.bienvenida());


// 6. Crea una clase que haga uso de herencia
class Estudiante extends Persona {
    constructor(nombre, apellido, carrera) {
        super(nombre, apellido);
        this.carrera = carrera;
    }

    estudiar() {
        return `${this.nombre} ${this.apellido} estudia ${this.carrera}.`;
    }
}

const estudiante1 = new Estudiante("Carlos", "Pérez", "Ingeniería");
console.log(estudiante1.presentarse());
console.log(estudiante1.estudiar());


// 7. Crea una clase que haga uso de getters y setters
// 8. Modifica la clase con getters y setters para que use propiedades privadas
class Empleado {
    #nombre;
    #salario;

    constructor(nombre, salario) {
        this.#nombre  = nombre;
        this.#salario = salario;
    }

    get nombre()  { return this.#nombre;  }
    get salario() { return this.#salario; }

    set nombre(nuevoNombre) {
        if (nuevoNombre.trim() === "") {
            console.log("El nombre no puede estar vacío.");
        } else {
            this.#nombre = nuevoNombre;
        }
    }

    set salario(nuevoSalario) {
        if (nuevoSalario < 0) {
            console.log("El salario no puede ser negativo.");
        } else {
            this.#salario = nuevoSalario;
        }
    }
}

// 9. Utiliza los get y set y muestra sus valores
const empleado1 = new Empleado("Laura", 2500);
console.log(empleado1.nombre);
console.log(empleado1.salario);
empleado1.nombre  = "Sofía";
empleado1.salario = 3000;
console.log(empleado1.nombre);
console.log(empleado1.salario);
empleado1.salario = -100;


// 10. Sobrescribe un método de una clase que utilice herencia
// y haz uso de super para llamar al método original
class Docente extends Estudiante {
    constructor(nombre, apellido, materia) {
        super(nombre, apellido, "Educación");
        this.materia = materia;
    }

    estudiar() {
        const original = super.estudiar();
        return `${original} ¡Y además enseña ${this.materia}!`;
    }
}

const docente1 = new Docente("Ana", "García", "Matemáticas");
console.log(docente1.estudiar());
console.log(docente1.presentarse());

// Retos
// 1. Crea una clase llamada "Libro" con las siguientes propiedades: título, autor, año de publicación y género. 
class Libro {
    constructor(titulo, autor, anoPublicacion, genero) {
        this.titulo = titulo;
        this.autor = autor;
        this.anoPublicacion = anoPublicacion;
        this.genero = genero;
    }
}
// Luego, crea un método dentro de la clase que imprima una descripción completa del libro utilizando sus propiedades.
Libro.prototype.descripcion = function() {
    return `El libro "${this.titulo}" 
    fue escrito por ${this.autor}, 
    publicado en el año ${this.anoPublicacion} 
    y pertenece al género ${this.genero}.`;
}
const libro1 = new Libro("La Vida de Genesis", "Genesis Quiñonez", 2026, "Novela");
console.log(libro1.descripcion());

//2. Crea una clase llamada "Película" con las siguientes propiedades: título, director, año de estreno y género.
class Pelicula {
    constructor(titulo, director, anoEstreno, genero) {
        this.titulo = titulo;
        this.director = director;
        this.anoEstreno = anoEstreno;
        this.genero = genero;
    }
}
// Luego, crea un método dentro de la clase que imprima una descripción completa de la película utilizando sus propiedades.
Pelicula.prototype.descripcion = function() {
    return `La película "${this.titulo}" 
    fue dirigida por ${this.director}, 
    estrenada en el año ${this.anoEstreno} 
    y pertenece al género ${this.genero}.`;
}

const Pelicula = new Pelicula("La Vida de Genesis", "Genesis Quiñonez", 2026, "Novela");
console.log(pelicula.descripcion());

