// Array con las comidas del menú principal:
var comidas = new Array();

var entrantes = [
    {entrante: "Turrón salada de queso y frutos secos"},
    {entrante: "Piruletas crujientes de parmesano"},
    {entrante: "Hummus con remolacha"},
    {entrante: "Mejillones a la cerveza con bacon"},
    {entrante: "Croquetas de atún"},
    {entrante: "Quesadilla de chorizo criollo con aguacate"},
    {entrante: "Ensalada de endivias, surimi y salsa roquefort"},
    {entrante: "Guacamole"},
    {entrante: "Pan casero con aceite de oliva y sal negra en escamas"},
    {entrante: "Verduras rellenas de arroz"}
];

comidas.push(entrantes);

var comidaCasera = [
    {casera: "Sopa de pollo"},
    {casera: "Sopa de verdura"},
    {casera: "Crema de calabaza"},
    {casera: "Arroz con pollo"},
    {casera: "Paella de mariscos"},
    {casera: "Arroz caldoso de pescado"},
    {casera: "Pollo al horno"},
    {casera: "Conejo al ajillo"},
    {casera: "Potaje de lentejas o abichuelas"},
    {casera: "Pescado al horno"}
];

comidas.push(comidaCasera);

var comidaOriental = [
    {oriental: "Ramen"},
    {oriental: "Rollitos de primavera vegetales"},
    {oriental: "Atún con arroz"},
    {oriental: "Wok de verduras y fideos chinos"},
    {oriental: "Arroz al estilo oriental"},
    {oriental: "Nishime de verduras"},
    {oriental: "Solomillo de cerdo agridulce"},
    {oriental: "Noodles de arroz con gambas"},
    {oriental: "Rollitos de alga nori con con verduras en tempura"}
];

comidas.push(comidaOriental);

var mediterranea = [
    {medi: "Judías verdes estofadas"},
    {medi: "Gazpacho"},
    {medi: "Magro de cerdo con champiñón"},
    {medi: "Salteado de garbanzos con cebolla, guisantes y tomate"},
    {medi: "Lasaña de espinacas"},
    {medi: "Berenjena al horno"},
    {medi: "Dorada a la plancha"},
    {medi: "Pizza mediterránea"},
    {medi: "Tortilla de pimiento y cebolla"}
];

comidas.push(mediterranea);

/*********************************** */

/**
 * 
 * EMPEZAMOS ABRIENGO LA PAGINA DEL REGISTRO
 * 
 */

let registro = document.getElementById("registro");
registro.addEventListener("click",abrirRegistro);

function abrirRegistro(){

    // Tamaño de la ventana principal
    let anchoPrincipal = window.innerWidth;

    // Tamaño de la ventana secundaria
    let anchoSecundaria = 400;
    let altoSecundaria = 400;

    // Cálculo del centro
    let left = anchoPrincipal / 2;
    let top = 100;


    window.open(
        "registro.html",
        "registro",
        "width=" + anchoSecundaria + ",height=" + altoSecundaria + ",top=" + top + ",left=" + left    

    );
}


/**
 *
 * NOS VAMOS A CREAR LAS TARJETAS DE COMIDA
 * 
 */
//que se cargue al iniciar la pagina
window.onload = function(){
   
    asignarEventosMenu();

};

function asignarEventosMenu(){

    let menus = document.querySelectorAll(".menu");

    menus[0].addEventListener("click", mostrarEntrantes);
    menus[1].addEventListener("click", mostrarCasera);
    menus[2].addEventListener("click", mostrarOriental);
    menus[3].addEventListener("click", mostrarMediterranea);

};
let tipoComida = document.getElementById("tipoComida");
let comidaSeleccionada = document.getElementById("comidaSeleccionada");


function mostrarEntrantes(){
    //damos nombre
    tipoComida.textContent="Entrantes";

    comidaSeleccionada.style.display = "block";

    comidaSeleccionada.textContent = "";

    //empieza el primer aaray dentro del array de comidas que es el de entrantes y se va moviendo
    for(let i = 0; i < comidas[0].length; i++){

        comidaSeleccionada.innerHTML+=comidas[0][i].entrante+"<br>";
    }

}



function mostrarCasera(){
        
    tipoComida.textContent="Casera";

    comidaSeleccionada.style.display = "block";

    comidaSeleccionada.textContent = "";

    //empieza el primer aaray dentro del array de comidas que es el de entrantes y se va moviendo
    for(let i = 0; i < comidas[1].length; i++){
        comidaSeleccionada.innerHTML+=comidas[1][i].casera+"<br>";
    }
}

function mostrarOriental(){
        
    tipoComida.textContent="Oriental";

    comidaSeleccionada.style.display = "block";

    comidaSeleccionada.textContent = "";

    //empieza el primer aaray dentro del array de comidas que es el de entrantes y se va moviendo
    for(let i = 0; i < comidas[2].length; i++){
        comidaSeleccionada.innerHTML+=comidas[2][i].oriental+"<br>";
    }
}

