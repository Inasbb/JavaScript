


/*let texto = prompt("Introduce una texto");
let minusculas= frase.toLowerCase();
let mayuscula= frase.toUpperCase();

console.log(texto.length);
console.log ("minusculas:" + minusculas);
console.log ("mayuscula:" + mayuscula);
console.log(texto.charAt(0));
console.log(texto[texto.length-1]);
let nombre = prompt("Introduce tu nombre");
let apellido = prompt("Introduce tu apellido");
let localidad = prompt("Introduce tu localidad");

console.log("Tu nombre es:" + nombre.trim().toUpperCase())
console.log("Tu apellido es:" + apellido.trim().toUpperCase())
console.log("Tu localidad es:" + localidad.trim().toUpperCase())



let nombre=prompt("¿Cómo te llamas?");
let primerapellido=prompt("¿Primerapellido?");
let segundoapellido=prompt("¿Segundoapellido?");

console.log("Nombre:" + nombre);
console.log("Primer apellido:" + Primerapellido);
console.log("Segundo apellido:" + Segundoapellido);
console.log("Iniciales:" + nombre.trim().charAt(0) + "." + primerapellido.trim().charAt(0) + "."
+ segundoapellido.trim().charAt(0));


let nombre = prompt("Introduce tu nombre");
let apellido = prompt("Introduce tu apellido");
let usuario= nombre.trim().substring(0,3) + apellido.trim().substring(0,3);



console.log("Usuario:" + usuario.toLowerCase());


****let palabra = prompt("Introduce una palabra");******/


/*let tarjeta = prompt("Indique el número de au tarjeta de creditos: ");
let numeroSecreto="************" +tarjeta.substring(12); (son dos opciones esta o la de abajo)
let numeroSecreto="*".repeat(12)+tarjeta.slice(-4);
console.log("El número de tarjeta es:" +numeroSecreto);

let producto = prompt("Indica nombre del producto").trim();
let categoria = prompt("Indica categoría del producto").trim();

let pro=producto.toUpperCase().substring(0,3);
let cat=categoria.toUpperCase().substring(0,3);

let n1=Math.floor(Math.random()*10);
let n2=Math.floor(Math.random()*10);
let n3=Math.floor(Math.random()*10);
let n4=Math.floor(Math.random()*10);


console.log(pro+"-"+cat+"-"+n1+n2+n3+n4);


let nombre=prompt("Nombre del destinatario");
let tipoFlor= prompt("¿Qué tipo de flor es?")
let precioFlor= Number(prompt("¿Qué precio tiene cada flor?"));
let numeroFlores=Number(prompt("¿Cuántas flores quiere?"));
const ENVOLTORIO=2.5;
let precioFinal=(numeroFlores*precioFlor+ENVOLTORIO);

console.log(`
    
    ===========================
    PEDIDIO FLORES
    ===========================

    Para: ${nombre.toUpperCase()}
    Tipo de flor: ${tipoFlor.charAt(0).toUpperCase()+tipoFlor.substring(1).toLowerCase()}
    Número de flores: ${numeroFlores}
    Precio por flor: ${precioFlor}€
    Envoltorio: ${ENVOLTORIO}€
    ----------------------------
    Total del pedido: ${(numeroFlores*precioFlor+ENVOLTORIO).toFixed(2)}€
    =============================
    
    `)*/


let nombre=prompt("Nombre del lector/a");
let tituloLibro=prompt("¿Qué tipo de libro es?");
let autor=prompt("¿Qué autor/a es?");
let paginas=Number (prompt("¿Cuántas páginas hay?"));


let nom=nombre.toUpperCase().substring(0,3);
let tit=tituloLibro.toUpperCase().substring(0,3);

let n1=Math.floor(Math.random()*3);
let n2=Math.floor(Math.random()*3);
let n3=Math.floor(Math.random()*3);

let codigo =nom+tit

console.log(nom+"-"+tit+"-"+n1+n2+n3);
console.log(`
    ===========================
    PRÉSTAMO
    ===========================
    Lector/a: ${nombre.toUpperCase()}
    Titulo: ${tituloLibro.charAt(0).toUpperCase()+tituloLibro.substring(1).toLowerCase()}
    Autor: ${autor}
    Número de páginas: ${paginas}
    Código de préstamo: ${CODIGO}
    ----------------------------
    Duración: ${(paginas*paginasDiarias+CODIGO).toFixed(2)}
    Páginas diarias:
    =============================
    
    `)











