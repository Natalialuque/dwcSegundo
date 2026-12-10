//ERRORES A MOSTRAR 
let er = document.getElementById("er");

let temporizador;

function mostrarError(texto) {
    er.textContent = texto;

    clearTimeout(temporizador);

    temporizador = setTimeout(() => {
        er.textContent = "";
    }, 3000);
}


//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
/**
 * CREACION DE LOS NODOS DEL ASIDE 
 */
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
let aside = createElemento("aside","","aside","aside");


/**
 * APARTADO 1
 */
let fieldset1 = createElemento("fieldset");
let legend1 = createElemento("legend", "Configuración visual");

//H4
let h4_fie1 = createElemento("h4","Tema de interfaz","h4_fie1","h4");

//RADIOS
let divRadios = createElemento("div","","divRadios");
let labelClaro = createElemento("label","Claro");
let claro = createElemento("input","claro","claro","tema","radio");
claro.checked = true; // Aparece seleccionado por defecto
let labelOscuro = createElemento("label","Oscuro");
let oscuro = createElemento("input","","oscuro","tema","radio");
let labelAltoContraste = createElemento("label","Alto Contraste");
let altoContraste = createElemento("input","","color","tema","radio");

divRadios.appendChild(labelClaro);
divRadios.appendChild(claro);
divRadios.appendChild(labelOscuro);
divRadios.appendChild(oscuro);
divRadios.appendChild(labelAltoContraste);
divRadios.appendChild(altoContraste);


//RANGE
let labelFuente = createElemento("h5","Cambiar tamaño fuente");
let range = createElemento("input","","range","range","range");
range.min = 10;      // mínimo
range.max = 24;      // máximo
range.value = 16;    // valor por defecto
range.step = 1;  

//RESETEO 
let botonReseteo = createElemento("button","resetar configuración","botonResete","botonReseteo");

//añadir fieldset 1
fieldset1.appendChild(legend1);
fieldset1.appendChild(h4_fie1);
fieldset1.appendChild(divRadios);
fieldset1.appendChild(labelFuente);
fieldset1.appendChild(range);
fieldset1.appendChild(botonReseteo);

/**
 * APARTADO 2
 */
let fieldset2 = createElemento("fieldset");
let legend2 = createElemento("legend", "Alta de Empleado");

//■ Inputs para: Nombre, Email, Pass, Confirmar Pass.
let labelNombre = createElemento("label","Nombre:");
let inputNombre = createElemento("input","","inputNombre","inputNombre","text");
let labelEmail = createElemento("label","Email:");
let inputEmail = createElemento("input","","inputEmail","inputEmail","text");
let labelPass = createElemento("label","Pass:");

let ul = createElemento("ul","","listaPassword");
    let longi = createElemento("li","al menos 8 caracteres","longi","li");
    let mayuscula = createElemento("li","Contiene una mayuscula","mayuscula","li");
    let minuscula = createElemento("li","Contiene una minuscula","minuscula","li");
    let numero = createElemento("li","Contiene un numero","numero","li");
    let simbolo = createElemento("li","Contiene un simbolo","simbolo","li");

    ul.appendChild(longi);
    ul.appendChild(mayuscula);
    ul.appendChild(minuscula);
    ul.appendChild(numero);
    ul.appendChild(simbolo);



let inputPass = createElemento("input","","inputPass","inputPass","password");
let labelConfirmaPass = createElemento("label","Confirma Pass:");
let inputConfirmaPass = createElemento("input","","inputConfirmaPass","inputConfirmaPass","password");

//FECHA
let labelFecha = createElemento("label","Fecha:");
let inputFecha = createElemento("input","","inputFecha","inputFecha","date");

//linkedin 
let labelLinkedin = createElemento("label","Url Linkedln:");
let inputlinke = createElemento("input","","inputlinke","inputinputlinkeNombre","text");
inputlinke.placeholder =" https://www.linkedin.com/ o https://linkedin.com/. ";

//checkbox de terminos 
let labelCheck = createElemento("label","acepto Terminos");
let inputCheck = createElemento("input","","inputCheck","inputCheck","checkbox");

//Selec multiple
let labelHabilidades = createElemento("label","HABILIDADES");

let selectHabilidades = createElemento("select", "", "habilidades", "habilidades");
selectHabilidades.multiple = true; // importante para que sea múltiple

let habilidades = ["JS", "CSS", "HTML", "Python", "SQL"];

