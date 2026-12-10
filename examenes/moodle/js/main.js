import {matriculas} from "./matriculas.js"

/**
 * ABRIR VENTANA DE LOGIN 
 */

window.onload=function(){

    //desactivamos
    document.querySelector("aside").style.display="none";
    document.querySelector("main").style.display="none";

    // Tamaño de la ventana principal
    let anchoPrincipal = window.innerWidth;
    let altoPrincipal = window.innerHeight;

    // Tamaño de la ventana secundaria
    let anchoSecundaria = 250;
    let altoSecundaria = 300;

    // Cálculo del centro
    let left = (anchoPrincipal - anchoSecundaria) / 2;
    let top = (altoPrincipal - altoSecundaria) / 2;


    //esto nos abre la ventana del login
      let ventanaLogin=window.open(
        "html/login.html",
        "login",
        "width=" + anchoSecundaria + ",height=" + altoSecundaria + ",top=" + top + ",left=" + left    
    );

   

    let intervalo = setInterval(function(){

        let usuario =
        document.getElementById("userLogged").textContent;

        if(ventanaLogin.closed && usuario !== ""){

            document.querySelector("main").style.display = "block";
            document.querySelector("aside").style.display = "block";

            clearInterval(intervalo);
        }

    },300);

};


/**
 * CREACIÓN NODOS ASIDE 
 */

let aside = document.querySelector("aside");

//lista desplegable 
let listaDesplegable = createElemento("select", "", "listaUsuarios","listaUsuarios");

let opAlumno = createElemento("option","alumno","opAlumno","opAlumno","","alumno");
listaDesplegable.appendChild(opAlumno);
let opProfesor = createElemento("option","profesor","opProfesor","opProfesor","","profesor");
listaDesplegable.appendChild(opProfesor);

//checkbox 
let labelEdicion= createElemento("label","Modo edicion","labelEdicion","","");
let checkModoEdicion = createElemento("input","modo edicion","checkModoEdicion","checkModoEdicion","checkbox");


//añadimos al aside
aside.appendChild(listaDesplegable);
aside.appendChild(document.createElement("br")); 
aside.appendChild(labelEdicion);
aside.appendChild(checkModoEdicion);


/**
 * MAIN --> Tenemos que crear una estructura de informacion de alumnos en el caso, de que en el input del aside se selecione alumno
 */

//llamamos al main para pintar
let main = document.querySelector("main");
let intervaloTiempo = null;

listaDesplegable.addEventListener("change",()=>{

    //si la lista tiene selecionado alumno
    if(listaDesplegable.value === "alumno"){

        //creamos tarjetas alumno
        estructuraAlumno();

        //iniciamos contador
        iniciarContador();

        //borramos el div de profesor
        contenedorProfesor.innerHTML="";


    }else{

        //borrar main en el caso de selecionar profesor
        main.innerHTML = "";

        //limpiamos tiempo 
        clearInterval(intervaloTiempo);

        document.getElementById("time").textContent = "";

        //menu profesor
        crearMenuProfesor();


    }

});

function estructuraAlumno(){

    //limpiamos el Main
    main.innerHTML = "";

    //Obtenemos el usuario logeado
    let usuarioLogueado =
    document.getElementById("userLogged").textContent;

    //buscamos dentro del array de matriculas el alumno que coincida con el nombre del usuario logueado
    let alumno = matriculas.find(alumno => alumno.name.toLowerCase() === usuarioLogueado.toLowerCase());

    //si no existe ninguno, se termina
    if(!alumno){
        alert("NO EXISTE NINGUN ALUMNO");
        return;
    }

    /*****************************************
     * RECORRER LOS CURSOS DEL ALUMNO
     * ---------------------------------------
     * alumno.curses tiene:
     *
     * {
     *   c1:curso1,
     *   c2:curso2,
     *   c3:curso3
     * }
     *
     * Recorremos cada propiedad.
     *****************************************/
    for(let clave in alumno.curses){

        //cursos de los alumnos que se mueven por claves
        let curso = alumno.curses[clave];

        //creacion del artiuclo
        let article = createElemento("article","","","");


        //titulo curso
        let titulo = createElemento("h2",curso.name);

        //imagen
        let imagen = createElemento("img");

        imagen.src = curso.curseImg;
        imagen.alt = curso.name;


        //descripcion curso
        let descripcion = createElemento("p",curso.description);

        //enlace
        let enlace = createElemento("a","Entrar");
        enlace.href = "#";


        //añadimos al article
        article.appendChild(titulo);
        article.appendChild(imagen);
        article.appendChild(descripcion);
        article.appendChild(enlace);

        //añadidmos al main
        main.appendChild(article);
    }
}


/**
 * AÑADIR TIEMPO
 */
function iniciarContador(){

    //si ya existe uno lo eliminamos
    clearInterval(intervaloTiempo);

    //instante inicial
    let inicio = new Date();

    intervaloTiempo = setInterval(()=>{

        //instante actual
        let ahora = new Date();

        //milisegundos transcurridos
        let diferencia = ahora - inicio;

        //pasamos a segundos
        let totalSegundos =
        Math.floor(diferencia / 1000);

        let horas =
        Math.floor(totalSegundos / 3600);

        let minutos =
        Math.floor((totalSegundos % 3600) / 60);

        let segundos =
        totalSegundos % 60;

        document.getElementById("time").textContent =
        "Tiempo conectado: " +horas+"h" + minutos+"m" +segundos+"s";

    },1000);

}


