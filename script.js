let nombre = prompt("¿Cuál es tu nombre?");
let nacimiento = prompt("¿En qué año naciste?");

nacimiento = parseInt(nacimiento);

let añoActual = new Date().getFullYear();

let edad = añoActual - nacimiento;
let mensaje = `Hola, ${nombre}. Tienes ${edad} años.`;
document.getElementById("resultado").textContent = mensaje;