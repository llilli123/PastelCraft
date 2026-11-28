//Variables del catalogo de productos
let Productos = "src/BackEnd/feature/Junior/junior.js";
const Nombre = document.getElementById("Nombre");
const Precio = document.getElementById("Precio");
const detalles = document.getElementById("detalles");
const PastelFresa = document.getElementById("PastelFresa");
const Tiramisu = document.getElementById("Tiramisu");
const Cheesecake = document.getElementById("Cheesecake");
const redvelvetCake = document.getElementById("redvelvetCake");
const TartaHelada = document.getElementById("TartaHelada");
const TartaSelvaNegra = document.getElementById("TartaSelvaNegra");

//Variables del formulario

//Funcion para agregar productos al catalogo

function agregarPastelFresa() {

   Productos.PastelFresa.forEach((producto) => {
    Nombre.textContent = producto.Nombre;
    Precio.value = producto.Precio;
    detalles.textContent = producto.detalles;
  });
}

function agregarTiramisu() {

   Productos.Tiramisu.forEach((producto) => {
    Nombre.textContent = producto.Nombre;
    Precio.value = producto.Precio;
    detalles.textContent = producto.detalles;
  });
}

function agregarCheesecake() {

   Productos.Cheesecake.forEach((producto) => {
    Nombre.textContent = producto.Nombre;
    Precio.value = producto.Precio;
    detalles.textContent = producto.detalles;
  });
}

function agregarredvelvetCake() {

   Productos.redvelvetCake.forEach((producto) => {
    Nombre.textContent = producto.Nombre;
    Precio.value = producto.Precio;
    detalles.textContent = producto.detalles;
  });
}

function agregarTartaHelada() {

   Productos.TartaHelada.forEach((producto) => {
    Nombre.textContent = producto.Nombre;
    Precio.value = producto.Precio;
    detalles.textContent = producto.detalles;
  });
}

function agregarTartaSelvaNegra() {

   Productos.TartaSelvaNegra.forEach((producto) => {
    Nombre.textContent = producto.Nombre;
    Precio.value = producto.Precio;
    detalles.textContent = producto.detalles;
  });
}

PastelFresa.addEventListener("click", agregarPastelFresa);
Tiramisu.addEventListener("click", agregarTiramisu);
Cheesecake.addEventListener("click", agregarCheesecake);
redvelvetCake.addEventListener("click", agregarredvelvetCake);
TartaHelada.addEventListener("click", agregarTartaHelada);
TartaSelvaNegra.addEventListener("click", agregarTartaSelvaNegra);
