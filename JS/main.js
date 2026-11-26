//Declaración de constantes
const anioActual = new Date().getFullYear();

//Declaración de variables auxiliares
let edad = 0;
let imc = 0;

//Declaración de variables para almacenar los datos del usuario
let apellido = prompt("Ingrese su apellido:");
let nombre = prompt("Ingrese su nombre:");
let anioNacimiento = parseInt(prompt("Ingrese su año de nacimiento:"));
let peso = parseFloat(prompt("Ingrese su peso en kg:"));
let altura = parseFloat(prompt("Ingrese su altura en metros (para '173 cm' escriba '1.73'):"));

//Cálculo de la edad y el IMC
edad = anioActual - anioNacimiento;
imc = peso / (altura * altura);

//Mostrar los resultados al usuario
alert("Hola, " + nombre + " " + apellido + ". Tienes " + edad + " años.");
alert("Tu IMC es: " + imc.toFixed(2));