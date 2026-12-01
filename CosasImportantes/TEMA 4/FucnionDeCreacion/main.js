/**
 * FUNCION DE CREACION DE NODOS
 */
function crearElemento(tipo, id, name, texto = "") {

    let nodo = document.createElement(tipo);

    nodo.id = id;
    nodo.name = name;

    if (texto !== "") {
        nodo.textContent = texto;
    }

    return nodo;
}