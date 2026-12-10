/**
 * DATOS FIJOS DEL LA PAGINA DE LOGIN.HTML 
 */
let error = document.getElementById("error");

//boton con sus estilos
let botonOriginal = document.querySelector("button");
botonOriginal.style.backgroundColor="black";
botonOriginal.style.color="white";

//botonOriginal.onmouseover = () => botonOriginal.style.backgroundColor = "orange";
botonOriginal.addEventListener("mouseover",()=>botonOriginal.style.backgroundColor="orange");
botonOriginal.onmouseout = () => botonOriginal.style.backgroundColor = "black";

//contenedor donde guardar todo
let contenedor = document.body;
contenedor.style.textAlign="center";

/**
 * CREAMOS LOS FORMULARIOS
 */

let div = createElemento("div"," ","div","div");

//label con input de user
let labelUser = createElemento("label","usuario","labeluser","labeluser","");
labelUser.style.color="orange";
let inputUser = createElemento("input","","inputUser","inputUser","");
inputUser.style.border="solid 1px black"
inputUser.style.borderRadius = "15px";
inputUser.maxLength = 10;


//label de contraseña 
let labelContraseña= createElemento("label","contraseña","labelContraseña","labelContraseña","");
labelContraseña.style.color="orange";
let inputContraseña = createElemento("input","","inputContraseña","inputContraseña","password");
inputContraseña.style.border="solid 1px black"
inputContraseña.style.borderRadius = "15px";



//añadir al div 
div.appendChild(labelUser);
div.appendChild(document.createElement("br"));
div.appendChild(inputUser);
div.appendChild(document.createElement("br"));

div.appendChild(labelContraseña);
div.appendChild(document.createElement("br"));
div.appendChild(inputContraseña);
div.appendChild(document.createElement("br"));
div.appendChild(document.createElement("br"));


//div al body 
contenedor.insertBefore(div,botonOriginal);


/**
 * UNA VEZ CREADO TODO ESTO PODEMOS SALTARNOS A LAS VERFICACIONES QUE HAY QUE TENER ANTES DE MANDAR EL NOMBRE A LA PADRE 
 */
botonOriginal.addEventListener("click",verificaciones);

let regexPassword = /^(?=.*[A-Z])(?=.*\d)(?=.*[¡!\"#$%()]).+$/;


function verificaciones(){

        error.textContent = ""; // limpiar errores

        let login = inputUser.value.trim();
        let pass = inputContraseña.value.trim();

        let errores = [];

     // VALIDACIÓN LOGIN
        if (login === "") errores.push("El login no puede estar vacío.");
        if (/\s/.test(login)) errores.push("El login no puede contener espacios.");
        if (login.length > 10) errores.push("El login no puede superar los 10 caracteres.");

    //VALIDACION PASS 
       if (!regexPassword.test(pass)) {
            errores.push("El password debe contener una mayúscula, un número y un símbolo especial (¡ ! \" # $ % ( )).");
        }
    
    // MOSTRAR ERRORES
        if (errores.length > 0) {
            error.textContent = errores.join(" ");
            return;
        }

        
    window.opener.document.getElementById("userLogged").textContent = login;
    

    //cerramos
    window.close();
}


/**
 * FUNCION CREACION DE NODOS
 * @param {*} tipo 
 * @param {*} texto 
 * @param {*} id 
 * @param {*} name 
 * @returns 
 */
function createElemento(tipo, texto = "", id = "", name = "", type = "", saltos = 0) {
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

    return nodo;
}