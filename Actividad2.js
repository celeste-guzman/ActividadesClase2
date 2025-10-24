// Ejercicio 2: Conversión de Objetos JavaScript a JSON  
// 1.En la misma carpeta clase2, crea un nuevo archivo llamado 
// actividad2.js.  
// 2.Crea un objeto en JavaScript que represente a un estudiante con las 
// siguientes propiedades: nombre, edad, curso, notas (un array de 
// números). 
// Instrucciones: 
// • Convierte este objeto a una cadena JSON usando JSON.stringify(). 
// • Muestra la cadena JSON en la consola. 
// • Luego, convierte la cadena JSON de nuevo a un objeto utilizando 
// JSON.parse() y muestra el objeto en la consola. 

let estudiante = {
    nombre: 'Celeste Guzmán',
    edad: 27,
    curso: 'Desarrollo web Back-end',
    notas: [6, 7, 8, 9]
};

let estudianteJSON = JSON.stringify(estudiante);

console.log('Cadena JSON: ');
console.log(estudianteJSON);

let estudianteObjeto = JSON.parse(estudianteJSON);

console.log('Objeto convertido nuevamente: ');
console.log(estudianteObjeto);