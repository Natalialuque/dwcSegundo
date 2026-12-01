export {crearParrafo,crearLabel,crearTextarea,crearBoton,crearDiv};
//funcion create p 
function crearParrafo(texto, clase = "") {
    let p = document.createElement("p");
    p.textContent = texto;
    p.className = clase;
    return p;
}

//funcion create label
function crearLabel(texto, clase = "") {
    let label = document.createElement("label");
    label.textContent = texto;
    label.className = clase;
    return label;
}

//funcion de textArea 
function crearTextarea(id) {
    let t = document.createElement("textarea");
    t.id = id;
    return t;
}

//funcion de crear boton
function crearBoton(texto) {
    let b = document.createElement("button");
    b.textContent = texto;
    return b;
}

//funcion de crear div 
function crearDiv(clase) {
    let d = document.createElement("div");
    d.className = clase;
    return d;
}
