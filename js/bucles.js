/*let numero = 1;

while (numero <= 5) {
  console.log(numero);
  numero++;
}





let nota = Number(prompt("Introduce una nota entre 0 y 10"));

while (isNaN(nota) || nota < 0 || nota > 10) {
  alert("La nota introducida no es válida");
  nota = Number(prompt("Introduce nuevamente la nota"));
}

alert(`La nota introducida es ${nota}`);





let numero = Number(prompt("Introduce un número entero"));

while(numero>=0){
  console.log(numero);
  numero--;
}
console.log("¡Desplege!");






let numero = 2

while(numero<=50){
  console.log(numero);
  numero+=2;

}

let numero = Number(prompt("Introduce un número"));
let contador = 0;

while (contador <= 10) {
  console.log(`${numero} X ${contador} = ${numero*contador}`);
}






let numero = Number(prompt("Introduce un número"));
let contador = 1;
let suma = 0;

while (contador <= numero) {
  suma += contador;
  contador++;
}

console.log(`Numero introducido: ${numero}
    Suma total: ${suma}
    
    `);

const PASS = "contraseña";
let passUsuario = prompt("Introduce la contraseña");
let contador = 3;

while (passUsuario !== PASS && contador > 0) {
  alert(
    `Contraseña incorrecta. Vuelve a repetir. Quedan ${contador} intentos.`,
  );
  passUsuario = prompt(`Introduce la contraseña de nuevo.`);
  contador--;
}

if (passUsuario == PASS) {
  alert("Acceso autorizado");
} else {
  alert("Agotaste los intentos");
}






let nombre = prompt("Dime tu nombre");
let numeroNotas = Number(prompt("¿Cuántas notas me vas a dar?"));
let nota;
let sumatorio=0;
let posicion=1;

while (posicion<=numeroNotas){
  nota=Number(prompt("Ingresa la nota: "));
  alert(`Nota ${posicion}: ${nota}`)
  sumatorio+=nota;
  posicion++;
}

let media=sumatorio/numeroNotas;
alert(`nota media ${media.toFixed(2)}`)


document.getElementById("nombrehtml").textContent=nombre;
document.getElementById("nota").textContent="Tengo "+numeroNotas+" notas";
document.getElementById("media").textContent=media.toFixed(2);







let contrasena;

do {
  contrasena = prompt("Introduce una contraseña; de 8 caracteres: ");
  if (contrasena !== null && contrasena.length > 8) {
    alert("Bienvenido");
  }
} while (contrasena !== null || contrasena.length < 8);

if (contrasena === null) {
  alert("No ha introducido ningun valor");
}






let lanzamiento = 0;
let suma = 0;

console.log(`0------> Cara
  1------> Cruz
  
  `);

do {
  lanzamiento = Math.floor(Math.random() * 2);
  suma + 1;
  if (lanzamiento === 0) {
    console.log(`Salida de lanzamiento ${suma}: Cara`);
  } else {
    console.log(`Salida de lanzamiento ${suma}: Cruz`);
  }
} while (lanzamiento != 1);







let nombre;
let precio;
let contador=0;
let acumulador=0;

do{
  nombre=prompt("introduzca el nombre del producto");
  precio=Number(prompt("Introduzca su precio"));
  contador++;
  acumulador=acumulador+precio;
  continuar = confirm("¿Deseas continuar con más productos?");

  if (continuar) {
    alert("Has decidido continuar");
  } else {alert("Has cancelado la operción");

  }
} while(continuar);

alert(`productos adquiridos ${contador} precio total: ${acumulador}`);






let nombre;
let precio;
let contador=0;
let acumulador=0;

do{
  nombre=prompt("introduzca el nombre del producto");
  precio=Number(prompt("Introduzca su precio"));
  contador++;
  acumulador=acumulador+precio;
  continuar = confirm("¿Deseas continuar con más productos?");
  document.getElementById("compra").innerHTML+=`<p>${nombre}: ${precio.toFixed(2)}</p>`

} while(continuar);

  document.getElementById("compra").innerHTML+=`<p>==============================</p>
  <P> Total de productos: ${contador}</p>
  <p> Total precio : ${acumulador}</p>`






let contador = 5;
let secreto = Math.floor(Math.random() * 20) + 1;
alert(secreto);
let introducido;



do {
  introducido = prompt("Dime un número entre 1 y 20: ");
console.log(introducido);


  
  if (introducido !== null) {
    contador--;
    if(introducido < secreto) {
    alert(`El numero secreto es menor. Te quedan ${intentos} intentos`);
  } else if (introducido < secreto) {
    alert(`El numero secreto es mayor Te quedan ${intentos} intentos`);
  } else {
    alert("Lo adivinaste");
  }
} while (introducido !== null && contador > 0 && introducido != secreto)};



for (let i = 1; i <= 5; i++) {
  console.log(i);

}

let palabra = "JavaScript";
for (let i = 0; i < palabra.length; i++) {
  console.log(`Posición ${i} ${palabra.charAt(i)}`);
}


for (let i=0; i<=100;i+=3) {
  console.log(i);

}





let numero = Number(prompt("Dime un numero positivo: "));

if (numero>0){

console.log("Numero | Cuadrado | Cubo");

for (let i=1; i <= numero; i++) {

let cuadrado= i**2
let cubo= i**3
console.log(i+"|"+cuadrado+"|"+cubo)

}
} else { console.log("Introduce un numero positivo")}*/






let numero = parseInt(prompt("Introduce un número entero entre 0 y 10"));
let factoial = 1;
if (numero == 0) {
  console.log(`${numero}!=1`);
}
if (numero >= 0 && numero < 11) {
  for (let i = 1; i <= numero; i++) {
    factoial *= i;
    console.log(`${numero}!= ${i}`);
    alert(`El factorial de ${numero} =${factoial}`);
  }
  console.log(`${numero}!=${factoial}`);
} else {
  console.log("No has introducido un numero correcto");
}
