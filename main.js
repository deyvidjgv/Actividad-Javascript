//definir el objeto personas con sus propiedades basicas

const person = {
    nombre: "Juan",
    edad: 23,
    altura: 1.75,
    peso: "70kg"
}

console.log(person);

const persona = {
    nombre: "Juan",
    edad: 23,
    altura: 1.68,
    peso: "60 kg",
    
    // definimos el método (comportamiento) caminar
    caminar() {
        console.log("Estoy caminando");
    }
};


// llamamos al método usando el punto (.)
persona.caminar();


const personaJSON = JSON.stringify(persona);


console.log(personaJSON);

//un arreglo
//creamos una colección de empleados usando objetos dentro de un arreglo
const listaEmpleados = [
    { nombre: "Juan Pérez", apellido: "López" },
    { nombre: "Ana", apellido: "González" },
    { nombre: "Pedro", apellido: "Sánchez" }
];

console.log(listaEmpleados);

// Usamos indexOf() 
const frutas = ["Manzana", "Banana", "Naranja"];
const posicionManzana = frutas.indexOf("Manzana");

console.log(posicionManzana);



//metodo find

const edades = [25, 30, 18, 15];
const primerMenor = edades.find(edad => edad < 20);


console.log(primerMenor);

