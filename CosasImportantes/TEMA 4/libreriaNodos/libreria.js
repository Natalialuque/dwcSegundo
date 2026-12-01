export {
    crearParrafo,
    crearLabel,
    crearTextarea,
    crearBoton,
    crearDiv
};

// P
function crearParrafo(texto, id="", clase="") {
    let p = document.createElement("p");
    p.id = id;
    p.className = clase;
    p.textContent = texto;
    return p;
}

// LABEL
function crearLabel(texto, id="", clase="") {
    let label = document.createElement("label");
    label.id = id;
    label.className = clase;
    label.textContent = texto;
    return label;
}

// TEXTAREA
function crearTextarea(id="", name="", clase="") {
    let t = document.createElement("textarea");
    t.id = id;
    t.name = name;
    t.className = clase;
    return t;
}

// BOTON
function crearBoton(texto, id="", clase="") {
    let b = document.createElement("button");
    b.id = id;
    b.className = clase;
    b.textContent = texto;
    return b;
}

// DIV
function crearDiv(id="", clase="") {
    let d = document.createElement("div");
    d.id = id;
    d.className = clase;
    return d;
}