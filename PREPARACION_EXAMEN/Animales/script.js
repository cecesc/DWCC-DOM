const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", (e) => {
    e.preventDefault();

console.log("Formulario Enviado");
const campos =formulario.elements;

console.log(campos.nombre.value);

let codigo = document.getElementById("cp").value;
console.log(codigo);

let solicitud = {
    nombre: null,
    email: null,
    codigoPostal: null
};
});

