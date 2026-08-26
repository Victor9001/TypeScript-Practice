type OrderStatus = 
  | { kind: "pending"}
  | { kind: "packed"; packedAt: Date }
  | { kind: "shipped"; carrier: string; trackerNo: string; shippedAt: Date }
  | { kind: "delivered"; deliveredAt: Date; }
  | { kind: "cancelled"; reason: string }


  
interface Order {
    id: string;
    customerName: string;
    status: OrderStatus; 
}


class Repository<T extends { id: string }> {

  private items: T[];

  constructor(items: T[]){
     this.items = items;
  }

  getAll(): T[] {
    return this.items;
  }

  add(item: T){
    this.items.push(item);
  }

  findById(id: string): T  | undefined {
    return this.items.find((items) => items.id === id)
  }

}




const checkRepo = new Repository<Order>([
    {
        id: "01",
         customerName: "victor",
         status: { kind: "pending",},
    },

    {
        id: "02",
         customerName: "victor",
         status: { kind: "packed", packedAt: new Date() }
    },

    {
        id: "03",
         customerName: "victor",
         status:   { kind: "shipped", carrier: "GIGI", trackerNo: "1243", shippedAt: new Date() }
    },

    {
        id: "04",
         customerName: "victor",
         status: { kind: "delivered", deliveredAt: new Date() }
    },

    {
        id: "05",
         customerName: "victor",
         status: { kind: "cancelled", reason: "None." }
    },
        
]);


// console.log(checkRepo.getAll());



 for (const order of checkRepo.getAll()) { 

switch (order.status.kind) {
  case "pending":
    console.log("Order is pending.");
    break;
  case "packed":
    console.log("Packed at", order.status.packedAt);
    break;
 case "shipped":
    console.log("Shipped via", order.status.carrier, "-", order.status.trackerNo);
    break;
  case "delivered":
    console.log("Delivered at", order.status.deliveredAt);
    break;
  case "cancelled":
    console.log("Cancelled:", order.status.reason);
    break;
}
}


function advanceStatus(order: Order): Order {
    switch(order.status.kind){
        case "pending":
            return{...order, status:{kind:  "packed", packedAt: new Date() }};
        case "packed":
            return{...order, status: { kind: "shipped", carrier: "GIGI", trackerNo: "1243", shippedAt: new Date() }};
        case "shipped":
            return{...order, status: { kind: "delivered", deliveredAt: new Date() }};
        case "delivered":
            return order;
        default:
            return order;

    }
}

const first = checkRepo.getAll()[0];
console.log("Before:", first.status);

const next = advanceStatus(first);
console.log("After calling advanceStatus:", next.status);
console.log("Did first change too?", first.status);

[10,20,30,40,50]

const person = { name: "Victor", age: 20 };
const copy = { ...person };
console.log(copy);

const updated = { ...person, age: 21 };
console.log(updated);
console.log(person);