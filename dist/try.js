"use strict";
class fullBasket {
    constructor(items) {
        this.items = items;
    }
    add(item) {
        this.items.push(item);
    }
}
const basket = new fullBasket(["Orange", "Apple"]);
basket.add("mango");
console.log(basket.items);
