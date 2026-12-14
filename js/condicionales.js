/*let edad = Number(prompt("Introduce tu edad"));
if (edad >= 18) {
  alert("Eres mayor de edad");
}
console.log("Fin del programa");



let altura = Number(prompt("Introduce tu altura"));
if (altura >= 1.40) {
  alert("Tienes la altura mínima");
}

if (altura <= 1.40) {
  alert("No tienes la altura mínima");
}
console.log("Fin del programa");




let importe = Number(prompt("Introduce el importe de tu compra: "));
let descuento = 0;

if (importe>=100){
  alert("Aplica el descuento del 10%");
  descuento= (importe*0.1).toFixed(2);
}

let precioFinal = importe - descuento;
alert(`
    Importe original:${importe + "€"}
    Descuento aplicado:${descuento + "€"}
    Precio final:${precioFinal + "€"}

    `);





let numero = Number(prompt("Introduce un número entero: "));

//otra opcion://  (numero % 2 === 0)?console.log("Es par"):console.log("Es impar");


if (numero % 2 === 0) {
  console.log("Es par");
}

if (numero % 2 !== 0) {
  console.log("Es impar");
}

console.log (`
    Numero introducido:${numero}
    `)





let aleatorio = Math.floor(Math.random() * 5) + 1;
console.log(`Numero secreto: ${aleatorio}`);
let numero = Number(prompt("Adivina el numero:"));
if (numero==aleatorio){
  alert("Felicidades, está correcto");
}





let contraseña = prompt("Introduce una contraseña");

let contraseña2 = prompt("Introduce de nuevo tu contraseña");

if (contraseña=contraseña2) {
  alert("Contraseña confirmada");
}

let asistentes = Number(prompt("Cuantas pesonas hay en el interior:"));
let plazas = 80 - asistentes;

if (peronas >= 80) {
  alert("El aforo está completo");
} else {
  "quedan: " + plazas + "para completar el aforo";
}





let nombre = prompt("Indica tu nombre de usuario:");
let contrasena = prompt("Indica tu contraseña: ");

const CLAVE="12345";
if(contrasena===CLAVE){
alert("Hola, " +nombre");

    } else{alert("Acceso denegado")}






let nombre = prompt("Introduce el nombre del jugador");
let tiradaJugador = Math.floor(Math.random() * 6) + 1;
let tiradaOrdenador = Math.floor(Math.random() * 6) + 1;

if (tiradaJugador > tiradaOrdenador) {
  alert("Has ganado");
} else {
  alert("Has perdido");
}
console.log(`
    la puntuacion del jugador ha sido ${tiradaJugador}
    y la del ordenador ha sido ${tiradaOrdenador}
    `)

let numero = Number(prompt("Introduce un número: "));

if (numero == 0) {
  alert("El numero introducio es igual a 0 ");
} else if (numero < 0) {
  alert("El numero es negativo");
} else {
  alert("El numero es positivo");
}*/



let usuario = (prompt("Elige piedra, papel, o tijera"));

let numeroAleatorio= Math.floor(Math.random() *3) +1;
let eleccionOrdenador = "";