//para poder llamar cual queremos mediante change
for(let habilidad of habilidades){
    let opcion = createElemento("option", habilidad);
    opcion.value = habilidad;

    selectHabilidades.appendChild(opcion);
}

//boton envio
let botonEnvio = createElemento("button","registrar empleado","botonRegistroEmpleado","boton");
botonEnvio.style.marginTop = "15px";
botonEnvio.style.width="100%";
botonEnvio.style.backgroundColor="#007bff";
botonEnvio.style.color="white";
botonEnvio.style.padding="10px";
botonEnvio.style.border="none";
botonEnvio.style.cursor="pointer";


//añadir al fieldset 2
fieldset2.appendChild(legend2);
fieldset2.appendChild(labelNombre);
fieldset2.appendChild(inputNombre);
fieldset2.appendChild(document.createElement("br"));
fieldset2.appendChild(labelEmail);
fieldset2.appendChild(inputEmail);
fieldset2.appendChild(document.createElement("br"));
fieldset2.appendChild(labelPass);
fieldset2.appendChild(ul);
fieldset2.appendChild(inputPass);
fieldset2.appendChild(document.createElement("br"));
fieldset2.appendChild(labelConfirmaPass);
fieldset2.appendChild(inputConfirmaPass);
fieldset2.appendChild(document.createElement("br"));
fieldset2.appendChild(labelFecha);
fieldset2.appendChild(inputFecha);
fieldset2.appendChild(document.createElement("br"));
fieldset2.appendChild(labelLinkedin);
fieldset2.appendChild(inputlinke);
fieldset2.appendChild(document.createElement("br"));
fieldset2.appendChild(inputCheck);
fieldset2.appendChild(labelCheck);
fieldset2.appendChild(document.createElement("br"));
fieldset2.appendChild(labelHabilidades);
fieldset2.appendChild(selectHabilidades);
fieldset2.appendChild(document.createElement("br"));
fieldset2.appendChild(botonEnvio);




//añadir al aside
aside.appendChild(fieldset1);
aside.appendChild(fieldset2);



//añadir al body
document.body.appendChild(aside);


//////////////////////////////////////////////////////////////////////////////////////////////////////////////////
/**
 * VAMOS AHORA A PONER A FUNCIONAR EL PRIMER FIELDST
 */
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

/**
 * boton reseteo 
 */
botonReseteo.addEventListener("click",reseto);

function reseto(){

        document.body.style.backgroundColor = "white";
            fieldset1.style.backgroundColor="white";
            document.body.style.color = "black";
            fieldset1.style.color="black";

            document.querySelectorAll("fieldset").forEach((fs) => {
              fs.style.backgroundColor = "white";
              fs.style.color = "black";
            });

            document.querySelectorAll("label").forEach((lb)=>{
                 lb.style.backgroundColor = "white";
                lb.style.color = "black";
            });

            //y el range 
            range.value = 16;    // valor por defecto


}

/**
 * PARA EL TEMA DEL CONTRASTE
 */
let temaActual = "claro";

claro.addEventListener("click", cambiarTema);
oscuro.addEventListener("click", cambiarTema);
altoContraste.addEventListener("click", cambiarTema);

function cambiarTema() {

    try {

        let nuevoTema = "";

        if (claro.checked) {
            nuevoTema = "claro";
        }
        else if (oscuro.checked) {
            nuevoTema = "oscuro";
        }
        else if (altoContraste.checked) {
            nuevoTema = "altoContraste";
        }

        // Si se intenta aplicar el tema que ya está activo
        if (nuevoTema === temaActual) {
            throw new Error("Ese tema ya está aplicado");
        }

        if (nuevoTema === "claro") {
            document.body.style.backgroundColor = "white";
            fieldset1.style.backgroundColor="white";
            document.body.style.color = "black";
            fieldset1.style.color="black";

            document.querySelectorAll("fieldset").forEach((fs) => {
              fs.style.backgroundColor = "white";
              fs.style.color = "black";
            });

            document.querySelectorAll("label").forEach((lb)=>{
                 lb.style.backgroundColor = "white";
                lb.style.color = "black";
            });
        }

        if (nuevoTema === "oscuro") {
            document.body.style.backgroundColor = "black";
            document.body.style.color = "white";

            document.querySelectorAll("fieldset").forEach(fs => {
                    fs.style.backgroundColor = "black";
                    fs.style.color = "white";
            });

             document.querySelectorAll("label").forEach((lb)=>{
                 lb.style.backgroundColor = "black";
                lb.style.color = "white";
            });


        }

        if (nuevoTema === "altoContraste") {
            document.body.style.backgroundColor = "black";
             

            document.body.style.color = "yellow";
          
            document.querySelectorAll("fieldset").forEach((fs) => {
              fs.style.backgroundColor = "black";
              fs.style.color = "yellow";
            });

            document.querySelectorAll("label").forEach((lb)=>{
                 lb.style.backgroundColor = "black";
                lb.style.color = "yellow";
            });

        }

        temaActual = nuevoTema;
        mostrarError("");

    } catch (error) {

        mostrarError(error.message);

    }
}


