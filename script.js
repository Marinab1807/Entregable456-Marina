import { Menu } from "./Menu";
import { Dish } from "./Dish";

let menu = new Menu();

let platos = document.getElementById("platos");
let postres = document.getElementById("postres");
let bebidas = document.getElementById("bebidas");

let menuPrincipales = document.getElementById("menu-principales");
let menuPostres = document.getElementById("menu-postres");
let menuBebidas = document.getElementById("menu-bebidas");

let mensaje = document.getElementById("mensaje");

function mostrarPlatos() {
    platos.innerHTML = "";
    postres.innerHTML = "";
    bebidas.innerHTML = "";

    menu.dishes.plato.forEach(function (plato) {
        let tarjeta = plato.createElement();

        tarjeta.onclick = function () {
            seleccionarPlato(plato);
        };

        platos.appendChild(tarjeta);
    });

    menu.dishes.postre.forEach(function (postre) {
        let tarjeta = postre.createElement();

        tarjeta.onclick = function () {
            seleccionarPlato(postre);
        };

        postres.appendChild(tarjeta);
    });

    menu.dishes.bebida.forEach(function (bebida) {
        let tarjeta = bebida.createElement();

        tarjeta.onclick = function () {
            seleccionarPlato(bebida);
        };

        bebidas.appendChild(tarjeta);
    });

    actualizarSeleccion();
}

function seleccionarPlato(plato) {
    menu.selectDish(plato);
    actualizarSeleccion();
    mostrarMenu();
    actualizarContador();
}

function actualizarSeleccion() {
    menu.dishes.plato.forEach(function (plato) {
        plato.select(menu.chosenDishes.plato === plato);
    });

    menu.dishes.postre.forEach(function (postre) {
        postre.select(menu.chosenDishes.postre === postre);
    });

    menu.dishes.bebida.forEach(function (bebida) {
        bebida.select(menu.chosenDishes.bebida === bebida);
    });
}


function mostrarMenu() {
    menuPrincipales.innerHTML = "";
    menuPostres.innerHTML = "";
    menuBebidas.innerHTML = "";

    if (menu.chosenDishes.plato !== null) {
        menuPrincipales.textContent = menu.chosenDishes.plato.name;
    }
    else {
        menuPrincipales.textContent = "Todavía no has elegido un plato";
    }

    if (menu.chosenDishes.postre !== null) {
        menuPostres.textContent = menu.chosenDishes.postre.name;
    }
    else {
        menuPostres.textContent = "Todavía no has elegido un postre";
    }

    if (menu.chosenDishes.bebida !== null) {
        menuBebidas.textContent = menu.chosenDishes.bebida.name;
    }
    else {
        menuBebidas.textContent = "Todavía no has elegido una bebida";
    }
}

function actualizarContador() {
    let contador = 0;

    if (menu.chosenDishes.plato !== null) {
        contador++;
    }

    if (menu.chosenDishes.postre !== null) {
        contador++;
    }

    if (menu.chosenDishes.bebida !== null) {
        contador++;
    }

    document.getElementById("contador").textContent = contador + " / 3";
}

document.getElementById("otras-opciones").onclick = function () {
    menu.generateMenu();
    mostrarPlatos();
    mensaje.textContent = "Se han genereado nuevas opciones.";
};

document.getElementById("guardar-menu").onclick = function () {
    if (menu.saveMenu()) {
        mensaje.textContent = "Menu guardado correctamente";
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

    mensaje.textContent = "Menu borrado correctamente.";
}

menu.generateMenu();

menu.loadMenu();

mostrarPlatos();
mostrarMenu();
actualizarContador();