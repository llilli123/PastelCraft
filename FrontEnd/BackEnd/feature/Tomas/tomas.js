//Variables del catalogo de productos
import { PastelFresa, Tiramisu, Cheesecake, redvelvetCake, TartaHelada, TartaSelvaNegra } from "../Junior/junior.js";
const Nombre = document.getElementById('Nombre');
const Precio1 = document.getElementById('Precio');
const detalles1 = document.getElementById('detalles');
const Postre1 = document.getElementById('PastelFresa');
const btnPastelFresa = document.getElementById('btnPastelFresa');




//Variables del formulario

//Funcion para agregar productos al catalogo

function agregarPastelFresa(producto) {

    Postre1.textContent = producto.Nombre;
    Precio1.value = producto.Precio;
    detalles1.textContent = producto.detalles;

    return producto;
}

function agregarTiramisu(producto) {

   
    Nombre.textContent = producto.Nombre;
    Precio.value = producto.Precio;
    detalles.textContent = producto.detalles;
  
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

btnPastelFresa.addEventListener("click",() => agregarPostre(PastelFresa));
btnTiramisu.addEventListener("click", () => agregarTiramisu(Tiramisu));
btnCheesecake.addEventListener("click", () => agregarCheesecake(Cheesecake));
btnredvelvetCake.addEventListener("click", () => agregarredvelvetCake(redvelvetCake));
btnTartaHelada.addEventListener("click", () => agregarTartaHelada(TartaHelada));
btnTartaSelvaNegra.addEventListener("click", () => agregarTartaSelvaNegra(TartaSelvaNegra));
