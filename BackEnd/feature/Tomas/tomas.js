//Variables del catalogo de productos
import { PastelFresa, Tiramisu, Cheesecake, redvelvetCake, TartaHelada, TartaSelvaNegra  } from "../Junior/junior.js";


const detalles1 = document.getElementById('PastelFresa');


const detalles2 = document.getElementById('Tiramisu');


const detalles3 = document.getElementById('Cheesecake');


const detalles4 = document.getElementById('redvelvetCake');


const detalles5 = document.getElementById('TartaHelada');


const detalles6 = document.getElementById('TartaSelvaNegra');


const btnPastelFresa = document.getElementById('btnPastelFresa');
const btnTiramisu = document.getElementById('btnTiramisu');
const btnCheesecake = document.getElementById('btnCheesecake');
const btnredvelvetCake = document.getElementById('btnredvelvetCake');
const btnTartaHelada = document.getElementById('btnTartaHelada');
const btnTartaSelvaNegra = document.getElementById('btnTartaSelvaNegra');







//Funcion para agregar productos al catalogo

function agregarPastelFresa(producto) {

    detalles1.textContent = producto.detalles;

    return producto;
}

function agregarTiramisu(producto) {

    detalles2.textContent = producto.detalles;
    
    return producto;
  
}

function agregarCheesecake(producto) {

    detalles3.textContent = producto.detalles;

    return producto;
}

function agregarredvelvetCake(producto) {

    detalles4.textContent = producto.detalles;

    return producto;
}

function agregarTartaHelada(producto) {

    detalles5.textContent = producto.detalles;

    return producto;
}

function agregarTartaSelvaNegra(producto) {

    detalles6.textContent = producto.detalles;

    return producto;
}



btnPastelFresa.addEventListener("click",() => agregarPastelFresa(PastelFresa));
btnTiramisu.addEventListener("click", () => agregarTiramisu(Tiramisu));
btnCheesecake.addEventListener("click", () => agregarCheesecake(Cheesecake));
btnredvelvetCake.addEventListener("click", () => agregarredvelvetCake(redvelvetCake));
btnTartaHelada.addEventListener("click", () => agregarTartaHelada(TartaHelada));
btnTartaSelvaNegra.addEventListener("click", () => agregarTartaSelvaNegra(TartaSelvaNegra));
