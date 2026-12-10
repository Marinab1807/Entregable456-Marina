import { Dish } from "./Dish";
export class Menu {
    constructor(parameters) {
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
            this.dishes.plato.push(
                new Dish("plato", i, "Plato" + i, "img/comida" + i + ".png")
            );

            this.dishes.postre.push(
                new Dish("postre", i, "Postre" + i, "img/postre" + i + ".png")
            );
        }

        for (let i = 1; i <= 5; i++) {
            this.dishes.bebida.push(
                new Dish("bebida", i, "Bebida" + i, "img/bebida" + i + ".png")
            );
        }
    }

    generateMenu() {
        this.dishes.plato.sort(() => Math.random() - 0.5);
        this.dishes.postre.sort(() => Math.random() - 0.5);
        this.dishes.bebida.sort(() => Math.random() - 0.5);

        this.dishes.plato = this.dishes.plato.slice(0, 4);
        this.dishes.postre = this.dishes.postre.slice(0, 4);
        this.dishes.bebida = this.dishes.bebida.slice(0, 2);
    }

    selectDish(plato) {
        this.chosenDishes[plato.category] = plato;
    }

    isComplete() {
        return this.chosenDishes.plato !== null &&
            this.chosenDishes.postre !== null &&
            this.chosenDishes.bebida !== null;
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
        }
        return false;
    }
}