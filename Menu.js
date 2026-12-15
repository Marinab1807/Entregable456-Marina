import { Dish } from "./Dish.js";
export class Menu {
    constructor() {

        this.allDishes = {
            plato: [],
            postre: [],
            bebida: []
        };

        this.dishes = {
            plato: [],
            postre: [],
            bebida: []
        };

        this.chosenDishes = {
            plato: null,
            postre: null,
            bebida: null
        };

        this.createDishes();
    }

    createDishes() {
        for (let i = 1; i <= 10; i++) {
            this.allDishes.plato.push(
                new Dish("plato", i, "Plato" + i, "imgMenu/comida" + i + ".png")
            );

            this.allDishes.postre.push(
                new Dish("postre", i, "Postre" + i, "imgMenu/postre" + i + ".png")
            );
        }

        for (let i = 1; i <= 5; i++) {
            this.allDishes.bebida.push(
                new Dish("bebida", i, "Bebida " + i, "imgMenu/bebida" + i + ".png")
            );
        }
    }

    elegirAleatorios(lista, cantidad) {
        let copia = lista.slice();
        let elegidos = [];

        for (let i = 0; i < cantidad; i++) {
            let posicion = Math.floor(Math.random() * copia.length);
            elegidos.push(copia[posicion]);

            copia.splice(posicion, 1);
        }
        return elegidos;
    }

    generateMenu() {

        this.dishes.plato = this.elegirAleatorios(this.allDishes.plato, 4);
        this.dishes.postre = this.elegirAleatorios(this.allDishes.postre, 4);
        this.dishes.bebida = this.elegirAleatorios(this.allDishes.bebida, 2);
    }

    selectDish(plato) {
        this.chosenDishes[plato.category] = plato;
    }

    isComplete() {
        return this.chosenDishes.plato !== null &&
            this.chosenDishes.postre !== null &&
            this.chosenDishes.bebida !== null


    }

    saveMenu() {
        if (this.isComplete()) {
            let datos = {
                plato: this.chosenDishes.plato.number,
                postre: this.chosenDishes.postre.number,
                bebida: this.chosenDishes.bebida.number
            };

            localStorage.setItem("menu", JSON.stringify(datos));
            return true;
        }
        return false;

    }

    loadMenu() {
        let datosGuardados = localStorage.getItem("menu");
        if (datosGuardados !== null) {
            let datos = JSON.parse(datosGuardados);

            this.chosenDishes.plato = this.buscarPlato("plato", datos.plato);
            this.chosenDishes.postre = this.buscarPlato("postre", datos.postre);
            this.chosenDishes.bebida = this.buscarPlato("bebida", datos.bebida);
        }
    }

    buscarPlato(categoria, numero) {
        let platoEncontrado = null;

        this.allDishes[categoria].forEach(function (plato) {
            if (plato.number === numero) {
                platoEncontrado == plato;
            }
        });
        return platoEncontrado;
    }

    deleteMenu() {
        this.chosenDishes.plato = null;
        this.chosenDishes.postre = null;
        this.chosenDishes.bebida = null;

        localStorage.removeItem("menu");
    }
}