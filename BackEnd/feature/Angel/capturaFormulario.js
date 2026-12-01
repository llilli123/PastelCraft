let nombre;
let correo;
let telefono;

function enviarFormulario() {
  nombre = document.getElementById("Nombre").value;
  correo = document.getElementById("Correo").value;
  telefono = document.getElementById("Telefono").value;

  document.getElementById("Nombre").value = "";
  document.getElementById("Correo").value = "";
  document.getElementById("Telefono").value = "";
}