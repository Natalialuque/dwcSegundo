/**
 * En esta vamosa probar la funcion de creación de nodos 
*/

let div = crearElemento("div","div1","div1");

// crear parrafo
let p1 = crearElemento("p","p1","p1","Buenos días:");

// crear textarea
let textArea = crearElemento("textarea","tex1","textArea1");

// crear botón
let boton = crearElemento("button","boton1","boton1","Aceptar");

boton.style.backgroundColor = "green";
let p = createNode("p","-----------------------------------------------------------------------------------","p","");


// añadir nodos
div.appendChild(p1);
div.appendChild(textArea);
div.appendChild(boton);
div.appendChild(p);

// añadir al body
document.body.appendChild(div);


/**
 * FUNCION DE CREACION DE NODOS
 */
//coje el tipo de nodo, el id, un nombre y el texto que queremos que tenga
function crearElemento(tipo, id, name, texto = "") {

    let nodo = document.createElement(tipo);

    nodo.id = id;
    nodo.name = name;

    if (texto !== "") {
        nodo.textContent = texto;
    }

    return nodo;
}



////////////////////////////////////////////////////////////////////////////////////////////////////////
//esta Funcion es de Joseluis 
let div2 = createNode("div"," ","div2","");

let p2 = crearElemento("p"," Buenos dias ","p1","");
let textoArea2 = createNode("textArea"," ","texto2","");
let boton2 = createNode("button","Aceptar","boton2","background-color:blue");
let p0 = createNode("p","-----------------------------------------------------------------------------------","p","");


//añadir los nodos al div 
div2.appendChild(p2);
div2.appendChild(textoArea2);
div2.appendChild(boton2);
div2.appendChild(p0);


//añadir el div al body 
document.body.appendChild(div2);

/**
 * 
 * @param {*} tipo 
 * @param {*} texto 
 * @param {*} id 
 * @param {*} styles 
 * @returns 
 */
//tipo --> tipo elemento  -- texto--> Texto que tiene dentro  -- id --> id del elemento --stylos --> estilos del elemento
function createNode (tipo, texto, id, styles) {
    let elemento = null;

    if ((tipo) && (typeof tipo === "string")) 
        elemento = document.createElement(tipo);
    else
        return null;
        
    if ((texto != "") && (typeof texto === "string")) {
        let elementoText = document.createTextNode(texto);
        elemento.appendChild(elementoText);
    }

    if (id != "") 
        elemento.id = id;

    if ((styles) && (typeof styles === "string") && (styles != ""))
        elemento.style = styles;

    return elemento;
}
/////////////////////////////////////////////////////////////////////////////////////////////////////////


/**
 * 
 * @param tipo
 * @param texto 
 * @param id 
 * @param styles, estilos a implementar en mi elemento
 * @param props, cosa a mejorar de array
 */
function crearNodo(tipo, texto, id, styles, props) {
    let elemento = null;


    //Comprobamos que el tipo es string y que se ha pasado
    if ((!tipo) || (typeof tipo != "string")) {
        throw new Error("No se ha pasado tipo");
    }


    //Si el tipo es distinto de cadena vacia creamos el elemento de ese tipo
    if (tipo != "") {
        elemento = document.createElement(tipo);
    } else {
        throw new Error("El tipo no puede ser cadena vacia");


    }


    //Si hay texto lo añadimos al elemento que acabamos de crear arriba
    if (texto != "") {
        let elementoText = document.createTextNode(texto);
        elemento.appendChild(elementoText);
    }


    //le añadimos al elemento la id 
    if (id != "") {
        elemento.id = id;
    }


    //Comprobmaos que styles existe y que es un string
    if ((styles) && (typeof styles === "string") && (styles != "")) {
        elemento.style = styles;
    }
    return elemento;
}


////////////////////////////////////////////////////////////////////
//MEZCLA DE LAS DOS  definitiva creo



function createElemento(tipo,texto = "",id = "",name = "") {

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

    return nodo;
}