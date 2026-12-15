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

// console.log("Todos los platos:", menu.allDishes.plato);
// console.log("Platos que se muestran:", menu.dishes.plato);
// console.log("Todos los postres:", menu.allDishes.postre);
// console.log("Todas las bebidas:", menu.allDishes.bebida);

function mostrarPlatos() {
    platos.innerHTML = "";
    postres.innerHTML = "";
    bebidas.innerHTML = "";

    // Mostramos los platos principales
    menu.dishes.plato.forEach(function (plato) {
        let tarjeta = plato.createElement();

        tarjeta.addEventListener("click", () => {
            seleccionarPlato(plato);
        });

        platos.appendChild(tarjeta);
    });

    // Mostramos los postres
    menu.dishes.postre.forEach(function (postre) {
        let tarjeta = postre.createElement();

        tarjeta.addEventListener("click", () => {
            seleccionarPlato(postre);
        });

        postres.appendChild(tarjeta);
    });

    // Mostramos las bebidas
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
    if (menu.chosenDishes.plato !== null) {
        menuPrincipales.textContent = menu.chosenDishes.plato.name;
    } else {
        menuPrincipales.textContent = "Todavia no has elegido un plato";
    }

    if (menu.chosenDishes.postre !== null) {
        menuPostres.textContent = menu.chosenDishes.postre.name;
    } else {
        menuPostres.textContent = "Todavia no has elegido ningun postre";
    }

    if (menu.chosenDishes.bebida !== null) {
        menuBebidas.textContent = menu.chosenDishes.bebida.name;
    } else {
        menuBebidas.textContent = "Todavia no has elegido ninguna bebida";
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