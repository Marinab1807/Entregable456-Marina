import { Menu } from "./Menu.js";
import { Dish } from "./Dish.js";


let menu = new Menu();

let platos = document.getElementById("platos");
let postres = document.getElementById("postres");
let bebidas = document.getElementById("bebidas");

let menuPrincipales = document.getElementById("menu-principales");
let menuPostres = document.getElementById("menu-postres");
let menuBebidas = document.getElementById("menu-bebidas");

let mensaje = document.getElementById("mensaje");
let contador = document.getElementById("contador");

function mostrarPlatos() {
    platos.innerHTML = "";
    postres.innerHTML = "";
    bebidas.innerHTML = "";

    menu.dishes.plato.forEach(function (plato) {
        let tarjeta = plato.createElement();

        tarjeta.addEventListener("click", () => {
            seleccionarPlato(plato);
        });

        platos.appendChild(tarjeta);
    });

    menu.dishes.postre.forEach(function (postre) {
        let tarjeta = postre.createElement();

        tarjeta.addEventListener("click", () => {
            seleccionarPlato(postre);
        });

        postres.appendChild(tarjeta);
    });

    menu.dishes.bebida.forEach(function (bebida) {
        let tarjeta = bebida.createElement();

        tarjeta.addEventListener("click", () => {
            seleccionarPlato(bebida);
        });

        bebidas.appendChild(tarjeta);
    });

    actualizarSeleccion();
}

function seleccionarPlato(plato) {
    menu.selectDish(plato);

    actualizarSeleccion();
    mostrarMenu();
    actualizarContador();

    mensaje.textContent = "";
}

function actualizarSeleccion() {
    menu.dishes.plato.forEach(function (plato) {
        if (menu.chosenDishes.plato !== null &&
            menu.chosenDishes.plato.number === plato.number) {

            plato.select(true);

        } else {

            plato.select(false);
        }
    });

    menu.dishes.postre.forEach(function (postre) {
        if (menu.chosenDishes.postre !== null &&
            menu.chosenDishes.postre.number === postre.number) {

            postre.select(true);

        } else {

            postre.select(false);
        }
    });

    menu.dishes.bebida.forEach(function (bebida) {
        if (menu.chosenDishes.bebida !== null &&
            menu.chosenDishes.bebida.number === bebida.number) {

            bebida.select(true);

        } else {

            bebida.select(false);
        }
    });
}


function mostrarMenu() {

    menuPrincipales.innerHTML = "";

    if (menu.chosenDishes.plato !== null) {

        let imagen = document.createElement("img");
        imagen.src = menu.chosenDishes.plato.image;
        imagen.classList.add("imagen-menu");

        let nombre = document.createElement("p");
        nombre.textContent = menu.chosenDishes.plato.name;

        menuPrincipales.appendChild(imagen);
        menuPrincipales.appendChild(nombre);

    } else {
        menuPrincipales.textContent = "Todavia no has elegido un plato";
    }


    menuPostres.innerHTML = "";

    if (menu.chosenDishes.postre !== null) {

        let imagen = document.createElement("img");
        imagen.src = menu.chosenDishes.postre.image;
        imagen.classList.add("imagen-menu");

        let nombre = document.createElement("p");
        nombre.textContent = menu.chosenDishes.postre.name;

        menuPostres.appendChild(imagen);
        menuPostres.appendChild(nombre);

    } else {
        menuPostres.textContent = "Todavia no has elegido un postre";
    }


    menuBebidas.innerHTML = "";

    if (menu.chosenDishes.bebida !== null) {

        let imagen = document.createElement("img");
        imagen.src = menu.chosenDishes.bebida.image;
        imagen.classList.add("imagen-menu");

        let nombre = document.createElement("p");
        nombre.textContent = menu.chosenDishes.bebida.name;

        menuBebidas.appendChild(imagen);
        menuBebidas.appendChild(nombre);

    } else {
        menuBebidas.textContent = "Todavia no has elegido una bebida";
    }
}

function actualizarContador() {
    let cantidad = 0;

    if (menu.chosenDishes.plato !== null) {
        cantidad++;
    }

    if (menu.chosenDishes.postre !== null) {
        cantidad++;
    }

    if (menu.chosenDishes.bebida !== null) {
        cantidad++;
    }

    contador.textContent = cantidad + " /3";

}

document.getElementById("otras-opciones").onclick = function () {
    menu.generateMenu();
    mostrarPlatos();
    mensaje.textContent = "Se han genereado nuevas opciones.";
};

document.getElementById("guardar-menú").onclick = function () {
    if (menu.saveMenu()) {
        mensaje.textContent = "Menú guardado correctamente";
    }
    else {
        mensaje.textContent = "Debes elegir un plato de cada categoria";
    }
};

document.getElementById("borrar-menu").onclick = function () {
    menu.deleteMenu();

    mostrarPlatos();
    mostrarMenu();
    actualizarContador();

    mensaje.textContent = "Menú borrado correctamente.";
}

menu.generateMenu();

menu.loadMenu();

mostrarPlatos();
mostrarMenu();
actualizarContador();