/**
 * PARA LA BARRA DEL RANGE
 */
range.addEventListener("input", cambiarTamanio);
function cambiarTamanio() {

    document.body.style.fontSize = range.value + "px";

}

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////
/**
 * VAMOS AHORA A CON EL SEGUNDO FIELDST
 */
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

botonEnvio.addEventListener("click",añadirEmpresario);

//Funcion que añade directamente despues de validar los campos y crear la tarjeta
function añadirEmpresario(){
            crearTarjetaEmpleado();

    // if(validaEnvia()){
    // }
};

//funcion validar los campos
function validaEnvia(){

    let errores = [];

    //nombre 
    if(inputNombre.value===""){
      errores.push("error,nombre vacio");
    }

    let regex =/^[a-zA-ZáéíóúÁÉÍÓÚñÑ]+$/;
    
    if (!regex.test(inputNombre.value)) {
        errores.push("Error: el nombre solo puede contener letras");
    }

    //mail
     if(inputEmail.value===""){
        errores.push("error,mail vacio");
    }
        let correo = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if(!correo.test(inputEmail.value)){
        errores.push("Error:corre con formato invalido");
    }

    //pass y confPass
    if(inputConfirmaPass.value!=inputPass.value){
        errores.push("Error:las contraseñas no son iguales");
    }

    if(inputConfirmaPass.value==="" || inputPass.value===""){
        errores.push("Error:las contraseñas no pueden estar vacias");

    }

    //date 
    if(inputFecha.value===""){
        errores.push("Error:las fecha no pueden estar vacias");

    }

    //linkedln
    let link = /^(https:\/\/www\.linkedin\.com\/|https:\/\/linkedin\.com\/)$/;
    
    if(!link.test(inputlinke.value)){
        errores.push("Error:linkdln con formato invalido");
    }

    //checkBox 
    if(!inputCheck.checked){
        errores.push("Error:Los terminos deben de estar aceptados");
    }

    //marcado uno 
    let seleccionada = false;

    for(let opcion of selectHabilidades.options){
        if(opcion.selected){
            seleccionada = true;
        break;
        }
    }

    if(!seleccionada){
        errores.push("Debe seleccionar al menos una habilidad");
    }


    //ERRORES
    if (errores.length > 0) {
        mostrarError( errores.join("<br>"));
        return false;
    }


    mostrarError("");
    return true;
}


//para las comprobaciones de pass
inputPass.addEventListener("input", comprobarPassword);
function comprobarPassword() {

    if(inputPass.value.length >= 8){
        longi.style.color = "green";
        longi.style.textDecoration = "line-through";
    }else{
        longi.style.color = "black";
        longi.style.textDecoration = "none";
    }

    if(/[A-Z]/.test(inputPass.value)){
        mayuscula.style.color = "green";
        mayuscula.style.textDecoration = "line-through";
    }else{
        mayuscula.style.color = "black";
        mayuscula.style.textDecoration = "none";
    }

    if(/[a-z]/.test(inputPass.value)){
        minuscula.style.color = "green";
        minuscula.style.textDecoration = "line-through";
    }else{
        minuscula.style.color = "black";
        minuscula.style.textDecoration = "none";
    }

    if(/[0-9]/.test(inputPass.value)){
        numero.style.color = "green";
        numero.style.textDecoration = "line-through";
    }else{
        numero.style.color = "black";
        numero.style.textDecoration = "none";
    }

    if(/[^A-Za-z0-9]/.test(inputPass.value)){
        simbolo.style.color = "green";
        simbolo.style.textDecoration = "line-through";
    }else{
        simbolo.style.color = "black";
        simbolo.style.textDecoration = "none";
    }
}


/**
 * 
 * FUNCION PARA SACAR LA ANTIGUEDAD DE LA GENTE EN LA EMPRESA 
 * 
 */

