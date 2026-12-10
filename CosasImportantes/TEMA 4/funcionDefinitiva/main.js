
let div = createElemento("div","","divGeneral","divGeneral");

//nombre de label y input 
let labelNombre = createElemento("label","nombre","nombre","nombre");
let inputNombre = createElemento("input","","inputNombre","inputNombre");

//apellido de label y input 
let labelApellido = createElemento("label","apellido","apellido","apellido");
let inputApellido= createElemento("input","","inputApellido","inputApellido");


//CheckBox
let divCheckBox = createElemento("div","","divCheck","divCheck");
   
    let labelcheckBox1 = createElemento("label","Amarillo","amarillo","amarillo");
    let checkBox1 = createElemento("input","","checkBox1","checkBox","checkbox");
    
    let labelcheckBox2 = createElemento("label","Rojo","rojo","rojo");
    let checkBox2 = createElemento("input"," ","checkBox2","checkBox","checkbox");
    
    let labelcheckBox3= createElemento("label","Verde","verde","verde");
    let checkBox3 = createElemento("input"," ","checkBox3","checkBox","checkbox");

divCheckBox.appendChild(labelcheckBox1);
divCheckBox.appendChild(checkBox1);
divCheckBox.appendChild(labelcheckBox2);
divCheckBox.appendChild(checkBox2);
divCheckBox.appendChild(labelcheckBox3);
divCheckBox.appendChild(checkBox3);

//RadioButtons
let divRadioButtons = createElemento("div","","divRadioButtons","divRadioButtons");
   
    let labelRadioButtons1 = createElemento("label","Amarillo","amarillo","amarillo");
    let RadioButtons1 = createElemento("input","","radio1","radio","radio");
    
    let labelRadioButtons2 = createElemento("label","Rojo","rojo","rojo");
    let RadioButtons2 = createElemento("input"," ","radio2","radio","radio");
    
    let labelRadioButtons3 = createElemento("label","Verde","verde","verde");
    let RadioButtons3 = createElemento("input"," ","radio3","radio","radio");

divRadioButtons.appendChild(labelRadioButtons1);
divRadioButtons.appendChild(RadioButtons1);
divRadioButtons.appendChild(labelRadioButtons2);
divRadioButtons.appendChild(RadioButtons2);
divRadioButtons.appendChild(labelRadioButtons3);
divRadioButtons.appendChild(RadioButtons3);


//BOTON 
let boton = createElemento("button","enviar","boton1","boton1");
boton.style.background="red";
boton.style.color="white";
boton.style.border="2px solid green";


//añadimos los nuevos nodos al div
div.appendChild(labelNombre);
div.appendChild(inputNombre);
div.appendChild(createElemento("br"));
div.appendChild(labelApellido);
div.appendChild(inputApellido);
div.appendChild(createElemento("br"));
div.appendChild(divCheckBox);
div.appendChild(createElemento("br"));
div.appendChild(divRadioButtons);
div.appendChild(createElemento("br"));
div.appendChild(boton);


//Añadimos el div al documento principal
document.body.appendChild(div);

/**
 * FUNCION CREACION DE NODOS
 * @param {*} tipo 
 * @param {*} texto 
 * @param {*} id 
 * @param {*} name 
 * @returns 
 */
/**
 * FUNCION CREACION DE NODOS
 * @param {*} tipo 
 * @param {*} texto 
 * @param {*} id 
 * @param {*} name 
 * @returns 
 */
function createElemento(tipo,texto = "",id = "",name = "",type = "",clase = "",textoLabel = "") {
    if (!tipo || typeof tipo !== "string") {
        return null;
    }

    let nodo = document.createElement(tipo);

    if (texto !== "") {
        nodo.textContent = texto;
    }

    if (id !== "") {
        nodo.id = id;
    }

    if (name !== "") {
        nodo.name = name;
    }

    if (type !== "") {
        nodo.type = type;
    }

    if (clase !== "") {
        nodo.className = clase;
    }

    // Si es un checkbox o radio y tiene texto
    if ((type === "checkbox" || type === "radio") && textoLabel !== "") {

        let contenedor = document.createElement("div");

        let label = document.createElement("label");
        label.htmlFor = id;
        label.textContent = textoLabel;

        contenedor.appendChild(nodo);
        contenedor.appendChild(label);

        return contenedor;
    }

    return nodo;
}


/**
 * RECORRER CHECK BOX
 */
let checks = document.querySelectorAll('input[type="checkbox"]');
let checks2 = document.getElementsByName("tipoComida"); //porque tenga 

for(let i = 0; i < checks.length; i++){

    if(checks[i].checked){
        console.log(checks[i].id);
    }

}

let radio = document.querySelectorAll('input[type="radio"]');

for(let i = 0; i < radio.length; i++){

    if(radio[i].checked){
        console.log(radio[i].id);
    }

}