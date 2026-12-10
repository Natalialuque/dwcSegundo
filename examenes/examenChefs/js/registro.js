let error = document.getElementById("error");
let errores=[];

/**
 * NODOS GENERALES QUE APARECEN SIEMPRE
 */
let divGeneral = createElemento("div","","divGeneral","divGeneral","","divGeneral");

let labelLogin = createElemento("label","Login:");
let inputLogin = createElemento("input","","inputLogin","inputLogin","text");

let labelPass = createElemento("label","Password:");
let inputPass = createElemento("input","","inputPass","inputPass","password");

let labelEmail = createElemento("label","Email:");
let inputEmail = createElemento("input","","inputEmail","inputEmail","text");

let labelCuenta = createElemento("label","Cuenta Bancaria:");
let inputCuenta = createElemento("input","","inputCuenta","inputCuenta","text");




divGeneral.appendChild(labelLogin);
divGeneral.appendChild(inputLogin);

divGeneral.appendChild(document.createElement("br"));
divGeneral.appendChild(labelPass);
divGeneral.appendChild(inputPass);

divGeneral.appendChild(document.createElement("br"));
divGeneral.appendChild(labelEmail);
divGeneral.appendChild(inputEmail);

divGeneral.appendChild(document.createElement("br"));
divGeneral.appendChild(labelCuenta);
divGeneral.appendChild(inputCuenta);



//añadimos al body general
document.body.appendChild(divGeneral);


/**
 * 
 * AL PONER EL PUNTEREO DEL RATON ENCIMA DE PASSWORD 
 * 
**/
inputPass.addEventListener("mouseover",()=>{inputPass.type = "text";});
inputPass.addEventListener("mouseout", () => { inputPass.type = "password";});

/**
 * CREAMOS AHORA FORMULARIO CUANDO ESTA PULSADO CLIENTE
 */
//para poder sacar cual esta marcada
let radios = document.querySelectorAll(".radios");

let radioCliente = radios[0];
let radioChef = radios[1];

let divOpciones = createElemento("div","","divOpciones","divOpciones");

radioChef.addEventListener("change", () => {
    if (radioChef.checked) {

        divOpciones.innerHTML = "";  

        let labelDireccion = createElemento("label","Direccion:");
        let inputDireccion = createElemento("input","","inputDireccion","inputDireccion","text");

        let labelFecha = createElemento("label","Fecha:");
        let inputFecha = createElemento("input","","inputFecha","inputFecha","date");

        let labelTelefono = createElemento("label","Telefono:");
        let inputTelefono = createElemento("input","","inputTelefono","inputTelefono","number");

        let inputBotonEnviar = createElemento("button","enviar","inputBotonEnviar","inputBotonEnviar","","inputBotonEnviar");



        //añadimos al div
        divOpciones.appendChild(document.createElement("br"));
        divOpciones.appendChild(labelDireccion);
        divOpciones.appendChild(inputDireccion);
                divOpciones.appendChild(document.createElement("br"));

        divOpciones.appendChild(labelFecha);
        divOpciones.appendChild(inputFecha);
                divOpciones.appendChild(document.createElement("br"));

        divOpciones.appendChild(labelTelefono);
        divOpciones.appendChild(inputTelefono);
                divOpciones.appendChild(document.createElement("br"));

        divOpciones.appendChild(inputBotonEnviar);


        //div al body
        document.body.appendChild(divOpciones);


        inputBotonEnviar.addEventListener("click",envio);

         function envio(){

            let correcto = verificarEnviar();

            if(correcto){

                window.opener.document.getElementById("usuarioRegistrado")
                    .textContent = "CHEF: " + inputLogin.value;

                window.close();

            }

        }
    }
});

//VERIFICAMOS EL CHEF
function verificaChef(){
    //fecha nacimiento debe ser mayor de 18
    let inputFecha = document.getElementById("inputFecha");

    let fechaNaci = new Date(inputFecha.value);
    let hoy = new Date;

    let edad = hoy.getFullYear() - fechaNaci.getFullYear();

    if(edad<18){
        errores.push("menor de edad");
    }

}


