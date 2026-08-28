"use strict";
class Basket {
    constructor(items) {
        this.items = items;
    }
    add(item) {
        this.items.push(item);
    }
}
const fruitBasket = new Basket(["Orange", "Apple"]);
fruitBasket.add("mango");
console.log(fruitBasket.items);
