// Ejercicio 4: Gestión de Estudiantes 
// Instrucciones 
// 1. Dentro de la carpeta clase2/ejercicio4, crea dos archivos: 
// o estudiantes.js 
// o gestionEstudiantes.js 
// 2. En estudiantes.js: 
// o Crea un array de objetos que represente una lista de 
// estudiantes. 
// o Cada estudiante debe tener las propiedades: nombre, edad, 
// curso y notas (un array de números). 
// o Exporta este array usando module.exports. 
// 3. En gestionEstudiantes.js: 
// o Importa el array desde estudiantes.js. 
// o Muestra en la consola los nombres de todos los estudiantes. 
// o Calcula y muestra el promedio de notas de un estudiante 
// específico. 
// o Agrega un nuevo estudiante al array y muestra el array 
// actualizado en formato JSON.

const estudiantes = require('./estudiantes');

console.log('Lista de estudiantes: ');
estudiantes.forEach(estudiante => console.log('- ' + estudiante.nombre));

const estudianteBuscado = estudiantes.find(estudiante => estudiante.nombre === 'Alejandra Namuncurá');
if (estudianteBuscado) {
    const promedio = estudianteBuscado.notas.reduce((a, b) => a + b, 0) / estudianteBuscado.notas.length;
    console.log(`\nPromedio de notas de ${estudianteBuscado.nombre}: ${promedio.toFixed()}`);
} else {
    console.log('Estudiante no encontrado.');
}

const nuevoEstudiante = {
    nombre: 'Amanda Guzmán',
    edad: 19,
    curso: 'Diseño Gráfico',
    notas: [7, 8, 9, 10]
};
estudiantes.push(nuevoEstudiante);

console.log('\nLista actualizada de estudiantes: ');
console.log(JSON.stringify(estudiantes, null, 2));