/**
 * 
 * AÑADIR DIV DE ENLACES EN EL ASIDE
 * 
 */
let contenedorProfesor = createElemento("div","","contenedorProfesor");
contenedorProfesor.style.border="solid 1px blue";
aside.appendChild(contenedorProfesor);

function crearMenuProfesor(){

    // limpiar solo el menú
    contenedorProfesor.innerHTML = "";

    let ul = createElemento("ul");

    let li1 = createElemento("li");
    let enlace1 = createElemento("a","Crear nuevo curso","crear","crear","","crear");
    enlace1.href="#";
    
    enlace1.addEventListener("click",(e)=>{

        e.preventDefault();

        //console.log("crear formulario");
        crearFormulario();

    });

    let li2 = createElemento("li");
    let enlace2 = createElemento("a","Modificar curso");
    enlace2.href="#";

    let li3 = createElemento("li");
    let enlace3 = createElemento("a","Eliminar curso");
    enlace3.href="#";

    li1.appendChild(enlace1);
    li2.appendChild(enlace2);
    li3.appendChild(enlace3);

    ul.appendChild(li1);
    ul.appendChild(li2);
    ul.appendChild(li3);

    contenedorProfesor.appendChild(ul);

}


/**
 * AQUI HACEMOS LA CREACIOÓN DEL FORMULARIO 
 */
function crearFormulario(){

    //creamos div 
    let div= createElemento("div","","div","div");
    div.style.border="solid 1px black";
    div.style.textAlign="center";
    div.style.margin="5%";

    //creamos nombre 
    let labelNombre = createElemento(
      "label",
      "Nombre curso",
      "labelNombre",
      "labelNombre",
      "",
    );
    labelNombre.style.color = "orange";
    let inputNombre = createElemento("input", "", "inputNombre", "inputNombre", "");
    inputNombre.style.border = "solid 1px black";

    //creamos textArea
    let labelContra = createElemento(
      "label",
      "Contraseña",
      "labelContra",
      "labelContra",
      "",
    );
    labelContra.style.color = "orange";
    let inputContra = createElemento("input", "", "inputContra", "inputContra", "");
    inputContra.style.border = "solid 1px black";


    //creamos RadiButons 
    let divRadioButtons = createElemento("div","","divRadioButtons","divRadioButtons");
   
    let labelRadioButtons1 = createElemento("label","1 Daw","1daw","1daw");
    labelRadioButtons1.style.color="orange";
    let RadioButtons1 = createElemento("input","","radio1","radio","radio");

    
    let labelRadioButtons2 = createElemento("label","2 daw","2daw","2daw");
    labelRadioButtons2.style.color="orange";
    let RadioButtons2 = createElemento("input"," ","radio2","radio","radio");

        divRadioButtons.appendChild(labelRadioButtons1);
        divRadioButtons.appendChild(RadioButtons1);
        divRadioButtons.appendChild(labelRadioButtons2);
        divRadioButtons.appendChild(RadioButtons2);

    //boton
    let boton = createElemento("button","entrar","botonmain","botonmain");
    boton.style.backgroundColor="orange";
    boton.style.color="white";
    boton.style.border="solid 1px black";

    //añadimos un div 
    div.appendChild(labelNombre);
    div.appendChild(document.createElement("br"));

    div.appendChild(inputNombre);
    div.appendChild(document.createElement("br"));
    div.appendChild(document.createElement("br"));

    div.appendChild(labelContra);
    div.appendChild(document.createElement("br"));

    div.appendChild(inputContra);
    div.appendChild(document.createElement("br"));
    div.appendChild(document.createElement("br"));

    div.appendChild(divRadioButtons);
    div.appendChild(document.createElement("br"));
    div.appendChild(boton);


    //div al main
    main.appendChild(div);

}

/**
 * ULTIMO PUNTO LABEL EDICION 
 */
//colores
checkModoEdicion.addEventListener("change",()=>{
    
    if(checkModoEdicion.checked){

            listaDesplegable.style.border =
            "2px solid orange";

            listaDesplegable.style.position =
            "absolute";

        }else{

            listaDesplegable.style.border =
            "1px solid black";

        }
})

//movimiento 
document.addEventListener("keydown",moverLista);

function moverLista(e){

    //si no está activado el modo edición
    if(!checkModoEdicion.checked){
        return;
    }

    let paso = 10;

    let top =
    parseInt(listaDesplegable.style.top) || 0;

    let left =
    parseInt(listaDesplegable.style.left) || 0;

    switch(e.key){

        case "ArrowUp":
            listaDesplegable.style.top =
            (top - paso) + "px";
        break;

        case "ArrowDown":
            listaDesplegable.style.top =
            (top + paso) + "px";
        break;

        case "ArrowLeft":
            listaDesplegable.style.left =
            (left - paso) + "px";
        break;

        case "ArrowRight":
            listaDesplegable.style.left =
            (left + paso) + "px";
        break;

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
function createElemento(tipo, texto = "", id = "", name = "", type = "",value = "") {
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

    if (value !== "") {
        nodo.value = value;
    }

    
    return nodo;
}