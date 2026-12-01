import {crearParrafo,crearLabel,crearTextarea,crearBoton,crearDiv } from "../libreriaNodos/libreria.js";

//div del main para hacer cargas
let div1 = document.getElementById("apa1");
let div2 = document.getElementById("apa2");
let div3 = document.getElementById("apa3");


//vamos a crear un label 
let label1 = crearLabel("hola","label1","label1");

div1.appendChild(label1);

//vamos a crear un p 
let p1 = crearParrafo("buenos dias :","p1","p1");
div2.appendChild(p1);

//Creamos un div nuevo con text area y un boton 
let divNuevo = crearDiv();
let textArea = crearTextarea("textare1","textArea1","textArea1");
let boton = crearBoton("aceptar","boton1","boton1");
boton.style.background="green";

divNuevo.appendChild(textArea);
divNuevo.appendChild(boton);
div3.appendChild(divNuevo);

document.getElementById("boton1").onclick = function(){
    let a = 5;
    let b = 4;
    p1.innerHTML= a + b;
}

