class Basket<T>{
    items: T[];

    constructor(items: T[]){
        this.items = items;
    }
    add(item: T){
        this.items.push(item);
    }

}

const fruitBasket = new Basket<string>(["Orange", "Apple"]);
fruitBasket.add("mango");
console.log(fruitBasket.items);