radioCliente.addEventListener("change", () => {
    if (radioCliente.checked) {
        divOpciones.innerHTML = "";

        let labelNombre = createElemento("label","Nombre Establecimiento:","","","","moreWidth");
        let inputNombre = createElemento("input","","inputNombre","inputNombre","text");

            //verificacion 
            inputNombre.addEventListener("input", function(){

            if(inputNombre.value.length > 20){
                inputNombre.style.border = "2px solid red";

            }else{

                inputNombre.style.border = "";
            }

            });

        let labelComidas = createElemento("label","Tipos de comidas a servir:");

        
            let casera = createElemento("input","","casera","inputCheck","checkbox","","casera");
            let carnes = createElemento("input","","carne","inputCheck","checkbox","","carnes");
            let pescados = createElemento("input","","pescados","inputCheck","checkbox","","pescados");
            let pastas = createElemento("input","","pastas","inputCheck","checkbox","","pastas");
            let arroces = createElemento("input","","arroces","inputCheck","checkbox","","arroces");
            let internacional = createElemento("input","","internacional","inputCheck","checkbox","","internacional");
            let otras = createElemento("input","","otras","inputCheck","checkbox","","otras");

    let inputBotonEnviar = createElemento("button","enviar","inputBotonEnviar","inputBotonEnviar","","inputBotonEnviar");


        //añadimos al div
        divOpciones.appendChild(document.createElement("br"));
        divOpciones.appendChild(labelNombre);
        divOpciones.appendChild(inputNombre);
        divOpciones.appendChild(document.createElement("br"));

        divOpciones.appendChild(labelComidas);
        divOpciones.appendChild(casera);
        divOpciones.appendChild(carnes);
        divOpciones.appendChild(pescados);
        divOpciones.appendChild(pastas);
        divOpciones.appendChild(arroces);
        divOpciones.appendChild(internacional);
        divOpciones.appendChild(otras);


        divOpciones.appendChild(document.createElement("br"));

        divOpciones.appendChild(inputBotonEnviar);


        //div al body
        document.body.appendChild(divOpciones);}

        inputBotonEnviar.addEventListener("click",envio);

        function envio(){

        let correcto = verificarEnviar();

        if(correcto){

            window.opener.document.getElementById("usuarioRegistrado")
                .textContent = "CLIENTE: " + inputLogin.value;

            window.close();

    }

}
});


//VERIFICAMOS EL CLIENTE
function verificaCliente(){
    //para los checks
    let checks = document.querySelectorAll('input[type="checkbox"]');
    
    let seleccionado = false;

    for(let check of checks){
        if(check.checked){
            seleccionado = true;
            break;
        }

    }

    if(!seleccionado){
        errores.push("Debe seleccionar al menos un tipo de comida");
    }


     

}

//OTRA FORMA DE LLAMARLOS
// document.getElementsByName("tipoUsuario")[1].onchange = function(){
// }


/**
 * FUNCION GENERAL
 */
function verificarEnviar(){

    errores = [];
    error.innerHTML = "";

    verificaCamposGenerales();

    if(radioChef.checked){
        verificaChef();
    }

    if(radioCliente.checked){
        verificaCliente();
    }

    error.textContent = errores.join("br");
    return errores.length === 0;

}


/**
 * NECESITO UNA FUNCION QUE VERIFIQUE LOS CAMPOS GENERALES
 */
function verificaCamposGenerales(){
    //vacios 
    if(inputLogin.value==""|| inputEmail.value==="" || inputPass.value===""){
        errores.push("Hay campos vacios")
    }

    //pass
    let contraseña = /^(?=(?:.*[A-Z]){2,})(?=.*[a-z])(?=.*\d).{8,}$/
    if(!contraseña.test(inputPass.value)){
        errores.push("la contraseña es invalidad, 8carac, 2mayuscu,1numero")
    }

    //cuenta bancaria 
    let cuenta = /^[A-Z]{2}\d{22}$/;
    if(!cuenta.test(inputCuenta.value)){
        errores.push("La cuenta es incorrecta");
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