class fullBasket {
    items: string[];

    constructor(items: string[]){
        this.items = items
    }

    add(item: string){
        this.items.push(item)
    }
    
}
const basket = new fullBasket(["Orange", "Apple"]);
basket.add("mango");
console.log(basket.items);