function antiguedad(){
    let hoy = new Date();
    let fechaAlta = new Date(inputFecha.value);


    let diferencia = hoy - fechaAlta; // milisegundos

    let antiguedad = Math.floor(diferencia / (1000 * 60 * 60 * 24));

    return antiguedad;

}


////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
/**
 * 
 * VAMOS A CREAR LAS TARJETAS 
 * 
 */
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

function crearTarjetaEmpleado(){
    let tarjeta = createElemento("article","","tarjeta","tarjeta","","","tarjeta");
    tarjeta.style.width="500px";
    tarjeta.style.height="200px";
    tarjeta.style.marginLeft = "400px";
    tarjeta.style.marginTop = "60px";


    let divCabecera = createElemento("div","","divCabecera","divCabecera");

    //nombre // email // antiguedad
    let nombreTarjeta = createElemento("h3",inputNombre.value);
    let emailTarjeta = createElemento("label",inputEmail.value+"|");
    let antiTarjeta = createElemento("small","Antiguedad:"+antiguedad());

    //añadir al div 
    divCabecera.appendChild(nombreTarjeta);
    divCabecera.appendChild(emailTarjeta);
    divCabecera.appendChild(antiTarjeta);

    //eficiencia, sacamos aleatoria 
    let eficiencia = Math.floor(Math.random() * 101);
    let labelRendimientos = createElemento("label","Rendimiento anual:");
    let progreso = createElemento("progress");
    progreso.max = 100;
    progreso.value = eficiencia;

    //Lista con las ul selecionadas
    let labelTarjetaHabilidades = createElemento("label","Habilidades:");
    let ulTarjeta = createElemento("ul","","ulTarjeta");

   for(let opcion of selectHabilidades.options){

        if(opcion.selected){

            let li = createElemento("li", opcion.value);

            ulTarjeta.appendChild(li);
        }
    }

    //botones clonar y eliminar 
    let botonClonar = createElemento("button","clonar","idClonar","idCLonar");
    let botonEliminar = createElemento("button","eliminar","idEliminar","idEliminar");


    /**
     * para eliminar la tarjeta 
     */
    botonEliminar.addEventListener("click", function(){
        tarjeta.remove();
    });

    /**
     * para clonar la tarjeta
     */
    botonClonar.addEventListener("click", function(){

        let copia = tarjeta.cloneNode(true);

        copia.style.opacity = "70%";

        tarjeta.parentNode.appendChild(copia);

    });


    //añadir a tarjeta el div 
    tarjeta.appendChild(divCabecera);
    tarjeta.appendChild(labelRendimientos);
    tarjeta.appendChild(progreso);
    tarjeta.appendChild(document.createElement("br"));
    tarjeta.appendChild(labelTarjetaHabilidades);
    tarjeta.appendChild(ulTarjeta);
    tarjeta.appendChild(document.createElement("br"));
    tarjeta.appendChild(botonClonar);
    tarjeta.appendChild(botonEliminar);



    //añadimos al body
    document.body.appendChild(tarjeta);

}



/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
/**
 * 
 * VAMOS AL ULTIMO APARTADO DE CREAR BOTON Y ABRIR VENTANA 
 * 
 */
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
let botonGeneraInforme = createElemento("button","genera Informe","botonGenera","botonGenera");
document.body.appendChild(botonGeneraInforme);

botonGeneraInforme.addEventListener("click",generaInforme);

function generaInforme(){
    window.open(
        "./src/informe.html",
        "hija",
        "width=500,height=400"
    );
}

/**
 * sacar total de empleados
 */
window.sacarTotal = function(){

    //seleciona tarjetas
    let tarjetas = document.querySelectorAll(".tarjeta");

    //saca total
    let total = 0;

    //recorre todas las tarjetas para sacar repetidas
    for(let i = 0; i < tarjetas.length; i++){

        let repetida = false;

        for(let j = 0; j < i; j++){

            if(tarjetas[i].innerHTML === tarjetas[j].innerHTML){
                repetida = true;
            }

        }

        if(!repetida){
            total++;
        }

    }

    return total;
}


/**
 * Sacar Nombres de empleados y eficiencia y morastarlo 
 */

window.nombresEfi = function(){

    let datos = [];

    let tarjetas = document.querySelectorAll(".tarjeta");

    for(let tarjeta of tarjetas){

        let nombre = tarjeta.querySelector("h3").textContent;
        let eficiencia = tarjeta.querySelector("progress").value;

        datos.push({
            nombre: nombre,
            eficiencia: eficiencia
        });
    }

    return datos;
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
