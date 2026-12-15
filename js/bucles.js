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
}*/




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
