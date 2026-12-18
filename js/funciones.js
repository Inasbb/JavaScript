/*function saludar(nombre) {
  console.log("¡Hola! " + nombre + " bienvenida");
}

saludar("Inas");




function saludar(nombre) {
  console.log("¡Hola! " + nombre + " bienvenida");
}
let miNombre=prompt("Dime tu nombre");
saludar(miNombre);






mostrarCabecera("CABECERA");

function mostrarCabecera(estado) {
  console.log(`
    
    ===============================
              ${estado}
    ===============================

        `);
}

mostrarCabecera("PIE");






function lanzarDado() {
  console.log(Math.floor(Math.random() * 6) + 1);
}

for (let i = 1; i <= 5; i++) {
  lanzarDado();
}*/



let numero1;
let numero2;

switch(opcion){
    case 1:
        let numero1=Number(prompt("Dime un numero"));
        let numero2=Number(prompt("Dime el segundo numero"))

        sumar(numero1,numero2);
        break;

    case 2:
        restar();
        break;

    case 3:
        multiplicar();
        break;

    case 4:
        dividir();
        break;


}







function sumar(a,b){
alert(`La suma de los numero es: ${a+b} `)
}

function restar(a,b){
alert(`La resta de los numero es: ${a-b} `)
}

function multiplicar(a,b){
alert(`La multiplicación de los numero es: ${a*b} `)
}

function dividir(a,b){

    if(b===0){
        alert("No se puede dividir entre cero")
    } else { alert(`La división de los numero es: ${a/b} `)
}
}