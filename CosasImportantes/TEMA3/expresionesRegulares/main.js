//DNI 
let dni = /^\d{8}[A-HJ-NP-TV-Z]$/;

//TELEFONO ESPAÑOL 
let telefono = /^[6789]\d{8}$/;

//CORREO ELECTRONICO 
let correo = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

//CODIGO POSTAL ESPAÑOL
let codigoPostal = /^\d{5}$/;

//USUARIO ENTRE 4 Y 16 CARACTERES, LETRAS NUMEROS Y GUIONES BAJOS 
let usu = /^[a-zA-Z0-9_]{4,16}$/;

//CONTRASEÑA --> Mínimo 8 caracteres, una mayúscula, una minúscula y un número
let contraseña = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;


//FECHA EN FORMATO 25/12/2025
let fecha = /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/;

//linkdln 
let link = /^(https:\/\/www\.linkedin\.com\/|https:\/\/linkedin\.com\/)$/;

//cuenta bancaria 
let cuenta = /^[A-Z]{2}\d{22}$/;