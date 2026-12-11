export class Dish {
    constructor(category, number, name, image) {
        this.category = category;
        this.number = number;
        this.name = name;
        this.image = image;
    }

    createElement() {
        let tarjeta = document.createElement("div");
        tarjeta.classList.add("plato");

        let imagen = document.createElement("img");
        imagen.src = this.image;

        let nombre = document.createElement("p");
        nombre.textContent = this.name;

        tarjeta.appendChild(imagen);
        tarjeta.appendChild(nombre);

        this.element = tarjeta;

        return tarjeta;
    }

    select(seleccionado) {
        this.element.classList.toggle("seleccionado", seleccionado);
    }
}