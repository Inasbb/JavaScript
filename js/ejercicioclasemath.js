/*console.log(Math.PI);
console.log(Math.sqrt(25));

console.log(Math.pow(2,3));
console.log(2 ** 3);
console.log(Math.sqrt(25))
console.log(Math.max(10, 25, 8, 17))
console.log(Math.min(10, 25, 8, 17))
console.log(Math.round(4.2));
console.log(Math.floor(4.2));
console.log(Math.trunc(4.8))
console.log(Math.trunc(-4.8))
console.log(Math.random()*10);
let numero = Math.floor(Math.random() * 10);
console.log(numero);

let dado = Math.floor(Math.random() * 6) + 1;
console.log(dado);

Math.floor(Math.random() * (maximo - minimo + 1)) + minimo;


let minimo = 20
let maximo = 50
let numero = Math.floor(Math.random() * (maximo - minimo + 1)) + minimo
console.log(numero);

let numero = 12.56789;

console.log(numero.toFixed(0));
console.log(numero.toFixed(1));
console.log(numero.toFixed(2));
console.log(numero.toFixed(3));

let precio = 12.5;
console.log("Precio: " + precio.toFixed(2) + " €")

let numero = Number(prompt("Dame un número decimal"))
console.log("Ejemplo de resultado:");
console.log("Numero original:" +numero);
console.log("Math.round():" + Math.round(numero));
console.log("Math.floor():" + Math.floor(numero));
console.log("Math.ceil():" + Math.ceil(numero));
console.log("Math.trunc():" + Math.trunc(numero));

let numero = Number(prompt("Introduce un número"));
console.log("Ejemplo resultado");
console.log("Numero:"+ numero);
console.log("Cuadrado:" +Math.pow(numero,2));
console.log("Cubo:" +Math.pow(numero,3));
console.log("Raíz cuadrada:" +Math.sqrt(numero).toFixed(2));
console.log("Raíz cúbica:" +Math.cbrt(numero).toFixed(2));


let nombre = prompt("Nombre del alumno/a:");

let nota1= Number(prompt("Indica la primera nota"));
let nota2= Number(prompt("Indica la segunda nota"));
let nota3= Number(prompt("Indica la tercera nota"));
let nota4= Number(prompt("Indica la cuarta nota"));
let alta=Math.max(nota1,nota2,nota3,nota4)
let baja=Math.min(nota1,nota2,nota3,nota4)


console.log ("=====CALIFICACIONES=====");

console.log ("Alumno/a: "+nombre)
console.log("Nota máxima:" +alta)
console.log("Nota minima:" +baja)

let media=(nota1,nota2,nota3,nota4)/4;
console.log("Diferencia:" +(alta-baja))
console.log("Media" +media.toFixed(2))


let tempCordoba = Number(prompt("¿Qué temperatura hay en Córdoba"));
let tempGranada = Number(prompt("¿Qué temperatura hay en Granada"));

console.log("Ejemplo de resultado")
console.log("Temperatura de Córdoba" +tempCordoba);
console.log("Temperatura de Granada" +tempGranada);
console.log("Diferencia:"+Math.abs(tempCordoba-tempGranada));

let numero1=Math.floor(Math.random()*6)+1;
let numero2=Math.floor(Math.random()*6)+1;
let numero3=Math.floor(Math.random()*6)+1;

console.log("Ejemplo de resultado");
console.log("Primero dado:" +numero1);
console.log("Segundo dado:" +numero2);
console.log("Tercero dado:" +numero3);

console.log("Puntuación total: "+(numero1+numero2+numero3));
console.log("Valor Máximo:" +Math.max(+numero1+numero2+numero3));
console.log("Valor Minimo:" +Math.min(+numero1+numero2+numero3));


let masAlto = Number(prompt("Dimer el numero más alto"))
let masBajo = Number(prompt("Dimer el numero más bajo"))

let uno = Math.floor(Math.random() * (masAlto - masBajo + 1)) + masBajo;
let dos = Math.floor(Math.random() * (masAlto - masBajo + 1)) + masBajo;
let tres = Math.floor(Math.random() * (masAlto - masBajo + 1)) + masBajo;

console.log(uno)
console.log(dos)
console.log(tres)

let plazaAutobus=50;
let personas= Number(prompt("¿Cuantas personas irán a la excursión"));
let numeroAutobuses= Math.ceil(personas/plazaAutobus);
let plazasTotales=numeroAutobuses*plazasAutobus;
let plazasLibres=plazasTotales-personas;

console.log("Plazas del autobus:" + plazasAutobus);
console.log("Personas que van a la excursión" + personas);
console.log("Número de autobús necesario" + numeroAutobuses);
console.log("Plazas Totales:" + plazasTotales);
console.log("Plazas libres" + plazasLibres);*/


let segundos = Number(prompt("Dime un número de segundos entero"))
let minutos = Math.floor(segundos/60);
let segundosrestantes = segundos%60;
let horas = Math.floor(minutos/60);
let minutosrestantes = minutos%60;

console.log ("Horas:" + horas)
console.log ("Minutos:" + minutosrestantes);
console.log ("Segundos:" +segundosrestantes);








