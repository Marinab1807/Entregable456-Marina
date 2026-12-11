import { Dish } from "./Dish";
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
                new Dish("plato", i, "Plato" + i, "img/comida" + i + ".png")
            );

            this.dishes.postre.push(
                new Dish("postre", i, "Postre" + i, "img/postre" + i + ".png")
            );
        }

        for (let i = 1; i <= 5; i++) {
            this.allDishes.bebida.push(
                new Dish("bebida", i, "Bebida" + i, "img/bebida" + i + ".png")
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
        if (
            this.chosenDishes.plato !== null &&
            this.chosenDishes.postre !== null &&
            this.chosenDishes.bebida !== null
        ) {
            return true;
        } else {
            return false;
        }

    }

    saveMenu() {
        if (this.isComplete) {
            let datos = {
                plato: this.chosenDishes.plato.number,
                postre: this.chosenDishes.postre.number,
                bebida: this.chosenDishes.bebida.number
            };

            localStorage.setItem("menu", JSON.stringify(datos));
            return true;
        } else {
            return false;
        }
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
        for (let i = 0; i < this.allDishes[categoria].length; i++) {
            if (this.allDishes[categoria][i].number === numero) {
                return this.allDishes[categoria][i];
            }
        }

        return null;
    }

    deleteMenu() {
        this.chosenDishes.plato = null;
        this.chosenDishes.postre = null;
        this.chosenDishes.bebida = null;

        localStorage.removeItem("menu");
    }
}