function mostrarMediterranea(){
        
    tipoComida.textContent="Mediterranea";

    comidaSeleccionada.style.display = "block";

    comidaSeleccionada.textContent = "";

    //empieza el primer aaray dentro del array de comidas que es el de entrantes y se va moviendo
    for(let i = 0; i < comidas[3].length; i++){
        comidaSeleccionada.innerHTML+=comidas[3][i].medi+"<br>";
    }
}


/**
 * 
 * verificamos cada dos segundos que hay un usuario registrado, si esto se cumple se hace lo siguiente 
 * 
 */
let intervalo = setInterval(comprobarRegistro, 2000);

function comprobarRegistro(){

    let usuario = document.getElementById("usuarioRegistrado");

    if(usuario.textContent.trim() !== ""){

        // Dejar de comprobar
        clearInterval(intervalo);

        // Empezar animación
        animarLogo();

        //
        crearCuestionario();
    }
}

//chati 
function animarLogo(){

    let logo = document.querySelector("img");

    logo.style.position = "relative";

    let posicion = 0;
    let direccion = 1;

    setInterval(function(){

        posicion += 10 * direccion;

        if(posicion >= window.innerWidth - logo.offsetWidth){
            direccion = -1;
        }

        if(posicion <= 0){
            direccion = 1;
        }

        logo.style.left = posicion + "px";

    }, 20);

}


/**
 * Crea los controles del cuestionario dependiendo
 * de si el usuario registrado es CLIENTE o CHEF.
 */
function crearCuestionario(){

    let aside = document.querySelector("aside");

aside.style.display = "block";

    // Obtenemos el texto del usuario registrado
    let usuario = document.getElementById("usuarioRegistrado").textContent;

    // Obtenemos el formulario
    let cuestionario = document.getElementById("cuestionario");

    // Obtenemos el fieldset
    let fieldset = cuestionario.querySelector("fieldset");

    // Obtenemos el h4
    let saludo = fieldset.querySelector("h4");

    // Sustituimos únicamente los dos guiones
    saludo.textContent =
        saludo.textContent.replace("--", usuario);

    /**
     * SI ES CLIENTE
     */
    if(usuario.includes("CLIENTE")){

        // Creamos la etiqueta
        let label = createElemento(
            "label",
            "Elige tu comida preferida de la siguiente lista:",
            "",
            "",
            "",
            1,
            "morado"
        );

        // Creamos el select
        let lista = createElemento(
            "select",
            "",
            "listaCliente"
        );

        // Opciones del cliente
        let op1 = createElemento("option","Ensalada");
        let op2 = createElemento("option","Hamburguesa");
        let op3 = createElemento("option","Pasta");
        let op4 = createElemento("option","Pescado");
        let op5 = createElemento("option","Sopa o crema de verduras");
        let op6 = createElemento("option","Arroz");
        let op7 = createElemento("option","Marisco");
        let op8 = createElemento("option","Guisos");
        let op9 = createElemento("option","Legumbres");

        lista.appendChild(op1);
        lista.appendChild(op2);
        lista.appendChild(op3);
        lista.appendChild(op4);
        lista.appendChild(op5);
        lista.appendChild(op6);
        lista.appendChild(op7);
        lista.appendChild(op8);
        lista.appendChild(op9);

        // Mostrar alerta al seleccionar
        lista.addEventListener("change",function(){

            alert("Enviados datos " + lista.value);

        });

        fieldset.appendChild(document.createElement("br"));
        fieldset.appendChild(label);
        fieldset.appendChild(document.createElement("br"));
        fieldset.appendChild(lista);
    }

    /**
     * SI ES CHEF
     */
    if(usuario.includes("CHEF")){

        // Creamos la etiqueta
        let label = createElemento(
            "label",
            "¿Cómo definirías tu establecimiento?",
            "",
            "",
            "",
            1,
            "morado"
        );

        // Creamos el select
        let lista = createElemento(
            "select",
            "",
            "listaChef"
        );

        // Opciones del chef
        let op1 = createElemento("option","Moderno");
        let op2 = createElemento("option","Tradicional");
        let op3 = createElemento("option","Vanguardista");
        let op4 = createElemento("option","Familiar");
        let op5 = createElemento("option","Gourmet");

        lista.appendChild(op1);
        lista.appendChild(op2);
        lista.appendChild(op3);
        lista.appendChild(op4);
        lista.appendChild(op5);

        // Mostrar alerta al seleccionar
        lista.addEventListener("change",function(){

            alert("Enviados datos " + lista.value);

        });

        fieldset.appendChild(document.createElement("br"));
        fieldset.appendChild(label);
        fieldset.appendChild(document.createElement("br"));
        fieldset.appendChild(lista);
    }
}

/**
 * FUNCION CREACION DE NODOS
 * @param {*} tipo 
 * @param {*} texto 
 * @param {*} id 
 * @param {*} name 
 * @returns 
 */
function createElemento(tipo, texto = "", id = "", name = "", type = "", saltos = 0, clase = "") {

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

    for (let i = 0; i < saltos; i++) {
        nodo.appendChild(document.createElement("br"));
    }

     if (clase !== "") {
        nodo.className = clase;
    }

    return nodo;
}
