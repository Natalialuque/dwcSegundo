//variables clase 
let total = document.getElementById("total");
let fecha = document.getElementById("fecha");
let empleados = document.getElementById("empleados");

//variables enviadas
let totalEmpleados = window.opener.sacarTotal();


//pintamos la cantidad total de empleados
total.textContent=totalEmpleados;

//pintamos la fecha de hoy 

fecha.textContent= new Date().toLocaleDateString("es-ES");

//pintamos los usus en la tabla
let nombreEsfi = window.opener.nombresEfi(); 


for(let emple of nombreEsfi){

    let fila = document.createElement("tr");


    let tdNombre = document.createElement("td");
    tdNombre.textContent = emple.nombre;

    let tdEficiencia = document.createElement("td");
    tdEficiencia.textContent = emple.eficiencia;
    
    fila.appendChild(tdNombre);
    fila.appendChild(tdEficiencia);
    
    empleados.appendChild(fila);

}

